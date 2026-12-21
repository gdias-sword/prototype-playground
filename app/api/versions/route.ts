import type { NextRequest } from 'next/server';

import { redis } from '@/playground/redis';
import {
  VersionError,
  prototypeKey,
  readVersions,
  recordDeployment,
} from '@/playground/versions';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const key = prototypeKey(request.nextUrl.searchParams.get('path') ?? '');
  if (!key) {
    return json({ error: 'Prototype not found.' }, 404);
  }
  if (!redis) {
    return json({ error: 'Version storage is not configured.' }, 503);
  }
  try {
    return json(await readVersions(key), 200);
  } catch (error) {
    return failure(error, 'Could not load versions.');
  }
}

export async function POST() {
  if (!redis) {
    return json({ error: 'Version storage is not configured.' }, 503);
  }
  try {
    return json({ recorded: await recordDeployment() }, 200);
  } catch (error) {
    return failure(error, 'Could not save this version.');
  }
}

function failure(error: unknown, fallback: string) {
  if (error instanceof VersionError) {
    return json({ error: error.message }, error.status);
  }
  return json({ error: fallback }, 500);
}

function json(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}
