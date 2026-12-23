'use client';

import { VariantSidebar } from '@/components/variant-sidebar';
import { MovementsQuestion, SurgeryQuestion } from './questions';

// Variants: how a typed answer is submitted.
// A — single select, the footer's Continue submits every answer
// B — single select, no footer: options advance on tap, a button inside the field sends typed text
// C — multi-select, typed text is one more checked answer and Continue submits them all
export default function WriteInOptionPrototype() {
  return (
    <VariantSidebar
      title="Write-in option"
      author="Gonçalo"
      groups={[
        {
          param: 'variant',
          title: 'Submitting the answer',
          options: [
            { id: 'A', label: 'A · Single select, Continue' },
            { id: 'B', label: 'B · Single select, send in field' },
            { id: 'C', label: 'C · Multi-select' },
          ],
        },
      ]}
    >
      {({ variant }) => (
        <>
          {variant === 'A' && <SurgeryQuestion key="A" submit="footer" />}
          {variant === 'B' && <SurgeryQuestion key="B" submit="field" />}
          {variant === 'C' && <MovementsQuestion />}
        </>
      )}
    </VariantSidebar>
  );
}
