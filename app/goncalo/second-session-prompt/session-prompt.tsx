'use client';

// Propose a 2nd session — A · Session card.
// The session is the hero: what it is, how long, two clear choices.

import { Button } from '@/design/components/button';
import { motion } from 'motion/react';
import sessionPhoto from './assets/session-card.webp';

const ease = [0.22, 1, 0.36, 1] as const;
const member = { name: 'Mary' };

export function SessionPrompt({
  onStart,
  onSkip,
}: {
  onStart: () => void;
  onSkip: () => void;
}) {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="from-background-brand-faded/80 to-background-neutral-default pointer-events-none absolute inset-x-0 -top-12 h-[420px] bg-gradient-to-b" />
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease }}
        className="relative mx-3 min-h-0 flex-1 overflow-hidden rounded-3xl"
      >
        <img
          src={sessionPhoto.src}
          alt=""
          className="absolute inset-0 size-full object-cover object-[40%_center]"
        />
        <span className="text-body-medium-default text-foreground-neutral-default absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 backdrop-blur-md">
          <span className="font-semibold">Session 2</span>
          <span className="text-foreground-neutral-faded">·</span>
          <span>About 15 min</span>
        </span>
      </motion.div>
      <div className="relative flex flex-col gap-2 px-6 pt-5 text-center">
        <h1 className="text-foreground-neutral-default text-[24px] leading-[30px] font-semibold">
          Want to{' '}
          <span className="text-foreground-brand-default">keep going</span>,{' '}
          {member.name}?
        </h1>
        <p className="text-body-medium-default text-foreground-neutral-faded">
          Your next session is ready. Do it now while you’re warmed up, or save
          it for tomorrow.
        </p>
      </div>
      <div className="relative flex flex-col gap-1 px-4 pt-6 pb-6">
        <Button size="large" className="w-full" onClick={onStart}>
          Start session
        </Button>
        <Button
          variant="link"
          size="large"
          className="w-full hover:no-underline"
          onClick={onSkip}
        >
          Not now
        </Button>
      </div>
    </div>
  );
}
