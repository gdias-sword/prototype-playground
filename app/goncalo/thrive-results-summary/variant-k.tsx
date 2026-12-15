'use client';

import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import { LINKS } from './goal-links';
import { MEMBER } from './insights';
import { EASE } from './parts';
import { Card, Disclaimer, ReportChrome, Take } from './report-parts';

const toX = (score: number) => (10 - score) * 10;

/** K: the goal broken into what it takes, and how far each part is from today. */
export function VariantK() {
  return (
    <ReportChrome>
      <div className="mx-auto flex w-full max-w-[960px] flex-col gap-6 px-6 pt-4 pb-36">
        <div className="flex flex-col gap-2">
          <h1 className="font-serif text-[28px] leading-9 tracking-[-0.4px] lg:text-[36px] lg:leading-11">
            What it takes to get {MEMBER.goal.toLowerCase()}
          </h1>
          <p className="text-body-large-default text-foreground-neutral-subtle">
            Where you are today, and where you could be in 8 weeks.
          </p>
        </div>

        <Card className="gap-0 overflow-hidden p-0">
          <div className="grid lg:grid-cols-[300px_1fr]">
            <span className="max-lg:hidden" />
            <div className="relative h-20">
              <span className="text-body-small-default text-foreground-neutral-faded absolute bottom-3 left-5 lg:left-0">
                Bothers you a lot
              </span>
              <div className="absolute inset-y-0 right-0 left-[65%] flex flex-col justify-end bg-linear-to-r from-(--color-blue-100) to-(--color-blue-200) px-3 pb-3 lg:px-4">
                <span className="text-body-small-default">Your goal</span>
                <span className="font-serif text-[18px] leading-6 tracking-[-0.2px] lg:text-[24px] lg:leading-8">
                  {MEMBER.goal}
                </span>
              </div>
            </div>
          </div>
          <ul>
            {LINKS.map(({ id, need, answer, score, week8 }, index) => (
              <li
                key={id}
                className="border-border-neutral-subtle grid border-t lg:grid-cols-[300px_1fr]"
              >
                <div className="flex flex-col justify-center gap-1 px-5 py-4 lg:px-6">
                  <h2 className="text-title-small-strong">{need}</h2>
                  <p className="text-body-medium-default text-foreground-neutral-faded">
                    You rated {answer.toLowerCase()} {score}/10
                  </p>
                </div>
                <div
                  role="img"
                  aria-label={`${answer}: ${score} out of 10 today, about ${Math.round(week8)} by week 8.`}
                  className="relative h-24"
                >
                  <span className="absolute inset-y-0 right-0 left-[65%] bg-linear-to-r from-(--color-blue-100) to-(--color-blue-200)" />
                  <span className="bg-border-neutral-subtle absolute top-[60%] right-0 left-5 h-px lg:left-0" />
                  <motion.span
                    className="absolute top-[60%] h-2 origin-left -translate-y-1/2 rounded-full bg-linear-to-r from-(--color-red-400) via-(--color-lilac-400) to-(--color-blue-500)"
                    style={{
                      left: `${toX(score)}%`,
                      width: `${toX(week8) - toX(score)}%`,
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      delay: 0.6 + index * 0.2,
                      duration: 1,
                      ease: EASE,
                    }}
                  />
                  {[
                    {
                      at: score,
                      value: score,
                      label: 'Today',
                      color: 'var(--color-red-400)',
                    },
                    {
                      at: week8,
                      value: `~${Math.round(week8)}`,
                      label: 'Week 8',
                      color: 'var(--color-blue-500)',
                    },
                  ].map(({ at, value, label, color }) => (
                    <span
                      key={label}
                      className="absolute top-[60%]"
                      style={{ left: `${toX(at)}%` }}
                    >
                      <span
                        className="border-background-neutral-default absolute size-5 -translate-1/2 rounded-full border-4 shadow-sm"
                        style={{ background: color }}
                      />
                      <span
                        className={cn(
                          'absolute bottom-4 flex items-baseline gap-1.5 whitespace-nowrap',
                          label === 'Today' ? '-translate-x-1/2' : '-left-2',
                        )}
                      >
                        <span className="text-title-small-strong">{value}</span>
                        <span className="text-body-small-default text-foreground-neutral-subtle">
                          {label}
                        </span>
                      </span>
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Take />
        <Disclaimer />
      </div>
    </ReportChrome>
  );
}
