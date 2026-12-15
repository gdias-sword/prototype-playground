'use client';

import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ForecastChart } from './charts';
import {
  botherWord,
  estimate,
  MEMBER,
  painWord,
  PHASES,
  WEEKS,
} from './insights';
import { Disclaimer, ReportChrome, Take } from './report-parts';

const ROWS = [
  { label: 'Pain', score: MEMBER.pain, word: painWord },
  ...MEMBER.struggles.map(({ label, score }) => ({
    label,
    score,
    word: botherWord,
  })),
];

/** G: time is the layout. One forecast fills the screen and the member scrubs it. */
export function VariantG() {
  const [week, setWeek] = useState(4);
  const phase = PHASES.find(({ to }) => week <= to) ?? PHASES[2];
  const pain = estimate(MEMBER.pain, week);

  return (
    <ReportChrome>
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8 px-6 pt-4 pb-36">
        <div className="flex flex-col gap-2">
          <span className="text-body-medium-default text-foreground-neutral-faded">
            {MEMBER.area} · started {MEMBER.since}
          </span>
          <h1 className="max-w-[640px] font-serif text-[28px] leading-9 tracking-[-0.4px] lg:text-[36px] lg:leading-11">
            Your way {MEMBER.goal.toLowerCase()}, week by week
          </h1>
        </div>

        <div className="border-border-neutral-subtle bg-background-neutral-default grid overflow-hidden rounded-3xl border lg:grid-cols-[1fr_320px]">
          <div className="flex min-w-0 flex-col gap-6 p-5 lg:p-6">
            <h2 className="text-body-medium-strong">
              Estimated pain, out of 10
            </h2>
            <ForecastChart week={week} onWeekChange={setWeek} />
            <div className="pl-7">
              <input
                type="range"
                min={0}
                max={WEEKS}
                value={week}
                aria-label="Week of your plan"
                aria-valuetext={week ? `Week ${week}` : 'Today'}
                onChange={(event) => setWeek(Number(event.target.value))}
                style={{
                  background: `linear-gradient(to right, var(--color-background-brand-default) ${(week / WEEKS) * 100}%, var(--color-border-neutral-subtle) ${(week / WEEKS) * 100}%)`,
                }}
                className="[&::-webkit-slider-thumb]:border-background-brand-default [&::-moz-range-thumb]:border-background-brand-default my-2 block h-2 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md"
              />
            </div>
            <div className="flex gap-1 sm:pl-7">
              {PHASES.map(({ id, weeks, label, from, to }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={phase.id === id}
                  onClick={() => setWeek(to)}
                  style={{ flexGrow: to - from }}
                  className={cn(
                    'flex min-w-0 basis-16 cursor-pointer flex-col rounded-xl px-2.5 py-2.5 text-left transition-colors sm:basis-0 sm:px-3',
                    phase.id === id
                      ? 'bg-background-brand-faded'
                      : 'bg-background-neutral-subtle hover:bg-background-neutral-faded',
                  )}
                >
                  <span className="text-body-small-default text-foreground-neutral-faded">
                    {weeks}
                  </span>
                  <span className="text-body-medium-strong">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="to-background-brand-faded border-border-neutral-subtle flex flex-col gap-6 bg-linear-to-b from-(--color-blue-50) p-5 max-lg:border-t lg:border-l lg:p-6">
            <div className="flex flex-col gap-1">
              <span className="text-body-medium-default text-foreground-neutral-faded">
                {week ? `Week ${week}` : 'Today'}
              </span>
              <span className="text-display-large-strong">
                {week ? `~${Math.round(pain)}` : MEMBER.pain}
                <span className="text-title-medium-strong">/10</span>
              </span>
              <span className="text-body-medium-strong">
                {painWord(pain)} pain
                {week > 0 &&
                  `, about ${Math.round((1 - pain / MEMBER.pain) * 100)}% less`}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-body-medium-default text-foreground-neutral-faded">
                What you’ll work on
              </span>
              <span className="text-title-small-strong">{phase.label}</span>
              <p className="text-body-medium-default">{phase.body}</p>
            </div>
            <div className="border-border-neutral-default mt-auto flex flex-col gap-1 border-t pt-5">
              <span className="text-body-medium-default text-foreground-neutral-faded">
                Where this leads
              </span>
              <span className="font-serif text-[24px] leading-8">
                {MEMBER.goal}
              </span>
            </div>
          </div>
        </div>

        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="text-title-medium-strong">
              What gets easier, and when
            </h2>
            <span className="text-body-small-default text-foreground-neutral-faded flex items-center gap-2">
              Easier
              <span className="h-2 w-20 rounded-full bg-linear-to-r from-(--color-blue-100) to-(--color-blue-700)" />
              Harder
            </span>
          </div>
          <div className="border-border-neutral-subtle bg-background-neutral-default flex flex-col gap-3 rounded-3xl border p-5 lg:p-6">
            {ROWS.map(({ label, score, word }, row) => (
              <div
                key={label}
                className="grid grid-cols-2 items-center gap-x-4 gap-y-1.5 sm:grid-cols-[80px_1fr_120px]"
              >
                <span className="text-body-medium-strong">{label}</span>
                <div className="flex gap-0.5 max-sm:order-last max-sm:col-span-2">
                  {Array.from({ length: WEEKS + 1 }, (_, w) => (
                    <motion.button
                      key={w}
                      type="button"
                      aria-label={`${label}, ${w ? `week ${w}` : 'today'}: about ${Math.round(estimate(score, w))} out of 10`}
                      onClick={() => setWeek(w)}
                      onPointerEnter={() => setWeek(w)}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 + (row + w) * 0.05 }}
                      className={cn(
                        'h-9 flex-1 cursor-pointer first:rounded-l-lg last:rounded-r-lg',
                        w === week &&
                          'outline-foreground-neutral-default z-10 outline-2',
                      )}
                      style={{
                        background: `color-mix(in oklch, var(--color-blue-700) ${((estimate(score, w) - 2) / 6) * 100}%, var(--color-blue-100))`,
                      }}
                    />
                  ))}
                </div>
                <span className="text-body-medium-default text-foreground-neutral-faded text-right tabular-nums">
                  <strong className="text-foreground-neutral-default font-semibold">
                    {week ? '~' : ''}
                    {Math.round(estimate(score, week))}
                  </strong>{' '}
                  {word(Math.round(estimate(score, week)))}
                </span>
              </div>
            ))}
            <div className="text-body-small-default text-foreground-neutral-faded grid gap-x-4 sm:grid-cols-[80px_1fr_120px]">
              <div className="flex justify-between sm:col-start-2">
                <span>Today</span>
                <span>Week 8</span>
              </div>
            </div>
          </div>
        </section>
        <Take className="max-w-[760px]" />
        <Disclaimer />
      </div>
    </ReportChrome>
  );
}
