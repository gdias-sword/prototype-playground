'use client';

import { pressable } from '@/design/components/button';
import natalieAceves from '@/design/assets/specialists/natalie-aceves.webp';
import { IconChevronRight } from '@/design/icons/chevron-right';
import { IconPlay } from '@/design/icons/play';
import { cn } from '@/design/utils';
import { useState, type ReactNode } from 'react';
import homeGlow from './assets/home-glow.webp';
import programGuide from './assets/program-guide.webp';
import { LockedTab } from './locked-tabs';
import type { HeroOverlay, ImageCrop } from './movement-check-card';
import {
  member,
  StatusBar,
  TabBar,
  therapist,
  useDiscovery,
  type Tab,
} from './parts';
import { KitGoal, KitStage, KitTray, KitUnlock } from './welcome-kit';

export type CardLayout = 'inset' | 'hero';
export type KitPlacement = 'tray' | 'stage' | 'goal' | 'unlock';

export function DiscoveryHomeScreen({
  layout,
  kit,
  heroImage,
  heroCrop,
  heroOverlay,
  isHeroCompact,
}: {
  layout: CardLayout;
  kit: KitPlacement;
  heroImage?: string;
  heroCrop?: ImageCrop;
  heroOverlay?: HeroOverlay;
  isHeroCompact?: boolean;
}) {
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
              <KitStage
                image={heroImage}
                crop={heroCrop}
                overlay={heroOverlay}
                isCompact={isHeroCompact}
              />
            ) : (
              <div className="-mx-4 flex flex-col gap-2">
                <StatusBar />
                <p className="text-title-small-strong px-4 py-1.5">
                  Hi, {member.name}!
                </p>
                <div className="px-4">
                  {kit === 'goal' ? (
                    <KitGoal />
                  ) : kit === 'unlock' ? (
                    <KitUnlock />
                  ) : (
                    <KitTray />
                  )}
                </div>
              </div>
            )}
            <section className={cn('flex flex-col gap-4', isHero && 'px-4')}>
              <p className="text-title-small-strong">While you get started</p>
              <StartedCard
                image={
                  <span className="from-border-neutral-subtle to-background-neutral-default relative size-full bg-linear-to-b">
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
                    <span className="bg-background-overlay-default/40 text-foreground-neutral-inverse absolute inset-0 m-auto flex size-8 items-center justify-center rounded-full backdrop-blur">
                      <IconPlay className="size-3.5" />
                    </span>
                  </span>
                }
                title="Discover your program"
                detail="Tips for your knee pain recovery"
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
        'bg-background-neutral-default shadow-small flex cursor-pointer items-start overflow-hidden rounded-2xl text-left',
      )}
    >
      <span className="bg-background-neutral-strong border-border-overlay-default flex aspect-4/5 w-22 shrink-0 overflow-hidden rounded-l-2xl border-2">
        {image}
      </span>
      <span className="flex flex-1 items-center gap-2 self-stretch p-4">
        <span className="text-body-large-default flex flex-1 flex-col gap-1">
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
