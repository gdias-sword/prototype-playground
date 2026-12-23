'use client';

// Round 2 of "We got you". There is no plan yet at this point, so nothing here
// says what changed: only what they told us, and who will plan around it.
// No questions and nothing to do but continue. All photos are placeholders.
// F — Another way: a pair of photos, a harder exercise giving way to an easier one
// G — Known from day one: a physical therapist, with their answers around the portrait
// H — Chosen for you: a lineup of exercises where some step back and others step forward
// I — Start from today: one immersive session, with the words on top

import haven from '@/design/assets/specialists/haven-lineberry.webp';
import { assetSrc, SubHeader } from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import { motion, useReducedMotion } from 'motion/react';
import type { ComponentType } from 'react';
import hipAbduction from './assets/first-session/hip-abduction.webp';
import sideLunge from './assets/first-session/side-lunge.webp';
import squat from './assets/first-session/squat.webp';
import kneeRaise from './assets/gender-male.png';
import armsAtChest from './assets/got-you/arms-at-chest.webp';
import deepLunge from './assets/got-you/deep-lunge.webp';
import quadStretch from './assets/got-you/quad-stretch.png';
import seatedReach from './assets/got-you/seated-reach.webp';
import sideBend from './assets/got-you/side-bend.webp';
import type { HeardAnswers } from './got-you';
import { Hero } from './parts';

const EASE = [0.22, 1, 0.36, 1] as const;

const sessionFeedback = new URL(
  '../../../design/assets/session/session-feedback.mp4',
  import.meta.url,
).href;

interface HeardProps {
  heard: HeardAnswers;
}

const isUpperBody = (area: string) =>
  ['neck', 'shoulder', 'elbow', 'wrist'].includes(area);

const canSit = ({ movements }: HeardAnswers) => !movements.includes('sit');

const needsSupport = ({ limitations }: HeardAnswers) =>
  limitations.some((id) => ['aid', 'falls', 'prosthesis'].includes(id));

/** An example of who will be guiding them. */
function Therapist({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <img
        alt=""
        src={assetSrc(haven)}
        className="bg-background-brand-faded size-12 shrink-0 rounded-full object-cover object-top"
      />
      <div className="flex flex-col">
        <span className="text-body-medium-strong">Haven Lineberry, DPT</span>
        <span className="text-body-medium-default">
          Licensed physical therapist at Sword
        </span>
      </div>
    </div>
  );
}

// ── F: another way ─────────────────────────────────────────────────────────

/** Never ends on a movement they told us is hard. */
function examplePair(heard: HeardAnswers) {
  if (isUpperBody(heard.area))
    return [
      { photo: seatedReach, label: 'Arms overhead', focus: 'object-[66%_30%]' },
      { photo: armsAtChest, label: 'Arms at chest height', focus: 'object-[48%_50%]' },
    ];
  const seated = { photo: seatedReach, label: 'Seated stretch', focus: 'object-[66%_50%]' };
  const standing = { photo: kneeRaise, label: 'Small knee raise', focus: 'object-[50%_50%]' };
  return [
    heard.area === 'back'
      ? { photo: sideBend, label: 'Standing bend', focus: 'object-[48%_50%]' }
      : { photo: deepLunge, label: 'Deep lunge', focus: 'object-[54%_50%]' },
    canSit(heard) &&
    (needsSupport(heard) || heard.area === 'back' || heard.area === 'hip')
      ? seated
      : standing,
  ];
}

function PhotoLabel({ children }: { children: string }) {
  return (
    <span className="bg-background-neutral-default text-body-medium-strong absolute bottom-4 left-4 rounded-full px-4 py-2">
      {children}
    </span>
  );
}

export function AnotherWay({ heard }: HeardProps) {
  const [harder, easier] = examplePair(heard);
  return (
    <div className="mx-auto grid w-full max-w-(--breakpoint-xl) gap-8 px-6 pt-6 pb-40 lg:my-auto lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20 lg:px-10 lg:pb-32">
      <div className="relative h-64 lg:h-140">
        <motion.div
          className="absolute top-0 left-0 h-[84%] w-[56%] origin-top-left overflow-hidden rounded-3xl"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
        >
          <motion.img
            alt="Example of a harder exercise"
            src={assetSrc(harder.photo)}
            className={cn('size-full object-cover', harder.focus)}
            initial={{ filter: 'grayscale(0) opacity(1)' }}
            animate={{ filter: 'grayscale(1) opacity(0.5)' }}
            transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
          />
        </motion.div>
        <motion.div
          className="outline-background-neutral-default absolute right-0 bottom-0 h-[88%] w-[56%] overflow-hidden rounded-3xl outline-8"
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.9, ease: EASE }}
        >
          <img
            alt="Example of an easier version"
            src={assetSrc(easier.photo)}
            className={cn('size-full object-cover', easier.focus)}
          />
          <PhotoLabel>{easier.label}</PhotoLabel>
        </motion.div>
      </div>
      <div className="flex flex-col gap-8">
        <SubHeader
          title="When a movement is hard, there’s often another way"
          description={`${heard.summary} Your physical therapist will keep that in mind when choosing your exercises.`}
        />
        <Therapist />
      </div>
    </div>
  );
}

// ── G: known from day one ──────────────────────────────────────────────────

// Around the portrait, clear of the face.
const TAG_SPOTS = [
  'lg:top-[20%] lg:left-[8%]',
  'lg:top-[36%] lg:right-[6%]',
  'lg:top-[56%] lg:left-[4%]',
  'lg:top-[70%] lg:right-[8%]',
  'lg:top-[80%] lg:left-[10%]',
  'lg:top-[8%] lg:right-[12%]',
  'lg:top-[4%] lg:left-[16%]',
];

export function KnownFromDayOne({ heard }: HeardProps) {
  return (
    <div className="mx-auto flex w-full max-w-(--breakpoint-lg) flex-col gap-8 px-6 pt-6 pb-40 lg:my-auto lg:pb-32">
      <Hero className="min-h-0 flex-col items-center px-4 pt-6 pb-0 lg:h-96 lg:min-h-0 lg:flex-row lg:items-end lg:pt-0">
        <ul className="contents max-lg:flex max-lg:flex-wrap max-lg:justify-center max-lg:gap-2 max-lg:pb-4">
          {heard.tags.map((tag, index) => (
            <motion.li
              key={tag}
              className={cn(
                'bg-background-neutral-default text-body-small-strong lg:text-body-medium-strong z-10 max-w-72 rounded-2xl px-3 py-2 shadow-lg lg:absolute lg:px-4 lg:py-3',
                TAG_SPOTS[index],
              )}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.2, duration: 0.6, ease: EASE }}
            >
              {tag}
            </motion.li>
          ))}
        </ul>
        <img
          alt="Haven Lineberry, a physical therapist at Sword"
          src={assetSrc(haven)}
          className="h-48 w-auto object-contain object-bottom lg:h-88"
        />
      </Hero>
      <div className="mx-auto flex max-w-(--breakpoint-md) flex-col gap-6 lg:items-center lg:text-center [&_h1]:text-balance">
        <SubHeader
          title="Your physical therapist will know this from day one"
          description={`${heard.summary} A licensed physical therapist like Haven Lineberry, DPT, will read this before planning your first session.`}
        />
      </div>
    </div>
  );
}

// ── H: chosen for you ──────────────────────────────────────────────────────

const LINEUP = [
  // Heights even out the poses, so everyone reads as about the same size.
  { photo: sideLunge, isChosen: false, height: 'h-[78%]' },
  { photo: quadStretch, isChosen: true, height: 'h-[86%]' },
  { photo: hipAbduction, isChosen: true, height: 'h-[86%]' },
  { photo: squat, isChosen: false, height: 'h-[78%]' },
];

export function ChosenForYou({ heard }: HeardProps) {
  return (
    <div className="mx-auto flex w-full max-w-(--breakpoint-lg) flex-col gap-10 px-6 pt-6 pb-40 lg:my-auto lg:gap-12 lg:pb-32">
      <div
        role="img"
        aria-label="People doing four different exercises. Two step back and two step forward."
        className="flex h-40 items-end justify-center lg:h-88 lg:gap-8"
      >
        {LINEUP.map(({ photo, isChosen, height }, index) => (
          <motion.img
            key={index}
            alt=""
            src={assetSrc(photo)}
            className={cn(
              'w-auto max-w-none origin-bottom',
              height,
              isChosen && 'z-10',
            )}
            initial={{ scale: 0.92, filter: 'grayscale(0) opacity(1)' }}
            animate={
              isChosen
                ? { scale: 1.12, filter: 'grayscale(0) opacity(1)' }
                : { scale: 0.8, filter: 'grayscale(1) opacity(0.3)' }
            }
            transition={{ delay: 0.9 + index * 0.12, duration: 0.9, ease: EASE }}
          />
        ))}
      </div>
      <div className="mx-auto flex max-w-(--breakpoint-md) flex-col gap-6 lg:items-center lg:text-center [&_h1]:text-balance">
        <SubHeader
          title="Not every exercise is right for you, and that’s okay"
          description={`${heard.summary} Your physical therapist will choose the exercises that suit you.`}
        />
        <Therapist className="text-left" />
      </div>
    </div>
  );
}

// ── I: start from today ────────────────────────────────────────────────────

export function StartFromToday({ heard }: HeardProps) {
  const isReduced = useReducedMotion();
  // The footage shows a standing leg raise, so it isn't for everyone.
  const isSeated =
    canSit(heard) &&
    (needsSupport(heard) ||
      ['stand', 'legup'].some((id) => heard.movements.includes(id)));
  const media = 'absolute inset-0 -z-20 size-full object-cover';
  return (
    <div className="flex min-h-full px-6 pt-2 pb-28 lg:px-16 lg:pb-32">
      <div className="text-foreground-neutral-inverse relative isolate flex w-full items-end overflow-hidden rounded-3xl p-6 lg:p-12">
        {isUpperBody(heard.area) ? (
          <img alt="" src={assetSrc(armsAtChest)} className={media} />
        ) : isSeated ? (
          <img
            alt=""
            src={assetSrc(seatedReach)}
            className={cn(media, 'object-[66%_20%]')}
          />
        ) : (
          <video
            src={sessionFeedback}
            autoPlay={!isReduced}
            loop
            muted
            playsInline
            aria-hidden
            className={cn(media, 'object-top')}
          />
        )}
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background-overlay-default/80 via-background-overlay-default/40 to-transparent" />
        <motion.div
          className="flex max-w-(--breakpoint-sm) flex-col gap-6 pt-40"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
        >
          <SubHeader
            title="We’ll start from where you are today"
            description={`${heard.summary} Your physical therapist will guide you from there.`}
          />
          <Therapist />
        </motion.div>
      </div>
    </div>
  );
}

export const HEARD_DIRECTIONS: Record<string, ComponentType<HeardProps>> = {
  F: AnotherWay,
  G: KnownFromDayOne,
  H: ChosenForYou,
  I: StartFromToday,
};
