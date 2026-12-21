import fitbitPhoto from '@/design/assets/devices/fitbit-front-right.webp';
import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import { cn } from '@/design/utils';
import { useId, type CSSProperties } from 'react';
import giftIcon from './assets/gift.svg';
import type { PlanCardTuning } from './plan-card-controls';
import welcomeKit from './summary/assets/welcome-kit-card.webp';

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

/** What's included, on the same icon column as the milestones above. Everything that ships to the member is one step: kit and Fitbit, or the kit alone. */
export function PlanHighlight({
  hasFitbit,
  tuning,
}: {
  hasFitbit: boolean;
  tuning: PlanCardTuning;
}) {
  // Positive X moves towards the text, on the left.
  const place = (x: number, y: number, scale: number) =>
    `translate(${-x}px, ${y}px) scale(${scale / 100})`;
  const placement = {
    '--kit': place(tuning.kitXMobile, tuning.kitYMobile, tuning.kitScaleMobile),
    '--kit-lg': place(tuning.kitX, tuning.kitY, tuning.kitScale),
    '--fitbit': place(
      tuning.fitbitXMobile,
      tuning.fitbitYMobile,
      tuning.fitbitScaleMobile,
    ),
    '--fitbit-lg': place(tuning.fitbitX, tuning.fitbitY, tuning.fitbitScale),
  } as CSSProperties;

  return (
    <>
      <ul className="flex flex-col gap-3">
        {[
          'Your own licensed physical therapist',
          'Unlimited sessions, anytime, from home',
        ].map((item) => (
          <li key={item} className="flex gap-4">
            <span className="bg-background-brand-default/10 text-foreground-brand-default flex size-8 shrink-0 items-center justify-center rounded-full">
              <IconCheck className="size-4" />
            </span>
            <span className="text-body-large-default py-1 text-balance">
              {item}
            </span>
          </li>
        ))}
        <li className="mt-1 flex gap-4">
          {/* The entry journey's gift step (Figma 20683:9730), in the card's blue to peach. */}
          <span
            className="mt-2 flex size-8 shrink-0 items-center justify-center rounded-full"
            style={{
              backgroundImage:
                'linear-gradient(120deg, #C8DCFA, #DDEBFD 37.5%, #FAEEEC 62.5%, #FDDBC8)',
            }}
          >
            <img alt="" src={assetSrc(giftIcon)} className="size-5" />
          </span>
          <div className="relative isolate flex min-h-28 min-w-0 flex-1 items-center overflow-hidden rounded-3xl">
            <Gradient
              blend={{
                position: 100 - tuning.blendPosition,
                width: tuning.blendWidth,
                opacity: tuning.blendOpacity,
              }}
              blue={{
                x: GRADIENT_WIDTH - tuning.blueX,
                y: tuning.blueY,
                size: tuning.blueSize,
                opacity: tuning.blueOpacity,
              }}
              peach={{
                x: GRADIENT_WIDTH - tuning.peachX,
                y: tuning.peachY,
                size: tuning.peachSize,
                opacity: tuning.peachOpacity,
              }}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-1 py-4 pl-5 lg:pl-6">
              <h3 className="text-title-small-strong text-balance">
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
              style={placement}
              className={cn(
                'relative shrink-0 self-stretch',
                hasFitbit ? 'w-28 lg:w-56' : 'w-24 lg:w-48',
              )}
            >
              <img
                alt=""
                src={assetSrc(welcomeKit)}
                className="absolute top-1/2 -right-16 h-32 w-auto max-w-none -translate-y-1/2 transform-(--kit) lg:-right-6 lg:h-36 lg:transform-(--kit-lg)"
              />
              {hasFitbit && (
                <img
                  alt=""
                  src={assetSrc(fitbitPhoto)}
                  className="absolute top-1/2 left-1 h-32 w-auto max-w-none -translate-y-2/5 transform-(--fitbit) lg:left-2 lg:transform-(--fitbit-lg)"
                />
              )}
            </div>
          </div>
        </li>
      </ul>
      {hasFitbit && <FitbitDisclaimer className="pl-12" />}
    </>
  );
}

/** The same terms as the emails. Sits below a Fitbit photo, which "shown above" refers to. */
export function FitbitDisclaimer({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        'text-body-small-default text-foreground-neutral-faded',
        className,
      )}
    >
      *Available for enrollments through December 31, 2026. Subject to stock
      availability. Fitbit® is received after completing 5 sessions. Fitbit
      model may be the one shown above or a newer model.
    </p>
  );
}

const GRADIENT_WIDTH = 700;

interface Glow {
  x: number;
  y: number;
  size: number;
  opacity: number;
}

// The emails' blue merging into orange, shared by the banner and plan card.
// The defaults are the banner's; the plan card passes its tuned values.
function Gradient({
  blend = { position: 50, width: 25, opacity: 100 },
  blue = { x: 130, y: 210, size: 100, opacity: 80 },
  peach = { x: 590, y: -10, size: 100, opacity: 80 },
}: {
  blend?: { position: number; width: number; opacity: number };
  blue?: Glow;
  peach?: Glow;
}) {
  const id = useId();
  const blendStart = Math.max(0, blend.position - blend.width / 2);
  const blendEnd = Math.min(100, blend.position + blend.width / 2);

  return (
    <div
      aria-hidden
      className="bg-background-neutral-default pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 700 200"
        preserveAspectRatio="none"
        className="size-full"
      >
        <defs>
          <linearGradient id={`${id}-base`}>
            <stop stopColor="#A4C5F6" />
            <stop offset={`${blendStart}%`} stopColor="#C7DDFB" />
            <stop offset={`${blendEnd}%`} stopColor="#F6E3E0" />
            <stop offset="1" stopColor="#FBC3A4" />
          </linearGradient>
          <radialGradient
            id={`${id}-blue`}
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="1"
            gradientTransform={`translate(${blue.x} ${blue.y}) scale(${2.3 * blue.size} ${2 * blue.size})`}
          >
            <stop stopColor="#7AA8EE" stopOpacity={blue.opacity / 100} />
            <stop offset="1" stopColor="#7AA8EE" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id={`${id}-peach`}
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="1"
            gradientTransform={`translate(${peach.x} ${peach.y}) scale(${2.3 * peach.size} ${2.1 * peach.size})`}
          >
            <stop stopColor="#F9A27A" stopOpacity={peach.opacity / 100} />
            <stop offset="1" stopColor="#F9A27A" stopOpacity="0" />
          </radialGradient>
        </defs>
        {['base', 'blue', 'peach'].map((layer) => (
          <path
            key={layer}
            fill={`url(#${id}-${layer})`}
            fillOpacity={layer === 'base' ? blend.opacity / 100 : undefined}
            d="M0 0h700v200H0z"
          />
        ))}
      </svg>
    </div>
  );
}
