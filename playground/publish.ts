import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';

import { readPlaygroundUsername } from '@/playground/identity';
import { prototypeRef } from '@/playground/prototypes';

const exec = promisify(execFile);

export class PublishError extends Error {}

const WAIT_MS = 180_000;
const POLL_MS = 10_000;

export async function publishPrototype(
  pathname: string,
): Promise<{ warning?: string }> {
  const ref = prototypeRef(pathname);
  if (!ref) throw new PublishError('Prototype not found.');
  const username = readPlaygroundUsername();
  if (!username || username !== ref.username) {
    throw new PublishError('Publish is only available on your prototypes.');
  }

  const title = readTitle(ref.username, ref.slug);
  const branch = await run('git', ['branch', '--show-current']);
  if (branch !== 'main') {
    throw new PublishError('Switch to main before publishing.');
  }

  const own = (await dirtyPaths()).filter((file) =>
    file.startsWith(`app/${ref.username}/${ref.slug}/`),
  );
  let sha = await run('git', ['rev-parse', 'HEAD']);
  if (own.length > 0) {
    await run('git', ['add', '--', ...own]);
    await run('git', ['commit', '-m', `✨ Update ${title}`, '--', ...own]);
    sha = await run('git', ['rev-parse', 'HEAD']);
    await run('git', ['push', 'origin', 'HEAD']);
  } else {
    const origin = await run('git', ['rev-parse', 'origin/main']);
    if (sha !== origin) {
      throw new PublishError(
        'Nothing in this prototype has changed, and main is not what is deployed.',
      );
    }
  }

  const deploymentUrl = await waitForDeployment(sha);
  return {
    warning: own.length
      ? await postVersion(deploymentUrl, pathname)
      : undefined,
  };
}

function readTitle(username: string, slug: string) {
  const meta = JSON.parse(
    fs.readFileSync(
      path.join(process.cwd(), 'app', username, slug, 'meta.json'),
      'utf8',
    ),
  ) as { title?: unknown };
  if (typeof meta.title !== 'string' || !meta.title.trim()) {
    throw new PublishError("This prototype's meta.json needs a title.");
  }
  return meta.title.replace(/\s+/g, ' ').trim();
}

async function dirtyPaths() {
  const stdout = await run('git', ['status', '--porcelain=v1', '-z']);
  if (!stdout) return [];
  const records = stdout.split('\0').filter(Boolean);
  const paths: string[] = [];
  for (let index = 0; index < records.length; index++) {
    const record = records[index];
    const status = record.slice(0, 2);
    paths.push(record.slice(3));
    if (status.includes('R') || status.includes('C')) {
      index += 1;
      const destination = records[index];
      if (destination) paths.push(destination);
    }
  }
  return paths;
}

async function waitForDeployment(sha: string) {
  const deadline = Date.now() + WAIT_MS;
  while (Date.now() < deadline) {
    const deployments = await gh<Deployment[]>(
      `repos/{owner}/{repo}/deployments?environment=Production&sha=${sha}&per_page=5`,
    );
    const deployment = deployments[0];
    if (deployment) {
      const statuses = await gh<DeploymentStatus[]>(
        `repos/{owner}/{repo}/deployments/${deployment.id}/statuses`,
      );
      const status = statuses[0];
      if (status?.state === 'success') {
        const url = status.environment_url || status.target_url;
        if (!url) throw new PublishError('The deployment has no URL.');
        return url;
      }
      if (status?.state === 'failure' || status?.state === 'error') {
        throw new PublishError(failureReason(status.description));
      }
    }
    const remaining = deadline - Date.now();
    if (remaining <= 0) break;
    await sleep(Math.min(POLL_MS, remaining));
  }
  throw new PublishError("Vercel hasn't reported back yet.");
}

function failureReason(description: string | undefined) {
  if (!description) return 'The deployment failed.';
  const line = description.split('\n')[0]?.trim() ?? '';
  if (!line || line.length > 160) return 'The deployment failed.';
  return line;
}

async function postVersion(deploymentUrl: string, pathname: string) {
  const fallback = 'This version was not added to the toolbar.';
  try {
    const response = await fetch(new URL('/api/versions', deploymentUrl), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: pathname }),
    });
    if (response.ok) return undefined;
    const payload = (await response.json().catch(() => null)) as {
      error?: unknown;
    } | null;
    return typeof payload?.error === 'string' ? payload.error : fallback;
  } catch {
    return fallback;
  }
}

interface Deployment {
  id: number;
}

interface DeploymentStatus {
  state?: string;
  environment_url?: string;
  target_url?: string;
  description?: string;
}

async function gh<T>(apiPath: string): Promise<T> {
  const stdout = await run('gh', ['api', apiPath]);
  return JSON.parse(stdout) as T;
}

function run(command: string, args: string[]) {
  return exec(command, args, {
    cwd: process.cwd(),
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  }).then(
    (result) => result.stdout.replace(/\s+$/, ''),
    (error: NodeJS.ErrnoException & { stderr?: string; stdout?: string }) => {
      const detail = `${error.stderr ?? ''}\n${error.stdout ?? ''}`.trim();
      throw new PublishError(summarize(detail || error.message));
    },
  );
}

function summarize(detail: string) {
  const line =
    detail
      .split('\n')
      .map((item) => item.trim())
      .find(Boolean) ?? 'Could not publish this prototype.';
  const stripped = line.replace(/^(fatal|error):\s*/i, '');
  return stripped.length > 160 ? `${stripped.slice(0, 157)}…` : stripped;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
