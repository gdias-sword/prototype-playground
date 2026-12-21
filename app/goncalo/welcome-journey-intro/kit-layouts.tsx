'use client';

import kitBox from '@/design/assets/kits/sword-welcome-kit-box.webp';
import { cn } from '@/design/utils';
import { Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import icGift from './assets/ic-gift.svg';
import stepMovement from './assets/step-movement.png';
import stepPhone from './assets/step-phone.png';
import stepTexture from './assets/step-texture.png';
import { assetSrc } from './shell';

const EASE = [0.2, 1, 0.4, 1] as const;
const RAIL_EASE = [0.25, 0.9, 0.35, 1] as const;

const PRIMARY_WASH =
  'linear-gradient(157deg, color-mix(in srgb, #ff7e7e 20%, transparent) 0%, color-mix(in srgb, #be95e5 20%, transparent) 50%, color-mix(in srgb, #4a89e8 20%, transparent) 100%)';

const TILE_WASH = 'linear-gradient(to bottom, #eaf2fe 0%, #c7ddfb 100%)';

const RAIL_GRADIENT =
  'linear-gradient(to bottom, var(--color-background-brand-default) 0%, #b5c7e6 49%, #be95e5 100%)';

type StepState = 'done' | 'current' | 'upcoming';

interface JourneyStep {
  title: string;
  meta?: string;
  description?: string;
  state: StepState;
}

const JOURNEY: JourneyStep[] = [
  { title: 'Account created', state: 'done' },
  {
    title: 'Tell us about yourself',
    meta: '5 min',
    description: 'So we can match you with your own physical therapist.',
    state: 'current',
  },
  {
    title: 'Unlock your personalized program',
    description: 'Perform a few exercises in the Sword app.',
    state: 'upcoming',
  },
];

function useEnterContent() {
  const isReduced = useReducedMotion();
  return (order: number) => ({
    initial: isReduced ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 1.04,
      delay: isReduced ? 0 : 0.6 + order * 0.13,
      ease: EASE,
    },
  });
}

function DoneMarker({ delay }: { delay: number }) {
  const isReduced = useReducedMotion();
  return (
    <motion.span
      initial={isReduced ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: isReduced ? 0 : delay, ease: EASE }}
      className="text-foreground-neutral-default/50 relative z-10 flex size-4 shrink-0 items-center justify-center"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
        <path
          d="M14.166 3.434a.8.8 0 0 1 0 1.132l-7.467 7.466a.8.8 0 0 1-1.131 0L1.834 8.299a.8.8 0 1 1 1.132-1.132L6.133 10.335l6.901-6.901a.8.8 0 0 1 1.132 0Z"
          fill="currentColor"
        />
      </svg>
    </motion.span>
  );
}

function Marker({
  state,
  delay,
}: {
  state: Exclude<StepState, 'done'> | 'kit';
  delay: number;
}) {
  const isReduced = useReducedMotion();
  return (
    <motion.span
      initial={isReduced ? false : { opacity: 0, scale: 0.65 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: isReduced ? 0 : delay, ease: EASE }}
      className={cn(
        'ring-border-overlay-default relative z-10 flex shrink-0 items-center justify-center rounded-full ring-2',
        state === 'kit' && 'size-8',
        state === 'current' &&
          'bg-background-brand-default border-border-overlay-default size-4 border',
        state === 'upcoming' &&
          'border-border-neutral-default bg-background-neutral-default size-4 border-2',
      )}
      style={state === 'kit' ? { backgroundImage: PRIMARY_WASH } : undefined}
    >
      {state === 'kit' && (
        <img alt="" src={assetSrc(icGift)} className="size-5" />
      )}
    </motion.span>
  );
}

function TimeBadge({
  children,
  delay,
}: {
  children: ReactNode;
  delay: number;
}) {
  const isReduced = useReducedMotion();
  return (
    <motion.span
      initial={isReduced ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: isReduced ? 0 : delay, ease: EASE }}
      className="bg-background-neutral-subtle text-body-small-strong text-foreground-neutral-strong inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
    >
      <Clock
        className="size-3 shrink-0"
        strokeWidth={2.25}
        aria-hidden="true"
      />
      <span>{children}</span>
    </motion.span>
  );
}

function BoxImage({ delay }: { delay: number }) {
  const isReduced = useReducedMotion();
  const motionProps = {
    initial: isReduced ? false : { opacity: 0, y: 16, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 1.6, delay: isReduced ? 0 : delay, ease: EASE },
  };

  return (
    <motion.img
      alt="Sword Thrive welcome kit box"
      src={assetSrc(kitBox)}
      className="pointer-events-none absolute top-22 left-1/2 h-45 w-60 -translate-x-1/2 object-contain md:top-auto md:-right-12 md:bottom-0 md:left-auto md:h-43 md:w-57.5 md:translate-x-0"
      {...motionProps}
    />
  );
}

export function KitFinish() {
  const isReduced = useReducedMotion();
  const enterContent = useEnterContent();

  const doneDelay = 0.76;
  const railDelay = 1.06;
  const railDuration = 0.95;

  const markerDelays = [
    doneDelay,
    railDelay + railDuration * 0.05,
    railDelay + railDuration * 0.4,
    railDelay + railDuration * 0.72,
  ];

  const [done, current, upcoming] = JOURNEY;

  return (
    <div className="flex flex-col">
      <div className="flex gap-4">
        <div className="flex w-4 max-w-4 min-w-4 shrink-0 justify-center pt-1 md:w-8 md:max-w-8 md:min-w-8">
          <DoneMarker delay={doneDelay} />
        </div>
        <motion.p
          {...enterContent(0)}
          className="text-body-large-strong text-foreground-neutral-default/50 pb-6"
        >
          {done.title}
        </motion.p>
      </div>

      <div className="relative flex flex-col">
        <motion.span
          aria-hidden="true"
          initial={
            isReduced ? false : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }
          }
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{
            clipPath: {
              duration: railDuration,
              delay: isReduced ? 0 : railDelay,
              ease: RAIL_EASE,
            },
            opacity: {
              duration: 0.14,
              delay: isReduced ? 0 : railDelay,
            },
          }}
          className="pointer-events-none absolute top-6 -bottom-1 left-1.75 z-0 w-0.5 rounded-full md:left-3.75"
          style={{ backgroundImage: RAIL_GRADIENT }}
        />

        {[current, upcoming].map((step, index) => (
          <div key={step.title} className="relative z-10 flex gap-4">
            <div className="flex w-4 max-w-4 min-w-4 shrink-0 justify-center pt-1 md:w-8 md:max-w-8 md:min-w-8">
              <Marker
                state={step.state === 'upcoming' ? 'upcoming' : 'current'}
                delay={markerDelays[index + 1]}
              />
            </div>
            <motion.div
              {...enterContent(index + 1)}
              className={cn(
                'flex min-w-0 flex-1 flex-col gap-2 pb-8',
                step.state === 'upcoming' &&
                  'text-foreground-neutral-default/50',
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-body-large-strong">{step.title}</p>
                {step.meta && (
                  <TimeBadge delay={markerDelays[index + 1] + 0.14}>
                    {step.meta}
                  </TimeBadge>
                )}
              </div>
              {step.description && (
                <p
                  className={cn(
                    'text-body-medium-default',
                    step.state === 'current' && 'text-foreground-neutral-faded',
                  )}
                >
                  {step.description}
                </p>
              )}
            </motion.div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex gap-4">
        <div className="flex w-4 max-w-4 min-w-4 shrink-0 justify-center pt-2 md:w-8 md:max-w-8 md:min-w-8">
          <Marker state="kit" delay={markerDelays[3]} />
        </div>
        <motion.div
          {...enterContent(3)}
          className="relative flex h-63 min-w-0 flex-1 flex-col gap-1.5 overflow-hidden rounded-3xl p-5 md:h-auto md:min-h-43 md:gap-2 md:p-6"
          style={{ backgroundImage: PRIMARY_WASH }}
        >
          <p className="text-title-medium-strong relative z-10 font-sans md:max-w-[min(240px,58%)]">
            Your welcome kit
          </p>
          <p className="text-body-medium-default text-foreground-neutral-default relative z-10 md:max-w-[min(240px,58%)]">
            A gift from Sword with accessories to support you during your
            program.
          </p>
          <BoxImage delay={markerDelays[3] + 0.08} />
        </motion.div>
      </div>
    </div>
  );
}

function StepTile({ kind }: { kind: 'phone' | 'movement' | 'kit' }) {
  if (kind === 'phone') {
    return (
      <img
        alt=""
        src={assetSrc(stepPhone)}
        className="size-20 shrink-0 rounded-2xl object-cover"
      />
    );
  }

  return (
    <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: TILE_WASH }}
      />
      <img
        alt=""
        src={assetSrc(stepTexture)}
        className="pointer-events-none absolute top-[-96%] left-[-104%] h-[291%] w-[307%] max-w-none opacity-50"
      />
      {kind === 'movement' ? (
        <img
          alt=""
          src={assetSrc(stepMovement)}
          className="absolute top-[calc(50%+18px)] left-[calc(50%+14px)] h-30 w-23 max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
        />
      ) : (
        <img
          alt=""
          src={assetSrc(kitBox)}
          className="absolute top-1/2 left-1/2 h-18 w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
        />
      )}
    </div>
  );
}

export function CardTimeline() {
  const isReduced = useReducedMotion();
  const enterContent = useEnterContent();
  const [done, current, upcoming] = JOURNEY;

  const doneDelay = 0.76;
  const railDelay = 1.06;
  const railDuration = 0.95;
  const markerDelays = [
    doneDelay,
    railDelay + railDuration * 0.08,
    railDelay + railDuration * 0.42,
    railDelay + railDuration * 0.74,
  ];

  const cards: {
    title: string;
    meta?: string;
    description: string;
    state: Exclude<StepState, 'done'> | 'kit';
    kind: 'phone' | 'movement' | 'kit';
  }[] = [
    {
      title: current.title,
      meta: current.meta,
      description: current.description ?? '',
      state: 'current',
      kind: 'phone',
    },
    {
      title: upcoming.title,
      description: upcoming.description ?? '',
      state: 'upcoming',
      kind: 'movement',
    },
    {
      title: 'Your welcome kit',
      description:
        'A gift from Sword with accessories to support you during your program.',
      state: 'kit',
      kind: 'kit',
    },
  ];

  return (
    <div className="flex flex-col">
      <div className="flex gap-4">
        <div className="flex w-4 shrink-0 justify-center pt-1">
          <DoneMarker delay={doneDelay} />
        </div>
        <motion.p
          {...enterContent(0)}
          className="text-body-large-strong text-foreground-neutral-default/50 pb-6"
        >
          {done.title}
        </motion.p>
      </div>

      <div className="relative flex flex-col gap-3">
        <motion.span
          aria-hidden="true"
          initial={
            isReduced ? false : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }
          }
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{
            clipPath: {
              duration: railDuration,
              delay: isReduced ? 0 : railDelay,
              ease: RAIL_EASE,
            },
            opacity: { duration: 0.14, delay: isReduced ? 0 : railDelay },
          }}
          className="pointer-events-none absolute top-12 bottom-12 left-1.75 z-0 w-0.5 rounded-full"
          style={{ backgroundImage: RAIL_GRADIENT }}
        />

        {cards.map((card, index) => (
          <div
            key={card.title}
            className="relative z-10 flex items-center gap-4"
          >
            <div className="flex w-4 shrink-0 justify-center">
              <Marker
                state={card.state === 'current' ? 'current' : 'upcoming'}
                delay={markerDelays[index + 1]}
              />
            </div>
            <motion.article
              {...enterContent(index + 1)}
              className={cn(
                'shadow-medium flex min-h-26 min-w-0 flex-1 items-center gap-4 rounded-3xl py-3 pr-5 pl-3',
                card.state === 'current' ? '' : 'bg-background-neutral-default',
                card.state === 'upcoming' &&
                  'text-foreground-neutral-default/50',
              )}
              style={
                card.state === 'current'
                  ? { backgroundImage: PRIMARY_WASH }
                  : undefined
              }
            >
              <StepTile kind={card.kind} />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-body-large-strong">{card.title}</p>
                  {card.meta && (
                    <TimeBadge delay={markerDelays[index + 1] + 0.14}>
                      {card.meta}
                    </TimeBadge>
                  )}
                </div>
                <p
                  className={cn(
                    'text-body-medium-default',
                    card.state === 'current' && 'text-foreground-neutral-faded',
                  )}
                >
                  {card.description}
                </p>
              </div>
            </motion.article>
          </div>
        ))}
      </div>
    </div>
  );
}
