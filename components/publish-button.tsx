'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

const EASE = [0.4, 0.8, 0, 1] as const;

type Status =
  { phase: 'idle' | 'publishing' } | { phase: 'done'; message: string };

interface PublishButtonProps {
  path: string;
  onActiveChange: (active: boolean) => void;
}

export function PublishButton({ path, onActiveChange }: PublishButtonProps) {
  const [status, setStatus] = useState<Status>({ phase: 'idle' });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    onActiveChange(status.phase !== 'idle');
    if (status.phase !== 'done') return;
    const timer = window.setTimeout(
      () => setStatus({ phase: 'idle' }),
      status.message === 'Published' ? 1600 : 4000,
    );
    return () => window.clearTimeout(timer);
  }, [onActiveChange, status]);

  async function handleClick() {
    setStatus({ phase: 'publishing' });
    try {
      const response = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ path }),
      });
      const payload = (await response.json()) as { error?: string };
      setStatus({
        phase: 'done',
        message: payload.error ?? 'Published',
      });
    } catch {
      setStatus({
        phase: 'done',
        message: 'Could not publish this prototype.',
      });
    }
  }

  const label =
    status.phase === 'done'
      ? status.message
      : status.phase === 'publishing'
        ? 'Publishing…'
        : 'Publish';

  return (
    // oxlint-disable-next-line sword/no-rebuilt-primitives -- compact dark toolbar button, no matching variant
    <button
      type="button"
      className="text-body-medium-strong bg-background-neutral-inverse text-foreground-neutral-inverse hover:bg-background-neutral-inverse/90 flex h-9 max-w-72 cursor-pointer items-center rounded-xl px-3 transition-colors disabled:cursor-default"
      title={label}
      aria-busy={status.phase === 'publishing'}
      disabled={status.phase === 'publishing'}
      onClick={() => void handleClick()}
    >
      <span
        className="inline-grid h-5 min-w-0 overflow-hidden"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          <motion.span
            key={label}
            initial={reduceMotion ? { opacity: 1 } : { y: '100%' }}
            animate={{ y: '0%', opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: '-100%' }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: EASE }}
            className="col-start-1 row-start-1 truncate"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
