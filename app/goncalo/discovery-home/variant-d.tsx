'use client';

import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import { Lock, Play } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import conditionBack from './assets/condition-back.webp';
import conditionKnee from './assets/condition-knee.webp';
import kitClosed from './assets/kit-closed.webp';
import kitOpen from './assets/kit-open.webp';
import ptIntro from './assets/pt-intro.webp';
import sessionCard from './assets/session-card.webp';
import virtualPt from './assets/virtual-pt.webp';
import { member, StatusBar, therapist, useDiscovery } from './parts';

export function VariantD() {
  const { startAssessment, openIntro, hasWatchedIntro } = useDiscovery();

  return (
    <div className="from-background-brand-faded/70 via-background-neutral-default to-background-neutral-default relative flex h-full flex-col bg-linear-to-b">
      <StatusBar />
      <main className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-2 pb-48">
        <section className="flex flex-col items-center gap-3 text-center">
          <div className="relative flex h-36 w-full items-center justify-center">
            <motion.span
              aria-hidden
              animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
              className="border-background-brand-subtle absolute size-40 rounded-full border"
            />
            <img
              src={kitClosed.src}
              alt=""
              className="relative h-32 object-contain"
            />
            <span className="bg-background-neutral-default/90 absolute flex size-12 items-center justify-center rounded-full shadow-lg backdrop-blur">
              <Lock
                className="text-foreground-neutral-faded size-5"
                strokeWidth={2.5}
              />
            </span>
          </div>
          <p className="text-body-medium-default text-foreground-neutral-faded">
            {member.name}, one 3-minute check unlocks all of this
          </p>
        </section>

        <section className="grid grid-cols-2 gap-2">
          <Unlock
            className="col-span-2 h-52 bg-[#f3ede4]"
            label="Welcome kit"
            detail="Phone holder, bands & cards · free"
          >
            <img
              src={kitOpen.src}
              alt=""
              className="absolute inset-x-0 -top-6 mx-auto h-64 object-contain"
            />
          </Unlock>
          <Unlock
            className="h-56 bg-[#dfe7f3]"
            label={`Chat with ${therapist.name}`}
            detail="Your own PT"
            isInverse
          >
            <img
              src={virtualPt.src}
              alt=""
              className="absolute inset-0 size-full object-cover object-top"
            />
          </Unlock>
          <Unlock
            className="h-56"
            label="Your program"
            detail="10-min sessions"
            isInverse
          >
            <img
              src={sessionCard.src}
              alt=""
              className="absolute inset-0 size-full object-cover object-[60%_50%]"
            />
          </Unlock>
          <Unlock
            className="bg-background-neutral-subtle col-span-2 h-40"
            label="Library"
            detail="Guides, Mindset & Academy"
          >
            <div className="absolute inset-x-4 top-4 flex gap-2">
              {[conditionKnee, conditionBack, ptIntro].map((image, index) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt=""
                  className={cn(
                    'h-20 flex-1 rounded-xl bg-[#dfe7f3] object-cover shadow-sm',
                    index === 1 && '-translate-y-1 rotate-2',
                  )}
                />
              ))}
            </div>
          </Unlock>
        </section>

        <section className="flex flex-col gap-3">
          <p className="text-body-small-strong text-foreground-neutral-faded uppercase">
            And it keeps going
          </p>
          <div className="flex gap-2">
            <Reward label="Welcome kit" trigger="After your check" isNext>
              <img src={kitClosed.src} alt="" className="h-12 object-contain" />
            </Reward>
            <Reward label="Fitbit" trigger="5 sessions">
              <span className="relative flex h-12 w-6 items-center justify-center rounded-full bg-[#1d1f24]">
                <span className="h-5 w-4 rounded-[5px] bg-[#3a3f4a] ring-1 ring-white/20" />
              </span>
            </Reward>
            <Reward label="Yoga block" trigger="9 sessions">
              <span className="h-8 w-12 -rotate-12 rounded-lg bg-linear-to-br from-[#c9b8f2] to-[#9a84e0] shadow-sm" />
            </Reward>
          </div>
        </section>
      </main>

      <div className="from-background-neutral-default via-background-neutral-default absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t to-transparent px-5 pt-10 pb-10">
        <Button size="large" onClick={startAssessment} className="w-full">
          Start now · 3 min
        </Button>
        <button
          type="button"
          onClick={openIntro}
          className="text-body-medium-strong text-foreground-neutral-subtle flex h-11 cursor-pointer items-center justify-center gap-1.5"
        >
          <Play className="size-3.5" fill="currentColor" />
          {hasWatchedIntro
            ? 'Watch the 2-min preview again'
            : 'See it first · 2-min preview'}
        </button>
      </div>
    </div>
  );
}

function Unlock({
  label,
  detail,
  isInverse = false,
  className,
  children,
}: {
  label: string;
  detail: string;
  isInverse?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'relative isolate flex flex-col justify-end overflow-hidden rounded-3xl p-4',
        className,
      )}
    >
      <div className="absolute inset-0 -z-1">{children}</div>
      {isInverse && (
        <div className="absolute inset-0 -z-1 bg-linear-to-t from-black/70 to-transparent to-60%" />
      )}
      <span className="bg-background-neutral-default/85 absolute top-3 right-3 flex size-7 items-center justify-center rounded-full backdrop-blur">
        <Lock
          className="text-foreground-neutral-faded size-3.5"
          strokeWidth={2.5}
        />
      </span>
      <p className={cn('text-body-large-strong', isInverse && 'text-white')}>
        {label}
      </p>
      <p
        className={cn(
          'text-body-small-default',
          isInverse ? 'text-white/85' : 'text-foreground-neutral-faded',
        )}
      >
        {detail}
      </p>
    </div>
  );
}

function Reward({
  label,
  trigger,
  isNext = false,
  children,
}: {
  label: string;
  trigger: string;
  isNext?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex flex-1 flex-col items-center gap-2 rounded-2xl p-3 text-center',
        isNext
          ? 'bg-background-brand-faded/50'
          : 'bg-background-neutral-subtle',
      )}
    >
      <span className="flex h-14 items-center justify-center">{children}</span>
      <span className="flex flex-col">
        <span className="text-body-small-strong">{label}</span>
        <span className="text-body-small-default text-foreground-neutral-faded">
          {trigger}
        </span>
      </span>
    </div>
  );
}
