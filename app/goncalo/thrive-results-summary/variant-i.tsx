'use client';

import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import { useState } from 'react';
import { MEMBER, PHASES } from './insights';
import { EASE } from './parts';
import { Disclaimer, ReportChrome, Take } from './report-parts';

type FocusId = 'calm' | 'move' | 'strength';

interface Answer {
  id: string;
  label: string;
  value: string;
  meaning: string;
  feeds: Partial<Record<FocusId, number>>;
}

const COLORS: Record<FocusId, string> = {
  calm: 'var(--color-red-500)',
  move: 'var(--color-blue-500)',
  strength: 'var(--color-teal-500)',
};

// PLACEHOLDER: the weights are a design assumption about how each answer shapes
// the plan. Clinical needs to define the real mapping.
const ANSWERS: Answer[] = [
  {
    id: 'pain',
    label: 'Pain last week',
    value: `${MEMBER.pain}/10`,
    meaning:
      'Your pain is high, so your first two weeks are about calming it, not pushing through it.',
    feeds: { calm: 5 },
  },
  {
    id: 'since',
    label: 'Started',
    value: MEMBER.since,
    meaning:
      'You’re starting before the 3-month mark, so we can work on movement early, alongside easing the pain.',
    feeds: { calm: 1, move: 2 },
  },
  {
    id: 'sitting',
    label: 'Sitting bothers you',
    value: '8/10',
    meaning:
      'It’s your hardest activity. Loosening your lower back comes before building strength.',
    feeds: { calm: 1, move: 3 },
  },
  {
    id: 'lifting',
    label: 'Lifting bothers you',
    value: '6/10',
    meaning:
      'Lifting needs a strong back and legs, so it gets its own place in your plan once the pain settles.',
    feeds: { strength: 3 },
  },
  {
    id: 'activity',
    label: 'Activity',
    value: MEMBER.activity,
    meaning:
      'You already move 2–3 times a week. That’s a base we can build strength on.',
    feeds: { move: 1, strength: 1 },
  },
  {
    id: 'goal',
    label: 'Your goal',
    value: MEMBER.goal,
    meaning:
      'Hills and uneven ground ask a lot of your back and legs, so strength is where your plan ends up.',
    feeds: { strength: 3 },
  },
];

const FOCUS = PHASES.map((phase) => ({
  ...phase,
  id: phase.id as FocusId,
}));

const total = (id: FocusId) =>
  ANSWERS.reduce((sum, { feeds }) => sum + (feeds[id] ?? 0), 0);
const ALL = FOCUS.reduce((sum, { id }) => sum + total(id), 0);
const GAP = 2.5;
const UNIT = (100 - GAP * (FOCUS.length - 1)) / ALL;

// Ribbons share one 0–100 space with both columns: answers sit in equal rows,
// each focus is as tall as everything flowing into it.
const RIBBONS = (() => {
  const row = 100 / ANSWERS.length;
  const offsets = {} as Record<FocusId, number>;
  let top = 0;
  for (const { id } of FOCUS) {
    offsets[id] = top;
    top += total(id) * UNIT + GAP;
  }
  return ANSWERS.flatMap(({ id, feeds }, index) => {
    const flows = FOCUS.filter((focus) => feeds[focus.id]);
    const weight = flows.reduce((sum, { id }) => sum + feeds[id]!, 0);
    const scale = Math.min(UNIT, (row * 0.7) / weight);
    let start = row * (index + 0.5) - (weight * scale) / 2;
    return flows.map((focus) => {
      const amount = feeds[focus.id]!;
      const end = offsets[focus.id];
      const left = [start, start + amount * scale];
      const right = [end, end + amount * UNIT];
      start = left[1];
      offsets[focus.id] = right[1];
      return {
        answer: id,
        focus: focus.id,
        d: `M0 ${left[0]} C50 ${left[0]} 50 ${right[0]} 100 ${right[0]} V${right[1]} C50 ${right[1]} 50 ${left[1]} 0 ${left[1]} Z`,
      };
    });
  });
})();

/** I: the member's answers are the interface. Each one visibly flows into the plan. */
export function VariantI() {
  const [selected, setSelected] = useState('pain');
  const answer = ANSWERS.find(({ id }) => id === selected)!;

  return (
    <ReportChrome>
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8 px-4 pt-4 pb-36 sm:px-6">
        <div className="flex flex-col gap-2">
          <span className="text-body-medium-default text-foreground-neutral-faded">
            Your results
          </span>
          <h1 className="max-w-[640px] font-serif text-[28px] leading-9 tracking-[-0.4px] lg:text-[36px] lg:leading-11">
            How your answers shape your plan
          </h1>
        </div>

        <section className="border-border-neutral-subtle bg-background-neutral-default flex flex-col gap-4 rounded-3xl border p-3 sm:p-6">
          <div className="text-body-medium-strong flex justify-between gap-4">
            <h2>What you told us</h2>
            <h2 className="text-right">Your first 8 weeks</h2>
          </div>
          <div className="grid h-[480px] grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,5fr)] sm:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,4fr)]">
            <div className="flex flex-col">
              {ANSWERS.map(({ id, label, value }) => (
                <div key={id} className="min-h-0 flex-1 py-1">
                  <button
                    type="button"
                    aria-pressed={selected === id}
                    onClick={() => setSelected(id)}
                    onPointerEnter={() => setSelected(id)}
                    className={cn(
                      'flex size-full cursor-pointer flex-col justify-center rounded-xl px-3 text-left transition-colors sm:px-4',
                      selected === id
                        ? 'bg-background-brand-faded'
                        : 'bg-background-neutral-subtle',
                    )}
                  >
                    <span className="text-body-small-default text-foreground-neutral-faded">
                      {label}
                    </span>
                    <span className="text-body-medium-strong sm:text-body-large-strong">
                      {value}
                    </span>
                  </button>
                </div>
              ))}
            </div>
            <motion.svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="size-full"
              aria-hidden
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ delay: 0.5, duration: 1.2, ease: EASE }}
            >
              {RIBBONS.map(({ answer, focus, d }) => (
                <path
                  key={answer + focus}
                  d={d}
                  fill={COLORS[focus]}
                  className="transition-opacity duration-300"
                  opacity={selected === answer ? 0.75 : 0.18}
                  onPointerEnter={() => setSelected(answer)}
                />
              ))}
            </motion.svg>
            <div
              className="flex flex-col"
              style={{ gap: `${(480 * GAP) / 100}px` }}
            >
              {FOCUS.map(({ id, label, weeks }) => (
                <div
                  key={id}
                  style={{ height: `${total(id) * UNIT}%` }}
                  className="flex shrink-0 gap-3"
                >
                  <span
                    className="w-2 shrink-0 rounded-r-[4px]"
                    style={{ background: COLORS[id] }}
                  />
                  <span
                    className={cn(
                      'flex min-w-0 flex-col justify-center transition-opacity duration-300',
                      !answer.feeds[id] && 'opacity-40',
                    )}
                  >
                    <span className="text-title-large-strong">
                      {Math.round((total(id) / ALL) * 100)}%
                    </span>
                    <span className="text-body-medium-strong sm:text-body-large-strong">
                      {label}
                    </span>
                    <span className="text-body-small-default text-foreground-neutral-faded">
                      {weeks}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div
            aria-live="polite"
            className="to-background-brand-faded order-first flex min-h-24 flex-col justify-center gap-1 rounded-2xl bg-linear-to-r from-(--color-blue-50) px-5 py-4"
          >
            <span className="text-body-medium-strong">
              {answer.label}: {answer.value}
            </span>
            <p className="text-body-large-default">{answer.meaning}</p>
          </div>
        </section>
        <Take className="max-w-[760px]" />
        <Disclaimer />
      </div>
    </ReportChrome>
  );
}
