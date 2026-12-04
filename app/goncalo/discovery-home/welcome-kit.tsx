'use client';

// The welcome kit lives off the photo so it never covers the member's face.
// Each take ties it back to the movement assessment in a different way:
// G — Tucked tray: the kit sits in a pocket the check card slides into — the reward is what's underneath the task
// H — Reward stage: the kit sits on top of its own card, overlapping the hero's floor, and carries the start button
// I — Goal first: the kit is framed above the check as the goal, with a two-step path down into it
// J — Unlock banner: a slim tappable banner above the check, with an empty progress track

import { Button, pressable } from '@/design/components/button';
import { IconGift } from '@/design/icons/gift';
import { IconLock } from './icon-lock';
import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import welcomeKit from '@/design/assets/kits/sword-welcome-kit-box.webp';
import { MovementCheckCard } from './movement-check-card';
import { rewards, useDiscovery } from './parts';

const kit = rewards[0];
const ease = [0.22, 1, 0.36, 1] as const;
const brandGlow =
  'bg-radial-[ellipse_at_85%_50%] from-background-brand-faded from-10% to-background-neutral-default to-70%';

// The box peeks in from the card's right edge, upright and cropped by the
// card's overflow, so it reads as part of the surface rather than a sticker
function KitImage({ className }: { className?: string }) {
  return (
    <motion.img
      src={welcomeKit.src}
      alt=""
      aria-hidden
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease }}
      className={cn(
        'pointer-events-none absolute max-w-none drop-shadow-[0_12px_18px_rgb(13_13_13/0.18)]',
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
        className="z-1 shadow-[0_6px_16px_rgb(13_13_13/0.12)]"
      />
      <div
        className={cn(
          brandGlow,
          'relative -mt-5 flex min-h-26 items-center overflow-hidden rounded-b-2xl border border-t-0 border-white pt-8 pr-32 pb-4 pl-4 shadow-[0_3px_6px_rgb(13_13_13/0.05)]',
        )}
      >
        <div className="relative z-1 flex flex-col gap-0.5">
          <span className="text-body-small-subtle text-foreground-neutral-faded">
            Finish to unlock
          </span>
          <p className="text-body-large-strong text-foreground-neutral-default">
            Your {kit.label.toLowerCase()}
          </p>
        </div>
        <KitImage className="-right-8 -bottom-5 w-40" />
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
        hasAction={false}
        className="h-[480px] pb-25"
      />
      <div className="from-background-brand-faded/70 to-background-neutral-default bg-background-neutral-default relative z-1 mx-4 -mt-12 flex flex-col items-center gap-5 rounded-3xl bg-radial-[ellipse_at_50%_0%] to-60% px-5 pt-22 pb-5 text-center shadow-[0_8px_24px_rgb(13_13_13/0.08)]">
        <motion.img
          src={welcomeKit.src}
          alt=""
          aria-hidden
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25, ease }}
          className="pointer-events-none absolute -top-10 left-1/2 w-50 -translate-x-1/2"
        />
        <div className="flex flex-col items-center gap-1.5">
          <p className="text-title-medium-strong text-foreground-neutral-default">
            Your {kit.label.toLowerCase()} is waiting
          </p>
          <p className="text-body-large-subtle text-foreground-neutral-faded max-w-64">
            Complete your assessment to receive a free gift
          </p>
        </div>
        <Button size="large" onClick={startAssessment} className="w-full">
          Start assessment
        </Button>
      </div>
    </div>
  );
}

// The PM's original take: a slim, tappable banner above the check with an
// empty progress track — the whole banner starts the assessment
export function KitUnlock() {
  const { startAssessment } = useDiscovery();

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={startAssessment}
        className={cn(
          pressable,
          'from-background-neutral-default/80 to-background-brand-faded relative flex h-30 cursor-pointer items-center overflow-hidden rounded-2xl border border-white bg-linear-to-br from-10% to-90% py-4 pr-24 pl-5 text-left shadow-[0_3px_6px_rgb(13_13_13/0.05)]',
        )}
      >
        <span className="flex flex-1 flex-col gap-1">
          <span className="text-title-small-strong text-foreground-neutral-default whitespace-nowrap">
            Unlock your {kit.label.toLowerCase()}
          </span>
          <span className="text-body-medium-default text-foreground-neutral-faded whitespace-nowrap">
            Plus your PT chat and program
          </span>
          <span
            role="progressbar"
            aria-label="Assessment progress"
            aria-valuenow={0}
            className="bg-background-neutral-default mt-3 h-2 w-full rounded-full"
          />
        </span>
        <motion.span
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease }}
          className="pointer-events-none absolute top-1/2 -right-1 w-26 -translate-y-1/2"
        >
          <img
            src={welcomeKit.src}
            alt=""
            className="w-full drop-shadow-[0_8px_12px_rgb(13_13_13/0.16)]"
          />
          <span className="absolute top-[14%] left-[56%] flex size-8 -translate-x-1/2 items-center justify-center rounded-full bg-white/70 text-gray-400 shadow-[0_2px_6px_rgb(13_13_13/0.12)] backdrop-blur-sm">
            <IconLock className="size-4" />
          </span>
        </motion.span>
      </button>
      <MovementCheckCard layout="inset" />
    </div>
  );
}

export function KitGoal() {
  return (
    <div className="flex flex-col">
      <div
        className={cn(
          brandGlow,
          'relative flex min-h-28 flex-col justify-center gap-3 overflow-hidden rounded-2xl border border-white py-4 pr-24 pl-4 shadow-[0_3px_6px_rgb(13_13_13/0.05)]',
        )}
      >
        <div className="relative z-1 flex flex-col gap-0.5">
          <span className="text-body-small-strong text-foreground-brand-default flex items-center gap-1">
            <IconGift className="size-4" />
            Your first reward
          </span>
          <p className="text-body-large-strong text-foreground-neutral-default">
            {kit.label}
          </p>
        </div>
        <ol className="text-body-small-strong relative z-1 flex items-center gap-1 whitespace-nowrap">
          <li className="bg-background-brand-default text-foreground-neutral-inverse rounded-full px-2.5 py-1">
            1 · Assessment
          </li>
          <li
            aria-hidden
            className="border-border-neutral-strong w-3 shrink-0 border-t border-dashed"
          />
          <li className="bg-background-neutral-subtle text-foreground-neutral-faded rounded-full px-2.5 py-1">
            2 · Kit ships
          </li>
        </ol>
        <KitImage className="-right-10 -bottom-4 w-32" />
      </div>
      <span
        aria-hidden
        className="border-border-neutral-strong ml-[52px] h-3 w-px border-l border-dashed"
      />
      <MovementCheckCard layout="inset" />
    </div>
  );
}
