'use client';

import { Button } from '@/design/components/button';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { cn } from '@/design/utils';
import movementCheck from './assets/movement-check.webp';
import type { CardLayout } from './home';
import { useDiscovery } from './parts';

export function MovementCheckCard({
  layout,
  image = movementCheck.src,
  hasAction = true,
  className,
}: {
  layout: CardLayout;
  image?: string;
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
        src={image}
        alt=""
        className="absolute inset-0 -z-1 size-full object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 -z-1 bg-linear-to-b from-transparent from-50% to-black" />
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
