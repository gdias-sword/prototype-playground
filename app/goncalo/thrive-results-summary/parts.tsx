'use client';

import { EASE } from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

/** A piece of the written summary. Facts stand out and carry a small visual. */
export interface StoryPart {
  text: string;
  fact?: 'area' | 'time' | 'pain' | 'activity';
  icon?: LucideIcon;
}

export interface Condition {
  area: string;
  photo: string | { src: string };
  /** The answer to "When did it start?", as an option id. */
  when?: string;
  /** The same answer in words, e.g. "1 to 3 months ago". */
  started?: string;
  isSurgery: boolean;
  pain?: number;
  painWord: string;
  /** What bothers them, hardest first. */
  struggles: {
    label: string;
    icon?: LucideIcon;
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
  story: StoryPart[][];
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

function isCurrentStage(when: string, stage: (typeof STAGES)[number]) {
  const [from, to] = SPANS[when];
  const middle = (from + to) / 2;
  return middle >= stage.start && middle < stage.end;
}

/** The name of the stage they're in, e.g. "Recovering". */
export function stageFor(when: string, isSurgery: boolean) {
  const stage = STAGES.find((stage) => isCurrentStage(when, stage))!;
  return (isSurgery && stage.surgeryLabel) || stage.label;
}

/** The three stages as plain steps, with theirs filled in. */
export function StageSteps({ when }: { when: string }) {
  return (
    <span aria-hidden className="flex gap-1">
      {STAGES.map((stage) => (
        <span
          key={stage.label}
          className={cn(
            'h-2 flex-1 rounded-full',
            isCurrentStage(when, stage)
              ? 'bg-background-brand-default'
              : 'bg-(--color-blue-100)',
          )}
        />
      ))}
    </span>
  );
}

export function Stages({
  when,
  isSurgery,
}: {
  when: string;
  isSurgery: boolean;
}) {
  const [from, to] = SPANS[when];
  const middle = (from + to) / 2;
  return (
    <div className="flex flex-col">
      <motion.div
        aria-hidden
        className="relative h-9"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5, ease: EASE }}
      >
        <span
          className="bg-background-brand-default text-foreground-neutral-inverse text-body-small-strong absolute top-0 -translate-x-1/2 rounded-full px-3 py-1 whitespace-nowrap"
          style={{ left: `clamp(42px, ${middle * 20}%, calc(100% - 42px))` }}
        >
          You’re here
        </span>
        <span
          className="bg-background-brand-default absolute top-5 size-2 -translate-x-1/2 rotate-45 rounded-[2px]"
          style={{ left: `clamp(20px, ${middle * 20}%, calc(100% - 20px))` }}
        />
      </motion.div>
      <ol className="flex gap-1">
        {STAGES.map(({ label, surgeryLabel, note, start, end }) => {
          const isCurrent = middle >= start && middle < end;
          // The part of this stage their answer covers, which may be none.
          const left = Math.max(from, start);
          const width = Math.max(Math.min(to, end) - left, 0);
          const share = 100 / (end - start);
          return (
            <li
              key={label}
              aria-current={isCurrent ? 'step' : undefined}
              className="flex min-w-0 flex-col gap-2.5"
              style={{ flex: end - start }}
            >
              <span
                aria-hidden
                className="relative h-2 overflow-hidden rounded-full bg-(--color-blue-100)"
              >
                {width > 0 && (
                  <motion.span
                    className="bg-background-brand-default absolute inset-y-0 origin-left rounded-full"
                    style={{
                      left: `${(left - start) * share}%`,
                      width: `${width * share}%`,
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.8, ease: EASE }}
                  />
                )}
              </span>
              <span className="flex flex-col pr-1">
                <span
                  className={cn(
                    isCurrent
                      ? 'text-body-small-strong'
                      : 'text-body-small-subtle text-foreground-neutral-faded',
                  )}
                >
                  {(isSurgery && surgeryLabel) || label}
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
  );
}

// Steps rather than a track with a thumb, so it doesn't look draggable.
export function PainLevel({ score, word }: { score: number; word: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-body-medium-strong">Pain level</h3>
        <span className="text-body-medium-default text-foreground-neutral-faded tabular-nums">
          <span className="text-body-medium-strong text-foreground-neutral-default">
            {word}
          </span>{' '}
          · {score}/10
        </span>
      </div>
      <PainSteps score={score} />
    </div>
  );
}

export function PainSteps({ score }: { score: number }) {
  return (
    <div
      role="meter"
      aria-label="Pain level"
      aria-valuemin={0}
      aria-valuemax={10}
      aria-valuenow={score}
    >
      <ScoreSteps score={score} colorAt={stepColor} />
    </div>
  );
}

/** Ten steps, filled up to the score. Brand blue unless given a colour. */
export function ScoreSteps({
  score,
  colorAt = () => 'var(--color-background-brand-default)',
}: {
  score: number;
  colorAt?: (index: number) => string;
}) {
  return (
    <span aria-hidden className="flex gap-1">
      {Array.from({ length: 10 }, (_, index) => (
        <span
          key={index}
          className="relative h-2 flex-1 overflow-hidden rounded-full bg-(--color-gray-200)"
        >
          <motion.span
            className="absolute inset-0 rounded-full"
            style={{ backgroundColor: colorAt(index) }}
            initial={{ opacity: 0 }}
            animate={{ opacity: index < score ? 1 : 0 }}
            transition={{ delay: 0.9 + index * 0.06, duration: 0.4 }}
          />
        </span>
      ))}
    </span>
  );
}

/** The same ten steps, bent into an arch around the score. */
export function PainGauge({ score, word }: { score: number; word: string }) {
  return (
    <div
      role="meter"
      aria-label="Pain level"
      aria-valuemin={0}
      aria-valuemax={10}
      aria-valuenow={score}
      aria-valuetext={`${score} out of 10, ${word}`}
      className="relative w-full max-w-50"
    >
      <svg
        viewBox="0 0 200 112"
        fill="none"
        strokeWidth={9}
        strokeLinecap="round"
      >
        {Array.from({ length: 10 }, (_, index) => {
          const path = arc(index * 18 + 4.5, index * 18 + 13.5);
          return (
            <g key={index}>
              <path d={path} stroke="var(--color-gray-200)" />
              <motion.path
                d={path}
                style={{ stroke: stepColor(index) }}
                initial={{ opacity: 0 }}
                animate={{ opacity: index < score ? 1 : 0 }}
                transition={{ delay: 0.9 + index * 0.06, duration: 0.4 }}
              />
            </g>
          );
        })}
      </svg>
      <div className="-mt-[34%] flex flex-col items-center">
        <span className="font-serif text-[40px] leading-11 tracking-[-1px] tabular-nums">
          {score}
          <span className="text-body-medium-default text-foreground-neutral-faded font-sans tracking-normal">
            /10
          </span>
        </span>
        <span className="text-body-medium-strong">{word}</span>
        <span className="text-body-small-default text-foreground-neutral-faded">
          Pain level
        </span>
      </div>
    </div>
  );
}

/** An arc between two angles, in degrees from the left end of the arch. */
function arc(from: number, to: number) {
  const at = (degrees: number) => {
    const radians = ((180 - degrees) * Math.PI) / 180;
    // Rounded, so the server and the browser write the same path.
    return `${(100 + 90 * Math.cos(radians)).toFixed(2)} ${(102 - 90 * Math.sin(radians)).toFixed(2)}`;
  };
  return `M${at(from)}A90 90 0 0 1 ${at(to)}`;
}

/** Blue through lilac to red, along the ten steps. */
export function stepColor(index: number) {
  const at = (index / 9) * 200;
  return at <= 100
    ? `color-mix(in oklch, var(--color-lilac-400) ${at}%, var(--color-blue-500))`
    : `color-mix(in oklch, var(--color-red-500) ${at - 100}%, var(--color-lilac-400))`;
}
