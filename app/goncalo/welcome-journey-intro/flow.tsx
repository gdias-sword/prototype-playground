'use client';

import { cn } from '@/design/utils';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useState } from 'react';
import {
  ConditionFocus,
  ConditionQuestion,
  ConditionSelection,
} from './conditions';
import { AccountSetup, Address, Eligibility } from './forms';
import { JourneyIntro } from './journey-intro';
import { Footer, Header } from './shell';

const SCREENS = [
  'Eligibility',
  'Account',
  'Welcome',
  'Address',
  'Conditions',
  'Focus',
  'Question',
] as const;

export function EnrollmentFlow() {
  const [screen, setScreen] = useState(0);
  const [visit, setVisit] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [condition, setCondition] = useState('Neck');
  const [welcomeVariant, setWelcomeVariant] = useState<'steps' | 'cards'>(
    'cards',
  );
  const name = firstName.trim() || 'Gonçalo';

  function goTo(index: number) {
    setScreen(Math.max(0, Math.min(SCREENS.length - 1, index)));
    setVisit((value) => value + 1);
  }

  const previous = screen > 0 ? () => goTo(screen - 1) : undefined;
  const next = () => goTo(screen + 1);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-background-neutral-default text-foreground-neutral-default relative isolate flex h-dvh flex-col overflow-hidden">
        <Header />
        <AnimatePresence mode="wait">
          <motion.main
            key={visit}
            className="flex min-h-0 flex-1 flex-col overflow-y-auto"
            initial={false}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 1, 0.4, 1] }}
          >
            {SCREENS[screen] === 'Welcome' ? (
              <JourneyIntro
                key={welcomeVariant}
                firstName={name}
                variant={welcomeVariant}
                onContinue={next}
              />
            ) : (
              <>
                {SCREENS[screen] === 'Eligibility' && (
                  <Eligibility
                    firstName={firstName}
                    onFirstNameChange={setFirstName}
                  />
                )}
                {SCREENS[screen] === 'Account' && <AccountSetup />}
                {SCREENS[screen] === 'Address' && <Address />}
                {SCREENS[screen] === 'Conditions' && (
                  <ConditionSelection
                    condition={condition}
                    onConditionChange={setCondition}
                  />
                )}
                {SCREENS[screen] === 'Focus' && (
                  <ConditionFocus condition={condition} firstName={name} />
                )}
                {SCREENS[screen] === 'Question' && (
                  <ConditionQuestion condition={condition} />
                )}
                <Footer
                  label={
                    SCREENS[screen] === 'Address' ? 'Send my kit' : undefined
                  }
                  isSolid={SCREENS[screen] !== 'Focus'}
                  onPrevious={previous}
                  onContinue={next}
                />
              </>
            )}
          </motion.main>
        </AnimatePresence>
        {SCREENS[screen] === 'Welcome' && (
          <div
            aria-label="Welcome timeline version"
            className="bg-background-neutral-default/80 shadow-large fixed top-14 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full p-1 backdrop-blur-md max-lg:top-auto max-lg:bottom-40"
          >
            {(
              [
                ['steps', 'Steps'],
                ['cards', 'Cards'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setWelcomeVariant(value)}
                aria-pressed={welcomeVariant === value}
                className={cn(
                  'text-body-medium-default cursor-pointer rounded-full px-3 py-1.5 transition-colors',
                  welcomeVariant === value
                    ? 'bg-background-neutral-inverse text-foreground-neutral-inverse font-semibold'
                    : 'text-foreground-neutral-strong hover:bg-background-neutral-subtle',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        <nav
          aria-label="Prototype screens"
          className="bg-background-neutral-default/80 shadow-large fixed top-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full p-1 backdrop-blur-md max-lg:top-auto max-lg:bottom-28"
        >
          {SCREENS.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => goTo(index)}
              aria-current={screen === index ? 'step' : undefined}
              className={cn(
                'text-body-medium-default max-lg:text-body-small-default cursor-pointer rounded-full px-3 py-1.5 transition-colors max-lg:px-2',
                screen === index
                  ? 'bg-background-neutral-inverse text-foreground-neutral-inverse font-semibold'
                  : 'text-foreground-neutral-strong hover:bg-background-neutral-subtle',
              )}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </MotionConfig>
  );
}
