'use client';

// Flow: rewards screen → next session prompt → Home
// The prompt is optional: "Not now" lands on Home with nothing lost.
// Layout: the activity card, the app's card without the arrow

import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import { StatusBar } from '@/app/goncalo/discovery-home/parts';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { promptCopy } from './copy';
import { ActivityCardPrompt } from './prompt-activity-card';
import { ExerciseIntro, RepTracker } from './movement-assessment';
import { RewardsScreen } from './rewards-screen';

type Screen = 'rewards' | 'prompt' | 'home' | 'exercise' | 'reps' | 'session';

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

export default function NextSessionPrompt() {
  return <Flow />;
}

function Flow() {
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
            <ActivityCardPrompt
              copy={promptCopy}
              onStart={() => setScreen('exercise')}
              onSkip={() => setScreen('home')}
            />
          ) : null}
          {screen === 'home' ? (
            <Placeholder title="Home" onBack={() => setScreen('prompt')} />
          ) : null}
          {screen === 'exercise' ? (
            <ExerciseIntro
              onDone={() => setScreen('reps')}
              onPause={() => setScreen('prompt')}
            />
          ) : null}
          {screen === 'reps' ? (
            <RepTracker
              onDone={() => setScreen('session')}
              onPause={() => setScreen('prompt')}
            />
          ) : null}
          {screen === 'session' ? (
            <Placeholder
              title="Movement assessment continues"
              onBack={() => setScreen('prompt')}
            />
          ) : null}
        </motion.div>
      </AnimatePresence>
    </DeviceFrame>
  );
}
