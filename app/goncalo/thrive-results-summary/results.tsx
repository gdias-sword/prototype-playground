'use client';

import { IconBadge } from '@/app/francisca/thrive-enrollment/parts';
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
  struggles: {
    label: string;
    icon?: LucideIcon;
    score: number;
    word: string;
  }[];
}

interface Take {
  headline: string;
  body: string;
}

interface ResultsProps {
  condition: Condition;
  take: Take;
}

// Their answers sit on a plain card so they're easy to read. The gradient
// belongs to our take, which holds the card, so the two read as one thought.
export function Results({ condition, take }: ResultsProps) {
  return (
    <Container
      className="gap-6 pt-4 lg:gap-8 lg:pt-6"
      header={
        <div className="flex flex-col gap-2">
          <p className="text-body-medium-subtle text-foreground-neutral-faded">
            Your results
          </p>
          <SubHeader title="Here’s where you are today" />
        </div>
      }
    >
      <div className="relative isolate overflow-hidden rounded-[28px] bg-(--color-blue-50) p-1.5">
        <img
          alt=""
          src={gradient.src}
          className="absolute -bottom-52 -left-20 -z-10 w-[820px] max-w-none opacity-60 lg:-bottom-64 lg:left-16 lg:w-[1000px]"
        />
        <ConditionCard {...condition} />
        <OurTake {...take} />
      </div>
    </Container>
  );
}

function OurTake({ headline, body }: Take) {
  return (
    <motion.section
      className="flex flex-col gap-4 px-4 pt-6 pb-5 lg:px-6 lg:pt-7 lg:pb-7"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.8, ease: EASE }}
    >
      <div className="flex items-center gap-3">
        <img
          alt=""
          src={therapist.src}
          className="bg-background-brand-faded size-10 shrink-0 rounded-full object-cover ring-2 ring-white"
        />
        <h2 className="text-body-medium-strong">Our take</h2>
      </div>
      <div className="flex flex-col gap-2">
        <p className="font-serif text-[20px] leading-7 tracking-[-0.2px] text-pretty lg:text-[22px] lg:leading-8">
          {headline}
        </p>
        <p className="text-body-large-default text-foreground-neutral-subtle text-pretty">
          {body}
        </p>
      </div>
    </motion.section>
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
}: Condition) {
  return (
    <section className="bg-background-neutral-default flex flex-col gap-6 rounded-[22px] p-4 shadow-[0_1px_2px_rgba(31,34,44,0.04),0_8px_24px_rgba(31,34,44,0.04)] lg:gap-7 lg:p-6">
      <div className="flex items-center gap-4">
        <img
          alt=""
          src={assetSrc(photo)}
          className="bg-background-neutral-faded size-16 shrink-0 rounded-2xl object-cover"
        />
        <div className="flex min-w-0 flex-col">
          <span className="text-body-medium-default text-foreground-neutral-faded">
            Your condition
          </span>
          <h2 className="font-serif text-[24px] leading-8 tracking-[-0.3px]">
            {area}
          </h2>
        </div>
      </div>
      {when && <Stages when={when} isSurgery={isSurgery} />}
      {pain !== undefined && <PainLevel score={pain} word={painWord} />}
      <div className="border-border-neutral-subtle flex flex-col gap-4 border-t pt-5 lg:pt-6">
        <h3 className="text-body-medium-strong">Hardest right now</h3>
        <ul className="grid gap-4 lg:grid-cols-2">
          {struggles.map(({ label, icon, score, word }) => (
            <li key={label} className="flex items-center gap-3">
              {icon && <IconBadge icon={icon} size="small" />}
              <span className="flex min-w-0 flex-col">
                <span className="text-body-medium-strong">{label}</span>
                <span className="text-body-medium-default text-foreground-neutral-faded tabular-nums">
                  {word} · {score}/10
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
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

function Stages({ when, isSurgery }: { when: string; isSurgery: boolean }) {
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
function PainLevel({ score, word }: { score: number; word: string }) {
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
            className="relative h-2 flex-1 overflow-hidden rounded-full bg-(--color-gray-200)"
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
  );
}

/** Blue through lilac to red, along the ten steps. */
function stepColor(index: number) {
  const at = (index / 9) * 200;
  return at <= 100
    ? `color-mix(in oklch, var(--color-lilac-400) ${at}%, var(--color-blue-500))`
    : `color-mix(in oklch, var(--color-red-500) ${at - 100}%, var(--color-lilac-400))`;
}
