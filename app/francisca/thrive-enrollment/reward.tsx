'use client';

import fitbitFace from '@/design/assets/devices/fitbit-front.webp';
import fitbitPhoto from '@/design/assets/devices/fitbit-front-right.webp';
import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import { IconGift } from '@/design/icons/gift';
import { cn } from '@/design/utils';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import campaignCard from './assets/reward/campaign-card.svg';
import campaignCardLeft from './assets/reward/campaign-card-left.svg';
import campaignPanel from './assets/reward/campaign-panel.svg';
import phone from './assets/reward/phone.webp';
import meshGradient from './summary/assets/thrive-mesh-gradient-01.webp';
import welcomeKit from './summary/assets/welcome-kit-card.webp';
import { drift, ringMask } from './summary/kit-emphasis';

export type IntroReward = 'split' | 'banner' | 'solid' | 'card' | 'kit';
export type PlanReward = 'gift' | 'image' | 'card' | 'row' | 'stack';

/** The line members clicked in the email, so the first screen picks up where it left off. */
export function IntroBanner({
  isSolid,
  isOrange,
  className,
}: {
  isSolid: boolean;
  isOrange: boolean;
  className?: string;
}) {
  return (
    <aside
      aria-label="Your reward"
      className={cn(
        'relative isolate flex shrink-0 items-center justify-center gap-3 overflow-hidden px-6 py-2',
        isSolid
          ? 'bg-background-brand-strong text-foreground-neutral-inverse'
          : 'bg-background-brand-faded',
        className,
      )}
    >
      {!isSolid &&
        (isOrange ? <Campaign /> : <Mesh className="-translate-y-3/4" />)}
      <span className="bg-background-neutral-default flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full">
        <img
          alt=""
          src={assetSrc(fitbitFace)}
          className="h-12 w-auto max-w-none"
        />
      </span>
      <p className="text-body-large-default">
        Your <strong className="font-semibold">free Fitbit®</strong> is waiting*
      </p>
    </aside>
  );
}

/** Desktop only: fills the right side, like the steps on the end screen. */
export function IntroPanel({
  hasFitbit,
  isOrange,
}: {
  hasFitbit: boolean;
  isOrange: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const float = reduceMotion ? undefined : { y: [0, -8, 0] };
  const transition = {
    duration: 5.4,
    repeat: Infinity,
    ease: 'easeInOut',
  } as const;

  return (
    <aside
      aria-label="Your reward"
      className="bg-background-brand-faded fixed inset-y-0 right-0 -z-10 hidden w-2/5 flex-col items-center justify-center gap-10 overflow-hidden px-10 pt-20 pb-10 lg:flex"
    >
      {isOrange ? (
        <Campaign image={campaignPanel} />
      ) : (
        <Mesh className="w-[200%]" />
      )}
      <h2
        className={cn(
          'text-display-medium-strong w-full max-w-md font-normal',
          isOrange && 'text-foreground-neutral-inverse',
        )}
      >
        Your{' '}
        <strong className="font-semibold">
          {hasFitbit ? 'free Fitbit®' : 'welcome kit'}
        </strong>{' '}
        <span className="block">is waiting{hasFitbit && '*'}</span>
      </h2>
      <div
        aria-hidden
        className="relative aspect-square min-h-0 w-full max-w-md"
      >
        {hasFitbit ? (
          <>
            <img
              alt=""
              src={assetSrc(phone)}
              className="absolute top-0 left-0 h-full w-auto max-w-none"
            />
            <motion.img
              alt=""
              src={assetSrc(fitbitPhoto)}
              className="absolute top-0 right-0 h-3/4 w-auto max-w-none"
              animate={float}
              transition={transition}
            />
          </>
        ) : (
          <motion.img
            alt=""
            src={assetSrc(welcomeKit)}
            className="absolute inset-0 size-full object-contain"
            animate={float}
            transition={transition}
          />
        )}
      </div>
    </aside>
  );
}

/** Below the gender choices. Not tappable, so it never reads as one of them. */
export function IntroCard({
  hasFitbit,
  hasKit,
  isOrange,
}: {
  hasFitbit: boolean;
  hasKit: boolean;
  isOrange: boolean;
}) {
  return (
    <div className="bg-background-brand-faded relative isolate flex h-44 w-full overflow-hidden rounded-3xl lg:h-48">
      {isOrange ? <Campaign /> : <Mesh />}
      <div
        className={cn(
          'flex flex-col justify-center gap-2 pl-5 lg:pl-8',
          isOrange ? 'w-1/2' : 'lg:w-3/5',
          !isOrange && (hasKit ? 'w-3/5' : 'w-1/2'),
        )}
      >
        <h2
          className={cn(
            'text-title-medium-strong',
            isOrange
              ? 'text-foreground-neutral-inverse lg:text-title-xlarge-strong lg:font-normal'
              : 'lg:text-title-large-strong font-normal',
          )}
        >
          Your{' '}
          {hasKit && (
            <>
              <strong className="font-semibold">welcome kit</strong>
              {hasFitbit && ' and '}
            </>
          )}
          {hasFitbit && <strong className="font-semibold">free Fitbit®</strong>}{' '}
          {hasKit && hasFitbit ? 'are' : 'is'} waiting{hasFitbit && '*'}
        </h2>
        {!isOrange && (
          <p className="text-body-medium-default">
            {!hasFitbit
              ? 'Everything you need to exercise from home, at no cost.'
              : hasKit
                ? 'Exercise from home and see your progress, at no cost.'
                : 'Track your movement, heart rate and sleep as you recover.'}
          </p>
        )}
      </div>
      <div aria-hidden className="relative flex-1">
        {hasKit ? (
          <img
            alt=""
            src={assetSrc(welcomeKit)}
            className={cn(
              'absolute max-w-none',
              hasFitbit
                ? 'top-0 -right-16 h-36 w-auto lg:right-14 lg:h-44'
                : 'top-4 -right-16 h-40 w-auto lg:right-0 lg:h-48',
            )}
          />
        ) : (
          <img
            alt=""
            src={assetSrc(phone)}
            className="absolute top-6 right-8 h-44 w-auto max-w-none lg:right-32 lg:h-52"
          />
        )}
        {hasFitbit && (
          <img
            alt=""
            src={assetSrc(fitbitPhoto)}
            className={cn(
              'absolute w-auto max-w-none',
              hasKit
                ? 'right-1 -bottom-4 h-28 lg:right-2 lg:h-36'
                : 'top-5 right-0 h-32 lg:right-12 lg:h-40',
            )}
          />
        )}
      </div>
    </div>
  );
}

const INCLUDED = [
  'Your own licensed physical therapist',
  'Unlimited sessions, anytime, from home',
];

const KIT = 'A free welcome kit, shipped once you start';

/** What's included, closed by the one thing worth remembering: the Fitbit, or the kit for members without one. */
export function PlanHighlight({
  variant,
  hasFitbit,
  isOrange,
}: {
  variant: PlanReward;
  hasFitbit: boolean;
  isOrange: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const items = hasFitbit ? [...INCLUDED, KIT] : INCLUDED;
  const isRow = variant === 'row';

  if (variant === 'gift' || variant === 'image') {
    return (
      <JourneyHighlight
        items={items}
        isImageFirst={variant === 'image'}
        hasFitbit={hasFitbit}
        isOrange={isOrange}
      />
    );
  }

  const Surface = isOrange ? CampaignSurface : Highlight;

  return (
    <>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item}
            className={cn(
              'text-body-large-default flex gap-3',
              variant === 'stack' &&
                'bg-background-neutral-default/80 border-border-neutral-subtle rounded-2xl border p-5',
            )}
          >
            <IconCheck className="text-foreground-brand-default mt-1 size-4 shrink-0" />
            {item}
          </li>
        ))}
        <li className={cn(variant !== 'stack' && 'pt-3')}>
          <Surface>
            <div
              className={cn(
                'flex flex-col gap-1 pl-5 lg:pl-6',
                isOrange ? 'w-1/2' : 'w-3/5',
                isRow
                  ? 'h-28 justify-center'
                  : 'h-52 justify-end pb-5 lg:h-60 lg:pb-6',
              )}
            >
              <h3
                className={cn(
                  isRow
                    ? 'text-title-small-strong'
                    : 'text-title-medium-strong lg:font-normal',
                  isOrange ? 'text-foreground-neutral-inverse' : 'font-normal',
                  !isRow &&
                    (isOrange
                      ? 'lg:text-title-xlarge-strong'
                      : 'lg:text-title-large-strong'),
                )}
              >
                {isOrange ? (
                  <>
                    Plus, a{' '}
                    <strong className="font-semibold">free Fitbit®</strong> to
                    track your progress*
                  </>
                ) : (
                  <>
                    {hasFitbit ? 'Plus, your' : 'And your'}{' '}
                    <strong className="block font-semibold">
                      {hasFitbit ? 'free Fitbit®*' : 'free welcome kit'}
                    </strong>
                  </>
                )}
              </h3>
              {!isOrange && (
                <p className="text-body-medium-default text-foreground-neutral-faded">
                  {hasFitbit
                    ? 'Tracks your movement, heart rate and sleep'
                    : 'Shipped to your door once you start'}
                </p>
              )}
            </div>
            <motion.img
              alt=""
              src={assetSrc(hasFitbit ? fitbitPhoto : welcomeKit)}
              className={cn(
                'absolute w-auto max-w-none',
                hasFitbit
                  ? isRow
                    ? 'top-2 right-5 h-32'
                    : 'top-4 right-2 h-48 lg:right-10 lg:h-56'
                  : isRow
                    ? '-top-1 -right-8 h-32'
                    : 'top-4 -right-24 h-48 lg:-right-10 lg:h-60',
              )}
              animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{
                duration: 5.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </Surface>
        </li>
      </ul>
      {hasFitbit && (
        <p className="text-body-small-default text-foreground-neutral-faded">
          *Restrictions apply
        </p>
      )}
    </>
  );
}

// The welcome journey's gift step. With the image first, it takes the place of the last checkmark.
function JourneyHighlight({
  items,
  isImageFirst,
  hasFitbit,
  isOrange,
}: {
  items: string[];
  isImageFirst: boolean;
  hasFitbit: boolean;
  isOrange: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="text-body-large-default flex gap-3">
            <span
              className={cn(
                'flex shrink-0 justify-center pt-1',
                !isImageFirst && 'w-8',
              )}
            >
              <IconCheck className="text-foreground-brand-default size-4" />
            </span>
            {item}
          </li>
        ))}
        <li className="flex gap-3 pt-3">
          {!isImageFirst && (
            <span className="pt-4">
              <span className="from-background-gradient-default-end/50 via-background-gradient-default-center/50 to-background-gradient-default-start/50 flex size-8 items-center justify-center rounded-full bg-linear-to-br">
                <IconGift className="text-foreground-gradient-default-center size-5" />
              </span>
            </span>
          )}
          <div
            className={cn(
              'from-background-gradient-default-end/50 via-background-gradient-default-center/50 to-background-gradient-default-start/50 relative isolate flex h-36 min-w-0 flex-1 items-center overflow-hidden rounded-3xl bg-linear-to-br',
              isImageFirst && 'flex-row-reverse',
            )}
          >
            {isOrange && (
              <Campaign
                image={isImageFirst ? campaignCardLeft : campaignCard}
              />
            )}
            <div
              className={cn(
                'flex min-w-0 flex-1 flex-col gap-1',
                isImageFirst ? 'pr-5' : 'pl-5 lg:pl-6',
              )}
            >
              <h3
                className={cn(
                  'text-title-medium-strong',
                  isOrange && 'text-foreground-neutral-inverse',
                )}
              >
                {isOrange
                  ? 'A free Fitbit® to track your progress*'
                  : hasFitbit
                    ? 'Your free Fitbit®*'
                    : 'Your welcome kit'}
              </h3>
              {!isOrange && (
                <p className="text-body-medium-default">
                  {hasFitbit
                    ? 'Tracks your movement, heart rate and sleep.'
                    : 'Free, and shipped to your door once you start.'}
                </p>
              )}
            </div>
            <div
              className={cn(
                'relative h-full shrink-0',
                isImageFirst ? 'w-32 lg:w-44' : 'w-28 lg:w-52',
              )}
            >
              <motion.img
                alt=""
                src={assetSrc(hasFitbit ? fitbitPhoto : welcomeKit)}
                className={cn(
                  'absolute top-2 h-32 w-auto max-w-none',
                  hasFitbit
                    ? isImageFirst
                      ? 'left-1 lg:left-6'
                      : 'right-0 lg:right-8'
                    : isImageFirst
                      ? '-left-12 lg:left-0'
                      : '-right-16 lg:-right-4',
                )}
                animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </div>
        </li>
      </ul>
      {hasFitbit && (
        <p className="text-body-small-default text-foreground-neutral-faded">
          *Restrictions apply
        </p>
      )}
    </>
  );
}

// Same drifting border as the welcome kit step on the end screen.
function Highlight({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative isolate rounded-3xl">
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -inset-0.5 -z-10 rounded-3xl bg-[linear-gradient(115deg,var(--color-background-brand-default),var(--color-foreground-gradient-default-center),var(--color-foreground-gradient-default-start),var(--color-background-gradient-default-end),var(--color-background-gradient-default-start),var(--color-background-brand-default))] bg-size-[280%_280%] p-0.5"
        style={ringMask}
        animate={reduceMotion ? undefined : drift}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="bg-background-neutral-default relative isolate overflow-hidden rounded-3xl">
        <Mesh />
        {children}
      </div>
    </div>
  );
}

function CampaignSurface({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl">
      <Campaign />
      {children}
    </div>
  );
}

// The Fitbit campaign orange and glow, copied from the emails. White text on it only passes contrast at large sizes.
function Campaign({ image = campaignCard }) {
  return (
    <img
      alt=""
      src={assetSrc(image)}
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  );
}

// Mirrored so the warm glow sits behind the product.
function Mesh({ className }: { className?: string }) {
  return (
    <img
      alt=""
      src={assetSrc(meshGradient)}
      className={cn(
        'pointer-events-none absolute top-full left-0 -z-10 w-5/4 max-w-none -translate-y-4/5 -scale-x-100',
        className,
      )}
    />
  );
}
