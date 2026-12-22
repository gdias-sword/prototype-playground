import type { ControlValues } from '@/components/controls-sidebar';
import fitbitPhoto from '@/design/assets/devices/fitbit-front-right.webp';
import type { CSSProperties } from 'react';
import welcomeKit from './assets/welcome-kit-card.webp';

// Card 3 for members who get a Fitbit. X and Y place each image's centre and
// size sets its width, all in % of the card, so they hold at any screen size.

const COPY: Record<string, { lead: string; emphasis: string }> = {
  'Get your': {
    lead: 'Get your',
    emphasis: 'welcome kit and free\u00a0Fitbit®',
  },
  'Start and get': {
    lead: 'Start and get your',
    emphasis: 'kit and free\u00a0Fitbit®',
  },
  'Get moving': {
    lead: 'Get moving for your',
    emphasis: 'kit and free\u00a0Fitbit®',
  },
  'Work towards': {
    lead: 'Work towards your',
    emphasis: 'kit and free\u00a0Fitbit®',
  },
  'Start sessions': {
    lead: 'Start sessions for your',
    emphasis: 'kit and free\u00a0Fitbit®',
  },
};

function position(value: number, min: number, max: number) {
  return { value, min, max, step: 0.5, unit: '%' };
}

export const fitbitKitControls = {
  copy: {
    label: 'Copy',
    type: 'select',
    value: 'Get your',
    options: Object.keys(COPY),
  },
  textWidth: {
    label: 'Text width',
    group: 'Desktop',
    ...position(52, 30, 90),
  },
  kitX: { label: 'Kit X', group: 'Desktop', ...position(88, 40, 120) },
  kitY: { label: 'Kit Y', group: 'Desktop', ...position(50, 0, 100) },
  kitSize: { label: 'Kit size', group: 'Desktop', ...position(58, 20, 100) },
  fitbitX: { label: 'Fitbit X', group: 'Desktop', ...position(68, 40, 120) },
  fitbitY: { label: 'Fitbit Y', group: 'Desktop', ...position(56, 0, 100) },
  fitbitSize: {
    label: 'Fitbit size',
    group: 'Desktop',
    ...position(36, 10, 80),
  },
  textWidthMobile: {
    label: 'Text width',
    group: 'Mobile',
    ...position(50, 30, 80),
  },
  kitXMobile: { label: 'Kit X', group: 'Mobile', ...position(92, 40, 120) },
  kitYMobile: { label: 'Kit Y', group: 'Mobile', ...position(56, 0, 100) },
  kitSizeMobile: {
    label: 'Kit size',
    group: 'Mobile',
    ...position(36, 20, 100),
  },
  fitbitXMobile: {
    label: 'Fitbit X',
    group: 'Mobile',
    ...position(78, 40, 120),
  },
  fitbitYMobile: {
    label: 'Fitbit Y',
    group: 'Mobile',
    ...position(56, 0, 100),
  },
  fitbitSizeMobile: {
    label: 'Fitbit size',
    group: 'Mobile',
    ...position(24, 10, 80),
  },
} as const;

export type FitbitKit = ControlValues<typeof fitbitKitControls>;

export function fitbitKitCopy({ copy }: FitbitKit) {
  return COPY[copy] ?? COPY['Get your'];
}

/** The desktop Fitbit's height, in the card's units. */
export function fitbitHeight({ fitbitSize }: FitbitKit) {
  return `${(fitbitSize * fitbitPhoto.height) / fitbitPhoto.width}cqw`;
}

/** The plan card's arrangement: the Fitbit in front, the kit behind and cropped at the right. */
export function FitbitKitImages({
  fitbitKit,
  layout,
}: {
  fitbitKit: FitbitKit;
  layout: 'compact' | 'large';
}) {
  const place = (x: number, y: number, size: number): CSSProperties => ({
    left: `${x}%`,
    top: `${y}%`,
    width: `${size}%`,
  });
  const isLarge = layout === 'large';
  const images = [
    {
      src: welcomeKit.src,
      style: isLarge
        ? place(fitbitKit.kitX, fitbitKit.kitY, fitbitKit.kitSize)
        : place(
            fitbitKit.kitXMobile,
            fitbitKit.kitYMobile,
            fitbitKit.kitSizeMobile,
          ),
    },
    {
      src: fitbitPhoto.src,
      style: isLarge
        ? place(fitbitKit.fitbitX, fitbitKit.fitbitY, fitbitKit.fitbitSize)
        : place(
            fitbitKit.fitbitXMobile,
            fitbitKit.fitbitYMobile,
            fitbitKit.fitbitSizeMobile,
          ),
    },
  ];

  return images.map(({ src, style }) => (
    <img
      key={src}
      alt=""
      src={src}
      draggable={false}
      style={style}
      className="absolute h-auto max-w-none -translate-1/2 select-none"
    />
  ));
}
