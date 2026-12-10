'use client';

import back from '@/design/assets/conditions/back.webp';
import mesh from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import {
  EASE,
  GradientText,
  Label,
  PainRow,
  RESULTS,
  ResultsScreen,
  Take,
} from './parts';

const card =
  'border-border-neutral-subtle bg-background-neutral-default rounded-3xl border';

/** A: today and the goal as two linked cards, the PM's left → right made vertical. */
export function VariantA() {
  return (
    <ResultsScreen>
      <div className="flex flex-col">
        <div className={`${card} flex flex-col gap-6 p-5`}>
          <div className="flex items-center gap-4">
            <img
              alt=""
              src={back.src}
              className="size-16 shrink-0 rounded-2xl object-cover"
            />
            <div className="flex flex-col">
              <Label>Today</Label>
              <span className="text-title-small-strong">{RESULTS.area}</span>
              <span className="text-body-medium-default text-foreground-neutral-faded tracking-[0.2px]">
                Since {RESULTS.since}
              </span>
            </div>
          </div>
          <PainRow />
        </div>
        <div className="relative z-10 -my-3 flex justify-center">
          <span className="border-border-neutral-subtle bg-background-neutral-default flex size-10 items-center justify-center rounded-full border">
            <ArrowDown className="size-5" strokeWidth={1.75} />
          </span>
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-[#f3f6fd] p-5 pt-7">
          <img
            alt=""
            src={mesh.src}
            className="pointer-events-none absolute -right-24 -bottom-32 w-[420px] max-w-none opacity-80"
          />
          <div className="relative flex flex-col gap-1">
            <Label>Your goal</Label>
            <span className="font-serif text-[28px] leading-9 tracking-[-0.4px]">
              {RESULTS.goal}
            </span>
          </div>
        </div>
      </div>
      <Take />
    </ResultsScreen>
  );
}

/** B: the goal is the hero, the starting point sits on a frosted panel inside it. */
export function VariantB() {
  return (
    <ResultsScreen>
      <div className="relative flex min-h-[380px] flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-[#f3f6fd] p-3">
        <img
          alt=""
          src={mesh.src}
          className="pointer-events-none absolute -top-40 -right-40 w-[640px] max-w-none"
        />
        <div className="relative flex flex-col gap-1 p-3">
          <Label className="text-foreground-neutral-subtle">Your goal</Label>
          <span className="font-serif text-[40px] leading-[48px] tracking-[-0.6px]">
            {RESULTS.goal}
          </span>
        </div>
        <div className="relative flex flex-col gap-5 rounded-2xl bg-white/75 p-4 backdrop-blur-xl">
          <PainRow />
          <div className="border-border-neutral-subtle grid grid-cols-2 gap-4 border-t pt-4">
            <div className="flex flex-col">
              <Label>Focus area</Label>
              <span className="text-body-large-strong">{RESULTS.area}</span>
            </div>
            <div className="flex flex-col">
              <Label>Since injury</Label>
              <span className="text-body-large-strong">{RESULTS.since}</span>
            </div>
          </div>
        </div>
      </div>
      <Take />
    </ResultsScreen>
  );
}

function Body() {
  return (
    <svg viewBox="0 0 120 260" className="h-[220px] w-auto" aria-hidden>
      <g fill="var(--color-blue-100)">
        <circle cx="60" cy="22" r="16" />
        <rect x="36" y="44" width="48" height="96" rx="20" />
        <rect x="18" y="50" width="14" height="88" rx="7" />
        <rect x="88" y="50" width="14" height="88" rx="7" />
        <rect x="38" y="126" width="19" height="126" rx="9.5" />
        <rect x="63" y="126" width="19" height="126" rx="9.5" />
      </g>
      <motion.circle
        cx="60"
        cy="116"
        r="10"
        fill="var(--color-red-500)"
        initial={{ opacity: 0.5, scale: 1 }}
        animate={{ opacity: 0, scale: 2.6 }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        style={{ transformOrigin: '60px 116px' }}
      />
      <circle
        cx="60"
        cy="116"
        r="6"
        fill="var(--color-red-500)"
        stroke="white"
        strokeWidth="2"
      />
    </svg>
  );
}

/** C: a body map keeps the PM's figure, cleaned up, with the facts beside it. */
export function VariantC() {
  return (
    <ResultsScreen>
      <div className={`${card} flex flex-col overflow-hidden`}>
        <div className="flex items-center gap-6 p-5">
          <div className="bg-background-neutral-faded flex shrink-0 items-center justify-center rounded-2xl px-5 py-4">
            <Body />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-5">
            <div className="flex flex-col">
              <Label>Focus area</Label>
              <span className="text-title-small-strong">{RESULTS.area}</span>
            </div>
            <div className="flex flex-col">
              <Label>Since injury</Label>
              <span className="text-body-large-strong">{RESULTS.since}</span>
            </div>
            <PainRow />
          </div>
        </div>
        <div className="border-border-neutral-subtle bg-background-neutral-faded flex items-baseline justify-between gap-4 border-t px-5 py-4">
          <Label>Your goal</Label>
          <span className="text-title-small-strong">
            <GradientText>{RESULTS.goal}</GradientText>
          </span>
        </div>
      </div>
      <Take />
    </ResultsScreen>
  );
}

const PHASES = ['Calm the pain', 'Build strength', RESULTS.goal];

/** D: one path from today's pain to the goal, the PM's "where you're going" made literal. */
export function VariantD() {
  return (
    <ResultsScreen>
      <div className={`${card} flex flex-col gap-6 p-5`}>
        <div className="flex items-center gap-2">
          <IconTimerClock className="text-foreground-neutral-faded shrink-0" />
          <Label>
            {RESULTS.area} · since {RESULTS.since}
          </Label>
        </div>
        <div className="relative aspect-[2/1] w-full">
          <svg
            viewBox="0 0 320 160"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
            aria-hidden
          >
            <defs>
              <linearGradient id="path-gradient" x1="0" x2="1">
                <stop offset="0%" stopColor="var(--color-red-500)" />
                <stop offset="50%" stopColor="var(--color-blue-500)" />
                <stop offset="100%" stopColor="var(--color-teal-400)" />
              </linearGradient>
            </defs>
            {[40, 80, 120].map((y) => (
              <line
                key={y}
                x1="0"
                x2="320"
                y1={y}
                y2={y}
                stroke="var(--color-gray-200)"
                strokeDasharray="2 4"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <motion.path
              d="M12 36 C 90 36, 130 104, 200 116 S 280 132 308 132"
              fill="none"
              stroke="url(#path-gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.9, duration: 1.4, ease: EASE }}
            />
          </svg>
          <div
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{
              left: `${(12 / 320) * 100}%`,
              top: `${(36 / 160) * 100}%`,
            }}
          >
            <span className="size-3.5 rounded-full border-2 border-white bg-[var(--color-red-500)] shadow-sm" />
          </div>
          <span
            className="text-body-small-strong absolute -translate-y-[calc(100%+14px)] rounded-full bg-[var(--color-red-500)] px-2.5 py-1 text-white"
            style={{ left: 0, top: `${(36 / 160) * 100}%` }}
          >
            You · {RESULTS.pain}/10
          </span>
          <motion.span
            className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[var(--color-teal-400)] shadow-sm"
            style={{
              left: `${(308 / 320) * 100}%`,
              top: `${(132 / 160) * 100}%`,
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.1, duration: 0.4, ease: EASE }}
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {PHASES.map((phase, index) => (
            <div key={phase} className="flex flex-col gap-1">
              <Label className="text-body-small-default">
                Phase {index + 1}
              </Label>
              <span className="text-body-medium-strong tracking-[0.2px]">
                {phase}
              </span>
            </div>
          ))}
        </div>
      </div>
      <Take />
    </ResultsScreen>
  );
}

/** E: the previous minimal list, kept for comparison. */
export function VariantE() {
  return (
    <ResultsScreen>
      <dl className="divide-border-neutral-subtle border-border-neutral-subtle flex flex-col divide-y rounded-2xl border px-4">
        <div className="py-4">
          <PainRow />
        </div>
        {[
          ['Where it hurts', RESULTS.area],
          ['Started', RESULTS.since],
          ['Your goal', RESULTS.goal],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex items-baseline justify-between gap-4 py-4"
          >
            <dt>
              <Label>{label}</Label>
            </dt>
            <dd className="text-body-medium-strong tracking-[0.2px]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <Take />
    </ResultsScreen>
  );
}
