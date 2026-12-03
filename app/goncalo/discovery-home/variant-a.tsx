'use client';

import { Button } from '@/design/components/button';
import {
  AlarmClock,
  ChevronRight,
  Lock,
  MessageCircle,
  Play,
  Watch,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import assessmentMember from './assets/assessment-member.webp';
import conditionBack from './assets/condition-back.webp';
import conditionKnee from './assets/condition-knee.webp';
import kitClosed from './assets/kit-closed.webp';
import ptIntro from './assets/pt-intro.webp';
import sessionCard from './assets/session-card.webp';
import virtualPt from './assets/virtual-pt.webp';
import { LockedTab } from './locked-tabs';
import {
  member,
  StatusBar,
  TabBar,
  therapist,
  useDiscovery,
  type Tab,
} from './parts';

export function VariantA() {
  const { startAssessment, openIntro, hasWatchedIntro } = useDiscovery();
  const [tab, setTab] = useState<Tab>('home');

  return (
    <div className="from-background-brand-faded/60 via-background-neutral-default to-background-neutral-faded flex h-full flex-col bg-linear-to-b">
      <StatusBar />
      {tab === 'home' ? (
        <main className="flex min-h-0 flex-1 flex-col gap-10 overflow-y-auto px-5 pt-4 pb-6">
          <section className="flex flex-col gap-4">
            <p className="text-title-large-strong">Hi, {member.name}!</p>
            <div className="relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl p-5 text-white">
              <img
                src={assessmentMember.src}
                alt=""
                className="absolute inset-0 -z-1 size-full object-cover object-[50%_8%]"
              />
              <div className="absolute inset-0 -z-1 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
              <span className="text-body-small-strong mb-auto flex w-fit items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 backdrop-blur">
                <Lock className="size-3" strokeWidth={3} />
                Unlocks everything below
              </span>
              <p className="text-title-medium-strong">
                Show us how you’re moving
              </p>
              <p className="text-body-medium-default flex items-center gap-1.5 opacity-90">
                <AlarmClock className="size-4" /> 3 min · Unlocks your welcome
                kit
              </p>
              <Button
                size="large"
                onClick={startAssessment}
                className="mt-4 w-full"
              >
                Start now
              </Button>
            </div>
            <button
              type="button"
              onClick={openIntro}
              className="bg-background-neutral-default flex cursor-pointer items-center gap-3 rounded-2xl p-2 pr-4 text-left shadow-[0_2px_12px_rgb(0_0_0/0.05)]"
            >
              <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-[#dfe7f3]">
                <img
                  src={ptIntro.src}
                  alt=""
                  className="size-full object-cover"
                />
                <Play
                  className="absolute inset-0 m-auto size-4 text-white drop-shadow"
                  fill="currentColor"
                />
              </span>
              <span className="flex flex-1 flex-col">
                <span className="text-body-medium-strong">
                  {hasWatchedIntro
                    ? 'Watched · ready when you are'
                    : 'Not sure yet? Watch this first'}
                </span>
                <span className="text-body-small-default text-foreground-neutral-faded">
                  {therapist.name} explains what happens next · 2 min
                </span>
              </span>
              <ChevronRight className="text-foreground-neutral-faded size-5" />
            </button>
          </section>

          <WaitingPreviews />
        </main>
      ) : (
        <LockedTab
          tab={tab}
          note={
            <button
              type="button"
              onClick={openIntro}
              className="text-body-medium-strong text-foreground-neutral-subtle flex h-10 cursor-pointer items-center justify-center gap-1.5"
            >
              <Play className="size-3.5" fill="currentColor" /> Not sure yet?
              Watch a 2-min intro
            </button>
          }
        />
      )}
      <TabBar active={tab} onSelect={setTab} />
    </div>
  );
}

export function WaitingPreviews() {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <p className="text-title-small-strong">What’s waiting for you</p>
        <p className="text-body-medium-default text-foreground-neutral-faded">
          A preview of your home once you’ve done your check
        </p>
      </div>

      <Preview label="Your program">
        <div className="flex flex-col gap-2">
          <div className="relative h-36 overflow-hidden rounded-2xl">
            <img
              src={sessionCard.src}
              alt=""
              className="size-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/60 to-transparent p-3 text-white">
              <p className="text-body-large-strong">Movement session</p>
              <p className="text-body-small-default opacity-90">
                10 min · Built for your knee
              </p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
              <span
                key={index}
                className="bg-background-neutral-subtle text-body-small-strong text-foreground-neutral-faded flex h-8 flex-1 items-center justify-center rounded-lg"
              >
                {day}
              </span>
            ))}
          </div>
        </div>
      </Preview>

      <Preview label="Chat with your PT">
        <div className="flex items-start gap-3">
          <img
            src={virtualPt.src}
            alt=""
            className="size-10 rounded-full bg-[#dfe7f3] object-cover"
          />
          <div className="flex flex-1 flex-col gap-1">
            <p className="text-body-small-strong">{therapist.fullName}</p>
            <p className="bg-background-neutral-subtle text-body-medium-default rounded-2xl rounded-tl-sm px-3 py-2">
              I’ve looked at your movement check. Here’s the plan I built for
              you…
            </p>
          </div>
          <MessageCircle className="text-foreground-neutral-faded size-4" />
        </div>
      </Preview>

      <Preview label="Rewards">
        <div className="flex items-center gap-3">
          <img
            src={kitClosed.src}
            alt=""
            className="h-12 w-16 object-contain"
          />
          <div className="flex flex-1 flex-col">
            <p className="text-body-medium-strong">Welcome kit</p>
            <p className="text-body-small-default text-foreground-neutral-faded">
              Then a Fitbit after 5 sessions
            </p>
          </div>
          <Watch className="text-foreground-neutral-faded size-5" />
        </div>
      </Preview>

      <Preview label="Library">
        <div className="flex gap-2">
          {[
            { image: conditionKnee, title: 'What’s behind knee pain' },
            {
              image: conditionBack,
              title: 'Why posture isn’t the whole story',
            },
          ].map((article) => (
            <div key={article.title} className="flex flex-1 flex-col gap-1.5">
              <img
                src={article.image.src}
                alt=""
                className="aspect-4/3 w-full rounded-xl object-cover"
              />
              <p className="text-body-small-strong line-clamp-2">
                {article.title}
              </p>
            </div>
          ))}
        </div>
      </Preview>
    </section>
  );
}

function Preview({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="bg-background-neutral-default relative overflow-hidden rounded-3xl p-4 shadow-[0_2px_12px_rgb(0_0_0/0.05)]">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-body-small-strong text-foreground-neutral-faded uppercase">
          {label}
        </p>
        <Lock
          className="text-foreground-neutral-faded size-3.5"
          strokeWidth={2.5}
        />
      </div>
      <div className="pointer-events-none opacity-45 grayscale-[0.6] select-none">
        {children}
      </div>
    </div>
  );
}
