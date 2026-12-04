import { createHash } from 'node:crypto';

import {
  emptyCommentFile,
  parseCommentFile,
  type CommentFile,
  type MutationResult,
} from '@/playground/comment-model';
import { prototypeRef } from '@/playground/prototypes';
import { redis } from '@/playground/redis';

export function hashCommentToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export function isCommentToken(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      value,
    )
  );
}

export function prototypeKey(pathname: string): string | null {
  const ref = prototypeRef(pathname);
  return ref && `comments:${ref.username}:${ref.slug}`;
}

export async function readComments(key: string): Promise<CommentFile> {
  return parse(await load(key));
}

export async function updateComments(
  key: string,
  mutate: (file: CommentFile) => MutationResult,
): Promise<MutationResult> {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const raw = await load(key);
    const file = parse(raw);
    const result = mutate(file);
    if (!result.ok || result.file.version === file.version) {
      return result;
    }
    if (await compareAndSet(key, raw, JSON.stringify(result.file))) {
      return result;
    }
  }
  return {
    ok: false,
    status: 409,
    error: 'Could not save the comment. Try again.',
  };
}

function load(key: string): Promise<string | null> {
  return redis!.get<string>(key);
}

function parse(raw: string | null): CommentFile {
  return raw
    ? parseCommentFile(JSON.parse(raw) as unknown)
    : emptyCommentFile();
}

const compareAndSetScript = `
local current = redis.call('GET', KEYS[1])
if (current or '') ~= ARGV[1] then return 0 end
redis.call('SET', KEYS[1], ARGV[2])
return 1
`;

async function compareAndSet(
  key: string,
  previous: string | null,
  next: string,
): Promise<boolean> {
  const written = await redis!.eval<string[], number>(
    compareAndSetScript,
    [key],
    [previous ?? '', next],
  );
  return written === 1;
}
