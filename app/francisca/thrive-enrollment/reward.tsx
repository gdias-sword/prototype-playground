import fitbitPhoto from '@/design/assets/devices/fitbit-front-right.webp';
import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import { cn } from '@/design/utils';
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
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

// The plan card's background and image placement, as tuned with the controls
// sidebar. Gradient positions are in its 700 × 200 viewBox, and horizontal values
// run from the images' side (right) towards the text. Image X and Y are px from
// each image's CSS position; mobile has its own, the sizes are shared.
const CARD = {
  blendPosition: 50,
  blendWidth: 50,
  blendOpacity: 50,
  blueX: 200,
  blueY: 160,
  blueSize: 100,
  blueOpacity: 50,
  peachX: 100,
  peachY: -40,
  peachSize: 100,
  peachOpacity: 50,
  kitX: -24,
  kitY: 16,
  kitScale: 100,
  fitbitX: -40,
  fitbitY: 2,
  fitbitScale: 110,
  kitXMobile: 18,
  kitYMobile: 16,
  fitbitXMobile: 12,
  fitbitYMobile: 4,
};

/** What's included. Everything that ships to the member is one step: kit and Fitbit, or the kit alone. */
export function PlanHighlight({ hasFitbit }: { hasFitbit: boolean }) {
  // Positive X moves towards the text, on the left.
  const place = (x: number, y: number, scale: number) =>
    `translate(${-x}px, ${y}px) scale(${scale / 100})`;
  const placement = {
    '--kit': place(CARD.kitXMobile, CARD.kitYMobile, CARD.kitScale),
    '--kit-lg': place(CARD.kitX, CARD.kitY, CARD.kitScale),
    '--fitbit': place(CARD.fitbitXMobile, CARD.fitbitYMobile, CARD.fitbitScale),
    '--fitbit-lg': place(CARD.fitbitX, CARD.fitbitY, CARD.fitbitScale),
  } as CSSProperties;
  const [images, fill] = useFillHeight();
  // Scale from the Fitbit's left edge, so the gap to the text holds as it grows.
  const fitbitLeft = (anchor: number, x: number) =>
    `${anchor - x - (FITBIT_WIDTH * (CARD.fitbitScale / 100 - 1)) / 2}px 50%`;
  const origin = {
    '--origin': hasFitbit ? fitbitLeft(4, CARD.fitbitXMobile) : 'left',
    '--origin-lg': hasFitbit ? fitbitLeft(8, CARD.fitbitX) : 'left',
  } as CSSProperties;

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
        <li className="mt-1">
          <div className="relative isolate flex min-h-28 items-center overflow-hidden rounded-3xl">
            <Gradient
              blend={{
                position: 100 - CARD.blendPosition,
                width: CARD.blendWidth,
                opacity: CARD.blendOpacity,
              }}
              blue={{
                x: GRADIENT_WIDTH - CARD.blueX,
                y: CARD.blueY,
                size: CARD.blueSize,
                opacity: CARD.blueOpacity,
              }}
              peach={{
                x: GRADIENT_WIDTH - CARD.peachX,
                y: CARD.peachY,
                size: CARD.peachSize,
                opacity: CARD.peachOpacity,
              }}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-1 py-4 pr-7.5 pl-5 lg:-mr-2.5 lg:pr-0 lg:pl-6">
              <h3 className="text-title-small-strong text-balance">
                {hasFitbit
                  ? 'Your welcome kit and free Fitbit®'
                  : 'Your free welcome kit'}
              </h3>
              <p className="text-body-medium-default">
                {hasFitbit
                  ? 'Exercise from home and track your progress.'
                  : 'Shipped to your door once you start.'}
              </p>
            </div>
            <div
              ref={images}
              aria-hidden
              style={placement}
              className={cn(
                'relative shrink-0 self-stretch',
                hasFitbit ? 'w-36 lg:w-56' : 'w-32 lg:w-48',
              )}
            >
              {/* Composed for the one-line desktop card, then scaled from its left edge
                  to fill a taller card. The kit crops at the right. */}
              <div
                className="absolute top-1/2 left-0 h-28 w-full origin-(--origin) lg:origin-(--origin-lg)"
                style={{
                  ...origin,
                  transform: `translateY(-50%) scale(${fill})`,
                }}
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
          </div>
        </li>
      </ul>
      {hasFitbit && <FitbitDisclaimer isMarked={false} />}
    </>
  );
}

// The one-line desktop card the images are composed for, and how far they may grow.
const COMPOSED_HEIGHT = 112;
const MAX_FILL = 1.6;
// The Fitbit photo's width at its 128px height (h-32), before scaling.
const FITBIT_WIDTH = 115.2;

/** How much to scale the images so they fill the card's height as they do at COMPOSED_HEIGHT. */
function useFillHeight() {
  const ref = useRef<HTMLDivElement>(null);
  const [fill, setFill] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.contentRect.height;
      setFill(Math.min(MAX_FILL, Math.max(1, height / COMPOSED_HEIGHT)));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, fill] as const;
}

/** The same terms as the emails. Sits below a Fitbit photo, which "shown above" refers to. */
export function FitbitDisclaimer({
  className,
  isMarked = true,
}: {
  className?: string;
  /** Leads with "*" to point back at a claim elsewhere on the screen. Off when it sits right under the claim. */
  isMarked?: boolean;
}) {
  return (
    <p
      className={cn(
        'text-body-small-default text-foreground-neutral-faded',
        className,
      )}
    >
      {isMarked && '*'}Available for enrollments through December 31, 2026.
      Subject to stock availability. Fitbit® is received after completing 5
      sessions. Fitbit model may be the one shown above or a newer model.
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
