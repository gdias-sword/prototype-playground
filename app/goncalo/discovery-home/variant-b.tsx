'use client';

import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import {
  AlarmClock,
  BookOpen,
  Check,
  Dumbbell,
  MessageCircle,
  Play,
  Watch,
} from 'lucide-react';
import type { ReactNode } from 'react';
import assessmentMember from './assets/assessment-member.webp';
import kitOpen from './assets/kit-open.webp';
import ptIntro from './assets/pt-intro.webp';
import { member, StatusBar, TabBar, therapist, useDiscovery } from './parts';

export function VariantB() {
  const { startAssessment, openIntro, hasWatchedIntro } = useDiscovery();

  return (
    <div className="bg-background-neutral-faded flex h-full flex-col">
      <StatusBar />
      <main className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-5 pt-4 pb-6">
        <header className="flex flex-col gap-1">
          <p className="text-body-medium-default text-foreground-neutral-faded">
            Hi, {member.name}
          </p>
          <p className="text-title-large-strong">Your path to moving better</p>
        </header>

        <ol className="flex flex-col">
          <Step
            state={hasWatchedIntro ? 'done' : 'optional'}
            icon={<Play className="size-3.5" fill="currentColor" />}
          >
            <button
              type="button"
              onClick={openIntro}
              className="flex w-full cursor-pointer items-center gap-3 rounded-2xl text-left"
            >
              <img
                src={ptIntro.src}
                alt=""
                className="h-12 w-16 shrink-0 rounded-xl bg-[#dfe7f3] object-cover"
              />
              <span className="flex flex-col">
                <span className="text-body-small-strong text-foreground-neutral-faded uppercase">
                  {hasWatchedIntro ? 'Watched' : 'Optional warm-up · 2 min'}
                </span>
                <span className="text-body-medium-strong">
                  See how Sword works with {therapist.name}
                </span>
              </span>
            </button>
          </Step>

          <Step
            state="current"
            icon={<span className="text-body-small-strong">1</span>}
          >
            <div className="bg-background-neutral-default flex flex-col overflow-hidden rounded-3xl shadow-[0_4px_24px_rgb(0_0_0/0.08)]">
              <div className="relative h-44">
                <img
                  src={assessmentMember.src}
                  alt=""
                  className="size-full object-cover object-[50%_8%]"
                />
                <span className="text-body-small-strong bg-background-brand-default text-foreground-neutral-inverse absolute top-3 left-3 rounded-full px-2.5 py-1">
                  You’re here
                </span>
              </div>
              <div className="flex flex-col gap-3 p-4">
                <div className="flex flex-col gap-0.5">
                  <p className="text-title-small-strong">
                    Show us how you’re moving
                  </p>
                  <p className="text-body-medium-default text-foreground-neutral-faded flex items-center gap-1.5">
                    <AlarmClock className="size-4" /> 3 min · Everything below
                    starts here
                  </p>
                </div>
                <Button
                  size="large"
                  onClick={startAssessment}
                  className="w-full"
                >
                  Start now
                </Button>
              </div>
            </div>
          </Step>

          <Step
            state="next"
            icon={<span className="text-body-small-strong">2</span>}
          >
            <Milestone
              title="Your welcome kit ships"
              detail="Phone holder, bands and exercise cards"
            >
              <img
                src={kitOpen.src}
                alt=""
                className="h-14 w-12 object-contain"
              />
            </Milestone>
          </Step>
          <Step
            state="next"
            icon={<span className="text-body-small-strong">3</span>}
          >
            <Milestone
              title={`Chat with ${therapist.name} opens`}
              detail="She builds your program from your check"
            >
              <MessageCircle className="size-5" />
            </Milestone>
          </Step>
          <Step
            state="next"
            icon={<span className="text-body-small-strong">4</span>}
          >
            <Milestone
              title="Your program begins"
              detail="10-min sessions, 3 times a week"
            >
              <Dumbbell className="size-5" />
            </Milestone>
          </Step>
          <Step
            state="next"
            icon={<span className="text-body-small-strong">5</span>}
          >
            <Milestone
              title="Earn a free Fitbit"
              detail="After 5 sessions · Yoga block after 9"
            >
              <Watch className="size-5" />
            </Milestone>
          </Step>
          <Step state="next" icon={<BookOpen className="size-3.5" />} isLast>
            <Milestone
              title="Full library & extra sessions"
              detail="Mindset, Academy and condition guides"
            >
              <BookOpen className="size-5" />
            </Milestone>
          </Step>
        </ol>
      </main>
      <TabBar />
    </div>
  );
}

function Step({
  state,
  icon,
  isLast = false,
  children,
}: {
  state: 'done' | 'optional' | 'current' | 'next';
  icon: ReactNode;
  isLast?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <div className="flex w-7 shrink-0 flex-col items-center">
        <span
          className={cn(
            'flex size-7 shrink-0 items-center justify-center rounded-full',
            state === 'current' &&
              'bg-background-brand-default text-foreground-neutral-inverse ring-background-brand-faded ring-4',
            state === 'optional' &&
              'border-border-neutral-strong text-foreground-neutral-faded border border-dashed',
            state === 'done' &&
              'bg-background-positive-default text-foreground-neutral-inverse',
            state === 'next' &&
              'bg-background-neutral-strong/60 text-foreground-neutral-faded',
          )}
        >
          {state === 'done' ? (
            <Check className="size-3.5" strokeWidth={3} />
          ) : (
            icon
          )}
        </span>
        {!isLast && (
          <span
            className={cn(
              'w-px flex-1',
              state === 'optional' || state === 'done'
                ? 'border-border-neutral-strong border-l border-dashed'
                : 'bg-border-neutral-default',
            )}
          />
        )}
      </div>
      <div
        className={cn(
          'min-w-0 flex-1',
          isLast ? 'pb-0' : 'pb-5',
          state === 'next' && 'pt-0.5',
        )}
      >
        {children}
      </div>
    </li>
  );
}

function Milestone({
  title,
  detail,
  children,
}: {
  title: string;
  detail: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-1 flex-col">
        <p className="text-body-medium-strong">{title}</p>
        <p className="text-body-small-default text-foreground-neutral-faded">
          {detail}
        </p>
      </div>
      <span className="bg-background-neutral-default text-foreground-neutral-faded flex size-12 shrink-0 items-center justify-center rounded-2xl">
        {children}
      </span>
    </div>
  );
}
