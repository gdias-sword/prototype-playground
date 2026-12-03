'use client';

import { pressable } from '@/design/components/button';
import natalieAceves from '@/design/assets/specialists/natalie-aceves.webp';
import { IconChevronRight } from '@/design/icons/chevron-right';
import { IconPlay } from '@/design/icons/play';
import { cn } from '@/design/utils';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import homeGlow from './assets/home-glow.webp';
import notificationsBell from './assets/notifications-bell.webp';
import programGuide from './assets/program-guide.webp';
import { LockedTab } from './locked-tabs';
import { MovementCheckCard } from './movement-check-card';
import {
  member,
  StatusBar,
  TabBar,
  therapist,
  useDiscovery,
  type Tab,
} from './parts';
import { KitGoal, KitStage, KitTray } from './welcome-kit';

export type CardLayout = 'inset' | 'hero';
export type KitPlacement = 'overlay' | 'tray' | 'stage' | 'goal';

export function DiscoveryHomeScreen({
  layout,
  kit = 'overlay',
}: {
  layout: CardLayout;
  kit?: KitPlacement;
}) {
  const { openIntro, hasNotifications, enableNotifications } = useDiscovery();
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
              kit === 'stage' ? (
                <KitStage />
              ) : (
                <MovementCheckCard layout="hero" />
              )
            ) : (
              <div className="-mx-4 flex flex-col gap-2">
                <StatusBar />
                <p className="text-title-small-strong px-4 py-1.5">
                  Hi, {member.name}!
                </p>
                <div className="px-4">
                  {kit === 'tray' ? (
                    <KitTray />
                  ) : kit === 'goal' ? (
                    <KitGoal />
                  ) : (
                    <MovementCheckCard layout="inset" />
                  )}
                </div>
              </div>
            )}
            <section className={cn('flex flex-col gap-4', isHero && 'px-4')}>
              <p className="text-title-small-strong">While you get started</p>
              <StartedCard
                image={
                  <span className="relative size-full bg-linear-to-b from-[#e0ecfd] to-white">
                    <img
                      src={natalieAceves.src}
                      alt=""
                      className="size-full object-cover object-top"
                    />
                  </span>
                }
                title="Meet your PT"
                detail={`Get to know ${therapist.name}`}
                onClick={openIntro}
              />
              <StartedCard
                image={
                  <span className="relative size-full">
                    <img
                      src={programGuide.src}
                      alt=""
                      className="size-full object-cover object-top"
                    />
                    <span className="absolute inset-0 m-auto flex size-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur">
                      <IconPlay className="size-3.5" />
                    </span>
                  </span>
                }
                title="What’s behind knee pain"
                detail="And how your program will ease it"
              />
              <AnimatePresence initial={false}>
                {!hasNotifications && (
                  <motion.div
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col"
                  >
                    <StartedCard
                      image={
                        <span className="flex size-full items-center justify-center bg-linear-to-b from-[#e0ecfd] to-white p-3">
                          <img
                            src={notificationsBell.src}
                            alt=""
                            className="size-full object-contain"
                          />
                        </span>
                      }
                      title="Turn on notifications"
                      detail="Know when your plan is ready"
                      onClick={enableNotifications}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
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
      className={cn(
        pressable,
        'bg-background-neutral-default flex cursor-pointer items-start overflow-hidden rounded-2xl text-left shadow-[0_3px_6px_rgb(13_13_13/0.05)]',
      )}
    >
      <span className="bg-background-neutral-strong flex aspect-4/5 w-22 shrink-0 overflow-hidden rounded-l-2xl border-2 border-white">
        {image}
      </span>
      <span className="flex flex-1 items-center gap-4 self-stretch p-4">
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
