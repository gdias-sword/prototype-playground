'use client';

// "Your results" layouts. All three show where the member is today (pain,
// body area, what's hard, how long it's been) and their goal as the future
// state. They differ in how loud they are:
// snapshot — Today | Goal split card, compact pieces on the left.
// bento    — Today | Goal split card, the left side as a grid of tiles.
// story    — Stacked full-width cards, today first, then the goal.

import { BODY_SPOTS, GOAL_SCENES } from './parts';
import shieldCross from './assets/shield-cross.svg';
import { SwordLogo } from '@/design/assets/logos/sword';
import meshGradient from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import { assetSrc, EASE } from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import { ArrowDown, ArrowRight, type LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import type { StaticImageData } from 'next/image';
import type { ReactNode } from 'react';

export type ResultsVariant =
  'figma' | 'current' | 'snapshot' | 'snapshot-goal' | 'bento' | 'story';

export type AreaVisual = 'photo' | 'heat' | 'zoom' | 'label';

export type ResultsProps = {
  areaLabel: string;
  /** Body map key: an area id, or upper/lower for the back. */
  areaKey: string;
  side?: string;
  areaVisual?: AreaVisual;
  areaImage: StaticImageData | string;
  /** 0–10. Missing on the get stronger path without pain. */
  pain?: number;
  /** One per struggle they picked, 0–10. */
  struggles: {
    label: string;
    value: number;
    description?: string;
    icon?: LucideIcon;
  }[];
  /** The "when did it start" answer id, if asked. */
  when?: string;
  reason: string;
  goalId: string;
  goal: { headline: string; icon: LucideIcon };
};

const STAGES = [
  { id: 'early', label: 'Early', hint: 'Up to 6 weeks' },
  { id: 'recovering', label: 'Recovering', hint: '6 weeks to 3 months' },
  { id: 'long', label: 'Long-lasting', hint: 'After 3 months' },
];
const STAGE_OF: Record<string, string> = {
  lt2: 'early',
  '2to4': 'early',
  lt6w: 'early',
  '1to3': 'recovering',
  '6wto3m': 'recovering',
  gt3: 'long',
  '3to12m': 'long',
  gt1y: 'long',
};

function painWord(n: number) {
  return n === 0 ? 'No pain' : n <= 3 ? 'Mild' : n <= 6 ? 'Moderate' : 'Severe';
}
function botherWord(n: number) {
  return n === 0
    ? 'Not at all'
    : n <= 3
      ? 'A little'
      : n <= 6
        ? 'Quite a bit'
        : 'Severely';
}

/** The headline metric: pain, or how much it holds them back when there's no pain. */
function mainMetric({ pain, struggles }: ResultsProps) {
  if (pain !== undefined)
    return { label: 'Pain level', value: pain, word: painWord(pain) };
  const value = struggles.length
    ? Math.round(
        struggles.reduce((sum, s) => sum + s.value, 0) / struggles.length,
      )
    : 5;
  return {
    label: 'How much it holds you back',
    value,
    word: botherWord(value),
  };
}

function whenTitle(reason: string) {
  return reason === 'surgery'
    ? 'Since your surgery'
    : reason === 'injury'
      ? 'Since your injury'
      : 'How long it’s been';
}

// ─── Pieces ─────────────────────────────────────────────────────────────────

const GRADIENT_STOPS = (
  <>
    <stop offset="0%" stopColor="var(--color-blue-500)" />
    <stop offset="60%" stopColor="var(--color-lilac-400)" />
    <stop offset="100%" stopColor="var(--color-red-400)" />
  </>
);

/** Half-circle gauge, filled to value/10. */
function PainGauge({
  value,
  word,
  size = 'large',
}: {
  value: number;
  word: string;
  size?: 'small' | 'large';
}) {
  const id = `gauge-${size}`;
  const arc = 'M20 100 A80 80 0 0 1 180 100';
  return (
    <div className="flex w-full flex-col items-center gap-1">
      <div
        className={cn(
          'relative w-full',
          size === 'small' ? 'max-w-40' : 'max-w-72',
        )}
      >
        <svg viewBox="0 0 200 110" className="w-full overflow-visible">
          <defs>
            <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
              {GRADIENT_STOPS}
            </linearGradient>
          </defs>
          <path
            d={arc}
            fill="none"
            stroke="var(--color-gray-200)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <motion.path
            d={arc}
            fill="none"
            stroke={`url(#${id})`}
            strokeWidth="16"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: Math.max(value / 10, 0.001) }}
            transition={{ delay: 0.3, duration: 1.1, ease: EASE }}
          />
        </svg>
        <span
          className={cn(
            'absolute inset-x-0 bottom-0 text-center leading-none',
            size === 'small'
              ? 'text-title-large-strong'
              : 'text-display-large-strong',
          )}
        >
          {value}
        </span>
      </div>
      <span className="text-body-small-default text-foreground-neutral-faded whitespace-nowrap">
        out of 10 · {word}
      </span>
    </div>
  );
}

/** A 0–10 bar with a knob, like the bother slider. */
function StruggleBar({
  label,
  value,
  description,
  delay = 0,
}: {
  label: string;
  value: number;
  description?: string;
  delay?: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-body-medium-default">{label}</span>
        <span className="text-body-medium-strong shrink-0">
          {value}/10 · {botherWord(value)}
        </span>
      </div>
      <div className="relative h-2 rounded-full bg-(--color-gray-200)">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-(--color-blue-500) to-(--color-lilac-400)"
          initial={{ width: 0 }}
          animate={{ width: `${value * 10}%` }}
          transition={{ delay, duration: 0.8, ease: EASE }}
        />
        <motion.span
          className="bg-background-neutral-default absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-(--color-lilac-400)"
          initial={{ left: '0%' }}
          animate={{ left: `${value * 10}%` }}
          transition={{ delay, duration: 0.8, ease: EASE }}
        />
      </div>
      {description && (
        <span className="text-body-small-default text-foreground-neutral-faded">
          {description}
        </span>
      )}
    </div>
  );
}

/** Early / Recovering / Long-lasting, with "You're here" over their stage. */
function StageBar({ when, isCompact }: { when?: string; isCompact?: boolean }) {
  const stage = STAGE_OF[when ?? ''] ?? 'recovering';
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-3 gap-1">
        {STAGES.map((item) => (
          <div key={item.id} className="relative flex flex-col items-center">
            {item.id === stage && !isCompact && (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-background-brand-default text-foreground-neutral-inverse text-body-small-strong mb-2 rounded-full px-3 py-1 whitespace-nowrap"
              >
                You’re here
              </motion.span>
            )}
            <span
              className={cn(
                'mt-auto h-3 w-full',
                item.id === 'early' && 'rounded-l-full',
                item.id === 'long' && 'rounded-r-full',
                item.id === stage
                  ? 'bg-(--color-blue-400)'
                  : item.id === 'long'
                    ? 'bg-(--color-gray-200)'
                    : 'bg-(--color-blue-100)',
              )}
            />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1">
        {STAGES.map((item) => (
          <span key={item.id} className="flex flex-col">
            <span
              className={cn(
                'text-body-small-strong',
                item.id !== stage && 'text-foreground-neutral-faded',
              )}
            >
              {item.label}
            </span>
            {!isCompact && (
              <span className="text-body-small-default text-foreground-neutral-faded">
                {item.hint}
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The same figure as the care profile's body map, in neutral grey. */
const BODY_PATHS = (
  <>
    <ellipse cx="60" cy="23" rx="13" ry="15.5" />
    <path d="M54 35 h12 v14 h-12 z" />
    <path d="M45 47 Q60 44 75 47 L83 50 Q91 53 90 62 L86 92 Q82 104 81 116 L83 138 Q72 147 60 147 Q48 147 37 138 L39 116 Q38 104 34 92 L30 62 Q29 53 37 50 Z" />
    <path d="M31 56 Q25 58 24 68 L22 100 L17 146 Q16 153 21 154 Q26 155 27 148 L34 104 L38 72 Z" />
    <path d="M89 56 Q95 58 96 68 L98 100 L103 146 Q104 153 99 154 Q94 155 93 148 L86 104 L82 72 Z" />
    <path d="M38 134 Q36 168 41 198 L42 252 Q40 262 46 264 L54 264 Q57 262 54 254 L55 198 Q59 172 59 146 Z" />
    <path d="M82 134 Q84 168 79 198 L78 252 Q80 262 74 264 L66 264 Q63 262 66 254 L65 198 Q61 172 61 146 Z" />
  </>
);

function spotsFor(area: string, side?: string) {
  const all = BODY_SPOTS[area] ?? BODY_SPOTS.back;
  if (all.length === 2 && side === 'right') return [all[0]];
  if (all.length === 2 && side === 'left') return [all[1]];
  return all;
}

/** Body figure with a heat glow on the area: bigger and redder the more it hurts. */
function HeatBody({
  area,
  side,
  intensity,
  isZoomed,
  className,
}: {
  area: string;
  side?: string;
  intensity: number;
  isZoomed?: boolean;
  className?: string;
}) {
  const spots = spotsFor(area, side);
  const id = `heat-${area}-${isZoomed ? 'zoom' : 'full'}`;
  // Zoomed: a close-up box around the spot(s), clamped to the figure.
  const xs = spots.map(([x]) => x);
  const ys = spots.map(([, y]) => y);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const w = Math.max(64, Math.max(...xs) - Math.min(...xs) + 40);
  const box = isZoomed
    ? `${Math.max(0, Math.min(120 - w, cx - w / 2))} ${Math.max(0, Math.min(280 - w, cy - w / 2))} ${w} ${w}`
    : '0 0 120 280';
  const radius = isZoomed ? 12 + intensity * 1.6 : 18 + intensity * 2;
  return (
    <svg viewBox={box} className={className} aria-hidden>
      <defs>
        <radialGradient id={id}>
          <stop
            offset="0%"
            stopColor="var(--color-red-500)"
            stopOpacity={0.55 + intensity * 0.045}
          />
          <stop
            offset="45%"
            stopColor="var(--color-lilac-400)"
            stopOpacity="0.6"
          />
          <stop
            offset="100%"
            stopColor="var(--color-blue-400)"
            stopOpacity="0"
          />
        </radialGradient>
      </defs>
      <g className="fill-(--color-gray-200)">{BODY_PATHS}</g>
      {spots.map(([x, y]) => (
        <motion.circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={radius}
          fill={`url(#${id})`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.08, 1], opacity: 1 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ delay: 0.4, duration: 1.2, ease: EASE }}
        />
      ))}
    </svg>
  );
}

/** The pain area, drawn the way the "Pain area visual" switch says. */
function AreaVisualBox(props: ResultsProps & { intensity: number }) {
  const visual = props.areaVisual ?? 'photo';
  if (visual === 'photo')
    return (
      <AreaPhoto
        image={props.areaImage}
        label={props.areaLabel}
        className="aspect-square w-28 shrink-0"
      />
    );
  const sideText =
    props.side === 'both'
      ? 'Both sides'
      : props.side
        ? `${props.side[0].toUpperCase()}${props.side.slice(1)} side`
        : undefined;
  if (visual === 'label')
    return (
      <div className="bg-background-neutral-faded flex w-36 shrink-0 items-center gap-3 self-stretch rounded-2xl p-3">
        <HeatBody
          area={props.areaKey}
          side={props.side}
          intensity={props.intensity}
          className="h-24 w-auto shrink-0"
        />
        <span className="flex min-w-0 flex-col">
          <span className="text-body-small-default text-foreground-neutral-faded">
            Pain area
          </span>
          <span className="text-body-large-strong">{props.areaLabel}</span>
          {sideText && (
            <span className="text-body-small-default text-foreground-neutral-faded">
              {sideText}
            </span>
          )}
        </span>
      </div>
    );
  return (
    <div className="bg-background-neutral-faded relative flex w-28 shrink-0 items-center justify-center self-stretch overflow-hidden rounded-2xl">
      <HeatBody
        area={props.areaKey}
        side={props.side}
        intensity={props.intensity}
        isZoomed={visual === 'zoom'}
        className={visual === 'zoom' ? 'size-full' : 'h-36 w-auto py-2'}
      />
      <span className="bg-background-neutral-default text-body-small-strong absolute bottom-2 left-2 rounded-full px-2.5 py-1 shadow-sm">
        {props.areaLabel}
      </span>
    </div>
  );
}

function AreaPhoto({
  image,
  label,
  className,
}: {
  image: ResultsProps['areaImage'];
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'bg-background-neutral-faded relative overflow-hidden rounded-2xl',
        className,
      )}
    >
      <img
        alt=""
        src={assetSrc(image)}
        className="absolute inset-0 size-full object-cover"
      />
      <span className="bg-background-neutral-default text-body-small-strong absolute bottom-2 left-2 rounded-full px-2.5 py-1 shadow-sm">
        {label}
      </span>
    </div>
  );
}

function GoalPanel({
  goalId,
  goal,
  isLarge,
  className,
  children,
}: Pick<ResultsProps, 'goalId' | 'goal'> & {
  isLarge?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const scene = GOAL_SCENES[goalId] ?? GOAL_SCENES.other;
  const Icon = goal.icon;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className={cn(
        'bg-background-brand-default/10 relative flex flex-col justify-center gap-4 overflow-hidden p-5 lg:p-8',
        className,
      )}
    >
      <img
        alt=""
        src={assetSrc(meshGradient)}
        className="absolute -right-1/4 -bottom-1/2 w-[140%] max-w-none opacity-70"
      />
      <span
        className={cn(
          'relative flex items-center justify-center rounded-2xl bg-gradient-to-br shadow-sm',
          scene.sky,
          isLarge ? 'size-20' : 'size-14',
        )}
      >
        <Icon
          className={cn(isLarge ? 'size-10' : 'size-7', scene.icon)}
          strokeWidth={1.5}
        />
      </span>
      <span className="relative flex flex-col gap-1">
        <span className="text-body-small-strong text-foreground-brand-default">
          Your goal
        </span>
        <span
          className={
            isLarge ? 'text-display-small-strong' : 'text-title-large-strong'
          }
        >
          {goal.headline}
        </span>
      </span>
      {children}
    </motion.div>
  );
}

function Seam() {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, duration: 0.4 }}
      className="bg-background-neutral-default text-foreground-brand-default border-border-neutral-subtle absolute top-1/2 z-10 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border shadow-md max-lg:hidden"
      style={{ left: 'var(--seam)' }}
    >
      <ArrowRight className="size-5" />
    </motion.span>
  );
}

function Heading({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-body-large-strong">{title}</span>
      {hint && (
        <span className="text-body-small-default text-foreground-neutral-faded">
          {hint}
        </span>
      )}
    </div>
  );
}

function Tile({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'border-border-neutral-subtle bg-background-neutral-default flex flex-col gap-4 rounded-2xl border p-4',
        className,
      )}
    >
      {children}
    </div>
  );
}

// ─── 1. Snapshot: compact, split card ───────────────────────────────────────

export function ResultsSnapshot({
  strugglesAt = 'profile',
  ...props
}: ResultsProps & { strugglesAt?: 'profile' | 'goal' }) {
  const metric = mainMetric(props);
  const hasStruggles = props.struggles.length > 0;
  return (
    <div className="border-border-neutral-subtle relative grid overflow-hidden rounded-3xl border [--seam:50%] lg:grid-cols-2">
      <div className="bg-background-neutral-default flex flex-col gap-5 p-5 lg:p-6 lg:pr-8">
        <Heading title="Your care profile" hint="Where you’re starting from" />
        {/* The area first, then how much it hurts there. */}
        <div className="flex items-end gap-4">
          <AreaVisualBox {...props} intensity={metric.value} />
          <div className="flex flex-1 flex-col items-center gap-1">
            <span className="text-body-small-strong text-foreground-neutral-faded self-start">
              {metric.label}
            </span>
            <PainGauge value={metric.value} word={metric.word} size="small" />
          </div>
        </div>
        {props.when && (
          <div className="flex flex-col gap-2">
            <span className="text-body-small-strong text-foreground-neutral-faded">
              {whenTitle(props.reason)}
            </span>
            <StageBar when={props.when} isCompact />
          </div>
        )}
        {hasStruggles && strugglesAt === 'profile' && (
          <div className="flex flex-col gap-2">
            <span className="text-body-small-strong text-foreground-neutral-faded">
              Hardest right now
            </span>
            <div className="flex flex-wrap gap-2">
              {props.struggles.map((item) => (
                <span
                  key={item.label}
                  className="bg-background-neutral-faded text-body-small-default flex items-center gap-2 rounded-full py-1 pr-1 pl-3"
                >
                  {item.label}
                  <span className="bg-background-neutral-default text-body-small-strong rounded-full px-2 py-0.5">
                    {item.value}/10
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      <GoalPanel goalId={props.goalId} goal={props.goal} className="lg:pl-12">
        {/* The hard activities are what the plan works on, so they sit under the goal. */}
        {hasStruggles && strugglesAt === 'goal' && (
          <div className="relative flex flex-col gap-2">
            <span className="text-body-small-strong text-foreground-neutral-faded">
              Along the way, we’ll make these easier
            </span>
            <ul className="flex flex-col gap-2">
              {props.struggles.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + index * 0.15 }}
                    className="bg-background-neutral-default/80 flex items-center gap-3 rounded-2xl p-2 pr-3"
                  >
                    {Icon && (
                      <span className="bg-background-brand-default/10 text-foreground-brand-default flex size-9 shrink-0 items-center justify-center rounded-xl">
                        <Icon className="size-4.5" strokeWidth={1.75} />
                      </span>
                    )}
                    <span className="text-body-medium-strong min-w-0 flex-1">
                      {item.label}
                    </span>
                    <span className="text-body-small-default text-foreground-neutral-faded shrink-0">
                      Today {item.value}/10
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        )}
      </GoalPanel>
      <Seam />
    </div>
  );
}

// ─── 2. Bento: split card, tiles on the left ────────────────────────────────

export function ResultsBento(props: ResultsProps) {
  const metric = mainMetric(props);
  return (
    <div className="border-border-neutral-subtle relative grid overflow-hidden rounded-3xl border [--seam:62%] lg:grid-cols-[62fr_38fr]">
      <div className="bg-background-neutral-faded grid grid-cols-2 gap-3 p-4 lg:p-5 lg:pr-8">
        <Tile className="items-center justify-between">
          <span className="text-body-small-strong text-foreground-neutral-faded self-start">
            {metric.label}
          </span>
          <PainGauge value={metric.value} word={metric.word} size="small" />
        </Tile>
        <AreaPhoto
          image={props.areaImage}
          label={props.areaLabel}
          className="min-h-40"
        />
        {props.struggles.length > 0 && (
          <Tile className="col-span-2">
            <span className="text-body-small-strong text-foreground-neutral-faded">
              Hardest right now
            </span>
            {props.struggles.map((item, index) => (
              <StruggleBar
                key={item.label}
                label={item.label}
                value={item.value}
                delay={0.3 + index * 0.15}
              />
            ))}
          </Tile>
        )}
        {props.when && (
          <Tile className="col-span-2">
            <span className="text-body-small-strong text-foreground-neutral-faded">
              {whenTitle(props.reason)}
            </span>
            <StageBar when={props.when} />
          </Tile>
        )}
      </div>
      <GoalPanel goalId={props.goalId} goal={props.goal} className="lg:pl-10" />
      <Seam />
    </div>
  );
}

// ─── 3. Story: stacked, most visible ────────────────────────────────────────

export function ResultsStory(props: ResultsProps) {
  const metric = mainMetric(props);
  return (
    <div className="flex flex-col gap-4">
      <span className="text-body-small-strong text-foreground-neutral-faded tracking-wide uppercase">
        Where you are today
      </span>
      <div className="border-border-neutral-subtle bg-background-neutral-default grid gap-4 overflow-hidden rounded-3xl border p-5 sm:grid-cols-[1fr_auto] lg:p-6">
        <div className="flex flex-col items-center gap-4">
          <span className="text-body-large-strong self-start">
            {metric.label}
          </span>
          <PainGauge value={metric.value} word={metric.word} />
        </div>
        <AreaPhoto
          image={props.areaImage}
          label={props.areaLabel}
          className="aspect-[4/3] sm:aspect-auto sm:w-48"
        />
      </div>
      {props.struggles.length > 0 && (
        <div className="border-border-neutral-subtle bg-background-neutral-default flex flex-col gap-5 rounded-3xl border p-5 lg:p-6">
          <Heading title="What’s hard right now" />
          {props.struggles.map((item, index) => (
            <StruggleBar
              key={item.label}
              label={item.label}
              value={item.value}
              description={item.description}
              delay={0.4 + index * 0.15}
            />
          ))}
        </div>
      )}
      {props.when && (
        <div className="border-border-neutral-subtle bg-background-neutral-default flex flex-col gap-4 rounded-3xl border p-5 lg:p-6">
          <Heading title={whenTitle(props.reason)} />
          <StageBar when={props.when} />
        </div>
      )}
      <div className="text-foreground-brand-default flex justify-center">
        <span className="bg-background-brand-default/10 flex size-10 items-center justify-center rounded-full">
          <ArrowDown className="size-5" />
        </span>
      </div>
      <span className="text-body-small-strong text-foreground-neutral-faded tracking-wide uppercase">
        Where you’re going
      </span>
      <GoalPanel
        goalId={props.goalId}
        goal={props.goal}
        isLarge
        className="border-border-neutral-subtle min-h-56 rounded-3xl border"
      />
    </div>
  );
}

// ─── Figma: one card, today only, with our take at the bottom ──────────────

const DURATION: Record<string, { fill: number; word: string }> = {
  lt2: { fill: 0.2, word: 'Recent' },
  '2to4': { fill: 0.4, word: 'Recent' },
  lt6w: { fill: 0.3, word: 'Recent' },
  '1to3': { fill: 0.6, word: 'Ongoing' },
  '6wto3m': { fill: 0.55, word: 'Ongoing' },
  gt3: { fill: 0.9, word: 'Long-lasting' },
  '3to12m': { fill: 0.8, word: 'Long-lasting' },
  gt1y: { fill: 0.95, word: 'Long-lasting' },
};

// Where the "a physical therapist still reviews this" disclaimer lives:
// review   — as the next step: Sword gives the first take, the therapist comes after.
// tray     — in its own translucent card, closing the results card.
// footnote — as the last line of the take, under a hairline.
// upfront  — beside the label, read before the take itself.
export type DisclaimerVariant = 'review' | 'tray' | 'footnote' | 'upfront';

const DISCLAIMER =
  'This is a first take based on your answers. A licensed physical therapist will review them, tailor your plan and reach out if they have any questions.';

/** Black tooltip with a pointer, sitting above a point on a bar. */
function BarTooltip({ at, children }: { at: number; children: ReactNode }) {
  // Keep it inside the card near the ends.
  const align = at < 0.12 ? 'start' : at > 0.88 ? 'end' : ('center' as const);
  return (
    <motion.span
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.3 }}
      className={cn(
        'text-body-small-subtle text-foreground-neutral-inverse absolute bottom-2.5 rounded-lg bg-(--color-gray-900) px-2 py-1 text-xs leading-[18px] whitespace-nowrap max-sm:hidden',
        align === 'center' && '-translate-x-1/2',
        align === 'end' && '-translate-x-full',
      )}
      style={{ left: `${at * 100}%` }}
    >
      {children}
      <span
        className={cn(
          'absolute -bottom-1 size-2 rotate-45 bg-(--color-gray-900)',
          align === 'center' && 'left-1/2 -translate-x-1/2',
          align === 'start' && 'left-2',
          align === 'end' && 'right-2',
        )}
      />
    </motion.span>
  );
}

/** Segmented 4px bar: the gradient fills up to `fill` (0–1), the rest stays grey. */
function SegmentBar({
  segments,
  fill,
  label,
  word,
  tooltip,
}: {
  segments: number;
  fill: number;
  label: string;
  word: string;
  tooltip: string;
}) {
  return (
    <div className="relative flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-body-medium-default text-foreground-neutral-faded text-sm">
          {label}
        </span>
        <span className="text-body-medium-strong text-sm">{word}</span>
      </div>
      <div className="relative">
        <BarTooltip at={fill}>{tooltip}</BarTooltip>
        <div className="flex gap-1">
          {Array.from({ length: segments }, (_, i) => (
            <span
              key={i}
              className="h-1 flex-1 rounded-full bg-(--color-gray-300)"
            />
          ))}
        </div>
        {/* The gradient spans the whole bar, cut off at the fill point and masked to the segments. */}
        <motion.div
          className="absolute bottom-0 left-0 flex h-1 gap-1 overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: `${fill * 100}%` }}
          transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
        >
          <div
            className="flex h-1 shrink-0 gap-1"
            style={{ width: `${100 / Math.max(fill, 0.01)}%` }}
          >
            {Array.from({ length: segments }, (_, i) => (
              <span
                key={i}
                className="h-1 flex-1 rounded-full"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, var(--color-blue-500), var(--color-lilac-400), var(--color-red-400))',
                  backgroundSize: `${segments * 100}% 100%`,
                  backgroundPosition: `${(i / Math.max(segments - 1, 1)) * 100}% 0`,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function ResultsFigma({
  areaThumb,
  areaLabel,
  pain = 0,
  when,
  struggles,
  take,
  takePhoto,
  disclaimer,
}: Pick<ResultsProps, 'areaLabel' | 'pain' | 'when' | 'struggles'> & {
  areaThumb: ResultsProps['areaImage'];
  take: { headline: string; body: string };
  takePhoto: ResultsProps['areaImage'];
  disclaimer: DisclaimerVariant;
}) {
  const duration = DURATION[when ?? ''];
  const whenText: Record<string, string> = {
    lt2: 'Under 2 weeks',
    '2to4': '2–4 weeks',
    '1to3': '1–3 months',
    gt3: '3+ months',
    lt6w: 'Under 6 weeks',
    '6wto3m': '6 weeks–3 months',
    '3to12m': '3–12 months',
    gt1y: '1+ year',
  };
  const hasTray = disclaimer === 'review' || disclaimer === 'tray';
  const photo = (
    <img
      alt=""
      src={assetSrc(takePhoto)}
      className="size-10 shrink-0 rounded-full bg-linear-to-b from-(--color-product-100) to-(--color-product-300) object-cover object-top ring-2 ring-white"
    />
  );
  return (
    <div
      className={cn(
        'relative flex flex-col gap-6 overflow-hidden rounded-3xl border border-white bg-(--color-product-50) px-2 pt-2',
        hasTray ? 'pb-2' : 'pb-6',
      )}
    >
      <img
        alt=""
        src={assetSrc(meshGradient)}
        className="pointer-events-none absolute top-0 left-1/2 size-[1200px] max-w-none -translate-x-1/2 object-cover opacity-50"
      />
      <div className="bg-background-neutral-default relative flex flex-col gap-4 rounded-2xl p-4 shadow-[0_1px_1px_#0000000d,0_8px_20px_#0000000d] sm:gap-6 sm:p-6">
        <div className="flex items-center gap-4">
          <img
            alt=""
            src={assetSrc(areaThumb)}
            className="size-16 shrink-0 rounded-2xl object-cover"
          />
          <div className="flex flex-col gap-0.5">
            <span className="text-body-medium-default text-foreground-neutral-faded text-sm">
              Your pain area
            </span>
            <span className="text-title-large-subtle font-serif font-normal">
              {areaLabel}
            </span>
          </div>
        </div>
        <SegmentBar
          segments={10}
          fill={pain / 10}
          label="Intensity"
          word={painWord(pain)}
          tooltip={`${pain}/10`}
        />
        {duration && when && (
          <SegmentBar
            segments={3}
            fill={duration.fill}
            label="Duration"
            word={duration.word}
            tooltip={whenText[when]}
          />
        )}
        {struggles.length > 0 && (
          <>
            <hr className="border-border-neutral-subtle" />
            <div className="flex flex-col gap-6">
              <span className="text-body-medium-strong text-sm">
                What is bothering you right now
              </span>
              <ul className="flex flex-wrap gap-4">
                {struggles.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.label}
                      className="flex min-w-[200px] flex-1 items-center gap-3"
                    >
                      <span className="text-foreground-brand-default flex size-12 shrink-0 items-center justify-center rounded-xl bg-(--color-product-100)">
                        {Icon && <Icon className="size-6" strokeWidth={1.5} />}
                      </span>
                      <span className="flex flex-col gap-0.5 text-sm">
                        <span className="text-body-medium-strong">
                          {item.label}
                        </span>
                        <span className="text-body-medium-subtle text-foreground-neutral-faded">
                          {botherWord(item.value)} ·{' '}
                          <span className="text-foreground-neutral-default">
                            {item.value}/10
                          </span>
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )}
      </div>
      {/* Our take, on the gradient below the card. */}
      <div className="relative flex flex-col gap-4 px-4 sm:gap-6 sm:px-6">
        <div
          className={cn(
            'flex gap-3',
            disclaimer === 'upfront' ? 'items-start' : 'items-center',
          )}
        >
          {disclaimer === 'review' ? (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
              <SwordLogo viewBox="0 3 34 61" className="h-5 w-auto" />
            </span>
          ) : (
            photo
          )}
          <div className="flex flex-col gap-0.5 text-sm">
            <span className="text-body-medium-strong">
              {disclaimer === 'review' || disclaimer === 'upfront'
                ? 'Our first take'
                : 'Our take'}
            </span>
            {disclaimer === 'review' && (
              <span className="text-body-medium-default text-foreground-neutral-subtle">
                Based on your answers
              </span>
            )}
            {disclaimer === 'upfront' && (
              <span className="text-body-medium-default text-foreground-neutral-subtle">
                Based on your answers. A licensed physical therapist will review
                them, tailor your plan and reach out if they have any questions.
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-title-large-subtle font-serif font-normal">
            {take.headline}
          </p>
          <p className="text-body-large-default">{take.body}</p>
        </div>
        {disclaimer === 'footnote' && (
          <p className="text-body-medium-default text-foreground-neutral-subtle border-t border-(--color-gray-900)/10 pt-4 text-sm">
            {DISCLAIMER}
          </p>
        )}
      </div>
      {disclaimer === 'tray' && (
        <div className="relative flex gap-3 rounded-2xl bg-white/60 p-4 sm:px-6">
          <img alt="" src={assetSrc(shieldCross)} className="size-5 shrink-0" />
          <p className="text-body-medium-default text-foreground-neutral-subtle text-sm">
            {DISCLAIMER}
          </p>
        </div>
      )}
      {disclaimer === 'review' && (
        <div className="relative flex gap-3 rounded-2xl bg-white/60 p-4 sm:px-6">
          {photo}
          <div className="flex flex-col gap-0.5 text-sm">
            <span className="text-body-medium-strong">
              Next, a licensed physical therapist reviews your answers
            </span>
            <p className="text-body-medium-default text-foreground-neutral-subtle">
              They’ll tailor your plan and reach out if they have any questions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
