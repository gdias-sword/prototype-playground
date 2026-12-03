'use client';

import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import { AlarmClock, ArrowRight, Watch } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import assessmentMember from './assets/assessment-member.webp';
import kitOpen from './assets/kit-open.webp';
import ptIntro from './assets/pt-intro.webp';
import sessionCard from './assets/session-card.webp';
import { member, StatusBar, TabBar, therapist, useDiscovery } from './parts';

const stories = [
  {
    id: 'pt',
    eyebrow: 'Meet your PT',
    title: `${therapist.name} is with you the whole way`,
    image: ptIntro.src,
  },
  {
    id: 'program',
    eyebrow: 'Your program',
    title: 'Short sessions, built around how you move',
    image: sessionCard.src,
  },
  {
    id: 'kit',
    eyebrow: 'Your welcome kit',
    title: 'A phone holder, bands and cards, on us',
    image: kitOpen.src,
  },
  {
    id: 'rewards',
    eyebrow: 'Keep going',
    title: 'A free Fitbit after 5 sessions',
    image: null,
  },
  {
    id: 'check',
    eyebrow: 'Your first step',
    title: 'Show us how you’re moving',
    image: assessmentMember.src,
  },
] as const;

const storyLength = 4000;

export function VariantE() {
  const { startAssessment } = useDiscovery();
  const [index, setIndex] = useState(0);
  const story = stories[index];
  const isLast = index === stories.length - 1;

  useEffect(() => {
    if (isLast) return;
    const timeout = setTimeout(
      () => setIndex((value) => value + 1),
      storyLength,
    );
    return () => clearTimeout(timeout);
  }, [index, isLast]);

  return (
    <div className="bg-background-neutral-faded flex h-full flex-col">
      <StatusBar />
      <main className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pt-4 pb-4">
        <div className="flex items-baseline justify-between">
          <p className="text-title-large-strong">Hi, {member.name}!</p>
          <p className="text-body-small-strong text-foreground-neutral-faded">
            {index + 1} of {stories.length}
          </p>
        </div>

        <div className="relative isolate h-[440px] shrink-0 overflow-hidden rounded-3xl bg-[#dfe7f3] text-white">
          <AnimatePresence initial={false}>
            <motion.div
              key={story.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 -z-1"
            >
              {story.image ? (
                <img
                  src={story.image}
                  alt=""
                  className={cn(
                    'size-full',
                    story.id === 'kit'
                      ? 'bg-[#f3efe9] object-contain p-10'
                      : 'object-cover object-[50%_8%]',
                  )}
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-linear-to-br from-[#5b8def] to-[#8b7cf6]">
                  <Watch className="size-28 opacity-90" strokeWidth={1.2} />
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-black/30" />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-x-3 top-3 flex gap-1">
            {stories.map((item, itemIndex) => (
              <span
                key={item.id}
                className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/35"
              >
                {itemIndex < index && (
                  <span className="block h-full w-full bg-white" />
                )}
                {itemIndex === index && (
                  <motion.span
                    key={`${item.id}-${index}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: isLast ? 0 : storyLength / 1000,
                      ease: 'linear',
                    }}
                    className="block h-full w-full origin-left bg-white"
                  />
                )}
              </span>
            ))}
          </div>

          <button
            type="button"
            aria-label="Previous"
            onClick={() => setIndex((value) => Math.max(value - 1, 0))}
            className="absolute inset-y-0 left-0 w-1/3 cursor-w-resize"
          />
          <button
            type="button"
            aria-label="Next"
            onClick={() =>
              setIndex((value) => Math.min(value + 1, stories.length - 1))
            }
            className="absolute inset-y-0 right-0 w-2/3 cursor-e-resize"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5">
            <p className="text-body-small-strong uppercase opacity-80">
              {story.eyebrow}
            </p>
            <p className="text-title-large-strong">{story.title}</p>
            {isLast && (
              <div className="pointer-events-auto flex flex-col gap-3 pt-2">
                <p className="text-body-medium-default flex items-center gap-1.5 opacity-90">
                  <AlarmClock className="size-4" /> 3 min · Unlocks your kit and
                  program
                </p>
                <Button
                  size="large"
                  onClick={startAssessment}
                  className="w-full"
                >
                  Start now
                </Button>
              </div>
            )}
          </div>
        </div>

        <AnimatePresence>
          {!isLast && (
            <motion.button
              type="button"
              onClick={startAssessment}
              exit={{ opacity: 0, y: 8 }}
              className="bg-background-neutral-default flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl p-3 text-left shadow-[0_2px_12px_rgb(0_0_0/0.05)]"
            >
              <img
                src={assessmentMember.src}
                alt=""
                className="size-11 rounded-xl object-cover object-top"
              />
              <span className="flex flex-1 flex-col">
                <span className="text-body-medium-strong">
                  Already convinced?
                </span>
                <span className="text-body-small-default text-foreground-neutral-faded">
                  Start your 3-min movement check
                </span>
              </span>
              <span className="bg-background-brand-default text-foreground-neutral-inverse flex size-9 items-center justify-center rounded-full">
                <ArrowRight className="size-4" />
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </main>
      <TabBar />
    </div>
  );
}
