'use client';

// First-screen explorations. Every variant collects the same answer (gender)
// and the same consent, then hands off to the rest of the flow. They disagree
// about what the screen leads with:
// cards — Current: two photo cards are the question (BetterMe baseline)
// proof — Promise first: a hero photo, what you get and who builds it; gender is a compact row underneath
// coach — A person asks: a physical therapist asks the question in her voice and says why; text rows, no photos
// split — Photo is the screen: two full-height halves, tap the one that's you

import { IconChevronRight } from '@/design/icons/chevron-right';
import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import { Activity, House, Stethoscope } from 'lucide-react';
import { motion } from 'motion/react';
import lungeFemale from '@/design/assets/exercises/side-lunge-female-caucasian-55.webp';
import lungeMale from '@/design/assets/exercises/side-lunge-male-afro-american-55.webp';
import alexPhoto from '@/design/assets/specialists/alex-bevacqua.webp';
import juliePhoto from '@/design/assets/specialists/julie-scott.webp';
import mayaPhoto from '@/design/assets/specialists/maya-deon.webp';
import kneeRaiseHomePhoto from './assets/knee-raise-home.webp';

export type Landing = 'cards' | 'proof' | 'coach' | 'split';

type Gender = 'female' | 'male' | 'other';

const EASE = [0.4, 0.8, 0.2, 1] as const;

const OPTIONS: { id: Gender; label: string }[] = [
  { id: 'female', label: 'Woman' },
  { id: 'male', label: 'Man' },
  { id: 'other', label: 'Other or prefer not to say' },
];

function rise(delay: number) {
  return {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: EASE },
  };
}

function Legal({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        'text-body-small-default text-foreground-neutral-faded',
        className,
      )}
    >
      By choosing and continuing, you agree to our{' '}
      <a href="#terms" className="underline underline-offset-2">
        Terms of Service
      </a>{' '}
      and{' '}
      <a href="#privacy" className="underline underline-offset-2">
        Privacy Policy
      </a>
      , and to the processing of your health data.
    </p>
  );
}

// B — Promise first.
export function ProofLanding({ onSelect }: { onSelect: (id: Gender) => void }) {
  const points = [
    { icon: Stethoscope, text: 'A plan from a licensed physical therapist' },
    { icon: House, text: '10 to 15 minute sessions, at home' },
    { icon: Activity, text: 'Feedback on every move' },
  ];
  return (
    <div className="mx-auto grid w-full max-w-(--breakpoint-xl) gap-6 px-6 pt-2 pb-28 lg:my-auto lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 lg:px-10 lg:pb-24">
      <motion.div {...rise(0.1)} className="relative">
        <img
          alt="A member doing a knee raise at home while the app counts her reps."
          src={assetSrc(kneeRaiseHomePhoto)}
          fetchPriority="high"
          className="bg-background-neutral-faded aspect-4/3 w-full rounded-3xl object-cover lg:aspect-square lg:max-h-[calc(100svh-12rem)]"
        />
        <div className="bg-background-neutral-default/90 absolute bottom-3 left-3 flex items-center gap-2 rounded-full py-1.5 pr-3 pl-1.5 shadow-sm backdrop-blur">
          <div className="flex -space-x-2">
            {[mayaPhoto, alexPhoto, juliePhoto].map((photo, index) => (
              <img
                key={index}
                alt=""
                src={assetSrc(photo)}
                className="border-background-neutral-default size-7 rounded-full border-2 object-cover"
              />
            ))}
          </div>
          <span className="text-body-small-strong">
            Your physical therapist is ready
          </span>
        </div>
      </motion.div>
      <motion.div {...rise(0.25)} className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="text-title-large-strong lg:text-display-small-strong">
            Physical therapy from home, built around you
          </h1>
          <ul className="flex flex-col gap-2.5">
            {points.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="text-body-medium-default text-foreground-neutral-subtle flex items-center gap-3"
              >
                <Icon
                  className="text-foreground-brand-default size-5 shrink-0"
                  strokeWidth={1.75}
                />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-body-medium-strong">
            Choose your gender to start
          </span>
          <div role="radiogroup" className="grid grid-cols-2 gap-2">
            {OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={false}
                onClick={() => onSelect(option.id)}
                className={cn(
                  'text-body-medium-strong group flex h-12 cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-4 transition-colors',
                  option.id === 'other'
                    ? 'border-border-neutral-default hover:border-border-neutral-strong col-span-2 border'
                    : 'bg-background-brand-default text-foreground-neutral-inverse hover:bg-background-brand-strong',
                )}
              >
                {option.label}
                <IconChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
          <Legal />
        </div>
      </motion.div>
    </div>
  );
}

// C — A person asks.
export function CoachLanding({ onSelect }: { onSelect: (id: Gender) => void }) {
  return (
    <div className="mx-auto flex w-full max-w-(--breakpoint-sm) flex-col gap-6 px-6 pt-4 pb-28 lg:my-auto lg:pb-24">
      <motion.div {...rise(0.1)} className="flex items-end gap-3">
        <img
          alt="Maya, a Sword physical therapist"
          src={assetSrc(mayaPhoto)}
          className="size-12 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col gap-1">
          <span className="text-body-small-strong text-foreground-neutral-faded">
            Maya · Physical therapist
          </span>
          <div className="bg-background-neutral-subtle text-body-large-default rounded-3xl rounded-bl-md px-4 py-3">
            Hi! I’ll ask a few questions to build your physical therapy plan. It
            takes about 3 minutes.
          </div>
        </div>
      </motion.div>
      <motion.div {...rise(0.35)} className="flex flex-col gap-2">
        <h1 className="text-title-large-strong">How do you identify?</h1>
        <p className="text-body-medium-default text-foreground-neutral-subtle">
          It helps me pick exercises and health questions that fit your body.
        </p>
      </motion.div>
      <motion.div
        {...rise(0.5)}
        role="radiogroup"
        className="flex flex-col gap-2"
      >
        {OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={false}
            onClick={() => onSelect(option.id)}
            className="text-body-large-strong border-border-neutral-default bg-background-neutral-default hover:border-border-neutral-strong group flex h-14 cursor-pointer items-center justify-between rounded-2xl border px-5 text-left transition-colors"
          >
            {option.label}
            <IconChevronRight className="text-foreground-neutral-faded size-5 transition-transform group-hover:translate-x-0.5" />
          </button>
        ))}
      </motion.div>
      <Legal className="text-center" />
    </div>
  );
}

// D — Photo is the screen.
export function SplitLanding({ onSelect }: { onSelect: (id: Gender) => void }) {
  const halves = [
    { id: 'female' as const, label: 'Woman', image: lungeFemale },
    { id: 'male' as const, label: 'Man', image: lungeMale },
  ];
  return (
    <div className="flex min-h-0 flex-1 flex-col pb-14">
      <div className="flex flex-col items-center gap-1 px-6 pt-2 pb-5 text-center">
        <h1 className="text-title-large-strong lg:text-display-small-strong">
          Physical therapy from home
        </h1>
        <p className="text-body-medium-default text-foreground-neutral-subtle">
          Tap the one that’s you to start
        </p>
      </div>
      <div
        role="radiogroup"
        className="grid min-h-0 flex-1 grid-cols-2 gap-1 lg:mx-auto lg:w-full lg:max-w-(--breakpoint-lg) lg:gap-3 lg:px-10"
      >
        {halves.map((half, index) => (
          <motion.button
            key={half.id}
            {...rise(0.1 + index * 0.1)}
            type="button"
            role="radio"
            aria-checked={false}
            onClick={() => onSelect(half.id)}
            className="group relative min-h-64 cursor-pointer overflow-hidden lg:rounded-3xl"
          >
            <img
              alt=""
              src={assetSrc(half.image)}
              className="absolute inset-0 size-full object-cover object-[48%_center] transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/60 to-transparent" />
            <span className="text-title-medium-strong absolute inset-x-4 bottom-4 flex items-center justify-between text-white">
              {half.label}
              <span className="flex size-9 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:translate-x-0.5">
                <IconChevronRight className="size-4" />
              </span>
            </span>
          </motion.button>
        ))}
      </div>
      <div className="flex flex-col items-center gap-3 px-6 pt-4">
        <button
          type="button"
          onClick={() => onSelect('other')}
          className="text-body-medium-strong group flex cursor-pointer items-center gap-1.5 underline-offset-4 hover:underline"
        >
          Other or prefer not to say
          <IconChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        <Legal className="max-w-md text-center" />
      </div>
    </div>
  );
}
