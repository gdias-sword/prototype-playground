'use client';

import { VariantSwitcher } from '@/components/variant-switcher';
import { Current } from './current';
import type { ResultsProps } from './parts';
import { SideBySide } from './side-by-side';
import { TakeFirst } from './take-first';
import { YourStory } from './your-story';

// What leads, and how the answers are told:
// A: the answers lead, as one card that rests on our take.
// B: our take leads as the headline, and the answers back it up.
// C: the answers lead as a written summary, with no cards or charts.
// D: both at once, with answers as tiles beside our take as a plan.
const VARIANTS = [
  { id: 'A', label: 'Current', Screen: Current },
  { id: 'B', label: 'Take first', Screen: TakeFirst },
  { id: 'C', label: 'Your story', Screen: YourStory },
  { id: 'D', label: 'Side by side', Screen: SideBySide },
];

export function Results(props: ResultsProps) {
  return (
    <VariantSwitcher
      className="bottom-28 lg:bottom-8 lg:left-8 lg:translate-x-0"
      variants={VARIANTS}
    >
      {(active) => {
        const { Screen } = VARIANTS.find(({ id }) => id === active)!;
        return <Screen key={active} {...props} />;
      }}
    </VariantSwitcher>
  );
}
