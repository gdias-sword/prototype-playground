'use client';

import { Button } from '@/design/components/button';
import {
  Drawer,
  DrawerDescription,
  DrawerSwipeHandle,
  DrawerTitle,
} from '@/design/components/drawer';
import { StatusBar } from '@/app/goncalo/discovery-home/parts';
import { IconCheck } from '@/design/icons/check';
import { Pause, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import kneePainVideo from './assets/knee-pain-video.webp';
import { DateTimeWheel } from './date-time-wheel';
import { FramedDrawerContent } from './framed-drawer';

const ease = [0.22, 1, 0.36, 1] as const;

export function Sheet({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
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
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 z-30 cursor-pointer bg-black/50"
          />
          <motion.div
            role="dialog"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.45, ease }}
            className="bg-background-neutral-default absolute inset-x-0 bottom-0 z-40 flex flex-col overflow-hidden rounded-t-3xl pt-2"
          >
            <span className="mx-auto h-1 w-12 shrink-0 rounded-full bg-[#c2c2c2]" />
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Written for a member who has just set a reminder: not hesitating, waiting
const offer = {
  title: 'While you wait, learn what’s behind knee pain',
  body: 'A 3-minute video to get you ready for your first movements.',
};

function OfferActions({
  onWatch,
  onSkip,
}: {
  onWatch: () => void;
  onSkip: () => void;
}) {
  return (
    <div className="flex flex-col gap-4 px-4 pt-8 pb-[34px]">
      <Button size="large" onClick={onWatch} className="w-full">
        Watch video
      </Button>
      <Button size="large" variant="link" onClick={onSkip} className="w-full">
        Maybe later
      </Button>
    </div>
  );
}

function OfferPhoto({ children }: { children?: ReactNode }) {
  return (
    <div className="relative shrink-0 p-1">
      <img
        src={kneePainVideo.src}
        alt=""
        draggable={false}
        className="aspect-367/206 w-full rounded-[20px] object-cover object-[center_23%]"
      />
      {children}
    </div>
  );
}

export function VideoOfferSheet({
  container,
  isOpen,
  onClose,
  onWatch,
}: {
  container: RefObject<HTMLDivElement | null>;
  isOpen: boolean;
  onClose: () => void;
  onWatch: () => void;
}) {
  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      showSwipeHandle={false}
    >
      <FramedDrawerContent container={container}>
        {/* Inset 4px all round, so its radius is the sheet's 24px minus 4px.
            The grabber floats on the photo */}
        <OfferPhoto>
          <DrawerSwipeHandle className="absolute inset-x-0 top-1 h-4 after:bg-white/80" />
        </OfferPhoto>
        <div className="flex flex-col gap-2 px-6 pt-6">
          <DrawerTitle className="text-[24px] leading-[30px] font-semibold">
            {offer.title}
          </DrawerTitle>
          <DrawerDescription className="text-body-large-default text-foreground-neutral-strong leading-[22px] font-medium">
            {offer.body}
          </DrawerDescription>
        </div>
        <OfferActions onWatch={onWatch} onSkip={onClose} />
      </FramedDrawerContent>
    </Drawer>
  );
}

const videoLength = 8;

export function VideoPlayer({
  onClose,
  onStart,
}: {
  onClose: () => void;
  onStart: () => void;
}) {
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const hasEnded = elapsed >= videoLength;

  useEffect(() => {
    if (!isPlaying || hasEnded) return;
    const interval = setInterval(() => setElapsed((value) => value + 0.1), 100);
    return () => clearInterval(interval);
  }, [isPlaying, hasEnded]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.35, ease }}
      className="absolute inset-0 z-45 flex flex-col bg-black text-white"
    >
      <button
        type="button"
        aria-label={isPlaying ? 'Pause' : 'Play'}
        onClick={() => setIsPlaying((value) => !value)}
        className="absolute inset-0 cursor-pointer"
      >
        <img
          src={kneePainVideo.src}
          alt=""
          className="size-full object-cover"
        />
      </button>
      <div className="pointer-events-none relative bg-linear-to-b from-black/50 to-transparent pb-6">
        <StatusBar isInverse />
        <div className="flex items-center justify-between gap-4 px-4 pt-2">
          <div className="flex flex-col">
            <p className="text-body-large-strong">What’s behind knee pain</p>
            <p className="text-body-medium-default opacity-80">
              Sword Health · 3 min
            </p>
          </div>
          <button
            type="button"
            aria-label="Close video"
            onClick={onClose}
            className="pointer-events-auto flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-black/40 backdrop-blur"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>
      <div className="pointer-events-none relative mt-auto flex flex-col gap-5 bg-linear-to-t from-black/85 via-black/60 to-transparent px-4 pt-24 pb-[34px]">
        <AnimatePresence mode="wait" initial={false}>
          {hasEnded ? (
            <motion.div
              key="ended"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="pointer-events-auto flex flex-col gap-5"
            >
              <p className="text-title-medium-strong">
                “Now I’d love to see how you move.”
              </p>
              <div className="flex flex-col gap-4">
                <Button size="large" onClick={onStart} className="w-full">
                  Start my movements
                </Button>
                <Button
                  size="large"
                  variant="link"
                  onClick={onClose}
                  className="w-full text-white"
                >
                  Not now
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="playing"
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                {isPlaying ? (
                  <Pause className="size-4" fill="currentColor" />
                ) : (
                  <Play className="size-4" fill="currentColor" />
                )}
              </span>
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                <span
                  className="block h-full origin-left bg-white"
                  style={{
                    transform: `scaleX(${Math.min(elapsed / videoLength, 1)})`,
                  }}
                />
              </span>
              <span className="text-body-small-strong tabular-nums">
                0:{String(Math.floor(elapsed)).padStart(2, '0')}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// The prototype's clock matches the status bar: 8:34 AM today
function startOfToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

const now = 8 * 60 + 34;
const reminderDays = 5;
const hourOptions = Array.from({ length: 12 }, (_, index) => index + 1);
const minuteOptions = Array.from({ length: 12 }, (_, index) => index * 5);

interface Selection {
  day: number;
  hour: number;
  minute: number;
  period: number;
}

function toMinutes({ hour, minute, period }: Selection) {
  return (hourOptions[hour] % 12) * 60 + minuteOptions[minute] + period * 720;
}

function isPast(selection: Selection) {
  return selection.day === 0 && toMinutes(selection) <= now;
}

function fromMinutes(day: number, total: number): Selection {
  const hours24 = Math.floor(total / 60);
  return {
    day,
    hour: hourOptions.indexOf(hours24 % 12 || 12),
    minute: Math.floor((total % 60) / 5),
    period: hours24 >= 12 ? 1 : 0,
  };
}

export function currentTime() {
  const date = startOfToday();
  date.setMinutes(now);
  return date.getTime();
}

export function toReminderDate(selection: Selection) {
  const date = startOfToday();
  date.setDate(date.getDate() + selection.day);
  date.setMinutes(toMinutes(selection));
  return date;
}

export function formatReminder(date: Date) {
  const days = Math.round(
    (new Date(date).setHours(0, 0, 0, 0) - startOfToday().getTime()) /
      86_400_000,
  );
  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  const day =
    days === 0
      ? 'today'
      : days === 1
        ? 'tomorrow'
        : `on ${date.toLocaleDateString('en-US', { weekday: 'long' })}`;
  return `${day} at ${time}`;
}

// Set `reminder` to turn the sheet into its second step in place: the
// confirmation, then the video offer
export function ReminderSheet({
  isOpen,
  reminder,
  onClose,
  onSet,
  onWatch,
}: {
  isOpen: boolean;
  reminder: Date | null;
  onClose: () => void;
  onSet: (date: Date) => void;
  onWatch: () => void;
}) {
  const [selection, setSelection] = useState<Selection>(() =>
    fromMinutes(1, 9 * 60),
  );

  function handleChange(next: Selection) {
    setSelection(
      isPast(next) ? fromMinutes(0, Math.ceil((now + 1) / 5) * 5) : next,
    );
  }

  const days = Array.from({ length: reminderDays }, (_, index) => {
    const date = startOfToday();
    date.setDate(date.getDate() + index);
    return {
      label:
        index === 0
          ? 'Today'
          : date
              .toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              })
              .replace(',', ''),
    };
  });

  return (
    <Sheet isOpen={isOpen} onClose={onClose}>
      <AnimatedHeight>
        <AnimatePresence mode="popLayout" initial={false}>
          {reminder ? (
            <motion.div
              key="offer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-3 px-4 pt-4 pb-4">
                <motion.span
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', bounce: 0.5, delay: 0.15 }}
                  className="bg-background-brand-default flex size-10 shrink-0 items-center justify-center rounded-full text-white"
                >
                  <IconCheck />
                </motion.span>
                <div className="flex flex-1 flex-col">
                  <p className="text-body-large-strong leading-[22px]">
                    Reminder set
                  </p>
                  <p className="text-body-medium-default text-foreground-neutral-faded">
                    We’ll remind you {formatReminder(reminder)}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={onClose}
                  className="bg-background-neutral-subtle flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full"
                >
                  <X className="size-4" />
                </button>
              </div>
              <OfferPhoto />
              <div className="flex flex-col gap-2 px-6 pt-6">
                <p className="text-[24px] leading-[30px] font-semibold">
                  {offer.title}
                </p>
                <p className="text-body-large-default text-foreground-neutral-strong leading-[22px] font-medium">
                  {offer.body}
                </p>
              </div>
              <OfferActions onWatch={onWatch} onSkip={onClose} />
            </motion.div>
          ) : (
            <motion.div
              key="reminder"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="flex flex-col"
            >
              <div className="flex items-center justify-between px-4 pt-4 pb-2">
                <p className="text-title-small-strong">
                  When should we remind you?
                </p>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={onClose}
                  className="bg-background-neutral-subtle flex size-8 cursor-pointer items-center justify-center rounded-full"
                >
                  <X className="size-4" />
                </button>
              </div>
              <DateTimeWheel
                days={days}
                hours={hourOptions.map((hour, index) => ({
                  label: String(hour),
                  isDisabled: isPast({ ...selection, hour: index, minute: 11 }),
                }))}
                minutes={minuteOptions.map((minute, index) => ({
                  label: String(minute).padStart(2, '0'),
                  isDisabled: isPast({ ...selection, minute: index }),
                }))}
                periods={['AM', 'PM'].map((label, index) => ({
                  label,
                  isDisabled: isPast({
                    ...selection,
                    period: index,
                    hour: 10,
                    minute: 11,
                  }),
                }))}
                value={selection}
                onChange={handleChange}
              />
              <p className="text-body-medium-default text-foreground-neutral-faded px-4 pt-2 text-center">
                We’ll send you a notification{' '}
                {formatReminder(toReminderDate(selection))}
              </p>
              <div className="px-4 pt-6 pb-[34px]">
                <Button
                  size="large"
                  onClick={() => onSet(toReminderDate(selection))}
                  className="w-full"
                >
                  Set reminder
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </AnimatedHeight>
    </Sheet>
  );
}

// Eases the sheet between steps of different heights. The steps cross-fade
// in a `popLayout` presence, so only the incoming one is measured
function AnimatedHeight({ children }: { children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | 'auto'>('auto');

  useEffect(() => {
    if (!content.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setHeight(entry.contentRect.height),
    );
    observer.observe(content.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      initial={false}
      animate={{ height }}
      transition={{ duration: 0.45, ease }}
      className="overflow-hidden"
    >
      <div ref={content} className="relative">
        {children}
      </div>
    </motion.div>
  );
}
