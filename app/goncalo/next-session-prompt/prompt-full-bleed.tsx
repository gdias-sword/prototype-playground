'use client';

import { Button } from '@/design/components/button';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { motion } from 'motion/react';
import sideLunge from './assets/side-lunge.webp';
import type { PromptCopy } from './copy';

const ease = [0.22, 1, 0.36, 1] as const;

export function FullBleedPrompt({
  copy,
  onStart,
  onSkip,
}: {
  copy: PromptCopy;
  onStart: () => void;
  onSkip: () => void;
}) {
  const [before, after] = copy.highlight
    ? copy.title.split(copy.highlight)
    : [copy.title];

  return (
    <div className="relative -mt-12 flex min-h-0 flex-1 flex-col pb-6">
      <div className="relative isolate flex min-h-0 basis-[52%] flex-none flex-col justify-end overflow-hidden rounded-b-3xl px-5 pb-6 text-white">
        <motion.img
          src={sideLunge.src}
          alt=""
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease }}
          className="absolute inset-0 -z-1 size-full object-cover object-[58%_center]"
        />
        <div className="absolute inset-x-0 top-0 -z-1 h-24 bg-linear-to-b from-white/60 to-transparent" />
        <div className="absolute inset-0 -z-1 bg-linear-to-b from-transparent from-50% to-black" />
        <div className="flex flex-col gap-1">
          <p className="text-title-small-strong">Session 2</p>
          <p className="text-body-large-subtle flex items-center gap-1">
            <IconTimerClock /> 15 min
          </p>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease }}
        className="flex min-h-0 flex-1 flex-col gap-5 px-5 text-center"
      >
        <div className="flex flex-1 flex-col justify-center gap-2">
          <h1 className="text-title-large-strong text-foreground-neutral-default">
            {before}
            {copy.highlight && (
              <span className="text-foreground-brand-default">
                {copy.highlight}
              </span>
            )}
            {after}
          </h1>
          <p className="text-body-large-subtle text-foreground-neutral-faded">
            {copy.body}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <Button size="large" className="w-full" onClick={onStart}>
            {copy.primaryAction}
          </Button>
          <Button
            variant="link"
            size="large"
            className="w-full hover:no-underline"
            onClick={onSkip}
          >
            {copy.secondaryAction}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
