import { touchedPrototype } from '@/playground/commit';
import { prototypeRef } from '@/playground/prototypes';
import { redis } from '@/playground/redis';

export interface Version {
  sha: string;
  url: string;
  createdAt: string;
  author?: string;
  isExpired?: boolean;
}

export class VersionError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

const RETENTION_MS = 30 * 24 * 60 * 60 * 1000;

interface Commit {
  sha: string;
  commit: {
    author: { name: string };
    committer: { date: string };
  };
  files: { filename: string }[];
}

export function prototypeKey(pathname: string): string | null {
  const ref = prototypeRef(pathname);
  return ref && `versions:${ref.username}:${ref.slug}`;
}

export async function readVersions(key: string): Promise<{
  currentUrl: string | null;
  versions: Version[];
}> {
  return {
    currentUrl: process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : null,
    versions: await Promise.all((await listVersions(key)).map(checkExpiry)),
  };
}

export async function recordDeployment(): Promise<string[]> {
  const sha = process.env.VERCEL_GIT_COMMIT_SHA;
  const host = process.env.VERCEL_URL;
  if (!sha || !host || process.env.VERCEL_ENV !== 'production') {
    throw new VersionError('This is not a production deployment.', 422);
  }

  const recorded = new Set<string>();
  for (const { sha: commitSha } of await readDeployedCommits(sha)) {
    const { commit, files } = await github<Commit>(`commits/${commitSha}`);
    const path = touchedPrototype(files.map((file) => file.filename));
    const key = path && prototypeKey(path);
    if (!key || recorded.has(path) || commit.author.name.endsWith('[bot]')) {
      continue;
    }

    const version: Version = {
      sha: commitSha,
      url: `https://${host}`,
      createdAt: new Date(commit.committer.date).toISOString(),
      author: commit.author.name,
    };
    await redis!.hset(key, { [commitSha]: JSON.stringify(version) });
    recorded.add(path);
  }
  return [...recorded];
}

export async function listVersions(key: string): Promise<Version[]> {
  const values: string[] = await redis!.hvals(key);
  return values
    .map((value) => JSON.parse(value) as Version)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

async function readDeployedCommits(sha: string): Promise<{ sha: string }[]> {
  const previousSha = await readPreviousSha(sha);
  if (!previousSha) return [{ sha }];

  const { commits } = await github<{ commits: { sha: string }[] }>(
    `compare/${previousSha}...${sha}`,
  );
  return commits.reverse();
}

async function readPreviousSha(sha: string): Promise<string | null> {
  const deployments = await github<{ id: number; sha: string }[]>(
    'deployments?environment=Production&per_page=100',
  );
  for (const deployment of deployments.slice(
    deployments.findIndex((item) => item.sha === sha) + 1,
  )) {
    if (deployment.sha === sha) continue;
    const statuses = await github<{ state: string }[]>(
      `deployments/${deployment.id}/statuses`,
    );
    if (statuses.some(({ state }) => state === 'success')) {
      return deployment.sha;
    }
  }
  return null;
}

async function github<T>(path: string): Promise<T> {
  const response = await fetch(
    `https://api.github.com/repos/${process.env.VERCEL_GIT_REPO_OWNER}/${process.env.VERCEL_GIT_REPO_SLUG}/${path}`,
    { cache: 'no-store' },
  );
  if (!response.ok) {
    throw new VersionError('Could not read this deployment from GitHub.', 502);
  }
  return response.json();
}

async function checkExpiry(version: Version): Promise<Version> {
  if (
    version.isExpired ||
    Date.now() - Date.parse(version.createdAt) < RETENTION_MS
  ) {
    return version;
  }
  try {
    const { status } = await fetch(version.url, {
      method: 'HEAD',
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    });
    return { ...version, isExpired: status === 404 || status === 410 };
  } catch {
    return version;
  }
}
