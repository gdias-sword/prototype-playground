'use client';

import { VariantSidebar } from '@/components/variant-sidebar';
import {
  VariantA,
  VariantB,
  VariantC,
  VariantD,
  VariantE,
  VariantF,
} from './variants';
import { VariantG, VariantH, VariantI, VariantJ } from './simple-variants';

const VARIANTS = {
  A: { label: 'Photo strip', Component: VariantA },
  B: { label: 'Photo is the speaker', Component: VariantB },
  C: { label: 'Strip picks the quote', Component: VariantC },
  D: { label: 'Bento, tap to feature', Component: VariantD },
  E: { label: 'Stories', Component: VariantE },
  F: { label: 'The number, then the faces', Component: VariantF },
  G: { label: 'Simple: centered stage', Component: VariantG },
  H: { label: 'Simple: editorial split', Component: VariantH },
  I: { label: 'Simple: dark stage', Component: VariantI },
  J: { label: 'Simple: dot field', Component: VariantJ },
} as const;

type VariantId = keyof typeof VARIANTS;

export default function SocialProofLayouts() {
  return (
    <VariantSidebar
      title="Social Proof Layouts"
      author="Gonçalo"
      groups={[
        {
          param: 'variant',
          title: 'Layout',
          options: Object.entries(VARIANTS).map(([id, { label }]) => ({
            id,
            label,
          })),
        },
      ]}
    >
      {({ variant }) => {
        const Component = VARIANTS[variant as VariantId]?.Component ?? VariantA;
        return <Component />;
      }}
    </VariantSidebar>
  );
}
