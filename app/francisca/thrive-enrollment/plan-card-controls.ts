import type {
  ControlSchema,
  ControlValues,
} from '@/components/controls-sidebar';

// Live controls for the plan card. The defaults are what the card ships with.
// Horizontal values run from the images' side (right) towards the text (left).
// Gradient positions are in its 700 × 200 viewBox, stretched to fill the card.
export const planCardControls = {
  blendPosition: {
    label: 'Position',
    value: 50,
    min: 0,
    max: 100,
    step: 0.5,
    unit: '%',
    group: 'Color blend',
  },
  blendWidth: {
    label: 'Softness',
    value: 50,
    min: 0,
    max: 100,
    step: 0.5,
    unit: '%',
    group: 'Color blend',
  },
  blendOpacity: {
    label: 'Opacity',
    value: 50,
    min: 0,
    max: 100,
    unit: '%',
    group: 'Color blend',
  },

  blueX: { label: 'X', value: 200, min: -100, max: 800, group: 'Blue glow' },
  blueY: { label: 'Y', value: 160, min: -100, max: 300, group: 'Blue glow' },
  blueSize: {
    label: 'Size',
    value: 100,
    min: 0,
    max: 250,
    unit: '%',
    group: 'Blue glow',
  },
  blueOpacity: {
    label: 'Opacity',
    value: 50,
    min: 0,
    max: 100,
    unit: '%',
    group: 'Blue glow',
  },

  peachX: { label: 'X', value: 100, min: -100, max: 800, group: 'Orange glow' },
  peachY: { label: 'Y', value: -40, min: -100, max: 300, group: 'Orange glow' },
  peachSize: {
    label: 'Size',
    value: 100,
    min: 0,
    max: 250,
    unit: '%',
    group: 'Orange glow',
  },
  peachOpacity: {
    label: 'Opacity',
    value: 50,
    min: 0,
    max: 100,
    unit: '%',
    group: 'Orange glow',
  },

  // Offsets from each image's CSS position. The card is narrower and taller on
  // mobile, so each breakpoint has its own position; the sizes are shared.
  kitX: {
    label: 'X',
    value: -24,
    min: -120,
    max: 120,
    unit: 'px',
    group: 'Welcome kit, desktop',
  },
  kitY: {
    label: 'Y',
    value: 16,
    min: -80,
    max: 80,
    unit: 'px',
    group: 'Welcome kit, desktop',
  },
  kitScale: {
    label: 'Welcome kit',
    value: 100,
    min: 50,
    max: 200,
    unit: '%',
    group: 'Image size, both',
  },
  fitbitX: {
    label: 'X',
    value: -40,
    min: -120,
    max: 120,
    unit: 'px',
    group: 'Fitbit, desktop',
  },
  fitbitY: {
    label: 'Y',
    value: 2,
    min: -80,
    max: 80,
    unit: 'px',
    group: 'Fitbit, desktop',
  },
  fitbitScale: {
    label: 'Fitbit',
    value: 110,
    min: 50,
    max: 200,
    unit: '%',
    group: 'Image size, both',
  },

  kitXMobile: {
    label: 'X',
    value: 18,
    min: -120,
    max: 120,
    unit: 'px',
    group: 'Welcome kit, mobile',
  },
  kitYMobile: {
    label: 'Y',
    value: 16,
    min: -80,
    max: 80,
    unit: 'px',
    group: 'Welcome kit, mobile',
  },
  fitbitXMobile: {
    label: 'X',
    value: 12,
    min: -120,
    max: 120,
    unit: 'px',
    group: 'Fitbit, mobile',
  },
  fitbitYMobile: {
    label: 'Y',
    value: 4,
    min: -80,
    max: 80,
    unit: 'px',
    group: 'Fitbit, mobile',
  },
} as const satisfies ControlSchema;

export type PlanCardTuning = ControlValues<typeof planCardControls>;
