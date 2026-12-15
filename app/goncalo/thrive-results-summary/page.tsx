'use client';

import {
  AREAS,
  REASONS,
  STRUGGLES,
} from '@/app/francisca/thrive-enrollment/content';
import {
  BackButton,
  Footer,
  GradientBackground,
} from '@/app/francisca/thrive-enrollment/parts';
import { ControlsSidebar } from '@/components/controls-sidebar';
import { SwordLogo } from '@/design/assets/logos/sword';
import { IconAccessibility } from '@/design/icons/accessibility';
import { IconChevronDownSmall } from '@/design/icons/chevron-down-small';
import { IconWorld } from '@/design/icons/world';
import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { DEFAULTS, OPTIONS, resultsFor, type Answers } from './member';
import { Results } from './results';

function controlsFor(answers: Answers) {
  const area = AREAS.find(({ label }) => label === answers.area)!.id;
  const nameOf = (option: string) =>
    STRUGGLES[area][OPTIONS.first.indexOf(option)]?.label;
  const first = nameOf(answers.first)!;
  const second = nameOf(answers.second);
  const isOptional = answers.reason === REASONS.stronger.short;
  return {
    reason: {
      label: 'Reason',
      type: 'select',
      value: DEFAULTS.reason,
      options: OPTIONS.reason,
      group: 'Member',
    },
    area: {
      label: 'Body area',
      type: 'select',
      value: DEFAULTS.area,
      options: OPTIONS.area,
      group: 'Member',
    },
    goal: {
      label: 'Goal',
      type: 'select',
      value: DEFAULTS.goal,
      options: OPTIONS.goal,
      group: 'Member',
    },
    hasPain: {
      label: isOptional ? 'Has pain' : 'Has pain (always)',
      type: 'boolean',
      value: DEFAULTS.hasPain,
      group: 'Pain',
    },
    pain: {
      label: 'Pain level',
      value: DEFAULTS.pain,
      min: 0,
      max: 10,
      group: 'Pain',
    },
    started: {
      label: 'Started',
      type: 'select',
      value: DEFAULTS.started,
      options: OPTIONS.started,
      group: 'Pain',
    },
    first: {
      label: first,
      type: 'select',
      value: DEFAULTS.first,
      options: OPTIONS.first,
      group: 'Struggling with',
    },
    firstScore: {
      label: 'Bothers them',
      value: DEFAULTS.firstScore,
      min: 0,
      max: 10,
      group: 'Struggling with',
    },
    second: {
      label: second ?? 'Second activity',
      type: 'select',
      value: DEFAULTS.second,
      options: OPTIONS.second,
      group: 'Struggling with',
    },
    secondScore: {
      label: 'Bothers them',
      value: DEFAULTS.secondScore,
      min: 0,
      max: 10,
      group: 'Struggling with',
    },
  } as const;
}

/** Hands the live answers back up, so the controls can name what they change. */
function AnswersSync({
  answers,
  onChange,
}: {
  answers: Answers;
  onChange: (answers: Answers) => void;
}) {
  useEffect(() => onChange(answers), [answers, onChange]);
  return null;
}

function Header() {
  return (
    <header className="relative z-20 flex w-full shrink-0 items-center justify-between gap-4 px-6 py-3 lg:px-16 lg:py-5">
      <div className="flex items-center gap-2">
        <BackButton onClick={() => {}} />
        <SwordLogo className="h-6 w-[97px]" />
      </div>
      <div className="flex items-center gap-6 max-lg:hidden">
        <button
          type="button"
          className="text-body-medium-strong flex cursor-pointer items-center gap-2 tracking-[0.2px]"
        >
          <IconWorld className="size-6" />
          <span className="flex items-center gap-1">
            <span>
              US <span className="font-normal">(EN)</span>
            </span>
            <IconChevronDownSmall className="size-4" />
          </span>
        </button>
        <button
          type="button"
          aria-label="Accessibility"
          className="flex size-6 cursor-pointer items-center justify-center"
        >
          <IconAccessibility className="size-6" />
        </button>
        <button
          type="button"
          className="text-body-medium-strong border-foreground-neutral-default flex h-10 cursor-pointer items-center rounded-xl border px-6 tracking-[0.2px]"
        >
          Log in
        </button>
      </div>
    </header>
  );
}

export default function ThriveResultsSummary() {
  const [answers, setAnswers] = useState(DEFAULTS);

  return (
    // Arrow keys on a slider would otherwise also switch the variant.
    <div
      className="contents"
      onKeyDown={(event) =>
        event.key.startsWith('Arrow') && event.stopPropagation()
      }
    >
      <ControlsSidebar title="Member’s answers" controls={controlsFor(answers)}>
        {(values) => (
          <MotionConfig reducedMotion="user">
            <AnswersSync answers={values} onChange={setAnswers} />
            <div className="bg-background-neutral-default text-foreground-neutral-default relative isolate flex h-dvh flex-col overflow-hidden">
              <GradientBackground />
              <Header />
              <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
                <Results {...resultsFor(values)} />
              </main>
              <Footer label="See my plan" onContinue={() => {}} />
            </div>
          </MotionConfig>
        )}
      </ControlsSidebar>
    </div>
  );
}
