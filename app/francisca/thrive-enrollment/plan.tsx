'use client';

// "Your plan" explorations. Each variant answers the same question (how will
// this get me to my goal?) with a different structure:
// photo — Photo story: a full photo hero, then one photo card per phase in a swipeable row.
// curve — Goal curve: a chart that climbs from today to the goal is the biggest thing on screen.
// bento — Plan at a glance: a goal card with an 8-week track, then a bento of what you get.

import { GOAL_SCENES, QuoteCarousel } from './parts';
import kneeRaiseHomePhoto from './assets/knee-raise-home.webp';
import motionTrackingPhoto from './assets/motion-tracking.webp';
import repFeedbackPhoto from './assets/rep-feedback.webp';
import programCard from './summary/assets/program-card.webp';
import kitPhoto from '@/design/assets/kits/sword-welcome-kit-box.webp';
import meshGradient from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import alexPhoto from '@/design/assets/specialists/alex-bevacqua.webp';
import juliePhoto from '@/design/assets/specialists/julie-scott.webp';
import mayaPhoto from '@/design/assets/specialists/maya-deon.webp';
import { assetSrc, EASE, SubHeader } from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import { House, Timer, type LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

export type PlanVariant = 'list' | 'photo' | 'curve' | 'bento';

export type PlanProps = {
  goalId: string;
  goal: { headline: string; plan: string; icon: LucideIcon };
  hardest?: string;
};

const QUOTES: [string, string][] = [
  [
    'I was skeptical about doing physical therapy at home, but my therapist really understood my back. I’m moving without pain now.',
    'Marcus',
  ],
  [
    'Ten minutes a day fit into my schedule, and I finally sleep through the night.',
    'Jenna',
  ],
  [
    'I can play with my grandkids again without thinking about my knee.',
    'Robert',
  ],
];

const DISCLAIMER =
  'Everyone progresses differently. Your timeline depends on your condition and how your body responds.';

function phases({ goal, hardest }: PlanProps) {
  return [
    {
      when: 'Week 1',
      head: 'Start today, from home',
      body: 'Your first sessions are built around everything you told us.',
    },
    {
      when: 'Weeks 2 to 4',
      head: hardest
        ? `${hardest} starts to feel easier`
        : 'Moving starts to feel easier',
      body: 'Short daily sessions ease pain and stiffness.',
    },
    {
      when: 'Weeks 6 to 8',
      head: goal.headline,
      body: 'Stronger and more confident, one step at a time.',
    },
  ];
}

function rise(delay: number) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  };
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-(--breakpoint-md) flex-col gap-10 px-6 pt-6 pb-40 lg:pt-8">
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-title-medium-strong">{children}</h2>;
}

/** The goal as a colored scene: the same sky and icon as the goal picker. */
function GoalScene({
  goalId,
  icon: Icon,
  className,
  iconClassName,
}: {
  goalId: string;
  icon: LucideIcon;
  className?: string;
  iconClassName?: string;
}) {
  const scene = GOAL_SCENES[goalId] ?? GOAL_SCENES.other;
  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-gradient-to-br',
        scene.sky,
        className,
      )}
    >
      <Icon
        strokeWidth={1.25}
        className={cn('size-24 opacity-90', scene.icon, iconClassName)}
      />
    </div>
  );
}

function AvatarStack() {
  return (
    <div className="flex -space-x-2">
      {[juliePhoto, alexPhoto, mayaPhoto].map((photo) => (
        <img
          key={assetSrc(photo)}
          alt=""
          src={assetSrc(photo)}
          className="bg-background-brand-faded ring-background-neutral-default size-10 rounded-full object-cover object-top ring-2"
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Photo story                                                                */
/* -------------------------------------------------------------------------- */

export function PhotoPlan(props: PlanProps) {
  const { goal, goalId } = props;
  const steps = phases(props);
  const images = [motionTrackingPhoto, repFeedbackPhoto];
  return (
    <Shell>
      <motion.div
        {...rise(0.1)}
        className="relative -mx-2 overflow-hidden rounded-[32px]"
      >
        <img
          alt=""
          src={assetSrc(kneeRaiseHomePhoto)}
          className="aspect-[4/5] w-full object-cover object-[35%_center] sm:aspect-[16/11]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6">
          <span className="text-body-small-strong w-fit rounded-full bg-white/20 px-3 py-1 text-white backdrop-blur-md">
            8 weeks · from home
          </span>
          <h1 className="font-serif text-[32px] leading-10 tracking-[-0.4px] text-white">
            Your plan to {goal.plan}
          </h1>
        </div>
      </motion.div>

      <motion.div {...rise(0.3)} className="flex flex-col gap-4">
        <SectionTitle>Your next 8 weeks</SectionTitle>
        <div className="-mx-6 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-6 pb-2">
          {steps.map((step, index) => (
            <div
              key={step.when}
              className="border-border-neutral-subtle bg-background-neutral-default flex w-[78%] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border sm:w-[46%]"
            >
              {images[index] ? (
                <img
                  alt=""
                  src={assetSrc(images[index])}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <GoalScene
                  goalId={goalId}
                  icon={goal.icon}
                  className="aspect-[4/3] w-full"
                />
              )}
              <div className="flex flex-col gap-1 p-5">
                <span className="text-body-small-strong text-foreground-brand-default">
                  {index + 1} · {step.when}
                </span>
                <span className="text-body-large-strong">{step.head}</span>
                <span className="text-body-medium-default text-foreground-neutral-faded">
                  {step.body}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-body-small-default text-foreground-neutral-faded">
          {DISCLAIMER}
        </p>
      </motion.div>

      <motion.div {...rise(0.5)} className="flex flex-col gap-4">
        <SectionTitle>What’s included</SectionTitle>
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              image: juliePhoto,
              label: 'Your own physical therapist',
              className: 'object-top',
            },
            {
              image: programCard,
              label: 'Unlimited sessions at home',
              className: 'bg-background-neutral-default object-top',
            },
            {
              image: kitPhoto,
              label: 'Free welcome kit',
              className: 'object-contain p-3',
            },
          ].map((item) => (
            <div key={item.label} className="flex flex-col gap-2">
              <div className="bg-background-brand-faded aspect-square overflow-hidden rounded-2xl">
                <img
                  alt=""
                  src={assetSrc(item.image)}
                  className={cn('size-full object-cover', item.className)}
                />
              </div>
              <span className="text-body-medium-strong">{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div {...rise(0.6)} className="flex flex-col gap-4">
        <SectionTitle>What members say</SectionTitle>
        <QuoteCarousel quotes={QUOTES} />
      </motion.div>
    </Shell>
  );
}

/* -------------------------------------------------------------------------- */
/* Goal curve                                                                 */
/* -------------------------------------------------------------------------- */

// The curve's three milestones, in the 320 × 180 chart's coordinates.
const POINTS = [
  { x: 24, y: 150 },
  { x: 160, y: 104 },
  { x: 290, y: 30 },
];
const CURVE = 'M24 150 C 80 146, 116 124, 160 104 S 250 44, 290 30';

export function CurvePlan(props: PlanProps) {
  const { goal, goalId } = props;
  const steps = phases(props);
  const scene = GOAL_SCENES[goalId] ?? GOAL_SCENES.other;
  const GoalIcon = goal.icon;
  return (
    <Shell>
      <motion.div {...rise(0.1)}>
        <SubHeader title={`Your plan to ${goal.plan}`} />
      </motion.div>

      <motion.div {...rise(0.25)} className="flex flex-col gap-4">
        <div className="relative overflow-hidden rounded-[28px] p-5 pb-4">
          <img
            alt=""
            src={assetSrc(meshGradient)}
            className="absolute inset-0 size-full object-cover opacity-60"
          />
          <div className="relative flex items-center justify-between">
            <span className="text-body-small-strong text-foreground-neutral-faded">
              How you’ll feel
            </span>
          </div>
          <svg viewBox="0 0 320 180" className="relative mt-2 w-full">
            <defs>
              <linearGradient id="plan-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--color-blue-500, #3b82f6)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--color-blue-500, #3b82f6)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[45, 90, 135].map((y) => (
              <line
                key={y}
                x1="0"
                x2="320"
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeDasharray="3 5"
              />
            ))}
            <motion.path
              d={`${CURVE} L320 24 L320 180 L24 180 Z`}
              fill="url(#plan-fill)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
            />
            <motion.path
              d={CURVE}
              fill="none"
              className="stroke-background-brand-default"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.5, duration: 1.4, ease: EASE }}
            />
            {POINTS.slice(0, 2).map((point, index) => (
              <motion.circle
                key={point.x}
                cx={point.x}
                cy={point.y}
                r="6"
                className="fill-background-neutral-default stroke-background-brand-default"
                strokeWidth="3"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{ transformOrigin: `${point.x}px ${point.y}px` }}
                transition={{ delay: 0.5 + index * 0.6, duration: 0.4 }}
              />
            ))}
          </svg>
          {/* The goal sits at the top of the curve, as its own badge. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, duration: 0.5, ease: EASE }}
            className="absolute flex flex-col items-end gap-1"
            style={{ right: '4%', top: '18%' }}
          >
            <span
              className={cn(
                'ring-background-neutral-default flex size-12 items-center justify-center rounded-full bg-gradient-to-br shadow-lg ring-4',
                scene.sky,
              )}
            >
              <GoalIcon className={cn('size-6', scene.icon)} />
            </span>
          </motion.div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-body-small-strong bg-background-neutral-default absolute rounded-full px-2.5 py-1 shadow-sm"
            style={{ left: '5%', bottom: '14%' }}
          >
            Today
          </motion.span>
        </div>

        <ol className="grid grid-cols-3 gap-3">
          {steps.map((step, index) => (
            <motion.li
              key={step.when}
              {...rise(0.8 + index * 0.25)}
              className={cn(
                'flex flex-col gap-1 rounded-2xl p-3',
                index === 2
                  ? 'bg-background-brand-default text-foreground-neutral-inverse'
                  : 'bg-background-neutral-faded',
              )}
            >
              <span
                className={cn(
                  'text-body-small-strong',
                  index === 2
                    ? 'opacity-80'
                    : 'text-foreground-brand-default',
                )}
              >
                {step.when}
              </span>
              <span className="text-body-medium-strong">{step.head}</span>
            </motion.li>
          ))}
        </ol>
        <p className="text-body-small-default text-foreground-neutral-faded">
          {DISCLAIMER}
        </p>
      </motion.div>

      <motion.div {...rise(0.6)} className="flex flex-col gap-4">
        <SectionTitle>How you’ll get there</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-background-neutral-faded col-span-2 overflow-hidden rounded-3xl">
            <img
              alt=""
              src={assetSrc(motionTrackingPhoto)}
              className="aspect-[16/8] w-full object-cover"
            />
            <div className="flex flex-col gap-1 p-5">
              <span className="text-body-large-strong">
                Unlimited sessions, anytime, from home
              </span>
              <span className="text-body-medium-default text-foreground-neutral-faded">
                The app sees every rep and guides your form in real time.
              </span>
            </div>
          </div>
          <div className="bg-background-neutral-faded flex flex-col justify-between gap-6 rounded-3xl p-5">
            <AvatarStack />
            <span className="text-body-large-strong">
              Your own licensed physical therapist
            </span>
          </div>
          <div className="bg-background-neutral-faded flex flex-col justify-between overflow-hidden rounded-3xl">
            <img
              alt=""
              src={assetSrc(kitPhoto)}
              className="-mb-2 aspect-[4/3] w-full object-contain p-4"
            />
            <span className="text-body-large-strong p-5 pt-0">
              A free welcome kit
            </span>
          </div>
        </div>
      </motion.div>

      <motion.div {...rise(0.7)} className="flex flex-col gap-4">
        <SectionTitle>What members say</SectionTitle>
        <QuoteCarousel quotes={QUOTES} />
      </motion.div>
    </Shell>
  );
}

/* -------------------------------------------------------------------------- */
/* Plan at a glance                                                           */
/* -------------------------------------------------------------------------- */

export function BentoPlan(props: PlanProps) {
  const { goal, goalId, hardest } = props;
  const GoalIcon = goal.icon;
  const scene = GOAL_SCENES[goalId] ?? GOAL_SCENES.other;
  return (
    <Shell>
      <motion.div {...rise(0.1)} className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <img
            alt=""
            src={assetSrc(juliePhoto)}
            className="bg-background-brand-faded size-9 rounded-full object-cover object-top"
          />
          <span className="text-body-medium-default text-foreground-neutral-faded">
            Built by your physical therapist
          </span>
        </div>
        <SubHeader title={`Your plan to ${goal.plan}`} />
      </motion.div>

      {/* The goal, and an 8-week track that shows you're at the start. */}
      <motion.div
        {...rise(0.25)}
        className={cn(
          'relative flex flex-col gap-6 overflow-hidden rounded-[28px] bg-gradient-to-br p-6',
          scene.sky,
        )}
      >
        <GoalIcon
          strokeWidth={1}
          className={cn(
            'absolute -top-4 -right-4 size-40 opacity-25',
            scene.icon,
          )}
        />
        <div className="relative flex flex-col gap-1">
          <span className={cn('text-body-small-strong', scene.icon)}>
            Your goal by week 8
          </span>
          <span className="font-serif text-[26px] leading-8 tracking-[-0.3px]">
            {goal.headline}
          </span>
        </div>
        <div className="relative flex flex-col gap-2">
          <div className="flex gap-1">
            {Array.from({ length: 8 }, (_, week) => (
              <motion.span
                key={week}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6 + week * 0.07, duration: 0.4 }}
                className={cn(
                  'h-2 flex-1 origin-left rounded-full',
                  week === 0
                    ? 'bg-background-brand-default'
                    : 'bg-background-neutral-default/60',
                )}
              />
            ))}
          </div>
          <div className="text-body-small-strong flex justify-between">
            <span>You start today</span>
            <span className="opacity-60">Week 8</span>
          </div>
        </div>
      </motion.div>

      <motion.div {...rise(0.45)} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <BentoTile className="row-span-2 p-0">
            <img
              alt=""
              src={assetSrc(kneeRaiseHomePhoto)}
              className="absolute inset-0 size-full object-cover object-[44%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="relative mt-auto flex flex-col gap-1 p-5 text-white">
              <span className="text-body-small-strong opacity-80">Week 1</span>
              <span className="text-body-large-strong">
                Start today, from home
              </span>
            </div>
          </BentoTile>
          <BentoTile>
            <Timer className="text-foreground-brand-default size-6" />
            <div className="flex flex-col">
              <span className="font-serif text-[32px] leading-10">10 min</span>
              <span className="text-body-medium-default text-foreground-neutral-faded">
                a day is enough
              </span>
            </div>
          </BentoTile>
          <BentoTile>
            <span className="text-body-small-strong text-foreground-brand-default">
              Weeks 2 to 4
            </span>
            <span className="text-body-large-strong">
              {hardest
                ? `${hardest} starts to feel easier`
                : 'Moving starts to feel easier'}
            </span>
          </BentoTile>
          <BentoTile className="col-span-2 flex-row items-center gap-4 p-0">
            <div className="flex flex-1 flex-col gap-1 p-5 pr-0">
              <span className="text-body-small-strong text-foreground-brand-default">
                Your first session
              </span>
              <span className="text-body-large-strong">
                Exercises picked for your body
              </span>
            </div>
            <img
              alt=""
              src={assetSrc(programCard)}
              className="h-36 w-40 shrink-0 object-cover object-top [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"
            />
          </BentoTile>
          <BentoTile>
            <AvatarStack />
            <span className="text-body-large-strong">
              Your own licensed physical therapist
            </span>
          </BentoTile>
          <BentoTile className="overflow-hidden">
            <img
              alt=""
              src={assetSrc(kitPhoto)}
              className="-mx-2 -mt-2 h-20 w-[calc(100%+1rem)] object-contain"
            />
            <span className="text-body-large-strong">Free welcome kit</span>
          </BentoTile>
          <BentoTile className="col-span-2 min-h-0 flex-row items-center justify-start gap-3">
            <House className="text-foreground-brand-default size-6 shrink-0" />
            <span className="text-body-large-strong">
              Unlimited sessions, anytime, from home
            </span>
          </BentoTile>
        </div>
        <p className="text-body-small-default text-foreground-neutral-faded">
          {DISCLAIMER}
        </p>
      </motion.div>

      <motion.div {...rise(0.6)} className="flex flex-col gap-4">
        <SectionTitle>What members say</SectionTitle>
        <QuoteCarousel quotes={QUOTES} />
      </motion.div>
    </Shell>
  );
}

function BentoTile({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'bg-background-neutral-faded relative flex min-h-36 flex-col justify-between gap-4 overflow-hidden rounded-3xl p-5',
        className,
      )}
    >
      {children}
    </div>
  );
}
