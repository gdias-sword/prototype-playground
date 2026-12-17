'use client';

// Animated heroes for the "What you tried" reassurance screen. Each one shows
// the promise in its headline instead of a stock photo.

import mayaPhoto from '@/design/assets/specialists/maya-deon.webp';
import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import { IconStrengthAlt } from '@/design/icons/strength-alt';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { IconVideoCall } from '@/design/icons/video-call';
import { cn } from '@/design/utils';
import { motion, useReducedMotion } from 'motion/react';
import type { ComponentType, ReactNode } from 'react';
import { Hero } from './parts';

const EASE = [0.22, 1, 0.36, 1] as const;
const POP = { type: 'spring', stiffness: 400, damping: 22 } as const;

const CARD =
  'bg-background-neutral-default flex flex-col rounded-3xl p-5 shadow-[0_12px_40px_rgb(0_0_0/0.08)] lg:p-6';
const PILL =
  'bg-background-neutral-default text-body-small-strong absolute right-3 -bottom-5 flex items-center gap-2 rounded-full py-2 pr-4 pl-2 shadow-[0_8px_24px_rgb(0_0_0/0.1)] lg:-right-4';

function Stage({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Hero className="w-full pt-8 pb-12 lg:aspect-4/3 lg:min-h-0">
      <div
        role="img"
        aria-label={label}
        className="relative w-full max-w-sm lg:max-w-md"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {children}
        </motion.div>
      </div>
    </Hero>
  );
}

function Pill({
  delay,
  icon: Icon = IconCheck,
  children,
}: {
  delay: number;
  icon?: ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: EASE }}
      className={PILL}
    >
      <span className="bg-background-brand-default/10 text-foreground-brand-default flex size-6 items-center justify-center rounded-full">
        <Icon className="size-3.5" />
      </span>
      {children}
    </motion.div>
  );
}

// ── Relief chart: what they tried wears off, Sword keeps going ─────────────

type Point = [number, number];

/** A smooth path through every point (Catmull-Rom as cubic Béziers). */
function smooth(points: Point[]) {
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[Math.max(i - 1, 0)];
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const [x3, y3] = points[Math.min(i + 2, points.length - 1)];
    d += ` C${x1 + (x2 - x0) / 6},${y1 + (y2 - y0) / 6} ${x2 - (x3 - x1) / 6},${y2 - (y3 - y1) / 6} ${x2},${y2}`;
  }
  return d;
}

const W = 320;
const H = 132;

// Higher on the chart means more pain. Illustrative only: no real data.
const RELIEF = {
  // Each dose eases the pain, then it comes back.
  meds: {
    legend: 'Pain medication',
    pill: 'Stronger every week',
    icon: IconStrengthAlt,
    points: [
      [0, 20],
      [36, 66],
      [84, 26],
      [124, 68],
      [172, 28],
      [212, 70],
      [260, 30],
      [300, 70],
      [320, 52],
    ],
  },
  // One deep dip, then a slow climb back.
  inject: {
    legend: 'Injections',
    pill: 'Relief that lasts',
    icon: IconCheck,
    points: [
      [0, 20],
      [44, 96],
      [110, 88],
      [200, 54],
      [320, 30],
    ],
  },
  // Small dips after each visit that don't hold.
  chiro: {
    legend: 'Chiro or massage',
    pill: 'Relief that lasts',
    icon: IconCheck,
    points: [
      [0, 20],
      [28, 48],
      [60, 26],
      [92, 52],
      [124, 28],
      [156, 54],
      [188, 30],
      [220, 54],
      [252, 30],
      [284, 54],
      [320, 32],
    ],
  },
} satisfies Record<
  string,
  {
    legend: string;
    pill: string;
    icon: ComponentType<{ className?: string }>;
    points: Point[];
  }
>;

const SWORD: Point[] = [
  [0, 20],
  [70, 50],
  [150, 84],
  [230, 104],
  [320, 112],
];

export type ReliefKind = keyof typeof RELIEF;

/** Reveals children left to right, so dashed lines draw in too. */
function Wipe({
  id,
  delay,
  duration,
  children,
}: {
  id: string;
  delay: number;
  duration: number;
  children: ReactNode;
}) {
  const isReduced = useReducedMotion();
  return (
    <>
      <clipPath id={id}>
        <motion.rect
          x={-4}
          y={-4}
          height={H + 8}
          initial={{ width: isReduced ? W + 8 : 0 }}
          animate={{ width: W + 8 }}
          transition={{ delay, duration, ease: [0.45, 0, 0.25, 1] }}
        />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  );
}

export function ReliefChartHero({ kind }: { kind: ReliefKind }) {
  const { legend, pill, icon, points } = RELIEF[kind];
  const swordPath = smooth(SWORD);
  const [endX, endY] = SWORD[SWORD.length - 1];
  return (
    <Stage
      label={`Chart: with ${legend.toLowerCase()} the pain comes back. With Sword it goes down and stays down.`}
    >
      <div className={cn(CARD, 'gap-4')}>
        <div className="flex items-center justify-between gap-3">
          <span className="text-body-medium-strong">Your pain over time</span>
        </div>
        <div className="text-body-small-default text-foreground-neutral-faded flex flex-wrap gap-x-4 gap-y-1">
          <span className="flex items-center gap-2">
            <svg width="16" height="2" aria-hidden>
              <line
                x1="0"
                y1="1"
                x2="16"
                y2="1"
                strokeWidth="2"
                strokeDasharray="3 3"
                className="stroke-border-neutral-strong"
              />
            </svg>
            {legend}
          </span>
          <span className="text-foreground-neutral-default flex items-center gap-2">
            <span className="bg-foreground-brand-default h-0.5 w-4 rounded-full" />
            With Sword
          </span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible">
          <defs>
            <linearGradient id="relief-area" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-background-brand-default)"
                stopOpacity="0.18"
              />
              <stop
                offset="100%"
                stopColor="var(--color-background-brand-default)"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          {[0, H / 2, H].map((y) => (
            <line
              key={y}
              x1="0"
              x2={W}
              y1={y}
              y2={y}
              strokeWidth="1"
              className="stroke-border-neutral-faded"
            />
          ))}
          <Wipe id={`relief-tried-${kind}`} delay={0.5} duration={1.4}>
            <path
              d={smooth(points)}
              fill="none"
              strokeWidth="2.5"
              strokeDasharray="5 5"
              strokeLinecap="round"
              className="stroke-border-neutral-strong"
            />
          </Wipe>
          <Wipe id={`relief-sword-${kind}`} delay={1.7} duration={1.2}>
            <path
              d={`${swordPath} L${W},${H} L0,${H} Z`}
              fill="url(#relief-area)"
            />
            <path
              d={swordPath}
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="stroke-foreground-brand-default"
            />
          </Wipe>
          <motion.circle
            cx={endX}
            cy={endY}
            r="6"
            strokeWidth="3"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ ...POP, delay: 2.8 }}
            style={{ transformOrigin: `${endX}px ${endY}px` }}
            className="fill-background-neutral-default stroke-foreground-brand-default"
          />
        </svg>
        <div className="text-body-small-default text-foreground-neutral-faded flex justify-between">
          <span>Today</span>
          <span>3 months</span>
        </div>
      </div>
      <Pill delay={3} icon={icon}>
        {pill}
      </Pill>
    </Stage>
  );
}

// ── Same care at home: your PT, without the clinic ─────────────────────────

const PERKS = ['No commute', 'No waitlist', 'Sessions at home'];

export function HomeCareHero() {
  return (
    <Stage label="Your physical therapist, Maya, reviews your session from home and adjusts your plan.">
      <div className={cn(CARD, 'gap-5')}>
        <div className="flex items-center gap-3">
          <span className="relative">
            <img
              alt=""
              src={assetSrc(mayaPhoto)}
              className="size-12 rounded-full object-cover"
            />
            <span className="border-background-neutral-default absolute right-0 bottom-0 size-3.5 rounded-full border-2 bg-background-positive-default" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-body-medium-strong">Maya Deon, DPT</span>
            <span className="text-body-small-default text-foreground-neutral-faded">
              Your physical therapist
            </span>
          </span>
          <span className="bg-background-brand-default/10 text-foreground-brand-default flex size-10 items-center justify-center rounded-full">
            <IconVideoCall className="size-5" />
          </span>
        </div>
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...POP, delay: 0.7 }}
          style={{ transformOrigin: 'top left' }}
          className="bg-background-neutral-faded text-body-medium-default rounded-2xl rounded-tl-sm px-4 py-3"
        >
          Great session today! I’ve adjusted tomorrow’s exercises based on how
          it went.
        </motion.p>
        <div className="flex flex-wrap gap-2">
          {PERKS.map((perk, index) => (
            <motion.span
              key={perk}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...POP, delay: 1.4 + index * 0.15 }}
              className="bg-background-brand-default/10 text-foreground-brand-default text-body-small-strong flex items-center gap-1.5 rounded-full py-1.5 pr-3 pl-2"
            >
              <IconCheck className="size-3.5" />
              {perk}
            </motion.span>
          ))}
        </div>
      </div>
    </Stage>
  );
}

// ── A first step: a short first session that checks itself off ─────────────

const FIRST_SESSION = [
  ['Pelvic tilts', '10 reps'],
  ['Knee to chest', '8 reps'],
  ['Cat-cow stretch', '30 sec'],
];
const FIRST_START = 0.8;
const FIRST_STEP = 0.6;

export function FirstSessionHero() {
  const done = FIRST_START + FIRST_SESSION.length * FIRST_STEP;
  return (
    <Stage label="Your first session: three short exercises, about 12 minutes, checked off one by one.">
      <div className={cn(CARD, 'gap-4')}>
        <div className="flex items-center justify-between">
          <span className="text-body-medium-strong">Your first session</span>
          <span className="text-body-small-default text-foreground-neutral-faded flex items-center gap-1.5">
            <IconTimerClock className="size-4" />
            12 min
          </span>
        </div>
        <ul className="flex flex-col gap-3">
          {FIRST_SESSION.map(([name, amount], index) => {
            const at = FIRST_START + index * FIRST_STEP;
            return (
              <li key={name} className="flex items-center gap-3">
                <span className="border-border-neutral-default relative flex size-8 shrink-0 items-center justify-center rounded-full border-2">
                  <span className="text-body-small-strong text-foreground-neutral-faded">
                    {index + 1}
                  </span>
                  <motion.span
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ ...POP, delay: at }}
                    className="bg-background-brand-default text-foreground-neutral-inverse absolute -inset-0.5 flex items-center justify-center rounded-full"
                  >
                    <IconCheck className="size-4" />
                  </motion.span>
                </span>
                <span className="text-body-medium-default flex-1">{name}</span>
                <span className="text-body-small-default text-foreground-neutral-faded">
                  {amount}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="bg-background-neutral-faded h-1.5 overflow-hidden rounded-full">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              delay: FIRST_START - 0.2,
              duration: FIRST_SESSION.length * FIRST_STEP,
              ease: 'linear',
            }}
            className="bg-background-brand-default h-full origin-left rounded-full"
          />
        </div>
      </div>
      <Pill delay={done}>Day 1 done</Pill>
    </Stage>
  );
}

/** The hero for whichever reassurance message the screen shows. */
export function TriedHero({ kind }: { kind: string }) {
  if (kind === 'inperson') return <HomeCareHero />;
  if (kind in RELIEF) return <ReliefChartHero kind={kind as ReliefKind} />;
  return <FirstSessionHero />;
}
