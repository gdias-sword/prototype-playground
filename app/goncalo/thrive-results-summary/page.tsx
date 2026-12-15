'use client';

import { VariantSwitcher } from '@/components/variant-switcher';
import { VariantF } from './variant-f';
import { VariantG } from './variant-g';
import { VariantH } from './variant-h';
import { VariantI } from './variant-i';
import { VariantJ } from './variant-j';
import { VariantK } from './variant-k';
import { VariantL } from './variant-l';
import { VariantM } from './variant-m';
import { VariantA, VariantB, VariantC, VariantD, VariantE } from './variants';

// M — Remix: the original goal image, pain bar and take, plus today's level and a
// score per activity. No forecast, so it works from any starting pain.
//
// Focused round, from F: only what connects an answer to the goal.
// J — Evidence: one route to the goal, then three answers that explain it.
// K — Distance: the goal split into what it takes, each measured from today.
// L — Sequence: the plan is a trail, and each stop shows answer → action → goal.
//
// Data-rich round. What each one disagrees about:
// F — Density: everything at once, a dashboard of small charts, no reading order.
// G — Time is the layout: one forecast fills the screen and the member scrubs it.
// H — Pacing: one insight per screen, each with a large visual and its meaning.
// I — Causality: the answers are the controls, and flow visibly into the plan.
//
// A–E are the earlier, quieter round, kept for comparison.
const VARIANTS = {
  M: { label: 'Original, remixed', Component: VariantM },
  J: { label: 'One route to the goal', Component: VariantJ },
  K: { label: 'What the goal takes', Component: VariantK },
  L: { label: 'Trail to the goal', Component: VariantL },
  F: { label: 'Care profile dashboard', Component: VariantF },
  G: { label: 'Recovery forecast', Component: VariantG },
  H: { label: 'One insight at a time', Component: VariantH },
  I: { label: 'Answers to plan', Component: VariantI },
  A: { label: 'Today to goal', Component: VariantA },
  B: { label: 'Goal as hero', Component: VariantB },
  C: { label: 'Body map', Component: VariantC },
  D: { label: 'The path there', Component: VariantD },
  E: { label: 'Minimal list', Component: VariantE },
} as const;

type VariantId = keyof typeof VARIANTS;

export default function ThriveResultsSummary() {
  return (
    <VariantSwitcher
      className="bottom-28 lg:top-4 lg:bottom-auto"
      variants={Object.entries(VARIANTS).map(([id, { label }]) => ({
        id,
        label,
      }))}
    >
      {(variant) => {
        const Component = VARIANTS[variant as VariantId]?.Component ?? VariantM;
        return <Component />;
      }}
    </VariantSwitcher>
  );
}
