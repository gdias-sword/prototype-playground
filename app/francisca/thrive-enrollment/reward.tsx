import fitbitFace from '@/design/assets/devices/fitbit-front.webp';
import fitbitPhoto from '@/design/assets/devices/fitbit-front-right.webp';
import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import { cn } from '@/design/utils';
import gradient from './assets/reward/gradient.svg';
import welcomeKit from './summary/assets/welcome-kit-card.webp';

const FITBIT = <strong className="font-semibold">free Fitbit®</strong>;

const BANNER_COPY = {
  way: <>You’re on your way to a {FITBIT}*</>,
  waiting: <>Your {FITBIT} is waiting*</>,
  starts: <>Your {FITBIT} starts here*</>,
  included: <>Thrive comes with a {FITBIT}*</>,
  progress: <>A {FITBIT} to track your progress*</>,
};

export type BannerCopy = keyof typeof BANNER_COPY;
export type PlanImage = 'start' | 'end';

/** Picks up the story members clicked on in the email, without competing with the first question. */
export function IntroBanner({ copy }: { copy: BannerCopy }) {
  return (
    <aside
      aria-label="Your reward"
      className="relative isolate flex shrink-0 items-center justify-center gap-3 overflow-hidden px-4 py-2"
    >
      <Gradient />
      <span className="bg-background-neutral-default flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full">
        <img
          alt=""
          src={assetSrc(fitbitFace)}
          className="h-12 w-auto max-w-none"
        />
      </span>
      <p className="text-body-medium-default lg:text-body-large-default">
        {BANNER_COPY[copy]}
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
  return (
    <img
      alt=""
      src={assetSrc(gradient)}
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 size-full',
        className,
      )}
    />
  );
}
