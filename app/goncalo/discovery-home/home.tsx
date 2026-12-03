'use client';

import { Button } from '@/design/components/button';
import { IconChevronRight } from '@/design/icons/chevron-right';
import { IconGift } from '@/design/icons/gift';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { cn } from '@/design/utils';
import { useState, type ReactNode } from 'react';
import academyKneePain from './assets/academy-knee-pain.webp';
import homeGlow from './assets/home-glow.webp';
import movementCheck from './assets/movement-check.webp';
import ptNatalie from './assets/pt-natalie.webp';
import { LockedTab } from './locked-tabs';
import {
  member,
  StatusBar,
  TabBar,
  therapist,
  useDiscovery,
  type Tab,
} from './parts';

export type CardLayout = 'inset' | 'hero';

export function DiscoveryHomeScreen({ layout }: { layout: CardLayout }) {
  const { openIntro } = useDiscovery();
  const [tab, setTab] = useState<Tab>('home');
  const isHero = layout === 'hero';

  return (
    <div className="bg-background-neutral-faded relative isolate flex h-full flex-col">
      <img
        src={homeGlow.src}
        alt=""
        className="pointer-events-none absolute inset-0 -z-1 size-full object-cover"
      />
      {tab === 'home' ? (
        <>
          {isHero && (
            <div className="absolute inset-x-0 top-0 z-10">
              <StatusBar />
            </div>
          )}
          <main
            className={cn(
              'flex min-h-0 flex-1 flex-col overflow-y-auto pb-6',
              isHero ? 'gap-6' : 'gap-8 px-4',
            )}
          >
            {isHero ? (
              <MovementCheckCard layout="hero" />
            ) : (
              <div className="-mx-4 flex flex-col gap-2">
                <StatusBar />
                <p className="text-title-small-strong px-4 py-1.5">
                  Hi, {member.name}!
                </p>
                <div className="px-4">
                  <MovementCheckCard layout="inset" />
                </div>
              </div>
            )}
            <section className={cn('flex flex-col gap-4', isHero && 'px-4')}>
              <p className="text-title-small-strong">While you get started</p>
              <StartedCard
                image={
                  <span className="relative size-full bg-linear-to-b from-[#e0ecfd] to-white">
                    <img
                      src={ptNatalie.src}
                      alt=""
                      className="size-full object-cover"
                    />
                  </span>
                }
                title="Meet your Physical Therapist"
                detail={`Get to know ${therapist.name}`}
                onClick={openIntro}
              />
              <StartedCard
                image={
                  <span className="relative size-full">
                    <img
                      src={academyKneePain.src}
                      alt=""
                      className="absolute top-[-9.48%] left-0 h-[177.78%] w-full max-w-none"
                    />
                  </span>
                }
                title="What’s behind knee pain"
                detail="A 3-min read from Sword Academy"
              />
            </section>
          </main>
        </>
      ) : (
        <>
          <StatusBar />
          <LockedTab tab={tab} />
        </>
      )}
      <TabBar active={tab} onSelect={setTab} />
    </div>
  );
}

function MovementCheckCard({ layout }: { layout: CardLayout }) {
  const { startAssessment } = useDiscovery();
  const isHero = layout === 'hero';

  return (
    <div
      className={cn(
        'relative isolate flex shrink-0 flex-col justify-end gap-4 overflow-hidden p-4 text-white',
        isHero ? 'h-[400px] rounded-b-3xl' : 'h-[360px] rounded-2xl',
      )}
    >
      <img
        src={movementCheck.src}
        alt=""
        className={cn(
          'absolute left-0 -z-1 h-[199.05%] w-full max-w-none',
          isHero ? 'top-[-32.65%]' : 'top-[-37.7%]',
        )}
      />
      <div className="absolute inset-0 -z-1 bg-linear-to-b from-transparent from-50% to-black" />
      <span
        className={cn(
          'text-body-medium-strong text-foreground-neutral-default absolute left-4 flex items-center gap-1 rounded-2xl border border-white bg-linear-to-br from-white/80 from-28% to-white/64 to-72% px-2 py-1 shadow-[0_2px_8px_rgb(13_13_13/0.1)]',
          isHero ? 'top-14' : 'top-4',
        )}
      >
        <IconGift className="text-foreground-brand-default" />
        Unlock your kit
      </span>
      <div className="flex flex-col gap-2">
        <p className="text-title-large-strong leading-[30px]">
          {isHero ? 'Show us how you’re moving' : 'Movement Assessment'}
        </p>
        <p className="text-body-large-subtle flex items-center gap-1 leading-[22px]">
          <IconTimerClock /> 5 min
        </p>
      </div>
      <Button size="large" onClick={startAssessment} className="w-full">
        Start now
      </Button>
    </div>
  );
}

function StartedCard({
  image,
  title,
  detail,
  onClick,
}: {
  image: ReactNode;
  title: string;
  detail: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-background-neutral-default flex min-h-22 cursor-pointer items-stretch overflow-hidden rounded-2xl text-left shadow-[0_3px_6px_rgb(13_13_13/0.05)]"
    >
      <span className="bg-background-neutral-strong flex w-22 shrink-0 overflow-hidden rounded-l-2xl border-2 border-white">
        {image}
      </span>
      <span className="flex flex-1 items-center gap-4 p-4">
        <span className="flex flex-1 flex-col gap-1 text-[16px] leading-[22px]">
          <span className="text-foreground-neutral-default font-semibold">
            {title}
          </span>
          <span className="text-foreground-neutral-strong font-medium">
            {detail}
          </span>
        </span>
        <span className="text-foreground-neutral-faded p-1">
          <IconChevronRight />
        </span>
      </span>
    </button>
  );
}
