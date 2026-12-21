'use client';

import { Button } from '@/design/components/button';
import { IconChat } from '@/design/icons/chat';
import { IconHome } from '@/design/icons/home';
import { IconMediaCenter } from '@/design/icons/media-center';
import { cn } from '@/design/utils';
import { Pause, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
  type SVGProps,
} from 'react';
import assessmentMember from './assets/assessment-member.webp';
import memberAvatar from './assets/member-avatar.webp';
import ptIntro from './assets/pt-intro.webp';

export const member = { name: 'Mary' };

export const therapist = {
  name: 'Natalie',
  fullName: 'Natalie Aceves, DPT',
};

export const rewards = [
  {
    id: 'kit',
    label: 'Welcome kit',
    detail: 'Phone holder, bands & cards',
    trigger: 'After your movement check',
  },
  {
    id: 'fitbit',
    label: 'Fitbit',
    detail: 'Free activity tracker',
    trigger: 'After 5 sessions',
  },
  {
    id: 'block',
    label: 'Yoga block',
    detail: 'For deeper stretches',
    trigger: 'After 9 sessions',
  },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

interface Discovery {
  startAssessment: () => void;
  openIntro: () => void;
  hasWatchedIntro: boolean;
}

export const DiscoveryContext = createContext<Discovery | null>(null);

export function useDiscovery() {
  return useContext(DiscoveryContext)!;
}

export function DeviceFrame({ children }: { children: ReactNode }) {
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [isAssessing, setIsAssessing] = useState(false);
  const [hasWatchedIntro, setHasWatchedIntro] = useState(false);

  return (
    <div className="bg-background-neutral-faded flex min-h-dvh items-center justify-center lg:py-10">
      <div className="bg-background-neutral-default lg:border-background-neutral-inverse lg:rounded-device relative isolate h-dvh w-full overflow-hidden lg:h-203 lg:w-93.75 lg:border-[10px] lg:shadow-2xl">
        <DiscoveryContext.Provider
          value={{
            startAssessment: () => {
              setIsIntroOpen(false);
              setIsAssessing(true);
            },
            openIntro: () => setIsIntroOpen(true),
            hasWatchedIntro,
          }}
        >
          {children}
          <IntroSheet
            isOpen={isIntroOpen}
            onClose={() => setIsIntroOpen(false)}
            onEnded={() => setHasWatchedIntro(true)}
            onStart={() => {
              setIsIntroOpen(false);
              setIsAssessing(true);
            }}
          />
          <AnimatePresence>
            {isAssessing && (
              <AssessmentStub onClose={() => setIsAssessing(false)} />
            )}
          </AnimatePresence>
        </DiscoveryContext.Provider>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex h-8 items-center justify-center">
          <span className="bg-foreground-neutral-default/80 h-1.25 w-33.5 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function StatusBar({ isInverse = false }: { isInverse?: boolean }) {
  return (
    <div
      className={cn(
        'flex h-12 shrink-0 items-end justify-between px-7 pb-1.5',
        isInverse
          ? 'text-foreground-neutral-inverse'
          : 'text-foreground-neutral-default',
      )}
    >
      <span className="text-body-large-strong tabular-nums">8:34</span>
      <div className="flex items-center gap-1.5">
        <svg
          width="17"
          height="12"
          viewBox="0 0 17 12"
          fill="currentColor"
          aria-hidden
        >
          <rect x="0" y="7.5" width="3" height="4.5" rx="0.6" />
          <rect x="4.5" y="5.2" width="3" height="6.8" rx="0.6" />
          <rect x="9" y="2.6" width="3" height="9.4" rx="0.6" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.6" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none" aria-hidden>
          <rect
            x="0.5"
            y="0.5"
            width="21"
            height="11"
            rx="2.5"
            stroke="currentColor"
            strokeOpacity="0.36"
          />
          <rect
            x="2"
            y="2"
            width="18"
            height="8"
            rx="1.35"
            fill="currentColor"
          />
          <rect
            x="23"
            y="3.8"
            width="1.6"
            height="4.4"
            rx="0.8"
            fill="currentColor"
            fillOpacity="0.4"
          />
        </svg>
      </div>
    </div>
  );
}

export const tabs = [
  { id: 'home', icon: IconHome },
  { id: 'chat', icon: IconChat },
  {
    id: 'library',
    icon: (props: SVGProps<SVGSVGElement>) => (
      <IconMediaCenter badge {...props} />
    ),
  },
  {
    id: 'profile',
    icon: () => (
      <img
        src={memberAvatar.src}
        alt=""
        className="size-7 rounded-full object-cover"
      />
    ),
  },
] as const;

export type Tab = (typeof tabs)[number]['id'];

export function TabBar({
  active = 'home',
  onSelect,
}: {
  active?: Tab;
  onSelect?: (tab: Tab) => void;
}) {
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(false), 2200);
    return () => clearTimeout(timeout);
  }, [notice]);

  return (
    <div className="relative z-10 shrink-0 px-4 pt-2 pb-8">
      <AnimatePresence>
        {notice && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease }}
            className="bg-background-neutral-inverse text-foreground-neutral-inverse text-body-small-strong absolute inset-x-8 -top-10 rounded-xl px-3 py-2.5 text-center"
          >
            Opens after your movement check
          </motion.p>
        )}
      </AnimatePresence>
      <nav className="border-border-overlay-default bg-background-neutral-default/60 flex items-center rounded-full border p-0.5 backdrop-blur-[15px]">
        {tabs.map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-label={id}
            onClick={() =>
              onSelect ? onSelect(id) : id !== 'home' && setNotice(true)
            }
            className={cn(
              'relative flex h-11 flex-1 cursor-pointer items-center justify-center rounded-full transition-colors',
              id === active
                ? 'bg-background-neutral-default text-foreground-neutral-default'
                : onSelect
                  ? 'text-foreground-neutral-default'
                  : 'text-foreground-neutral-default/40',
            )}
          >
            <Icon className="size-6" />
          </button>
        ))}
      </nav>
    </div>
  );
}

const introLength = 6;

export function IntroSheet({
  isOpen,
  onClose,
  onEnded,
  onStart,
}: {
  isOpen: boolean;
  onClose: () => void;
  onEnded: () => void;
  onStart: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="bg-background-overlay-default/40 absolute inset-0 z-30 cursor-pointer"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.4, ease }}
            className="bg-background-neutral-default absolute inset-x-0 bottom-0 z-40 rounded-t-3xl px-5 pt-5 pb-10"
          >
            <IntroPlayer
              onClose={onClose}
              onEnded={onEnded}
              onStart={onStart}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function IntroPlayer({
  onClose,
  onEnded,
  onStart,
}: {
  onClose: () => void;
  onEnded: () => void;
  onStart: () => void;
}) {
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const hasEnded = elapsed >= introLength;

  useEffect(() => {
    if (!isPlaying || hasEnded) return;
    const interval = setInterval(() => setElapsed((value) => value + 0.1), 100);
    return () => clearInterval(interval);
  }, [isPlaying, hasEnded]);

  useEffect(() => {
    if (hasEnded) onEnded();
  }, [hasEnded, onEnded]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <p className="text-title-small-strong">How Sword works</p>
          <p className="text-body-medium-default text-foreground-neutral-faded">
            {therapist.name} explains your first steps · 2 min
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="bg-background-neutral-subtle flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full"
        >
          <X className="size-4" />
        </button>
      </div>
      <button
        type="button"
        onClick={() => setIsPlaying((value) => !value)}
        className="bg-background-neutral-subtle relative aspect-video cursor-pointer overflow-hidden rounded-2xl"
      >
        <img
          src={ptIntro.src}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        <AnimatePresence>
          {hasEnded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="from-background-overlay-default/70 text-foreground-neutral-inverse absolute inset-0 flex items-end bg-linear-to-t to-transparent p-4 text-left"
            >
              <p className="text-title-small-strong">
                “Now I’d love to see how you move, {member.name}.”
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        {!hasEnded && (
          <span className="bg-background-overlay-default/50 text-foreground-neutral-inverse absolute bottom-3 left-3 flex size-9 items-center justify-center rounded-full backdrop-blur">
            {isPlaying ? (
              <Pause className="size-4" fill="currentColor" />
            ) : (
              <Play className="size-4" fill="currentColor" />
            )}
          </span>
        )}
        <span className="bg-background-neutral-default/40 absolute inset-x-0 bottom-0 h-1">
          <span
            className="bg-background-brand-default block h-full origin-left"
            style={{
              transform: `scaleX(${Math.min(elapsed / introLength, 1)})`,
            }}
          />
        </span>
      </button>
      <AnimatePresence mode="wait" initial={false}>
        {hasEnded ? (
          <motion.div
            key="ready"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease }}
            className="flex flex-col gap-2"
          >
            <Button size="large" onClick={onStart} className="w-full">
              Start my movement check
            </Button>
            <Button
              size="large"
              variant="link"
              onClick={onClose}
              className="w-full"
            >
              Maybe later
            </Button>
          </motion.div>
        ) : (
          <motion.ul
            key="chapters"
            exit={{ opacity: 0 }}
            className="text-body-medium-default text-foreground-neutral-faded flex flex-col gap-2"
          >
            {[
              'Why we start with how you move',
              'What your kit and program look like',
              'How Lauren stays with you',
            ].map((chapter, index) => (
              <li
                key={chapter}
                className={cn(
                  'flex items-center gap-3',
                  elapsed >= index * 2 && 'text-foreground-neutral-default',
                )}
              >
                <span className="text-body-small-strong w-4 tabular-nums">
                  {index + 1}
                </span>
                {chapter}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function AssessmentStub({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.35, ease }}
      className="bg-background-overlay-default text-foreground-neutral-inverse absolute inset-0 z-45 flex flex-col"
    >
      <img
        src={assessmentMember.src}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-80"
      />
      <div className="relative">
        <StatusBar isInverse />
      </div>
      <div className="relative flex justify-end px-5 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="bg-background-overlay-default/40 flex size-9 cursor-pointer items-center justify-center rounded-full backdrop-blur"
        >
          <X className="size-4" />
        </button>
      </div>
      <div className="from-background-overlay-default/80 relative mt-auto flex flex-col gap-1 bg-linear-to-t to-transparent px-6 pt-20 pb-14">
        <p className="text-body-small-strong uppercase opacity-70">
          Prototype stub
        </p>
        <p className="text-title-large-strong">Movement check starts here</p>
        <p className="text-body-medium-default opacity-80">
          Camera permissions → 3 movements → kit unlocked
        </p>
      </div>
    </motion.div>
  );
}
