'use client';

import homeGlow from '@/app/goncalo/discovery-home/assets/home-glow.webp';
import { member, StatusBar, TabBar } from '@/app/goncalo/discovery-home/parts';
import { pressable } from '@/design/components/button';
import { IconCalories } from '@/design/icons/calories';
import { IconChevronRight } from '@/design/icons/chevron-right';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { cn } from '@/design/utils';
import { ArrowRight } from 'lucide-react';
import fitbitBand from './assets/fitbit-band.webp';
import kneePainThumb from './assets/knee-pain-thumb.webp';
import movementSession from './assets/movement-session.webp';
import thriveThumb from './assets/thrive-thumb.webp';

const sessions = 5;
const completed = 1;

export function HomeScreen() {
  return (
    <div className="bg-background-neutral-faded relative isolate flex h-full flex-col">
      <img
        src={homeGlow.src}
        alt=""
        className="pointer-events-none absolute inset-0 -z-1 size-full object-cover"
      />
      <StatusBar />
      <header className="flex h-10 shrink-0 items-center justify-between px-4">
        <p className="text-title-small-strong">Hi, {member.name}!</p>
        <span className="text-body-large-strong flex items-center gap-1 rounded-full bg-white/70 px-3 py-2 leading-[22px]">
          <IconCalories className="text-[#ffb547]" />
          {completed}
        </span>
      </header>
      <main className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-4 pt-4 pb-6">
        <div className="flex h-30 shrink-0 items-center gap-2 overflow-hidden rounded-2xl border border-white bg-radial-[ellipse_at_67%_57%] from-[#c7ddfb] from-30% via-[#eaf2fe] via-85% to-[#fafafa] py-px pr-px pl-[21px] shadow-[0_2px_5px_rgb(171_171_171/0.2)]">
          <div className="flex flex-1 flex-col gap-4">
            <p className="text-body-large-strong leading-[22px]">
              Earn your free Fitbit
            </p>
            <div className="flex flex-col gap-1">
              <div className="flex h-2 gap-1">
                {Array.from({ length: sessions }, (_, index) => (
                  <span
                    key={index}
                    className={cn(
                      'flex-1 rounded-2xl',
                      index < completed
                        ? 'bg-background-brand-default'
                        : 'bg-white',
                    )}
                  />
                ))}
              </div>
              <p className="text-body-medium-default text-foreground-neutral-strong font-medium">
                Complete {sessions} sessions
              </p>
            </div>
          </div>
          <img
            src={fitbitBand.src}
            alt=""
            className="h-[86%] w-24 shrink-0 object-contain"
          />
        </div>
        <section className="flex flex-col gap-4">
          <p className="text-body-large-strong leading-[22px]">Today’s plan</p>
          <button
            type="button"
            className={cn(
              pressable,
              'relative isolate flex h-[380px] shrink-0 cursor-pointer items-end overflow-hidden rounded-2xl px-4 pt-4 pb-6 text-left text-white shadow-[0_3px_6px_rgb(13_13_13/0.05)]',
            )}
          >
            <img
              src={movementSession.src}
              alt=""
              className="absolute inset-0 -z-1 size-full object-cover"
            />
            <span className="absolute inset-0 -z-1 bg-linear-to-b from-transparent from-30% via-[#0d0d0d]/15 to-[#0d0d0d]" />
            <span className="flex flex-1 flex-col gap-1">
              <span className="text-[18px] leading-[26px] font-semibold">
                Movement session
              </span>
              <span className="text-body-large-default flex items-center gap-1 leading-[22px] font-medium">
                <IconTimerClock /> 10 min
              </span>
            </span>
            <span className="text-foreground-neutral-default flex rounded-full bg-[#fafafa] p-3">
              <ArrowRight className="size-5" strokeWidth={1.5} />
            </span>
          </button>
          <div className="flex flex-col gap-2">
            <ActivityCard
              image={kneePainThumb.src}
              title="What’s behind knee pain"
            />
            <ActivityCard
              image={thriveThumb.src}
              title="See Thrive in action"
            />
          </div>
        </section>
      </main>
      <TabBar onSelect={() => {}} />
    </div>
  );
}

function ActivityCard({ image, title }: { image: string; title: string }) {
  return (
    <button
      type="button"
      className={cn(
        pressable,
        'bg-background-neutral-default flex min-h-22 cursor-pointer items-stretch overflow-hidden rounded-2xl text-left shadow-[0_3px_6px_rgb(13_13_13/0.05)]',
      )}
    >
      <span className="w-22 shrink-0 overflow-hidden rounded-l-2xl border-2 border-white bg-[#e3e6eb]">
        <img src={image} alt="" className="size-full object-cover" />
      </span>
      <span className="flex flex-1 items-center gap-4 p-4">
        <span className="flex flex-1 flex-col gap-1">
          <span className="text-body-large-strong text-foreground-neutral-default leading-[22px]">
            {title}
          </span>
          <span className="text-body-medium-default text-foreground-neutral-faded">
            10 min
          </span>
        </span>
        <span className="text-foreground-neutral-faded p-1">
          <IconChevronRight />
        </span>
      </span>
    </button>
  );
}
