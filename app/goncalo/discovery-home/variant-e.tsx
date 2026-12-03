'use client';

import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import { AlarmClock, Lock, Watch, X } from 'lucide-react';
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
    short: `Meet ${therapist.name}`,
    title: `${therapist.name} is with you the whole way`,
    image: ptIntro.src,
  },
  {
    id: 'program',
    eyebrow: 'Your program',
    short: 'Your program',
    title: 'Short sessions, built around how you move',
    image: sessionCard.src,
  },
  {
    id: 'kit',
    eyebrow: 'Your welcome kit',
    short: 'Your kit',
    title: 'A phone holder, bands and cards, on us',
    image: kitOpen.src,
  },
  {
    id: 'rewards',
    eyebrow: 'Keep going',
    short: 'Free Fitbit',
    title: 'A free Fitbit after 5 sessions',
    image: null,
  },
] as const;

const storyLength = 4000;

export function VariantE() {
  const { startAssessment } = useDiscovery();
  const [openAt, setOpenAt] = useState<number | null>(null);
  const [watched, setWatched] = useState<string[]>([]);

  return (
    <div className="bg-background-neutral-faded relative flex h-full flex-col">
      <main className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto pb-6">
        <section className="relative isolate flex h-[450px] shrink-0 flex-col overflow-hidden rounded-b-[36px] text-white">
          <img
            src={assessmentMember.src}
            alt=""
            className="absolute inset-0 -z-1 size-full object-cover object-[50%_8%]"
          />
          <div className="absolute inset-0 -z-1 bg-linear-to-t from-black/85 via-black/20 to-black/30" />
          <StatusBar isInverse />
          <p className="text-title-large-strong px-5 pt-3">
            Hi, {member.name}!
          </p>
          <div className="mt-auto flex flex-col gap-1 px-5 pb-6">
            <span className="text-body-small-strong mb-2 flex w-fit items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 backdrop-blur">
              <Lock className="size-3" strokeWidth={3} /> Unlocks your kit and
              program
            </span>
            <p className="text-display-small-strong">
              Show us how you’re moving
            </p>
            <p className="text-body-medium-default flex items-center gap-1.5 opacity-90">
              <AlarmClock className="size-4" /> 3 min · 3 simple movements
            </p>
            <Button
              size="large"
              onClick={startAssessment}
              className="mt-4 w-full"
            >
              Start now
            </Button>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between px-5">
            <p className="text-title-small-strong">
              Not sure yet? Get to know Sword
            </p>
            <p className="text-body-small-strong text-foreground-neutral-faded">
              {watched.length}/{stories.length}
            </p>
          </div>
          <div className="flex [scrollbar-width:none] gap-3 overflow-x-auto px-5 py-1">
            {stories.map((story, index) => (
              <button
                key={story.id}
                type="button"
                onClick={() => setOpenAt(index)}
                className={cn(
                  'ring-offset-background-neutral-faded relative isolate flex h-40 w-26 shrink-0 cursor-pointer flex-col justify-end overflow-hidden rounded-2xl p-2.5 text-left text-white ring-2 ring-offset-2',
                  watched.includes(story.id)
                    ? 'ring-border-neutral-default'
                    : 'ring-background-brand-default',
                )}
              >
                <StoryArt story={story} />
                <div className="absolute inset-0 -z-1 bg-linear-to-t from-black/70 to-transparent" />
                <span className="text-body-small-strong">{story.short}</span>
              </button>
            ))}
          </div>
        </section>
      </main>
      <TabBar />

      <AnimatePresence>
        {openAt !== null && (
          <StoryViewer
            start={openAt}
            onSeen={(id) =>
              setWatched((items) =>
                items.includes(id) ? items : [...items, id],
              )
            }
            onClose={() => setOpenAt(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function StoryArt({
  story,
  isLarge = false,
}: {
  story: (typeof stories)[number];
  isLarge?: boolean;
}) {
  if (!story.image) {
    return (
      <div className="absolute inset-0 -z-1 flex items-center justify-center bg-linear-to-br from-[#5b8def] to-[#8b7cf6]">
        <Watch className={isLarge ? 'size-28' : 'size-10'} strokeWidth={1.2} />
      </div>
    );
  }
  return (
    <img
      src={story.image}
      alt=""
      className={cn(
        'absolute inset-0 -z-1 size-full',
        story.id === 'kit'
          ? cn('bg-[#f3ede4] object-contain', isLarge ? 'p-10' : 'p-2')
          : 'bg-[#dfe7f3] object-cover object-top',
      )}
    />
  );
}

function StoryViewer({
  start,
  onSeen,
  onClose,
}: {
  start: number;
  onSeen: (id: string) => void;
  onClose: () => void;
}) {
  const { startAssessment } = useDiscovery();
  const [index, setIndex] = useState(start);
  const isFinal = index === stories.length;
  const story = stories[index];

  useEffect(() => {
    if (isFinal) return;
    onSeen(stories[index].id);
    const timeout = setTimeout(
      () => setIndex((value) => value + 1),
      storyLength,
    );
    return () => clearTimeout(timeout);
  }, [index, isFinal, onSeen]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 isolate z-40 flex flex-col overflow-hidden bg-black text-white"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={isFinal ? 'final' : story.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 -z-1"
        >
          {isFinal ? (
            <img
              src={assessmentMember.src}
              alt=""
              className="absolute inset-x-0 top-0 h-[112%] w-full object-cover object-top"
            />
          ) : (
            <StoryArt story={story} isLarge />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/40" />
        </motion.div>
      </AnimatePresence>

      <StatusBar isInverse />
      <div className="flex gap-1 px-3 pt-1">
        {[...stories, null].map((item, itemIndex) => (
          <span
            key={item?.id ?? 'final'}
            className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/35"
          >
            {itemIndex < index && (
              <span className="block h-full w-full bg-white" />
            )}
            {itemIndex === index && (
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: isFinal ? 0 : storyLength / 1000,
                  ease: 'linear',
                }}
                className="block h-full w-full origin-left bg-white"
              />
            )}
          </span>
        ))}
      </div>
      <div className="relative z-10 flex justify-end px-4 pt-3">
        <button
          type="button"
          onClick={onClose}
          className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-black/30 backdrop-blur"
        >
          <X className="size-4" />
        </button>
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
        onClick={() => setIndex((value) => Math.min(value + 1, stories.length))}
        className="absolute inset-y-0 right-0 w-2/3 cursor-e-resize"
      />

      <div className="pointer-events-none relative mt-auto flex flex-col gap-1 px-5 pb-12">
        <p className="text-body-small-strong uppercase opacity-80">
          {isFinal ? 'Your turn' : story.eyebrow}
        </p>
        <p className="text-display-small-strong">
          {isFinal ? 'Show us how you’re moving' : story.title}
        </p>
        {isFinal && (
          <div className="pointer-events-auto flex flex-col gap-3 pt-3">
            <p className="text-body-medium-default flex items-center gap-1.5 opacity-90">
              <AlarmClock className="size-4" /> 3 min · Unlocks all of it
            </p>
            <Button size="large" onClick={startAssessment} className="w-full">
              Start now
            </Button>
            <Button
              size="large"
              variant="link"
              onClick={onClose}
              className="w-full text-white"
            >
              Back to home
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
