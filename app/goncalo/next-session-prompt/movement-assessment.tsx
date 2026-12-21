'use client';

// Placeholder for the movement assessment demo. Two screens that match the real
// experience: the exercise intro, then the rep tracker. The video is a still.

import { motion } from 'motion/react';
import { useEffect } from 'react';
import { useState } from 'react';
import sideLunge from './assets/side-lunge.webp';

const ease = [0.22, 1, 0.36, 1] as const;
const TOTAL_REPS = 3;

function PauseButton({ onClick }: { onClick: () => void }) {
  return (
    // oxlint-disable-next-line sword/no-rebuilt-primitives -- white icon button, no matching variant
    <button
      type="button"
      aria-label="Pause"
      onClick={onClick}
      className="border-border-neutral-subtle bg-background-neutral-default absolute top-6 right-6 z-10 flex size-12 items-center justify-center rounded-full border"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <rect x="6.5" y="5" width="1.5" height="10" rx="0.75" fill="#1f222c" />
        <rect x="12" y="5" width="1.5" height="10" rx="0.75" fill="#1f222c" />
      </svg>
    </button>
  );
}

export function ExerciseIntro({
  onDone,
  onPause,
}: {
  onDone: () => void;
  onPause: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="bg-background-neutral-inverse relative -mt-12 flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="bg-background-brand-default/40 pointer-events-none absolute -bottom-45 left-1/2 size-100.25 -translate-x-1/2 rounded-full blur-[90px]" />
      <div className="bg-background-brand-default/50 pointer-events-none absolute -right-15 -bottom-15 size-57.75 rounded-full blur-[70px]" />
      <div className="bg-foreground-gradient-default-start/40 pointer-events-none absolute bottom-15.75 -left-35 h-57.75 w-57.5 rounded-full blur-[70px]" />
      <PauseButton onClick={onPause} />
      <div className="relative flex flex-1 flex-col justify-center gap-8 px-6 pt-18 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="bg-background-neutral-subtle relative h-110 shrink-0 overflow-hidden rounded-3xl"
        >
          <img
            src={sideLunge.src}
            alt=""
            className="size-full object-cover object-[58%_center]"
          />
          <span className="bg-background-brand-default text-title-small-strong text-foreground-neutral-inverse absolute top-4 left-4 rounded-lg px-3 py-1">
            Strength
          </span>
          <div className="from-background-neutral-default/0 to-background-neutral-default absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          className="text-foreground-neutral-inverse flex flex-col gap-2"
        >
          <p className="text-body-large-default">Exercise 2 of 3</p>
          <h1 className="text-display-large-strong">Squat to overhead press</h1>
          <p className="text-title-large-strong font-normal">3 reps</p>
        </motion.div>
      </div>
    </div>
  );
}

export function RepTracker({
  onDone,
  onPause,
}: {
  onDone: () => void;
  onPause: () => void;
}) {
  const [reps, setReps] = useState(0);

  useEffect(() => {
    const timer = setTimeout(
      () => (reps >= TOTAL_REPS ? onDone() : setReps(reps + 1)),
      reps >= TOTAL_REPS ? 1200 : 1800,
    );
    return () => clearTimeout(timer);
  }, [reps, onDone]);

  return (
    <div className="bg-background-neutral-subtle relative -mt-12 flex min-h-0 flex-1 flex-col overflow-hidden">
      <img
        src={sideLunge.src}
        alt=""
        className="absolute inset-x-0 top-0 h-160 w-full object-cover object-[58%_center]"
      />
      <div className="from-background-neutral-default/0 to-background-neutral-default absolute inset-x-0 top-140 h-20 bg-gradient-to-b" />
      <PauseButton onClick={onPause} />
      <div className="relative mt-auto flex flex-col items-center gap-6 px-4 py-12">
        <div className="from-background-neutral-inverse/0 to-background-neutral-inverse absolute inset-x-0 bottom-0 h-80 bg-gradient-to-b" />
        <div className="text-foreground-neutral-inverse relative flex flex-col items-center gap-4">
          <p className="text-title-large-strong font-normal">Reps</p>
          <div className="flex items-baseline gap-1">
            <motion.span
              key={reps}
              initial={{ scale: 1.25, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease }}
              // oxlint-disable-next-line sword/no-arbitrary-values -- the rep count is meant to be read from across the room
              className="text-[64px] leading-[70px] font-semibold"
            >
              {reps}
            </motion.span>
            <span className="text-display-large-strong font-normal opacity-80">
              /{TOTAL_REPS}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
