'use client';

import { VariantSwitcher } from '@/components/variant-switcher';
import { VariantA, VariantB, VariantC, VariantD, VariantE } from './variants';

const VARIANTS = {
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
