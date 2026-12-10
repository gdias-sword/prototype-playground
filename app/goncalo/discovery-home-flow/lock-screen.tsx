'use client';

import { SwordLogo } from '@/design/assets/logos/sword';
import { cn } from '@/design/utils';
import { Camera, Flashlight, Lock, LockOpen } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: 'spring', stiffness: 360, damping: 30 } as const;

export const activityWindow = 10 * 60_000;

// The simulated clock: `from` is the phone's time when the activity started
// ticking, `startedAt` the real moment that happened
export interface Activity {
  reminder: Date;
  from: number;
  startedAt: number;
}

const systemFont =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif';

const wallpaper = [
  'radial-gradient(80% 42% at 8% 100%, rgb(240 88 99), transparent 72%)',
  'radial-gradient(70% 48% at 100% 80%, rgb(124 104 196), transparent 72%)',
  'radial-gradient(90% 46% at 40% 52%, rgb(49 146 208 / 0.75), transparent 72%)',
  'radial-gradient(100% 45% at 50% 0%, rgb(22 26 56), transparent 85%)',
  '#06070d',
].join(', ');

function formatTimer(milliseconds: number) {
  const seconds = Math.ceil(milliseconds / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function formatTime(time: number) {
  return new Date(time).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

// Digits roll like SwiftUI's numericText transition: counting down, the new
// digit drops in from above. Keyed from the right so seconds stay in place
function RollingText({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  return (
    <span aria-label={value} className={cn('inline-flex', className)}>
      {value.split('').map((char, index) => (
        <span
          key={value.length - index}
          aria-hidden
          className="relative inline-flex overflow-hidden"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={char}
              initial={{ y: '-70%', opacity: 0, filter: 'blur(3px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: '70%', opacity: 0, filter: 'blur(3px)' }}
              transition={{ duration: 0.45, ease }}
            >
              {char}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}

function AppIcon() {
  return (
    <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[9px] bg-white shadow-[0_0_0_0.5px_rgb(0_0_0/0.08)]">
      <SwordLogo viewBox="0 3 34 61" className="h-6 w-auto" />
    </span>
  );
}

function LiveActivity({
  reminder,
  remaining,
  onOpen,
}: {
  reminder: Date;
  remaining: number;
  onOpen: () => void;
}) {
  const isDue = remaining <= 0;
  const progress = Math.min(1, Math.max(0, 1 - remaining / activityWindow));

  return (
    <motion.button
      layout
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 28, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...spring, delay: 1.3 }}
      className="relative flex w-full cursor-pointer flex-col gap-3 overflow-hidden rounded-[24px] bg-[#101018]/75 p-4 text-left text-white shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.14)] backdrop-blur-2xl backdrop-saturate-150"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <p className="text-[15px] leading-5 text-white/60">
            {isDue ? 'Your movement assessment' : 'Movement assessment in'}
          </p>
          <AnimatePresence mode="popLayout" initial={false}>
            {isDue ? (
              <motion.p
                key="due"
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.5, ease }}
                className="text-[30px] leading-[42px] font-semibold tracking-[-0.02em]"
              >
                It’s time to move
              </motion.p>
            ) : (
              <motion.span
                key="timer"
                exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
              >
                <RollingText
                  value={formatTimer(remaining)}
                  className="text-[38px] leading-[42px] font-semibold tracking-[-0.02em] tabular-nums"
                />
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-white/[0.08]">
          {isDue && (
            <motion.span
              initial={{ opacity: 0.6, scale: 1 }}
              animate={{ opacity: 0, scale: 1.7 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              className="absolute inset-0 rounded-full bg-[#F05863]/50"
            />
          )}
          <SwordLogo viewBox="0 3 34 61" className="relative h-[26px] w-auto" />
        </span>
      </div>
      <div className="relative h-1.5 rounded-full bg-white/15">
        <div
          className="absolute inset-0 origin-left rounded-full bg-linear-to-r from-[#3192D0] via-[#6966AC] to-[#F05863] transition-transform duration-500 ease-linear"
          style={{ transform: `scaleX(${progress})` }}
        />
        <div
          className="absolute inset-0 transition-transform duration-500 ease-linear"
          style={{ transform: `translateX(${progress * 100}%)` }}
        >
          <motion.span
            animate={isDue ? { scale: [1, 1.35, 1] } : { scale: 1 }}
            transition={
              isDue ? { duration: 1.6, repeat: Infinity, ease: 'easeOut' } : {}
            }
            className="absolute top-1/2 left-0 size-2.5 -translate-1/2 rounded-full bg-white shadow-[0_0_10px_2px_rgb(240_88_99/0.7)]"
          />
        </div>
      </div>
      <div className="flex h-7 items-center justify-between gap-3 text-[13px] leading-4 text-white/55">
        <span className="truncate">
          {isDue
            ? '3 min · No equipment needed'
            : `Today at ${formatTime(reminder.getTime())} · 3 min · No equipment`}
        </span>
        <AnimatePresence initial={false}>
          {isDue && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={spring}
              className="rounded-full bg-white px-3.5 py-1.5 text-[13px] leading-4 font-semibold text-black"
            >
              Start
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.button>
  );
}

function Notification({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.button
      layout
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 48, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={spring}
      className="flex w-full cursor-pointer items-start gap-2.5 rounded-[22px] bg-[#f5f5f7]/70 p-3.5 text-left text-black backdrop-blur-2xl backdrop-saturate-200"
    >
      <AppIcon />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[15px] leading-5 font-semibold">
            Ready when you are
          </p>
          <p className="text-[13px] leading-4 text-black/45">now</p>
        </div>
        <p className="text-[15px] leading-5 text-black/85">
          Your 3-minute movement assessment is waiting. No equipment needed.
        </p>
      </div>
    </motion.button>
  );
}

function SystemIcons() {
  return (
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
      <svg
        width="16"
        height="12"
        viewBox="0 0 16 12"
        fill="currentColor"
        aria-hidden
      >
        <path d="M8 2.4c2.2 0 4.2.85 5.7 2.25.13.12.33.12.45-.01l1.1-1.1a.33.33 0 0 0 0-.47A10.1 10.1 0 0 0 8 0C5.2 0 2.65 1.1.75 3.07a.33.33 0 0 0 0 .47l1.1 1.1c.12.13.32.13.45.01A8.27 8.27 0 0 1 8 2.4Z" />
        <path d="M8 6.07c1.2 0 2.3.44 3.15 1.18.14.12.34.11.46-.02l1.1-1.1a.33.33 0 0 0-.01-.48A6.85 6.85 0 0 0 8 3.73c-1.8 0-3.45.7-4.7 1.92a.33.33 0 0 0 0 .48l1.1 1.1c.12.13.32.14.46.02A4.8 4.8 0 0 1 8 6.07Z" />
        <path d="M10.2 8.7a.33.33 0 0 0-.01-.48 3.3 3.3 0 0 0-4.38 0 .33.33 0 0 0-.01.48l1.97 1.97c.13.13.33.13.46 0L10.2 8.7Z" />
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
        <rect x="2" y="2" width="18" height="8" rx="1.35" fill="currentColor" />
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
  );
}

function useSimulatedNow({ from, startedAt }: Activity) {
  const [now, setNow] = useState(() => from + Date.now() - startedAt);

  useEffect(() => {
    setNow(from + Date.now() - startedAt);
    const interval = setInterval(
      () => setNow(from + Date.now() - startedAt),
      200,
    );
    return () => clearInterval(interval);
  }, [from, startedAt]);

  return now;
}

// The phone locks, wakes on the Live Activity, and Face ID recognises the
// member a moment later. Tapping the activity or swiping up opens Sword
export function LockScreen({
  activity,
  onDue,
  onOpen,
}: {
  activity: Activity;
  onDue: (isDue: boolean) => void;
  onOpen: () => void;
}) {
  const now = useSimulatedNow(activity);
  const remaining = activity.reminder.getTime() - now;
  const isDue = remaining <= 0;
  const [isRecognized, setIsRecognized] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsRecognized(true), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => onDue(isDue), [isDue, onDue]);

  function handleOpen() {
    if (isRecognized) return onOpen();
    setIsRecognized(true);
    setTimeout(onOpen, 450);
  }

  return (
    <motion.div
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.6, bottom: 0.04 }}
      onDragEnd={(_, info) => {
        if (info.offset.y < -90 || info.velocity.y < -500) handleOpen();
      }}
      exit={{ y: '-100%', transition: { duration: 0.55, ease } }}
      className="absolute inset-0 z-75 flex touch-none flex-col overflow-hidden bg-black text-white select-none"
      style={{ fontFamily: systemFont }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 1.14 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.3, ease, delay: 0.5 }}
        className="absolute inset-0"
        style={{ background: wallpaper }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="relative flex flex-1 flex-col"
      >
        <div className="flex h-12 shrink-0 items-end justify-end px-7 pb-1.5">
          <SystemIcons />
        </div>
        <div className="flex justify-center pt-2">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={isRecognized ? 'open' : 'locked'}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={spring}
            >
              {isRecognized ? (
                <LockOpen className="size-[18px]" strokeWidth={2.25} />
              ) : (
                <Lock className="size-[18px]" strokeWidth={2.25} />
              )}
            </motion.span>
          </AnimatePresence>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.7 }}
          className="flex flex-col items-center pt-3"
        >
          <p className="text-[20px] leading-6 font-semibold text-white/85">
            {new Date(now).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <p className="text-[96px] leading-[100px] font-semibold tracking-[-0.03em] text-white/95 tabular-nums">
            {formatTime(now).replace(/\s?[AP]M/, '')}
          </p>
        </motion.div>
        <div className="mt-auto flex flex-col gap-2 px-2 pb-5">
          <LiveActivity
            reminder={activity.reminder}
            remaining={remaining}
            onOpen={handleOpen}
          />
          <AnimatePresence>
            {isDue && <Notification onOpen={handleOpen} />}
          </AnimatePresence>
        </div>
        <div className="flex items-center justify-between px-[46px] pb-[38px]">
          <span className="flex size-[50px] items-center justify-center rounded-full bg-black/30 backdrop-blur-xl">
            <Flashlight className="size-[22px]" strokeWidth={1.75} />
          </span>
          <AnimatePresence>
            {isRecognized && (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease }}
                className="text-[15px] leading-5 font-medium text-white/70"
              >
                Swipe up to open
              </motion.span>
            )}
          </AnimatePresence>
          <span className="flex size-[50px] items-center justify-center rounded-full bg-black/30 backdrop-blur-xl">
            <Camera className="size-[22px]" strokeWidth={1.75} />
          </span>
        </div>
      </motion.div>
      <span className="absolute bottom-2 left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-white" />
    </motion.div>
  );
}
