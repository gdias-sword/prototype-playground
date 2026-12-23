'use client';

// Directions for "We got you" when movements or limitations change the plan.
// They disagree on what carries the screen, and on what it says:
// A — Edited plan (got-you.tsx): words. Each movement crossed out, its replacement under it
// B — Session that changes: animation. A whole session rewrites itself around their answers
// C — Physical therapist's brief: a person. The note that gets passed on, so they explain it once
// D — Comfort zone: an interactive map. What's inside now, and what comes back later
// E — Say it back: one large sentence to confirm or correct, no plan and no picture

import julie from '@/design/assets/specialists/julie-scott.webp';
import { assetSrc, SubHeader } from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import type { ReadAnswers } from './got-you';
import { Hero } from './parts';

const EASE = [0.22, 1, 0.36, 1] as const;

interface DirectionProps {
  answers: ReadAnswers;
}

function joinWords(words: string[], last = 'and') {
  return words.length < 2
    ? (words[0] ?? '')
    : `${words.slice(0, -1).join(', ')} ${last} ${words.at(-1)}`;
}

const lower = (text: string) => text[0].toLowerCase() + text.slice(1);

// ── B: a session that changes ──────────────────────────────────────────────

export function SessionThatChanges({ answers }: DirectionProps) {
  const { swaps, supports, wrote } = answers;
  const changes = swaps.length + supports.length + (wrote ? 1 : 0);
  const rows = [
    { before: 'Warm-up', after: '' },
    ...swaps.map(({ label, instead }) => ({ before: label, after: instead })),
    ...(swaps.length < 2 ? [{ before: 'Strength', after: '' }] : []),
    { before: 'Cool-down', after: '' },
  ];
  const settled = 1 + swaps.length * 0.7;
  return (
    <div className="mx-auto grid w-full max-w-(--breakpoint-xl) gap-10 px-6 pt-6 pb-40 lg:my-auto lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20 lg:px-10 lg:pb-32">
      <Hero className="w-full max-lg:order-last lg:min-h-120">
        <div className="bg-background-neutral-default flex w-full max-w-md flex-col gap-4 rounded-3xl p-5 shadow-xl lg:p-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-body-large-strong">Your first session</span>
            <span className="text-body-medium-default text-foreground-neutral-faded">
              10 to 15 min
            </span>
          </div>
          <ol className="flex flex-col gap-2">
            {rows.map((row, index) => {
              const delay = 0.8 + (index - 1) * 0.7;
              return (
                <li
                  key={row.before}
                  className="bg-background-neutral-subtle relative grid min-h-16 items-center overflow-hidden rounded-2xl px-4 py-3"
                >
                  {row.after ? (
                    <>
                      <motion.span
                        className="text-body-medium-subtle col-start-1 row-start-1"
                        initial={{ opacity: 1, x: 0 }}
                        animate={{ opacity: 0, x: 40 }}
                        transition={{ delay, duration: 0.4, ease: EASE }}
                        aria-hidden
                      >
                        {row.before}
                      </motion.span>
                      <motion.span
                        className="bg-background-brand-faded absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: delay + 0.2, duration: 0.4 }}
                      />
                      <motion.span
                        className="text-body-medium-strong relative col-start-1 row-start-1"
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: delay + 0.25, duration: 0.5, ease: EASE }}
                      >
                        {row.after}
                      </motion.span>
                    </>
                  ) : (
                    <span className="text-body-medium-subtle">{row.before}</span>
                  )}
                </li>
              );
            })}
          </ol>
          {supports.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {supports.map(({ tag }, index) => (
                <motion.li
                  key={tag}
                  className="bg-background-brand-default text-foreground-neutral-inverse text-body-small-strong rounded-full px-3 py-2"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: settled + 0.4 + index * 0.2,
                    duration: 0.4,
                    ease: EASE,
                  }}
                >
                  {tag}
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </Hero>
      <SubHeader
        title={
          changes === 1
            ? 'Your first session has already changed'
            : `Your first session already has ${changes} changes`
        }
        description={
          swaps.length
            ? `We took out ${joinWords(swaps.map(({ label }) => lower(label)))}${wrote ? `, and we’ll plan around “${wrote}”` : ''}. Your physical therapist will fine-tune the rest before you start.`
            : wrote
              ? `We’ll plan it around what you wrote: “${wrote}”. Your physical therapist will fine-tune the rest before you start.`
              : 'It fits the way you move. Your physical therapist will fine-tune the rest before you start.'
        }
      />
    </div>
  );
}

// ── C: the brief your physical therapist gets ──────────────────────────────

function BriefLine({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-4">
      <dt className="text-body-medium-default text-foreground-neutral-faded">
        {label}
      </dt>
      <dd className="text-body-large-strong">{children}</dd>
    </div>
  );
}

export function TherapistBrief({ answers }: DirectionProps) {
  const { swaps, supports, wrote, areaName } = answers;
  return (
    <div className="mx-auto grid w-full max-w-(--breakpoint-xl) gap-8 px-6 pt-6 pb-40 lg:my-auto lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10 lg:pb-32">
      <Hero className="h-64 min-h-0 items-end px-0 py-0 lg:h-140 lg:min-h-0 lg:justify-start">
        <img
          alt="A Sword physical therapist"
          src={assetSrc(julie)}
          className="h-full max-h-120 w-auto max-w-none object-contain object-bottom"
        />
      </Hero>
      <div className="flex flex-col gap-8">
        <SubHeader
          title="You won’t have to explain this twice"
          description="Your physical therapist gets this note before planning your first session."
        />
        <motion.dl
          className="bg-background-neutral-default border-border-neutral-subtle divide-border-neutral-subtle relative flex flex-col divide-y rounded-3xl border px-5 py-2 shadow-xl lg:-ml-40 lg:px-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
        >
          {swaps.length > 0 && (
            <BriefLine label="Leave out for now">
              {joinWords(
                swaps.map(({ label }, index) => (index ? lower(label) : label)),
              )}
            </BriefLine>
          )}
          {swaps.length > 0 && (
            <BriefLine label={`To start, for the ${areaName}`}>
              {swaps[0].instead}
            </BriefLine>
          )}
          {supports.map(({ label, tag }) => (
            <BriefLine key={label} label={label}>
              {tag}
            </BriefLine>
          ))}
          {wrote && (
            <BriefLine label="In their own words">“{wrote}”</BriefLine>
          )}
        </motion.dl>
      </div>
    </div>
  );
}

// ── D: a comfort zone that widens ──────────────────────────────────────────

// Around the edge of the map, clear of the center. Up to four movements.
const SPOTS = [
  'top-[4%] left-1/2 -translate-x-1/2',
  'bottom-[4%] left-1/2 -translate-x-1/2',
  'top-[17%] left-1/2 -translate-x-1/2',
  'bottom-[17%] left-1/2 -translate-x-1/2',
];

export function ComfortZone({ answers }: DirectionProps) {
  const { swaps, supports, wrote, areaName } = answers;
  const [isLater, setIsLater] = useState(false);
  const now = [
    ...swaps.map(({ instead }) => instead),
    ...supports.map(({ response }) => response),
    ...(wrote ? [`Planned around what you wrote: “${wrote}”`] : []),
  ];
  return (
    <div className="mx-auto grid w-full max-w-(--breakpoint-xl) gap-8 px-6 pt-6 pb-40 lg:my-auto lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10 lg:pb-32">
      <div className="relative mx-auto aspect-square w-full max-w-80 lg:max-w-120">
        <div className="border-border-neutral-default absolute inset-0 rounded-full border border-dashed" />
        <motion.div
          className="bg-background-brand-default/15 absolute inset-0 rounded-full"
          initial={{ scale: 0.2 }}
          animate={{ scale: isLater ? 1 : swaps.length > 2 ? 0.42 : 0.52 }}
          transition={{ duration: 0.9, ease: EASE }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-body-large-default lg:text-title-medium-strong max-w-28 text-center font-serif lg:max-w-32 lg:font-normal">
            {isLater ? 'More room to move' : `What your ${areaName} can do today`}
          </span>
        </div>
        {swaps.map(({ label }, index) => (
          <span
            key={label}
            className={cn(
              'text-body-medium-subtle bg-background-neutral-default absolute w-max max-w-60 rounded-full border px-4 py-2 text-center transition-colors duration-500',
              isLater
                ? 'border-background-brand-default text-foreground-neutral-default'
                : 'border-border-neutral-default text-foreground-neutral-faded border-dashed',
              SPOTS[index],
            )}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-8">
        <SubHeader
          title="We’ll start where you’re comfortable, then build from there"
          description="Your physical therapist decides with you when you’re ready for more."
        />
        <div
          role="radiogroup"
          aria-label="When"
          className="bg-background-neutral-subtle grid grid-cols-2 gap-1 rounded-2xl p-1"
        >
          {['First sessions', 'When you’re ready'].map((label, index) => (
            <button
              key={label}
              type="button"
              role="radio"
              aria-checked={isLater === !!index}
              onClick={() => setIsLater(!!index)}
              className={cn(
                'text-body-medium-subtle h-12 cursor-pointer rounded-xl transition-colors',
                isLater === !!index
                  ? 'bg-background-neutral-default shadow-sm'
                  : 'text-foreground-neutral-faded',
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <ul className="text-body-large-default flex flex-col gap-3 lg:min-h-32">
          {(isLater
            ? swaps.length
              ? swaps.map(({ label }) => `${label}, a little at a time`)
              : ['Longer and more varied sessions, a little at a time']
            : now
          ).map((line) => (
            <motion.li
              key={line}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {line}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ── E: say it back ─────────────────────────────────────────────────────────

const OPENING: Record<string, (areaName: string) => string> = {
  chronic: (areaName) => `Your ${areaName} hurts`,
  surgery: (areaName) => `You had surgery on your ${areaName}`,
  injury: (areaName) => `You injured your ${areaName}`,
};

export function SayItBack({
  answers,
  reason,
  onEdit,
}: DirectionProps & {
  reason: string;
  onEdit: (step: 'movements' | 'limitations') => void;
}) {
  const { swaps, supports, wrote, areaName } = answers;

  function edit(step: 'movements' | 'limitations', text: string) {
    return (
      // A link, not a button: it has to wrap across lines like the text around it.
      <a
        href={`?step=${step}`}
        aria-label={`${text}. Change this answer`}
        onClick={(event) => {
          event.preventDefault();
          onEdit(step);
        }}
        className="text-foreground-brand-default underline decoration-1 underline-offset-4"
      >
        {text}
      </a>
    );
  }

  const lines = [
    <>
      {OPENING[reason](areaName)}
      {swaps.length > 0 && (
        <>
          , so we’ll leave out{' '}
          {swaps.map(({ id, label }, index) => (
            <span key={id}>
              {index > 0 && (index === swaps.length - 1 ? ' and ' : ', ')}
              {edit('movements', lower(label))}
            </span>
          ))}
        </>
      )}
      .
    </>,
    ...supports.map(({ said, so }) => (
      <>
        You {edit('limitations', said)}, so {so}.
      </>
    )),
    ...(wrote
      ? [
          <>
            You also told us {edit('movements', `“${wrote}”`)}. Your physical
            therapist will read it before planning.
          </>,
        ]
      : []),
  ];
  return (
    <div className="mx-auto my-auto flex w-full max-w-(--breakpoint-md) flex-col gap-8 px-6 pt-6 pb-48">
      <h1 className="text-body-large-strong text-foreground-neutral-faded">
        Did we get this right?
      </h1>
      <div className="text-title-xlarge-strong lg:text-display-small-strong flex flex-col gap-6 font-serif font-normal lg:font-normal">
        {lines.map((line, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.6, duration: 0.7, ease: EASE }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
