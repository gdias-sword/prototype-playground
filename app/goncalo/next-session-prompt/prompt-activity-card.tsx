'use client';

import { Button } from '@/design/components/button';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { motion } from 'motion/react';
import type { PromptCopy } from './copy';

const ease = [0.22, 1, 0.36, 1] as const;

function Title({ title, highlight }: Pick<PromptCopy, 'title' | 'highlight'>) {
  if (!highlight) return title;
  const [before, after] = title.split(highlight);
  return (
    <>
      {before}
      <span className="from-foreground-gradient-default-start via-foreground-gradient-default-center to-foreground-gradient-default-end bg-linear-to-br bg-clip-text text-transparent">
        {highlight}
      </span>
      {after}
    </>
  );
}

export function ActivityCardPrompt({
  copy,
  image,
  onStart,
  onSkip,
}: {
  copy: PromptCopy;
  image: string;
  onStart: () => void;
  onSkip: () => void;
}) {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="from-background-gradient-default-start via-background-gradient-default-center to-background-gradient-default-end pointer-events-none absolute inset-x-0 -top-12 h-[420px] bg-linear-to-br mask-[linear-gradient(to_bottom,black,transparent)] opacity-70" />
      <div className="relative flex min-h-0 flex-1 flex-col justify-center px-4 pt-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease }}
          className="relative isolate flex h-[380px] max-h-full flex-col justify-end overflow-hidden rounded-2xl px-4 pt-4 pb-6 text-white shadow-[0_3px_6px_0_rgb(13_13_13/0.05)]"
        >
          <img
            src={image}
            alt=""
            className="absolute inset-0 -z-1 size-full object-cover"
          />
          <div className="absolute inset-0 -z-1 bg-linear-to-b from-transparent from-30% via-black/15 via-50% to-gray-950" />
          <div className="flex flex-col gap-1">
            <p className="text-title-small-strong tracking-normal">
              {copy.session}
            </p>
            <p className="text-body-large-subtle flex items-center gap-1 leading-[22px]">
              <IconTimerClock /> {copy.duration}
            </p>
          </div>
        </motion.div>
      </div>
      <div className="relative flex flex-col gap-2 px-6 pt-5 text-center">
        <h1 className="text-foreground-neutral-default text-[24px] leading-[30px] font-semibold">
          <Title title={copy.title} highlight={copy.highlight} />
        </h1>
        <p className="text-body-large-default text-foreground-neutral-faded">
          {copy.body}
        </p>
      </div>
      <div className="relative flex flex-col gap-2 px-4 pt-6 pb-6">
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
    </div>
  );
}
