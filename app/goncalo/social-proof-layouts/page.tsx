'use client';

import { VariantSwitcher } from '@/components/variant-switcher';
import {
  VariantA,
  VariantB,
  VariantC,
  VariantD,
  VariantE,
  VariantF,
  VariantG,
} from './variants';

const VARIANTS = {
  A: { label: 'Ticker (current)', Component: VariantA },
  B: { label: 'Photo is the speaker', Component: VariantB },
  C: { label: 'Quote deck', Component: VariantC },
  D: { label: 'Centered strip', Component: VariantD },
  E: { label: 'Bento, tap to feature', Component: VariantE },
  F: { label: 'Stories', Component: VariantF },
  G: { label: 'The number, then the faces', Component: VariantG },
} as const;

type VariantId = keyof typeof VARIANTS;

export default function SocialProofLayouts() {
  return (
    <VariantSwitcher
      variants={Object.entries(VARIANTS).map(([id, { label }]) => ({
        id,
        label,
      }))}
    >
      {(variant) => {
        const Component = VARIANTS[variant as VariantId]?.Component ?? VariantA;
        return <Component />;
      }}
    </VariantSwitcher>
  );
}
