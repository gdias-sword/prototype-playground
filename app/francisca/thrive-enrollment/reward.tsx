import fitbitPhoto from '@/design/assets/devices/fitbit-front-right.webp';
import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import { cn } from '@/design/utils';
import { useId } from 'react';
import welcomeKit from './summary/assets/welcome-kit-card.webp';

export type PlanImage = 'start' | 'end';

/** Picks up the story members clicked on in the email. The page overlaps its bottom 24px, like a card on top. */
export function IntroBanner() {
  return (
    <aside
      aria-label="Your reward"
      className="relative isolate flex h-20 shrink-0 items-center justify-center gap-3 overflow-hidden px-4 pb-6"
    >
      <Gradient />
      <img
        alt=""
        src={assetSrc(fitbitPhoto)}
        className="h-20 w-auto max-w-none shrink-0 self-start"
      />
      <p className="text-body-medium-default lg:text-body-large-default">
        You’re on your way to a{' '}
        <strong className="font-semibold">free Fitbit®</strong>*
      </p>
    </aside>
  );
}

/** What's included. Everything that ships to the member is one step: kit and Fitbit, or the kit alone. */
export function PlanHighlight({
  image,
  hasFitbit,
}: {
  image: PlanImage;
  hasFitbit: boolean;
}) {
  const isStart = image === 'start';

  return (
    <>
      <ul className="flex flex-col gap-3">
        {[
          'Your own licensed physical therapist',
          'Unlimited sessions, anytime, from home',
        ].map((item) => (
          <li key={item} className="text-body-large-default flex gap-3">
            <IconCheck className="text-foreground-brand-default mt-1 size-4 shrink-0" />
            {item}
          </li>
        ))}
        <li
          className={cn(
            'relative isolate mt-1 flex min-h-28 items-center overflow-hidden rounded-3xl',
            isStart && 'flex-row-reverse',
          )}
        >
          <Gradient className={cn(isStart && '-scale-x-100')} />
          <div
            className={cn(
              'flex min-w-0 flex-1 flex-col gap-1 py-4',
              isStart ? 'pr-5' : 'pl-5 lg:pl-6',
            )}
          >
            <h3 className="text-title-small-strong">
              {hasFitbit
                ? 'Your welcome kit and free Fitbit®*'
                : 'Your free welcome kit'}
            </h3>
            <p className="text-body-medium-default">
              {hasFitbit
                ? 'Exercise from home and track your progress.'
                : 'Shipped to your door once you start.'}
            </p>
          </div>
          <div
            aria-hidden
            className={cn(
              'relative shrink-0 self-stretch',
              hasFitbit ? 'w-36 lg:w-56' : 'w-32 lg:w-48',
            )}
          >
            <img
              alt=""
              src={assetSrc(welcomeKit)}
              className={cn(
                'absolute top-1/2 h-32 w-auto max-w-none -translate-y-1/2 lg:h-36',
                isStart ? '-left-16 lg:-left-6' : '-right-16 lg:-right-6',
              )}
            />
            {hasFitbit && (
              <img
                alt=""
                src={assetSrc(fitbitPhoto)}
                className={cn(
                  'absolute top-1/2 h-32 w-auto max-w-none -translate-y-2/5',
                  isStart ? 'right-1 lg:right-2' : 'left-1 lg:left-2',
                )}
              />
            )}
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

// The emails' blue merging into orange, shared so the banner and plan card match.
function Gradient({ className }: { className?: string }) {
  const id = useId();

  return (
    <div
      aria-hidden
      className={cn(
        'bg-background-neutral-default pointer-events-none absolute inset-0 -z-10 overflow-hidden',
        className,
      )}
    >
      <svg
        viewBox="0 0 700 200"
        preserveAspectRatio="none"
        className="size-full"
      >
        <defs>
          <linearGradient id={`${id}-base`}>
            <stop stopColor="#A4C5F6" />
            <stop offset="37.5%" stopColor="#C7DDFB" />
            <stop offset="62.5%" stopColor="#F6E3E0" />
            <stop offset="1" stopColor="#FBC3A4" />
          </linearGradient>
          <radialGradient
            id={`${id}-blue`}
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="translate(130 210) scale(230 200)"
          >
            <stop stopColor="#7AA8EE" stopOpacity="0.8" />
            <stop offset="1" stopColor="#7AA8EE" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id={`${id}-peach`}
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="translate(590 -10) scale(230 210)"
          >
            <stop stopColor="#F9A27A" stopOpacity="0.8" />
            <stop offset="1" stopColor="#F9A27A" stopOpacity="0" />
          </radialGradient>
        </defs>
        {['base', 'blue', 'peach'].map((layer) => (
          <path key={layer} fill={`url(#${id}-${layer})`} d="M0 0h700v200H0z" />
        ))}
      </svg>
    </div>
  );
}
