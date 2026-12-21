'use client';

import { EASE } from '@/design/blueprints/enrollment/shell';
import type { IconComponent } from '@/design/icons/types';
import { motion } from 'motion/react';

export interface Condition {
  area: string;
  photo: string | { src: string };
  /** The answer to "When did it start?", as an option id. */
  when?: string;
  /** The same answer in words, e.g. "1 to 3 months". */
  duration?: string;
  durationLabel: string;
  isSurgery: boolean;
  pain?: number;
  painWord: string;
  /** What bothers them, hardest first. */
  struggles: {
    label: string;
    icon?: IconComponent;
    score: number;
    word: string;
  }[];
}

export interface Take {
  headline: string;
  first: string;
  then: string;
}

export interface ResultsProps {
  condition: Condition;
  take: Take;
}

// Months since it started, on a 5-month scale. Windows follow the usual acute,
// subacute and chronic stages of back pain. To be reviewed by clinical.
const SPANS: Record<string, [number, number]> = {
  lt2: [0, 0.5],
  '2to4': [0.5, 1],
  '1to3': [1, 3],
  gt3: [3, 5],
  lt6w: [0, 1.4],
  '6wto3m': [1.4, 3],
  '3to12m': [3, 4.2],
  gt1y: [4.2, 5],
};

const STAGES = [
  { label: 'Early', note: 'Up to 6 weeks', start: 0, end: 1.4 },
  { label: 'Recovering', note: '6 weeks to 3 months', start: 1.4, end: 3 },
  {
    label: 'Long-lasting',
    surgeryLabel: 'Rebuilding',
    note: 'After 3 months',
    start: 3,
    end: 5,
  },
];

// On both scales the marker shows the value they gave us, and the words on the
// right say what it means.

/** The tag that points at their answer on a scale. */
function Marker({
  at,
  value,
}: {
  /** Position along the scale, in percent. */
  at: number;
  value: string;
}) {
  // About half the tag's width, to keep it inside the scale at either end.
  const halfWidth = 12 + value.length * 3.1;
  const within = (inset: number) =>
    `clamp(${inset}px, ${at}%, calc(100% - ${inset}px))`;
  return (
    <motion.div
      className="relative h-9"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.5, ease: EASE }}
    >
      <span
        className="bg-background-brand-default text-foreground-neutral-inverse text-body-small-strong absolute top-0 -translate-x-1/2 rounded-full px-3 py-1 whitespace-nowrap tabular-nums"
        style={{ left: within(halfWidth) }}
      >
        {value}
      </span>
      <span
        aria-hidden
        className="bg-background-brand-default absolute top-5 size-2 -translate-x-1/2 rotate-45 rounded-xs"
        style={{ left: within(14) }}
      />
    </motion.div>
  );
}

interface StagesProps {
  when: string;
  label: string;
  duration: string;
  isSurgery: boolean;
}

/** How far along they are, filled from the start up to the marker. */
export function Stages({
  when,
  label: title,
  duration,
  isSurgery,
}: StagesProps) {
  const [from, to] = SPANS[when];
  // They picked a range, so the marker sits in the middle of it.
  const now = (from + to) / 2;
  const current = STAGES.find(({ end }) => now < end)!;
  const nameOf = (stage: (typeof STAGES)[number]) =>
    (isSurgery && stage.surgeryLabel) || stage.label;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-body-medium-strong">{title}</h3>
        <span className="text-body-medium-strong shrink-0">
          {nameOf(current)}
        </span>
      </div>
      <div className="flex flex-col">
        <Marker at={now * 20} value={duration} />
        <ol className="flex gap-1">
          {STAGES.map((stage, index) => {
            const { label, note, start, end } = stage;
            const isCurrent = stage === current;
            const filled = Math.min(
              Math.max((now - start) / (end - start), 0),
              1,
            );
            return (
              <li
                key={label}
                aria-current={isCurrent ? 'step' : undefined}
                className="flex min-w-0 flex-col gap-2.5"
                style={{ flex: end - start }}
              >
                <span
                  aria-hidden
                  className="bg-background-neutral-subtle h-2 overflow-hidden rounded-full"
                >
                  <motion.span
                    className="bg-background-brand-default block h-full rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: `${filled * 100}%` }}
                    transition={{
                      delay: 0.8 + index * 0.25,
                      duration: 0.5,
                      ease: EASE,
                    }}
                  />
                </span>
                <span className="flex flex-col pr-1">
                  <span
                    className={
                      isCurrent
                        ? 'text-body-small-strong'
                        : 'text-body-small-subtle text-foreground-neutral-faded'
                    }
                  >
                    {nameOf(stage)}
                  </span>
                  <span className="text-body-small-default text-foreground-neutral-faded">
                    {note}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

// Steps rather than a track with a thumb, so it doesn't look draggable.
export function PainLevel({ score, word }: { score: number; word: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-body-medium-strong">Pain level</h3>
        <span className="text-body-medium-strong">{word}</span>
      </div>
      <div className="flex flex-col">
        <Marker at={score * 10} value={`${score}/10`} />
        <div
          role="meter"
          aria-label="Pain level"
          aria-valuemin={0}
          aria-valuemax={10}
          aria-valuenow={score}
          aria-valuetext={`${score} out of 10, ${word}`}
          className="flex gap-1"
        >
          {Array.from({ length: 10 }, (_, index) => (
            <span
              key={index}
              className="bg-background-neutral-subtle relative h-2 flex-1 overflow-hidden rounded-full"
            >
              <motion.span
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: stepColor(index) }}
                initial={{ opacity: 0 }}
                animate={{ opacity: index < score ? 1 : 0 }}
                transition={{ delay: 0.9 + index * 0.06, duration: 0.4 }}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Blue through lilac to red, along the ten steps. */
function stepColor(index: number) {
  const at = (index / 9) * 200;
  return at <= 100
    ? `color-mix(in oklch, var(--color-lilac-400) ${at}%, var(--color-blue-500))`
    : `color-mix(in oklch, var(--color-red-500) ${at - 100}%, var(--color-lilac-400))`;
}
