'use client';

// The welcome kit lives off the photo so it never covers the member's face.
// Each take ties it back to the movement assessment in a different way:
// G — Tucked tray: the kit sits in a pocket the check card slides into — the reward is what's underneath the task
// H — Reward stage: the kit owns its own card, overlapping the hero's floor, and carries the start button
// I — Goal first: the kit is framed above the check as the goal, with a two-step path down into it

import { Button } from '@/design/components/button';
import { IconGift } from '@/design/icons/gift';
import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import welcomeKit from './assets/welcome-kit.webp';
import { MovementCheckCard } from './movement-check-card';
import { rewards, useDiscovery } from './parts';

const kit = rewards[0];
const ease = [0.22, 1, 0.36, 1] as const;
const brandGlow =
  'bg-radial-[ellipse_at_85%_50%] from-background-brand-faded from-10% to-background-neutral-default to-70%';

function KitImage({
  className,
  rotate = -8,
}: {
  className?: string;
  rotate?: number;
}) {
  return (
    <motion.img
      src={welcomeKit.src}
      alt=""
      initial={{ opacity: 0, y: 12, rotate: 0, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, rotate, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.25, ease }}
      className={cn(
        'pointer-events-none drop-shadow-[0_10px_14px_rgb(13_13_13/0.16)]',
        className,
      )}
    />
  );
}

export function KitTray() {
  return (
    <div className="flex flex-col">
      <MovementCheckCard
        layout="inset"
        hasReward={false}
        className="z-1 shadow-[0_6px_16px_rgb(13_13_13/0.12)]"
      />
      <div
        className={cn(
          brandGlow,
          'relative -mt-5 flex min-h-26 items-center rounded-b-2xl border border-t-0 border-white pt-8 pr-28 pb-4 pl-4 shadow-[0_3px_6px_rgb(13_13_13/0.05)]',
        )}
      >
        <div className="flex flex-col gap-0.5">
          <span className="text-body-small-subtle text-foreground-neutral-faded">
            Finish to unlock
          </span>
          <p className="text-body-large-strong text-foreground-neutral-default">
            Your {kit.label.toLowerCase()}
          </p>
          <p className="text-body-medium-subtle text-foreground-neutral-strong">
            {kit.detail}
          </p>
        </div>
        <span className="absolute right-3 bottom-3">
          <KitImage className="w-24" />
        </span>
      </div>
    </div>
  );
}

export function KitStage() {
  const { startAssessment } = useDiscovery();

  return (
    <div className="flex flex-col">
      <MovementCheckCard
        layout="hero"
        hasReward={false}
        hasAction={false}
        className="h-[440px] pb-24"
      />
      <div className="from-background-brand-faded/70 to-background-neutral-default relative z-1 mx-4 -mt-12 flex flex-col items-center gap-5 rounded-3xl bg-radial-[ellipse_at_50%_0%] to-60% px-5 pt-22 pb-5 text-center shadow-[0_8px_24px_rgb(13_13_13/0.08)]">
        <span className="absolute -top-14 left-1/2 w-44 -translate-x-1/2">
          <KitImage rotate={-4} className="w-full" />
        </span>
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-body-small-strong text-foreground-brand-default flex items-center gap-1">
            <IconGift className="size-4" />
            Free reward
          </span>
          <p className="text-title-medium-strong text-foreground-neutral-default">
            Your {kit.label.toLowerCase()} is waiting
          </p>
          <p className="text-body-medium-subtle text-foreground-neutral-strong max-w-64">
            Finish your movement assessment and we’ll ship your phone holder,
            bands & cards.
          </p>
        </div>
        <Button size="large" onClick={startAssessment} className="w-full">
          Start assessment
        </Button>
      </div>
    </div>
  );
}

export function KitGoal() {
  return (
    <div className="flex flex-col">
      <div
        className={cn(
          brandGlow,
          'relative flex min-h-28 flex-col justify-center gap-3 rounded-2xl border border-white py-4 pr-28 pl-4 shadow-[0_3px_6px_rgb(13_13_13/0.05)]',
        )}
      >
        <div className="flex flex-col gap-0.5">
          <span className="text-body-small-strong text-foreground-brand-default flex items-center gap-1">
            <IconGift className="size-4" />
            Your first reward
          </span>
          <p className="text-body-large-strong text-foreground-neutral-default">
            {kit.label}
          </p>
        </div>
        <ol className="text-body-small-strong flex items-center gap-1.5">
          <li className="bg-background-brand-default text-foreground-neutral-inverse rounded-full px-2.5 py-1">
            1 · Assessment
          </li>
          <li
            aria-hidden
            className="border-border-neutral-strong w-4 border-t border-dashed"
          />
          <li className="bg-background-neutral-subtle text-foreground-neutral-faded rounded-full px-2.5 py-1">
            2 · Kit ships
          </li>
        </ol>
        <span className="absolute inset-y-0 right-3 flex items-center">
          <KitImage className="w-24" />
        </span>
      </div>
      <span
        aria-hidden
        className="border-border-neutral-strong ml-[52px] h-3 w-px border-l border-dashed"
      />
      <MovementCheckCard layout="inset" hasReward={false} />
    </div>
  );
}
