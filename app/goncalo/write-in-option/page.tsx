'use client';

import { VariantSidebar } from '@/components/variant-sidebar';
import { MovementsQuestion, SurgeryQuestion } from './questions';

// Variants: the same write-in option in both kinds of question.
// A — single select, the chosen direction
// B — multi-select, typed text is one more checked answer
export default function WriteInOptionPrototype() {
  return (
    <VariantSidebar
      title="Write-in option"
      author="Gonçalo"
      groups={[
        {
          param: 'variant',
          title: 'Question type',
          options: [
            { id: 'A', label: 'A · Single select' },
            { id: 'B', label: 'B · Multi-select' },
          ],
        },
      ]}
    >
      {({ variant }) => (
        <>
          {variant === 'A' && <SurgeryQuestion />}
          {variant === 'B' && <MovementsQuestion />}
        </>
      )}
    </VariantSidebar>
  );
}
