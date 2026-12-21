import type { NextRequest } from 'next/server';

import { PublishError, publishPrototype } from '@/playground/publish';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== 'development') {
    return json({ error: 'Publish is only available locally.' }, 404);
  }
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'Prototype not found.' }, 400);
  }
  const pathname =
    payload &&
    typeof payload === 'object' &&
    'path' in payload &&
    typeof payload.path === 'string'
      ? payload.path
      : '';
  try {
    await publishPrototype(pathname);
    return json({}, 200);
  } catch (error) {
    if (error instanceof PublishError) {
      return json({ error: error.message }, 400);
    }
    return json({ error: 'Could not publish this prototype.' }, 500);
  }
}

function json(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}
