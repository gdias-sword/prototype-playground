'use client';

import { Button } from '@/design/components/button';
import { AlarmClock, ChevronRight, Play } from 'lucide-react';
import { useState } from 'react';
import assessmentMember from './assets/assessment-member.webp';
import ptIntro from './assets/pt-intro.webp';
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
        </main>
      ) : (
        <LockedTab tab={tab} />
      )}
      <TabBar active={tab} onSelect={setTab} />
    </div>
  );
}
