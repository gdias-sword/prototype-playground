'use client';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/design/components/tooltip';
import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import { useState, type PointerEvent, type ReactNode } from 'react';
import {
  botherWord,
  estimate,
  estimateRange,
  MEDICATION,
  MEMBER,
  WEEKS,
} from './insights';
import { EASE } from './parts';

const ARC = 'M14 100 A86 86 0 0 1 186 100';

/** Half-circle gauge. The lighter arc shows how far the estimate reaches. */
export function Gauge({
  value,
  potential,
  max,
  label,
  isSeverity,
  children,
  className,
}: {
  value: number;
  potential?: number;
  max: number;
  label: string;
  isSeverity?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn('relative mx-auto w-full', className)}
    >
      <svg viewBox="0 0 200 110" className="w-full" aria-hidden>
        <defs>
          <linearGradient id="gauge-severity">
            <stop offset="0" stopColor="var(--color-blue-500)" />
            <stop offset="0.55" stopColor="var(--color-lilac-400)" />
            <stop offset="1" stopColor="var(--color-red-500)" />
          </linearGradient>
        </defs>
        <g fill="none" strokeWidth="13" strokeLinecap="round">
          <path d={ARC} stroke="var(--color-gray-200)" />
          {potential !== undefined && (
            <motion.path
              d={ARC}
              stroke="var(--color-blue-200)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: potential / max }}
              transition={{ delay: 0.9, duration: 1.2, ease: EASE }}
            />
          )}
          <motion.path
            d={ARC}
            stroke={
              isSeverity
                ? 'url(#gauge-severity)'
                : 'var(--color-background-brand-default)'
            }
            initial={{ pathLength: 0 }}
            animate={{ pathLength: value / max }}
            transition={{ delay: 0.4, duration: 1.1, ease: EASE }}
          />
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
        {children}
      </div>
    </div>
  );
}

function smooth(points: (readonly [number, number])[]) {
  return points
    .map(([x, y], index) => {
      if (!index) return `${x} ${y}`;
      const before = points[index - 2] ?? points[index - 1];
      const start = points[index - 1];
      const after = points[index + 1] ?? points[index];
      return `C${start[0] + (x - before[0]) / 6} ${start[1] + (y - before[1]) / 6} ${x - (after[0] - start[0]) / 6} ${y - (after[1] - start[1]) / 6} ${x} ${y}`;
    })
    .join(' ');
}

const weeks = Array.from({ length: WEEKS + 1 }, (_, week) => week);
const toX = (week: number) => (week / WEEKS) * 100;
const toY = (score: number) => 100 - score * 10;

/** Estimated pain over the first 8 weeks, with the likely range around it. */
export function ForecastChart({
  week,
  onWeekChange,
  className,
  plotClassName,
}: {
  week?: number;
  onWeekChange?: (week: number) => void;
  className?: string;
  plotClassName?: string;
}) {
  const [hovered, setHovered] = useState<number>();
  const active = week ?? hovered;
  const line = smooth(
    weeks.map((w) => [toX(w), toY(estimate(MEMBER.pain, w))] as const),
  );
  const top = smooth(
    weeks.map((w) => [toX(w), toY(estimateRange(MEMBER.pain, w)[1])] as const),
  );
  const bottom = smooth(
    weeks
      .map((w) => [toX(w), toY(estimateRange(MEMBER.pain, w)[0])] as const)
      .reverse(),
  );

  function handlePointer(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const next = Math.round(((event.clientX - left) / width) * WEEKS);
    (onWeekChange ?? setHovered)(Math.min(WEEKS, Math.max(0, next)));
  }

  return (
    <div
      role="img"
      aria-label={`Estimated pain: ${MEMBER.pain} out of 10 today, about ${Math.round(estimate(MEMBER.pain, 4))} at week 4 and about ${Math.round(estimate(MEMBER.pain, 8))} at week 8.`}
      className={cn('grid grid-cols-[auto_1fr] gap-x-3 gap-y-2', className)}
    >
      <div className="text-body-small-default text-foreground-neutral-faded relative w-4 text-right tabular-nums">
        {[0, 5, 10].map((tick) => (
          <span
            key={tick}
            className="absolute right-0 -translate-y-1/2"
            style={{ top: `${toY(tick)}%` }}
          >
            {tick}
          </span>
        ))}
      </div>
      <div
        className={cn(
          'relative h-44 cursor-crosshair touch-pan-y',
          plotClassName,
        )}
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={() => setHovered(undefined)}
      >
        {[0, 5, 10].map((tick) => (
          <span
            key={tick}
            className="bg-border-neutral-subtle absolute inset-x-0 h-px"
            style={{ top: `${toY(tick)}%` }}
          />
        ))}
        <motion.svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden
          initial={{ clipPath: 'inset(-10% 100% -10% -2%)' }}
          animate={{ clipPath: 'inset(-10% -2% -10% -2%)' }}
          transition={{ delay: 0.5, duration: 1.4, ease: EASE }}
        >
          <path
            d={`M${top} L${bottom} Z`}
            fill="var(--color-blue-500)"
            fillOpacity="0.12"
          />
          <path
            d={`M${line}`}
            fill="none"
            stroke="var(--color-blue-500)"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </motion.svg>
        <Dot week={0} />
        {active === undefined ? (
          <>
            <Dot week={WEEKS} />
            {[0, WEEKS].map((end) => (
              <span
                key={end}
                className={cn(
                  'text-title-small-strong pointer-events-none absolute -translate-y-[calc(100%+12px)]',
                  end && '-translate-x-full',
                )}
                style={{
                  left: `${toX(end)}%`,
                  top: `${toY(estimate(MEMBER.pain, end))}%`,
                }}
              >
                {end
                  ? `~${Math.round(estimate(MEMBER.pain, end))}`
                  : MEMBER.pain}
              </span>
            ))}
          </>
        ) : (
          <>
            <span
              className="bg-foreground-neutral-faded absolute inset-y-0 w-px"
              style={{ left: `${toX(active)}%` }}
            />
            <Dot week={active} isActive />
          </>
        )}
        {week === undefined && hovered !== undefined && (
          <span
            className="bg-background-neutral-inverse text-foreground-neutral-inverse text-body-small-default pointer-events-none absolute top-0 z-10 -translate-y-1/2 rounded-lg px-2.5 py-1.5 whitespace-nowrap"
            style={{
              left: `${toX(hovered)}%`,
              translate: `${-toX(hovered)}% 0`,
            }}
          >
            <strong className="font-semibold">
              {estimate(MEMBER.pain, hovered).toFixed(hovered ? 1 : 0)}/10
            </strong>{' '}
            {hovered ? `Week ${hovered}` : 'Today'}
          </span>
        )}
      </div>
      <div className="text-body-small-default text-foreground-neutral-faded relative col-start-2 h-4">
        {[0, 2, 4, 6, 8].map((tick) => (
          <span
            key={tick}
            className={cn(
              'absolute whitespace-nowrap',
              tick === WEEKS
                ? '-translate-x-full'
                : tick > 0 && '-translate-x-1/2',
              tick % 4 && 'max-sm:hidden',
            )}
            style={{ left: `${toX(tick)}%` }}
          >
            {tick ? `Week ${tick}` : 'Today'}
          </span>
        ))}
      </div>
    </div>
  );
}

function Dot({ week, isActive }: { week: number; isActive?: boolean }) {
  return (
    <span
      className={cn(
        'border-background-neutral-default bg-background-brand-default pointer-events-none absolute -translate-1/2 rounded-full border-2 shadow-sm',
        isActive ? 'size-5 border-4' : 'size-3.5',
      )}
      style={{
        left: `${toX(week)}%`,
        top: `${toY(estimate(MEMBER.pain, week))}%`,
      }}
    />
  );
}

/** How much each activity they picked bothers them, on the 0–10 scale they used. */
export function BotherBars({ isLarge }: { isLarge?: boolean }) {
  return (
    <ul className={cn('flex flex-col', isLarge ? 'gap-10' : 'gap-5')}>
      {MEMBER.struggles.map(({ id, label, score, detail }, index) => (
        <li key={id} className="flex flex-col gap-2">
          <div className="flex items-end justify-between gap-4">
            <span className="flex flex-col">
              <span
                className={
                  isLarge ? 'text-title-large-strong' : 'text-body-large-strong'
                }
              >
                {label}
              </span>
              <span className="text-body-small-default text-foreground-neutral-faded">
                {detail}
              </span>
            </span>
            <span className="flex shrink-0 flex-col items-end">
              <span
                className={
                  isLarge
                    ? 'text-display-medium-strong'
                    : 'text-title-medium-strong'
                }
              >
                {score}
                <span className="text-body-small-default text-foreground-neutral-faded">
                  /10
                </span>
              </span>
              <span className="text-body-small-default text-foreground-neutral-faded">
                {botherWord(score)}
              </span>
            </span>
          </div>
          <Segments
            value={score}
            delay={0.5 + index * 0.2}
            className={isLarge ? 'h-6 gap-1.5' : 'h-2.5'}
          />
        </li>
      ))}
    </ul>
  );
}

export function Segments({
  value,
  delay = 0.5,
  className,
}: {
  value: number;
  delay?: number;
  className?: string;
}) {
  return (
    <span aria-hidden className={cn('flex gap-1', className)}>
      {Array.from({ length: 10 }, (_, index) => (
        <span
          key={index}
          className="relative flex-1 overflow-hidden rounded-[4px] bg-(--color-blue-100)"
        >
          {index < value && (
            <motion.span
              className="bg-background-brand-default absolute inset-0 origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                delay: delay + index * 0.05,
                duration: 0.3,
                ease: EASE,
              }}
            />
          )}
        </span>
      ))}
    </span>
  );
}

// Standard clinical windows for back pain: acute to 6 weeks, subacute to 3 months.
const STAGES = [
  { label: 'Early', end: 1.4, note: 'Up to 6 weeks' },
  { label: 'Recovering', end: 3, note: '6 weeks to 3 months' },
  { label: 'Long-lasting', end: 5, note: 'After 3 months' },
];

/** Where their start date falls on the usual stages of back pain. */
export function HealingWindow({ isLarge }: { isLarge?: boolean }) {
  const [from, to] = MEMBER.sinceMonths;
  return (
    <div
      role="img"
      aria-label="Your pain started 1 to 3 months ago, before the 3-month mark when back pain is considered long-lasting."
      className="flex flex-col"
    >
      <div
        className={cn('relative', isLarge ? 'h-16' : 'h-11')}
        style={{ left: `${from * 20}%`, width: `${(to - from) * 20}%` }}
      >
        <span className="bg-background-brand-default text-foreground-neutral-inverse text-body-small-strong absolute top-0 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 whitespace-nowrap">
          You’re here
        </span>
        <span className="border-background-brand-default absolute inset-x-0 bottom-1.5 h-2 rounded-t-md border-2 border-b-0" />
      </div>
      <div className={cn('flex gap-0.5', isLarge ? 'h-10' : 'h-4')}>
        {STAGES.map(({ label, end }, index) => (
          <motion.span
            key={label}
            className={cn(
              'origin-left first:rounded-l-lg last:rounded-r-lg',
              [
                'bg-(--color-blue-200)',
                'bg-(--color-blue-300)',
                'bg-(--color-gray-300)',
              ][index],
            )}
            style={{ flex: end - (STAGES[index - 1]?.end ?? 0) }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4 + index * 0.2, duration: 0.5, ease: EASE }}
          />
        ))}
      </div>
      <div className="flex gap-0.5 pt-2">
        {STAGES.map(({ label, end, note }, index) => (
          <span
            key={label}
            className="flex min-w-0 flex-col pr-1"
            style={{ flex: end - (STAGES[index - 1]?.end ?? 0) }}
          >
            <span className="text-body-small-strong">{label}</span>
            <span className="text-body-small-default text-foreground-neutral-faded">
              {note}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** PLACEHOLDER cadence: three mornings a week, shown over the first four weeks. */
export function Rhythm() {
  return (
    <div
      role="img"
      aria-label="Suggested rhythm: sessions on Monday, Wednesday and Friday mornings for the first four weeks."
      className="flex flex-col gap-1.5"
    >
      <div className="text-body-small-default text-foreground-neutral-faded grid grid-cols-[48px_repeat(7,1fr)] gap-1.5 text-center">
        <span />
        {DAYS.map((day, index) => (
          <span key={index}>{day}</span>
        ))}
      </div>
      {[1, 2, 3, 4].map((week) => (
        <div
          key={week}
          className="grid grid-cols-[48px_repeat(7,1fr)] items-center gap-1.5"
        >
          <span className="text-body-small-default text-foreground-neutral-faded">
            Week {week}
          </span>
          {DAYS.map((_, day) => (
            <motion.span
              key={day}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.5 + (week * 7 + day) * 0.015,
                duration: 0.3,
                ease: EASE,
              }}
              className={cn(
                'h-6 rounded-md',
                [0, 2, 4].includes(day)
                  ? week === 1 && day === 0
                    ? 'bg-background-brand-default'
                    : 'bg-(--color-blue-300)'
                  : 'bg-background-neutral-subtle',
              )}
            />
          ))}
        </div>
      ))}
      <div className="text-body-small-default text-foreground-neutral-faded flex gap-4 pt-2">
        {[
          ['bg-background-brand-default', 'First session'],
          ['bg-(--color-blue-300)', 'Morning session'],
        ].map(([color, label]) => (
          <span key={label} className="flex items-center gap-1.5">
            <span className={cn('size-2.5 rounded-[3px]', color)} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Members using pain medication, out of every 100, at the start and end of the study. */
export function MedicationDots() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {(
        [
          ['At the start', MEDICATION.start],
          ['By the end', MEDICATION.end],
        ] as const
      ).map(([label, value]) => (
        <Tooltip key={label}>
          <TooltipTrigger
            render={<div tabIndex={0} />}
            className="flex flex-col gap-3 rounded-lg outline-offset-4"
          >
            <span className="flex flex-col">
              <span className="text-title-large-strong">
                {Math.round(value)}%
              </span>
              <span className="text-body-small-default text-foreground-neutral-faded">
                {label}
              </span>
            </span>
            <span aria-hidden className="grid w-full grid-cols-10 gap-1">
              {Array.from({ length: 100 }, (_, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.006, duration: 0.3 }}
                  className={cn(
                    'aspect-square rounded-full',
                    index < Math.round(value)
                      ? 'bg-background-brand-default'
                      : 'bg-(--color-blue-100)',
                  )}
                />
              ))}
            </span>
          </TooltipTrigger>
          <TooltipContent>
            {value}% used pain medication {label.toLowerCase()}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
