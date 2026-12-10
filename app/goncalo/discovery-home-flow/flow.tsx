'use client';

import assessmentMember from '@/app/goncalo/discovery-home/assets/assessment-member.webp';
import { DiscoveryHomeScreen } from '@/app/goncalo/discovery-home/home';
import {
  DiscoveryContext,
  IntroSheet,
  StatusBar,
} from '@/app/goncalo/discovery-home/parts';
import { SwordLogo } from '@/design/assets/logos/sword';
import { Button } from '@/design/components/button';
import { FastForward, LockKeyhole, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  useCallback,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { HomeScreen } from './home';
import { activityWindow, LockScreen, type Activity } from './lock-screen';
import { KitUnlockedScreen, ReadyScreen, WelcomeKitScreen } from './onboarding';
import { RewardsScreen } from './rewards-screen';
import {
  currentTime,
  formatReminder,
  ReminderSheet,
  VideoOfferSheet,
  VideoPlayer,
} from './sheets';
import { TopToast, type Toast } from './top-toast';

export type Version =
  'control' | 'reminder' | 'back-to-back' | 'two-step' | 'land-then-offer';

type Screen =
  | 'welcome'
  | 'ready'
  | 'discovery'
  | 'assessment'
  | 'unlocked'
  | 'rewards'
  | 'home';

type Overlay = 'offer' | 'video' | 'reminder' | 'intro' | null;

const ease = [0.22, 1, 0.36, 1] as const;

// The transform makes the frame the containing block for the drawer's `fixed` layers
function DeviceFrame({
  ref,
  children,
}: {
  ref: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  return (
    <div className="bg-background-neutral-faded flex min-h-dvh items-center justify-center lg:py-10">
      <div
        ref={ref}
        className="bg-background-neutral-default lg:border-background-neutral-inverse relative isolate h-dvh w-full transform-gpu overflow-hidden lg:h-[812px] lg:w-[375px] lg:rounded-[44px] lg:border-[10px] lg:shadow-2xl"
      >
        {children}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-70 flex h-8 items-center justify-center">
          <span className="bg-foreground-neutral-default/80 h-[5px] w-[134px] rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function Flow({ version }: { version: Version }) {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [origin, setOrigin] = useState<Screen>('ready');
  const [hasLeftJourney, setHasLeftJourney] = useState(false);
  const [hasWatchedIntro, setHasWatchedIntro] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [reminder, setReminder] = useState<Date | null>(null);
  const [activity, setActivity] = useState<Activity | null>(null);
  const [isDue, setIsDue] = useState(false);
  const dismissToast = useCallback(() => setToast(null), []);
  const frame = useRef<HTMLDivElement>(null);
  const pending = useRef<ReturnType<typeof setTimeout>>(undefined);

  function after(delay: number, action: () => void) {
    clearTimeout(pending.current);
    pending.current = setTimeout(action, delay);
  }

  function startAssessment() {
    setOverlay(null);
    setOrigin(screen === 'assessment' ? origin : screen);
    setScreen('assessment');
  }

  function leaveJourney() {
    setOverlay(null);
    setHasLeftJourney(true);
    setScreen('discovery');
  }

  function confirmReminder(date: Date) {
    setToast({
      title: 'Reminder set',
      detail: `We’ll remind you ${formatReminder(date)}`,
    });
  }

  // Each variant sequences the reminder and the video offer differently
  function handleSetReminder(date: Date) {
    setReminder(date);
    setHasLeftJourney(true);
    if (version === 'reminder') {
      leaveJourney();
      confirmReminder(date);
    } else if (version === 'back-to-back') {
      // Let the reminder sheet clear before the next one rises
      setOverlay(null);
      after(450, () => setOverlay('offer'));
    } else if (version === 'land-then-offer') {
      leaveJourney();
      confirmReminder(date);
      after(800, () => setOverlay('offer'));
    }
    // One sheet, two steps: the open reminder sheet turns into the offer
  }

  // Dismissing the offer, or the video it leads to, ends on Discovery Home.
  // Back to back hasn't confirmed the reminder yet, so the toast lands with it
  function finishOffer() {
    leaveJourney();
    if (version === 'back-to-back' && reminder && screen !== 'discovery') {
      confirmReminder(reminder);
    }
  }

  // Demo shortcut: the phone locks 10 minutes before the reminder, when the
  // Live Activity starts
  function handleLock(reminder: Date) {
    clearTimeout(pending.current);
    setOverlay(null);
    setToast(null);
    setActivity({
      reminder,
      from: Math.max(reminder.getTime() - activityWindow, currentTime()),
      startedAt: Date.now(),
    });
  }

  function handleSkip(activity: Activity) {
    setActivity({
      ...activity,
      from: activity.reminder.getTime() - 5000,
      startedAt: Date.now(),
    });
  }

  function handleOpen() {
    setActivity(null);
    setReminder(null);
    setIsDue(false);
    setOrigin('discovery');
    setScreen('assessment');
  }

  // Killing the app throws away overlays and in-between screens. Once the
  // member has left the journey they always come back to Discovery Home; after
  // the assessment, whatever of the activation journey they hadn't seen yet
  function handleRelaunch() {
    clearTimeout(pending.current);
    setOverlay(null);
    setToast(null);
    setIsLaunching(true);
    setScreen(
      hasLeftJourney && ['welcome', 'ready', 'assessment'].includes(screen)
        ? 'discovery'
        : screen === 'assessment'
          ? origin
          : screen,
    );
    setTimeout(() => setIsLaunching(false), 900);
  }

  return (
    <>
      <DeviceFrame ref={frame}>
        <DiscoveryContext.Provider
          value={{
            startAssessment,
            openIntro: () => setOverlay('intro'),
            hasWatchedIntro,
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex h-full flex-col"
            >
              {screen === 'welcome' && (
                <WelcomeKitScreen onStart={() => setScreen('ready')} />
              )}
              {screen === 'ready' && (
                <ReadyScreen
                  exit={version === 'control' ? 'none' : 'later'}
                  onReady={startAssessment}
                  onExit={() => setOverlay('reminder')}
                />
              )}
              {screen === 'discovery' && (
                <DiscoveryHomeScreen layout="hero" kit="stage" />
              )}
              {screen === 'assessment' && (
                <AssessmentStub
                  onClose={() => setScreen(origin)}
                  onComplete={() => setScreen('unlocked')}
                />
              )}
              {screen === 'unlocked' && (
                <KitUnlockedScreen onContinue={() => setScreen('rewards')} />
              )}
              {screen === 'rewards' && (
                <div className="relative flex h-full flex-col">
                  <div className="relative z-1">
                    <StatusBar />
                  </div>
                  <RewardsScreen onContinue={() => setScreen('home')} />
                </div>
              )}
              {screen === 'home' && <HomeScreen />}
            </motion.div>
          </AnimatePresence>
          <VideoOfferSheet
            container={frame}
            isOpen={overlay === 'offer'}
            onClose={finishOffer}
            onWatch={() => setOverlay('video')}
          />
          <AnimatePresence>
            {overlay === 'video' && (
              <VideoPlayer onClose={finishOffer} onStart={startAssessment} />
            )}
          </AnimatePresence>
          <ReminderSheet
            isOpen={overlay === 'reminder'}
            reminder={version === 'two-step' ? reminder : null}
            onClose={reminder ? finishOffer : () => setOverlay(null)}
            onSet={handleSetReminder}
            onWatch={() => setOverlay('video')}
          />
          <IntroSheet
            isOpen={overlay === 'intro'}
            onClose={() => setOverlay(null)}
            onEnded={() => setHasWatchedIntro(true)}
            onStart={startAssessment}
          />
          <TopToast toast={toast} onDismiss={dismissToast} />
          <AnimatePresence>
            {activity && (
              <LockScreen
                activity={activity}
                onDue={setIsDue}
                onOpen={handleOpen}
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {isLaunching && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-background-neutral-default absolute inset-0 z-80 flex items-center justify-center"
              >
                <SwordLogo className="h-8 w-auto" />
              </motion.div>
            )}
          </AnimatePresence>
        </DiscoveryContext.Provider>
      </DeviceFrame>
      <div className="fixed top-4 right-4 z-50 flex flex-col items-end gap-2">
        {!activity && (
          <DemoButton onClick={handleRelaunch}>
            <RotateCcw className="size-3.5" />
            Relaunch app
          </DemoButton>
        )}
        {reminder && !activity && (
          <DemoButton onClick={() => handleLock(reminder)}>
            <LockKeyhole className="size-3.5" />
            Jump to 10 min before
          </DemoButton>
        )}
        {activity && !isDue && (
          <DemoButton onClick={() => handleSkip(activity)}>
            <FastForward className="size-3.5" />
            Skip to reminder time
          </DemoButton>
        )}
      </div>
    </>
  );
}

function DemoButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={onClick}
      className="text-body-small-strong bg-background-neutral-inverse text-foreground-neutral-inverse flex cursor-pointer items-center gap-1.5 rounded-full py-2 pr-3.5 pl-3 shadow-lg"
    >
      {children}
    </motion.button>
  );
}

function AssessmentStub({
  onClose,
  onComplete,
}: {
  onClose: () => void;
  onComplete: () => void;
}) {
  return (
    <div className="relative flex h-full flex-col bg-black text-white">
      <img
        src={assessmentMember.src}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-80"
      />
      <div className="relative">
        <StatusBar isInverse />
      </div>
      <div className="relative flex justify-end px-4 pt-2">
        <button
          type="button"
          aria-label="Leave the assessment"
          onClick={onClose}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/40 backdrop-blur"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="relative mt-auto flex flex-col gap-6 bg-linear-to-t from-black/85 to-transparent px-4 pt-24 pb-[34px]">
        <div className="flex flex-col gap-1 px-2">
          <p className="text-body-small-strong uppercase opacity-70">
            Prototype stub
          </p>
          <p className="text-title-large-strong">Movement assessment</p>
          <p className="text-body-medium-default opacity-80">
            Camera permissions → 3 movements → how did it feel?
          </p>
        </div>
        <Button size="large" onClick={onComplete} className="w-full">
          Finish movements
        </Button>
      </div>
    </div>
  );
}
