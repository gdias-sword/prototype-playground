'use client';

// Flow: rewards screen → second session prompt → Home
// The prompt is optional: "Not now" lands on Home with nothing lost.

import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import { StatusBar } from '@/app/goncalo/discovery-home/parts';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { RewardsScreen } from './rewards-screen';
import { SessionPrompt } from './session-prompt';

type Screen = 'rewards' | 'prompt' | 'home' | 'session';

const ease = [0.22, 1, 0.36, 1] as const;

function DeviceFrame({ children }: { children: ReactNode }) {
  return (
    <div className="bg-background-neutral-faded flex min-h-dvh items-center justify-center lg:py-10">
      <div className="bg-background-neutral-default lg:border-background-neutral-inverse relative isolate flex h-dvh w-full flex-col overflow-hidden lg:h-[812px] lg:w-[375px] lg:rounded-[44px] lg:border-[10px] lg:shadow-2xl">
        {children}
      </div>
    </div>
  );
}

function Placeholder({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-heading-small-strong text-foreground-neutral-default">
        {title}
      </p>
      <Button variant="ghost" onClick={onBack}>
        Back to the prompt
      </Button>
    </div>
  );
}

export default function SecondSessionPrompt() {
  const [screen, setScreen] = useState<Screen>('rewards');

  return (
    <DeviceFrame>
      <div className={cn('relative z-1')}>
        <StatusBar />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={screen}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease }}
          className="flex min-h-0 flex-1 flex-col"
        >
          {screen === 'rewards' ? (
            <RewardsScreen onContinue={() => setScreen('prompt')} />
          ) : null}
          {screen === 'prompt' ? (
            <SessionPrompt
              onStart={() => setScreen('session')}
              onSkip={() => setScreen('home')}
            />
          ) : null}
          {screen === 'home' ? (
            <Placeholder title="Home" onBack={() => setScreen('prompt')} />
          ) : null}
          {screen === 'session' ? (
            <Placeholder
              title="Session 2 starts"
              onBack={() => setScreen('prompt')}
            />
          ) : null}
        </motion.div>
      </AnimatePresence>
    </DeviceFrame>
  );
}
