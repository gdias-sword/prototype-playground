import { prototypeRef } from '@/playground/prototypes';
import { redis } from '@/playground/redis';

export interface Version {
  sha: string;
  url: string;
  createdAt: string;
}

export class VersionError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

const MAX_VERSIONS = 100;

export function prototypeKey(pathname: string): string | null {
  const ref = prototypeRef(pathname);
  return ref && `versions:${ref.username}:${ref.slug}`;
}

export async function readVersions(key: string): Promise<{
  currentSha: string | null;
  versions: Version[];
}> {
  return {
    currentSha: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
    versions: await listVersions(key),
  };
}

export async function recordVersion(key: string): Promise<Version[]> {
  const sha = process.env.VERCEL_GIT_COMMIT_SHA;
  const host = process.env.VERCEL_URL;
  if (!sha || !host) {
    throw new VersionError('This share has no deployment yet.', 422);
  }
  const version: Version = {
    sha,
    url: `https://${host}`,
    createdAt: new Date().toISOString(),
  };
  await redis!.hsetnx(key, sha, JSON.stringify(version));
  return listVersions(key);
}

async function listVersions(key: string): Promise<Version[]> {
  const values: string[] = await redis!.hvals(key);
  return values
    .map((value) => JSON.parse(value) as Version)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, MAX_VERSIONS);
}
