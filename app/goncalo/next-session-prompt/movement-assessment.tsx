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
    <button
      type="button"
      aria-label="Pause"
      onClick={onClick}
      className="border-border-neutral-subtle absolute top-6 right-6 z-10 flex size-12 items-center justify-center rounded-full border bg-white"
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
    <div className="relative -mt-12 flex min-h-0 flex-1 flex-col overflow-hidden bg-[#2e2e2e]">
      <div className="pointer-events-none absolute -bottom-[180px] left-1/2 size-[401px] -translate-x-1/2 rounded-full bg-[#4a89e8]/40 blur-[90px]" />
      <div className="pointer-events-none absolute -right-[60px] -bottom-[60px] size-[231px] rounded-full bg-[#4a89e8]/50 blur-[70px]" />
      <div className="pointer-events-none absolute bottom-[63px] -left-[140px] h-[231px] w-[230px] rounded-full bg-[#e8574a]/40 blur-[70px]" />
      <PauseButton onClick={onPause} />
      <div className="relative flex flex-1 flex-col justify-center gap-8 px-6 pt-[72px] pb-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="relative h-[440px] shrink-0 overflow-hidden rounded-3xl bg-[#e6ecfb]"
        >
          <img
            src={sideLunge.src}
            alt=""
            className="size-full object-cover object-[58%_center]"
          />
          <span className="absolute top-4 left-4 rounded-lg bg-[#4a89e8] px-3 py-1 text-[18px] leading-[26px] font-semibold text-white">
            Strength
          </span>
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-white/0 to-white" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          className="flex flex-col gap-2 text-white"
        >
          <p className="text-[16px] leading-[22px]">Exercise 2 of 3</p>
          <h1 className="text-[46px] leading-[52px] font-semibold">
            Squat to overhead press
          </h1>
          <p className="text-[24px] leading-[30px]">3 reps</p>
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
    <div className="relative -mt-12 flex min-h-0 flex-1 flex-col overflow-hidden bg-[#e6ecfb]">
      <img
        src={sideLunge.src}
        alt=""
        className="absolute inset-x-0 top-0 h-[640px] w-full object-cover object-[58%_center]"
      />
      <div className="absolute inset-x-0 top-[560px] h-20 bg-gradient-to-b from-white/0 to-white" />
      <PauseButton onClick={onPause} />
      <div className="relative mt-auto flex flex-col items-center gap-6 px-4 py-12">
        <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-b from-[#0d0d0d]/0 to-[#0d0d0d]" />
        <div className="relative flex flex-col items-center gap-4 text-white">
          <p className="text-[24px] leading-[30px]">Reps</p>
          <div className="flex items-baseline gap-1">
            <motion.span
              key={reps}
              initial={{ scale: 1.25, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease }}
              className="text-[64px] leading-[70px] font-semibold"
            >
              {reps}
            </motion.span>
            <span className="text-[46px] leading-[52px] opacity-80">
              /{TOTAL_REPS}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
