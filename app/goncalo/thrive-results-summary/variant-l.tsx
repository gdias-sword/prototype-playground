'use client';

import mesh from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Segments } from './charts';
import { LINKS } from './goal-links';
import { MEMBER } from './insights';
import { EASE } from './parts';
import { Card, Disclaimer, ReportChrome } from './report-parts';

const TRAIL =
  'M40 300 C160 300 160 262 280 262 S400 215 520 215 S620 180 720 180 S850 110 960 110';

const STOPS = [
  { x: 28, y: 262 / 3.4 },
  { x: 52, y: 215 / 3.4 },
  { x: 72, y: 180 / 3.4 },
];

/** L: the plan as a trail to the goal. Each stop shows the answer behind it. */
export function VariantL() {
  const [active, setActive] = useState(0);
  const link = LINKS[active];

  return (
    <ReportChrome>
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 px-6 pt-4 pb-36">
        <h1 className="font-serif text-[28px] leading-9 tracking-[-0.4px] lg:text-[36px] lg:leading-11">
          Your trail {MEMBER.goal.toLowerCase()}
        </h1>

        <Card className="relative isolate gap-0 overflow-clip p-0">
          <img
            alt=""
            src={mesh.src}
            className="absolute -top-40 -right-32 -z-10 w-[380px] max-w-none lg:-top-72 lg:-right-48 lg:w-[640px]"
          />
          <div className="relative h-64 lg:h-[320px]">
            <svg
              viewBox="0 0 1000 340"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
              aria-hidden
            >
              <defs>
                <linearGradient id="trail-line">
                  <stop offset="0" stopColor="var(--color-red-400)" />
                  <stop offset="0.4" stopColor="var(--color-lilac-400)" />
                  <stop offset="1" stopColor="var(--color-blue-500)" />
                </linearGradient>
                <linearGradient id="trail-ground" x2="0" y2="1">
                  <stop
                    offset="0"
                    stopColor="var(--color-blue-300)"
                    stopOpacity="0.4"
                  />
                  <stop
                    offset="1"
                    stopColor="var(--color-blue-100)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
              <path
                d={`${TRAIL} H1000 V340 H0 V300 Z`}
                fill="url(#trail-ground)"
              />
              <motion.path
                d={TRAIL}
                fill="none"
                stroke="url(#trail-line)"
                strokeWidth="4"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ clipPath: 'inset(-10% 100% -10% 0%)' }}
                animate={{ clipPath: 'inset(-10% 0% -10% 0%)' }}
                transition={{ delay: 0.4, duration: 1.4, ease: EASE }}
              />
            </svg>

            <div
              className="absolute left-[4%]"
              style={{ top: `${300 / 3.4}%` }}
            >
              <span className="absolute size-4 -translate-1/2 rounded-full border-2 border-white bg-(--color-red-400) shadow-sm" />
              <span className="absolute bottom-9 -left-2 flex flex-col whitespace-nowrap lg:bottom-4">
                <span className="text-body-small-default text-foreground-neutral-subtle">
                  Today
                </span>
                <span className="text-body-medium-strong">
                  {MEMBER.pain}/10 pain
                </span>
              </span>
            </div>

            {LINKS.map(({ id, weeks, phase }, index) => (
              <button
                key={id}
                type="button"
                aria-pressed={index === active}
                aria-label={`${weeks}: ${phase}`}
                onClick={() => setActive(index)}
                className="group absolute size-11 -translate-1/2 cursor-pointer rounded-full"
                style={{
                  left: `${STOPS[index].x}%`,
                  top: `${STOPS[index].y}%`,
                }}
              >
                <span
                  className={cn(
                    'absolute top-1/2 left-1/2 flex size-8 -translate-1/2 items-center justify-center rounded-full border-2 shadow-sm transition-colors duration-200 ease-out',
                    index === active
                      ? 'bg-background-brand-default border-white text-white'
                      : 'bg-background-neutral-default border-(--color-blue-300) group-hover:bg-(--color-blue-100)',
                  )}
                >
                  <span className="text-body-small-strong">{index + 1}</span>
                </span>
                <span className="absolute bottom-full left-1/2 flex -translate-x-1/2 flex-col whitespace-nowrap max-lg:hidden">
                  <span className="text-body-small-default text-foreground-neutral-subtle">
                    {weeks}
                  </span>
                  <span className="text-body-medium-strong">{phase}</span>
                </span>
              </button>
            ))}

            <div
              className="absolute left-[96%]"
              style={{ top: `${110 / 3.4}%` }}
            >
              <span className="bg-background-brand-default absolute size-5 -translate-1/2 rounded-full border-4 border-white shadow-sm" />
              <span className="absolute -right-2 bottom-4 flex flex-col text-right whitespace-nowrap">
                <span className="text-body-small-default">Your goal</span>
                <span className="font-serif text-[24px] leading-8 tracking-[-0.4px] lg:text-[28px]">
                  {MEMBER.goal}
                </span>
              </span>
            </div>
          </div>

          <motion.div
            key={link.id}
            aria-live="polite"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="border-border-neutral-subtle bg-background-neutral-default divide-border-neutral-subtle grid border-t max-lg:divide-y lg:grid-cols-3 lg:divide-x"
          >
            <div className="flex flex-col gap-3 p-5 lg:p-6">
              <span className="text-body-medium-default text-foreground-neutral-faded">
                You told us
              </span>
              <span className="flex items-baseline justify-between gap-4">
                <span className="text-title-small-strong">{link.answer}</span>
                <span className="text-title-small-strong">{link.score}/10</span>
              </span>
              <Segments value={link.score} delay={0.1} className="h-2.5" />
            </div>
            <div className="flex flex-col gap-3 p-5 lg:p-6">
              <span className="text-body-medium-default text-foreground-neutral-faded">
                So in {link.weeks.toLowerCase()}, we’ll
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-title-small-strong">{link.phase}</span>
                <p className="text-body-medium-default">{link.action}</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 bg-(--color-blue-100) p-5 lg:p-6">
              <span className="text-body-medium-default text-foreground-neutral-subtle">
                Which gets you closer to hiking
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-title-small-strong">{link.need}</span>
                <p className="text-body-medium-default">{link.outcome}</p>
              </div>
            </div>
          </motion.div>
        </Card>
        <Disclaimer />
      </div>
    </ReportChrome>
  );
}
