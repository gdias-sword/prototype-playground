'use client';

import { cn } from '@/design/utils';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import {
  BotherBars,
  ForecastChart,
  Gauge,
  HealingWindow,
  MedicationDots,
} from './charts';
import { MEMBER, painWord } from './insights';
import { EASE } from './parts';
import { Disclaimer, ReportChrome, Take } from './report-parts';

interface Chapter {
  id: string;
  name: string;
  title: string;
  meaning: ReactNode;
  visual: ReactNode;
}

const CHAPTERS: Chapter[] = [
  {
    id: 'pain',
    name: 'Your pain',
    title: 'Your lower back pain is high right now',
    meaning:
      'So we won’t push through it. Your first sessions are short and gentle, to calm the pain before anything else.',
    visual: (
      <Gauge
        label="Pain level"
        value={MEMBER.pain}
        max={10}
        isSeverity
        className="max-w-[420px]"
      >
        <span className="text-[88px] leading-none font-semibold tracking-[-0.03em]">
          {MEMBER.pain}
        </span>
        <span className="text-body-large-default text-foreground-neutral-faded">
          out of 10 · {painWord(MEMBER.pain)}
        </span>
      </Gauge>
    ),
  },
  {
    id: 'life',
    name: 'Your days',
    title: 'Sitting bothers you most right now',
    meaning:
      'Your plan starts with movements that make sitting easier, then builds the strength to lift with confidence.',
    visual: <BotherBars isLarge />,
  },
  {
    id: 'timing',
    name: 'Your timing',
    title: 'You’re starting at a good moment',
    meaning:
      'Pain is considered long-lasting after 3 months. You’re acting before that, while your back is still recovering.',
    visual: <HealingWindow isLarge />,
  },
  {
    id: 'medication',
    name: 'Your options',
    title: 'You may come to rely less on pain medication',
    meaning:
      'You told us you’ve tried it. Among members with low back pain, the share using it fell from 36% to 11% in our 2022 study.',
    visual: <MedicationDots />,
  },
  {
    id: 'outlook',
    name: 'Your outlook',
    title: 'From 7/10 pain, back to hiking',
    meaning: (
      <>
        Members like you typically reduce their pain by 40% in 4 weeks. That’s
        what opens the trail back up.
      </>
    ),
    visual: <ForecastChart plotClassName="lg:h-64" />,
  },
];

/** H: one insight at a time. Each answer gets a full screen and a plain meaning. */
export function VariantH() {
  const [index, setIndex] = useState(0);
  const chapter = CHAPTERS[index];
  const isLast = index === CHAPTERS.length - 1;

  return (
    <ReportChrome
      isFooterSolid={isLast}
      label={isLast ? 'See my plan' : 'Next'}
      onPrevious={index ? () => setIndex(index - 1) : undefined}
      onContinue={() => !isLast && setIndex(index + 1)}
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col gap-8 px-6 pb-36 lg:gap-12">
        <nav aria-label="Your results" className="flex gap-1.5">
          {CHAPTERS.map(({ id, name }, position) => (
            <button
              key={id}
              type="button"
              aria-current={position === index ? 'step' : undefined}
              aria-label={name}
              onClick={() => setIndex(position)}
              className="flex flex-1 cursor-pointer flex-col gap-2 py-2 text-left"
            >
              <span
                className={cn(
                  'h-1 w-full rounded-full transition-colors duration-300',
                  position <= index
                    ? 'bg-background-brand-default'
                    : 'bg-background-neutral-strong',
                )}
              />
              <span
                className={cn(
                  'text-body-small-default max-md:hidden',
                  position === index
                    ? 'text-body-small-strong'
                    : 'text-foreground-neutral-faded',
                )}
              >
                {name}
              </span>
            </button>
          ))}
        </nav>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={chapter.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
            transition={{ duration: 0.5, ease: EASE }}
            className="my-auto grid items-center gap-8 lg:grid-cols-[5fr_6fr] lg:gap-20"
          >
            <div className="flex flex-col gap-4">
              <h1 className="font-serif text-[32px] leading-10 tracking-[-0.5px] text-balance lg:text-[48px] lg:leading-14">
                {chapter.title}
              </h1>
              <p className="text-body-large-default text-foreground-neutral-subtle max-w-[440px] lg:text-[18px] lg:leading-7">
                {chapter.meaning}
              </p>
            </div>
            <div className="bg-background-neutral-default border-border-neutral-subtle flex flex-col justify-center rounded-[32px] border p-6 lg:min-h-[400px] lg:p-10">
              {chapter.visual}
            </div>
            {isLast && (
              <div className="flex flex-col gap-4 lg:col-span-2">
                <Take className="max-w-[800px]" />
                <Disclaimer />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </ReportChrome>
  );
}
