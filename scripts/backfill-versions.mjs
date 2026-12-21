import { Redis } from '@upstash/redis';
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { promisify } from 'node:util';

import { touchedPrototype } from '../playground/commit.ts';

const CONCURRENCY = 12;
const shouldWrite = process.argv.includes('--write');
const exec = promisify(execFile);

const ids = new Map();
for (const line of await run('gh', [
  'api',
  '--paginate',
  'repos/{owner}/{repo}/deployments?environment=Production&per_page=100',
  '--jq',
  '.[] | "\\(.sha) \\(.id)"',
])) {
  const [sha, id] = line.split(' ');
  if (!ids.has(sha)) ids.set(sha, id);
}

const urls = new Map(
  await mapConcurrently([...ids], async ([sha, id]) => [
    sha,
    (
      await run('gh', [
        'api',
        `repos/{owner}/{repo}/deployments/${id}/statuses`,
        '--jq',
        '[.[] | select(.state == "success")][0].environment_url // empty',
      ])
    )[0],
  ]),
);

const onMain = new Set(await run('git', ['rev-list', 'origin/main']));
const deployments = [...urls].filter(([sha, url]) => url && onMain.has(sha));

const iterations = (
  await mapConcurrently(deployments, async ([sha, url], index) => {
    const previous = deployments[index + 1];
    const log = await run('git', [
      'log',
      '--format=%x01%H%x09%cI%x09%an',
      '--name-only',
      previous ? `${previous[0]}..${sha}` : sha,
    ]);
    const deployed = new Map();
    for (const entry of log.join('\n').split('\x01').slice(1)) {
      const [header, ...files] = entry.split('\n');
      const [commitSha, date, author] = header.split('\t');
      const path = touchedPrototype(files);
      if (
        !path ||
        deployed.has(path) ||
        !existsSync(`app${path}/meta.json`) ||
        author.endsWith('[bot]')
      ) {
        continue;
      }
      deployed.set(path, {
        path,
        version: {
          sha: commitSha,
          url: new URL(url).origin,
          createdAt: new Date(date).toISOString(),
          author,
        },
      });
    }
    return [...deployed.values()];
  })
).flat();

const versions = await mapConcurrently(
  iterations,
  async ({ path, version }) => {
    const { status } = await fetch(version.url, { method: 'HEAD' });
    return {
      path,
      version:
        status === 404 || status === 410
          ? { ...version, isExpired: true }
          : version,
    };
  },
);

versions.sort((a, b) => b.version.createdAt.localeCompare(a.version.createdAt));

const byPrototype = Object.groupBy(versions, ({ path }) => path);
for (const [path, items] of Object.entries(byPrototype)) {
  const expired = items.filter(({ version }) => version.isExpired).length;
  const authors = [...new Set(items.map(({ version }) => version.author))];
  console.log(
    `${path}: ${items.length} iterations, ${expired} expired, last ${items[0].version.createdAt.slice(0, 10)}, ${authors.join(', ')}`,
  );
}

if (shouldWrite) {
  const redis = new Redis({
    url: process.env.KV_REST_API_URL,
    token: process.env.KV_REST_API_TOKEN,
  });
  for (const [path, items] of Object.entries(byPrototype)) {
    await redis.hset(
      `versions${path.replaceAll('/', ':')}`,
      Object.fromEntries(
        items.map(({ version }) => [version.sha, JSON.stringify(version)]),
      ),
    );
  }
  console.log('Saved.');
} else {
  console.log('Preview only. Pass --write to save.');
}

async function mapConcurrently(items, callback) {
  const results = [];
  for (let index = 0; index < items.length; index += CONCURRENCY) {
    results.push(
      ...(await Promise.all(
        items
          .slice(index, index + CONCURRENCY)
          .map((item, offset) => callback(item, index + offset)),
      )),
    );
  }
  return results;
}

async function run(command, args) {
  const { stdout } = await exec(command, args, {
    maxBuffer: 64 * 1024 * 1024,
  });
  return stdout.split('\n').filter(Boolean);
}
