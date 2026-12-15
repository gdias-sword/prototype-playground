'use client';

import { VariantSwitcher } from '@/components/variant-switcher';
import gradient from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import therapist from '@/design/assets/specialists/julie-scott.webp';
import {
  assetSrc,
  Container,
  EASE,
  SubHeader,
} from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface Condition {
  area: string;
  photo: string | { src: string };
  /** The answer to "When did it start?", as an option id. */
  when?: string;
  isSurgery: boolean;
  pain?: number;
  painWord: string;
  /** What bothers them, hardest first. */
  struggles: { label: string; score: number; word: string }[];
}

interface ResultsProps {
  condition: Condition;
  take: string;
  goal: string;
  goalIcon: LucideIcon;
}

// A: one path, from where they are, through our take, to the goal.
// B: today only, with room to show how much each activity bothers them.
export function Results({ condition, take, goal, goalIcon }: ResultsProps) {
  return (
    <VariantSwitcher
      className="bottom-28 lg:bottom-8 lg:left-8 lg:translate-x-0"
      variants={[
        { id: 'A', label: 'Today to goal' },
        { id: 'B', label: 'Today only' },
      ]}
    >
      {(variant) => (
        <Container
          key={variant}
          className="gap-6 pt-6 lg:gap-8 lg:pt-8"
          header={
            <div className="flex flex-col gap-3">
              <p className="text-body-medium-subtle">Your results</p>
              <SubHeader
                title={
                  variant === 'A'
                    ? 'Here’s where you are, and where you’re going'
                    : 'Here’s where you are today'
                }
              />
            </div>
          }
        >
          {variant === 'A' ? (
            <Path
              condition={condition}
              take={take}
              goal={goal}
              goalIcon={goalIcon}
            />
          ) : (
            <ConditionCard {...condition} isDetailed />
          )}
        </Container>
      )}
    </VariantSwitcher>
  );
}

function Path({ condition, take, goal, goalIcon: GoalIcon }: ResultsProps) {
  return (
    <div className="flex flex-col">
      <div className="relative flex flex-col">
        <span
          aria-hidden
          className="absolute top-10 -left-14 z-10 size-4 -translate-x-1/2 rounded-full bg-(--color-gray-300) max-lg:hidden"
        />
        <motion.span
          aria-hidden
          className="absolute top-16 -bottom-3 -left-14 w-0.5 origin-top -translate-x-1/2 rounded-full bg-linear-to-b from-(--color-gray-300) to-(--color-blue-400) max-lg:hidden"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.8, duration: 1.4, ease: EASE }}
        />

        <ConditionCard {...condition} />

        <section className="flex items-start gap-4 px-5 py-8 lg:px-6 lg:py-10">
          <img
            alt=""
            src={therapist.src}
            className="bg-background-brand-faded size-12 shrink-0 rounded-full object-cover"
          />
          <div className="flex flex-col gap-1">
            <h2 className="text-body-medium-strong">Our take</h2>
            <p className="text-body-large-default text-foreground-neutral-subtle">
              {take}
            </p>
          </div>
        </section>
      </div>

      <section className="relative">
        <motion.span
          aria-hidden
          className="bg-background-neutral-default text-foreground-brand-default absolute top-5 -left-20 z-10 flex size-12 items-center justify-center rounded-full shadow-[0_2px_12px_rgba(31,34,44,0.1)] max-lg:hidden"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.7, duration: 0.5, ease: EASE }}
        >
          <GoalIcon className="size-6" strokeWidth={1.5} />
        </motion.span>
        <div className="bg-background-neutral-default border-border-neutral-subtle relative isolate flex min-h-52 items-start justify-between gap-4 overflow-hidden rounded-3xl border p-5 lg:min-h-60 lg:p-6">
          <img
            alt=""
            src={gradient.src}
            className="absolute -right-40 -bottom-72 -z-10 w-[640px] max-w-none lg:-right-36 lg:-bottom-80 lg:w-[760px]"
          />
          <div className="flex max-w-md min-w-0 flex-col gap-1">
            <span className="text-body-medium-default text-foreground-neutral-subtle">
              Your goal
            </span>
            <h2 className="font-serif text-[32px] leading-10 tracking-[-0.4px] wrap-break-word lg:text-[40px] lg:leading-12">
              {goal}
            </h2>
          </div>
          <span
            aria-hidden
            className="bg-background-neutral-default text-foreground-brand-default flex size-12 shrink-0 items-center justify-center rounded-full shadow-[0_2px_12px_rgba(31,34,44,0.1)] lg:hidden"
          >
            <GoalIcon className="size-6" strokeWidth={1.5} />
          </span>
        </div>
      </section>
    </div>
  );
}

function ConditionCard({
  area,
  photo,
  when,
  isSurgery,
  pain,
  painWord,
  struggles,
  isDetailed = false,
}: Condition & { isDetailed?: boolean }) {
  return (
    <section className="relative isolate flex flex-col gap-6 overflow-hidden rounded-3xl bg-(--color-blue-50) p-5 lg:p-6">
      <img
        alt=""
        src={gradient.src}
        className="absolute -right-32 -bottom-64 -z-10 w-[760px] max-w-none opacity-70 mix-blend-multiply"
      />
      <div className="absolute top-0 right-0 -z-10 size-32 overflow-hidden rounded-bl-3xl lg:size-36">
        <img
          alt=""
          src={assetSrc(photo)}
          className="size-full scale-120 object-cover"
        />
      </div>
      <div className="flex min-h-28 flex-col gap-1 pr-32 lg:min-h-30 lg:pr-36">
        <span className="text-body-medium-default text-foreground-neutral-subtle">
          Your condition
        </span>
        <h2 className="font-serif text-[28px] leading-9 tracking-[-0.4px]">
          {area}
        </h2>
      </div>
      {when && <Stages when={when} isSurgery={isSurgery} />}
      {pain !== undefined && (
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-body-medium-default">Pain level</span>
            <span className="text-body-medium-strong">
              {pain}/10 · {painWord}
            </span>
          </div>
          <ScoreBar label="Pain level" score={pain} />
        </div>
      )}
      {struggles.length > 0 &&
        (isDetailed ? (
          <div className="flex flex-col gap-4 border-t border-(--color-blue-200) pt-6">
            <h3 className="text-body-medium-strong">Hardest right now</h3>
            {struggles.map(({ label, score, word }) => (
              <div key={label} className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-body-medium-default">{label}</span>
                  <span className="text-body-medium-strong">
                    {score}/10 · {word}
                  </span>
                </div>
                <ScoreBar label={label} score={score} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <h3 className="text-body-medium-default">Hardest right now</h3>
            <ul className="flex flex-wrap gap-2">
              {struggles.map(({ label, score }) => (
                <li
                  key={label}
                  className="text-body-medium-default flex items-center gap-3 rounded-full bg-white/60 py-1 pr-1 pl-4"
                >
                  {label}
                  <span className="text-body-medium-strong bg-background-neutral-default rounded-full px-3 py-1 tabular-nums">
                    {score}/10
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </section>
  );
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
  {
    label: 'Early',
    note: 'Up to 6 weeks',
    start: 0,
    end: 1.4,
    color: 'bg-(--color-blue-200)',
  },
  {
    label: 'Recovering',
    note: '6 weeks to 3 months',
    start: 1.4,
    end: 3,
    color: 'bg-(--color-blue-300)',
  },
  {
    label: 'Long-lasting',
    surgeryLabel: 'Rebuilding',
    note: 'After 3 months',
    start: 3,
    end: 5,
    color: 'bg-(--color-blue-400)',
  },
];

function Stages({ when, isSurgery }: { when: string; isSurgery: boolean }) {
  const [from, to] = SPANS[when];
  return (
    <div className="bg-background-neutral-default flex flex-col rounded-2xl p-4">
      <motion.div
        className="relative h-11"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5, ease: EASE }}
      >
        <span
          className="bg-background-brand-default text-foreground-neutral-inverse text-body-small-strong absolute top-0 -translate-x-1/2 rounded-full px-3 py-1 whitespace-nowrap"
          style={{
            left: `clamp(42px, ${(from + to) * 10}%, calc(100% - 42px))`,
          }}
        >
          You’re here
        </span>
        <span
          aria-hidden
          className="border-background-brand-default absolute bottom-1.5 h-2 rounded-t-md border-2 border-b-0"
          style={{ left: `${from * 20}%`, width: `${(to - from) * 20}%` }}
        />
      </motion.div>
      <ol className="flex gap-0.5">
        {STAGES.map(
          ({ label, surgeryLabel, note, start, end, color }, index) => (
            <li
              key={label}
              className="group flex min-w-0 flex-col gap-2"
              style={{ flex: end - start }}
            >
              <motion.span
                aria-hidden
                className={cn(
                  'h-4 origin-left group-first:rounded-l-full group-last:rounded-r-full',
                  start < to ? color : 'bg-(--color-gray-200)',
                )}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 0.7 + index * 0.15,
                  duration: 0.5,
                  ease: EASE,
                }}
              />
              <span className="flex flex-col pr-1">
                <span className="text-body-small-strong">
                  {(isSurgery && surgeryLabel) || label}
                </span>
                <span className="text-body-small-default text-foreground-neutral-faded">
                  {note}
                </span>
              </span>
            </li>
          ),
        )}
      </ol>
    </div>
  );
}

function ScoreBar({ label, score }: { label: string; score: number }) {
  const transition = { delay: 0.9, duration: 1.2, ease: EASE };
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={10}
      aria-valuenow={score}
      className="relative h-6"
    >
      <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/80" />
      <motion.span
        className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-linear-to-r from-(--color-blue-500) via-(--color-lilac-400) to-(--color-red-400)"
        initial={{ clipPath: 'inset(0 100% 0 0 round 99px)' }}
        animate={{ clipPath: `inset(0 ${100 - score * 10}% 0 0 round 99px)` }}
        transition={transition}
      />
      <motion.span
        className="absolute inset-0"
        initial={{ x: '0%' }}
        animate={{ x: `${score * 10}%` }}
        transition={transition}
      >
        <span
          className="bg-background-neutral-default absolute top-0 left-0 size-6 rounded-full border-3"
          style={{
            translate: `${score * -10}%`,
            borderColor:
              score < 5
                ? `color-mix(in oklch, var(--color-blue-500), var(--color-lilac-400) ${score * 20}%)`
                : `color-mix(in oklch, var(--color-lilac-400), var(--color-red-400) ${(score - 5) * 20}%)`,
          }}
        />
      </motion.span>
    </div>
  );
}
