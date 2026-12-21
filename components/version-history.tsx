'use client';

import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { PersonAvatar } from '@/components/person-avatar';
import { cn } from '@/design/utils';
import type { Version } from '@/playground/versions';

const EASE = [0.22, 1, 0.36, 1] as const;

interface VersionHistoryProps {
  path: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VersionHistory({
  path,
  open,
  onOpenChange,
}: VersionHistoryProps) {
  const [versions, setVersions] = useState<Version[] | null>(null);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onOpenChange(false);
    }

    document.documentElement.dataset.history = 'open';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      delete document.documentElement.dataset.history;
    };
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [open, path]);

  async function load(signal: AbortSignal) {
    setError(null);
    try {
      const response = await fetch(
        `/api/versions?path=${encodeURIComponent(path)}`,
        { cache: 'no-store', signal },
      );
      const payload = (await response.json()) as {
        versions?: Version[];
        currentUrl?: string | null;
        error?: string;
      };
      if (!payload.versions) {
        setError(payload.error ?? 'Could not load versions.');
        return;
      }
      setVersions(payload.versions);
      setCurrentUrl(payload.currentUrl ?? null);
    } catch {
      if (!signal.aborted) setError('Could not load versions.');
    }
  }

  const currentSha = findCurrentSha(versions ?? [], currentUrl);

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          aria-label="Version history"
          data-prototype-chrome
          data-comment-ui
          initial={{ x: 'calc(100% + 1rem)' }}
          animate={{ x: 0 }}
          exit={{ x: 'calc(100% + 1rem)' }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE }}
          className="bg-background-neutral-default border-border-neutral-subtle fixed top-4 right-4 bottom-20 z-[10001] flex w-70 flex-col rounded-3xl border shadow-[0_1px_2px_color-mix(in_oklab,var(--color-background-overlay-default)_4%,transparent),0_16px_48px_color-mix(in_oklab,var(--color-background-overlay-default)_10%,transparent)] md:bottom-4"
        >
          <header className="flex items-center justify-between gap-2 py-4 pr-4 pl-5">
            <h2 className="text-body-large-strong text-foreground-neutral-default">
              Version history
            </h2>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close version history"
              className="text-foreground-neutral-faded hover:bg-background-neutral-subtle hover:text-foreground-neutral-default flex size-8 cursor-pointer items-center justify-center rounded-lg transition-colors"
            >
              <X className="size-4" />
            </button>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
            {error || !versions?.length ? (
              <p className="text-body-medium-default text-foreground-neutral-faded px-2 py-2">
                {error ?? (versions ? 'No versions yet.' : 'Loading…')}
              </p>
            ) : (
              <ol className="before:bg-border-neutral-subtle relative flex flex-col gap-1 before:absolute before:inset-y-4 before:left-3 before:w-px">
                {versions.map((version) => (
                  <VersionItem
                    key={version.sha}
                    version={version}
                    path={path}
                    isCurrent={version.sha === currentSha}
                  />
                ))}
              </ol>
            )}
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

interface VersionItemProps {
  version: Version;
  path: string;
  isCurrent: boolean;
}

function VersionItem({ version, path, isCurrent }: VersionItemProps) {
  const content = (
    <>
      <time
        dateTime={version.createdAt}
        className={cn(
          'text-body-medium-strong',
          version.isExpired && !isCurrent
            ? 'text-foreground-neutral-faded'
            : 'text-foreground-neutral-default',
        )}
      >
        {formatVersionTime(version.createdAt)}
      </time>
      {version.author ? (
        <span className="text-body-medium-default text-foreground-neutral-faded flex items-center gap-2">
          <PersonAvatar name={version.author} className="size-6" />
          <span className="truncate">{version.author}</span>
        </span>
      ) : null}
    </>
  );

  return (
    <li ref={isCurrent ? scrollIntoView : undefined} className="relative pl-7">
      <span
        aria-hidden
        className={cn(
          'ring-background-neutral-default absolute top-4 left-3 size-2 -translate-x-1/2 rounded-full ring-4',
          isCurrent
            ? 'bg-background-neutral-inverse'
            : 'bg-background-neutral-strong',
        )}
      />
      {isCurrent || version.isExpired ? (
        <div
          aria-current={isCurrent || undefined}
          title={isCurrent ? undefined : 'This version is no longer available'}
          className={cn(
            'flex flex-col gap-1 rounded-xl px-3 py-2',
            isCurrent && 'bg-background-neutral-subtle',
          )}
        >
          {content}
        </div>
      ) : (
        <a
          href={new URL(path, version.url).href}
          onClick={(event) => {
            event.currentTarget.search = window.location.search;
          }}
          className="hover:bg-background-neutral-subtle flex flex-col gap-1 rounded-xl px-3 py-2 transition-colors"
        >
          {content}
        </a>
      )}
    </li>
  );
}

function scrollIntoView(item: HTMLLIElement | null) {
  item?.scrollIntoView({ block: 'nearest' });
}

function findCurrentSha(versions: Version[], currentUrl: string | null) {
  if (!currentUrl) return null;
  return (versions.find(({ url }) => url === currentUrl) ?? versions[0])?.sha;
}

function formatVersionTime(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(iso));
}
