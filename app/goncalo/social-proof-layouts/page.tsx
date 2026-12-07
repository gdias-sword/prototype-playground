'use client';

import { VariantSwitcher } from '@/components/variant-switcher';
import {
  VariantA,
  VariantB,
  VariantC,
  VariantD,
  VariantE,
  VariantF,
} from './variants';

const VARIANTS = {
  A: { label: 'Photo strip', Component: VariantA },
  B: { label: 'Photo is the speaker', Component: VariantB },
  C: { label: 'Strip picks the quote', Component: VariantC },
  D: { label: 'Bento, tap to feature', Component: VariantD },
  E: { label: 'Stories', Component: VariantE },
  F: { label: 'The number, then the faces', Component: VariantF },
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
