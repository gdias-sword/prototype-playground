'use client';

import { Button } from '@/design/components/button';
import { IconGift } from '@/design/icons/gift';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import movementCheck from './assets/movement-check.webp';
import welcomeKit from './assets/welcome-kit.webp';
import type { CardLayout } from './home';
import { rewards, useDiscovery } from './parts';

export function MovementCheckCard({
  layout,
  hasReward = true,
  hasAction = true,
  className,
}: {
  layout: CardLayout;
  hasReward?: boolean;
  hasAction?: boolean;
  className?: string;
}) {
  const { startAssessment } = useDiscovery();
  const isHero = layout === 'hero';

  return (
    <div
      className={cn(
        'relative isolate flex shrink-0 flex-col justify-end gap-4 overflow-hidden p-4 text-white',
        isHero ? 'h-[420px] rounded-b-3xl' : 'h-[380px] rounded-2xl',
        className,
      )}
    >
      <img
        src={movementCheck.src}
        alt=""
        className={cn(
          'absolute left-0 -z-1 h-[199.05%] w-full max-w-none',
          isHero ? 'top-[-28%]' : 'top-[-32%]',
        )}
      />
      <div className="absolute inset-0 -z-1 bg-linear-to-b from-transparent from-50% to-black" />
      {hasReward && (
        <div
          className={cn(
            'from-background-brand-faded to-background-neutral-faded absolute inset-x-4 flex min-h-24 flex-col justify-center gap-1 rounded-2xl border border-white bg-radial-[ellipse_at_70%_60%] from-30% to-100% py-4 pr-26 pl-4 shadow-[0_2px_8px_rgb(13_13_13/0.12)]',
            isHero ? 'top-14' : 'top-4',
          )}
        >
          <span className="text-body-small-strong text-foreground-brand-default flex items-center gap-1">
            <IconGift />
            Free reward
          </span>
          <p className="text-body-large-strong text-foreground-neutral-default">
            Unlock your {rewards[0].label.toLowerCase()}
          </p>
          <p className="text-body-medium-subtle text-foreground-neutral-strong">
            {rewards[0].detail}
          </p>
          <span className="absolute inset-y-0 right-2 flex items-center">
            <motion.img
              src={welcomeKit.src}
              alt=""
              initial={{ opacity: 0, y: 12, rotate: 0, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotate: -8, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-24 drop-shadow-[0_8px_12px_rgb(13_13_13/0.18)]"
            />
          </span>
        </div>
      )}
      <div className="flex flex-col gap-2">
        <p className="text-title-large-strong leading-[30px]">
          {isHero ? 'Show us how you’re moving' : 'Movement Assessment'}
        </p>
        <p className="text-body-large-subtle flex items-center gap-1 leading-[22px]">
          <IconTimerClock /> 5 min
        </p>
      </div>
      {hasAction && (
        <Button size="large" onClick={startAssessment} className="w-full">
          Start now
        </Button>
      )}
    </div>
  );
}
