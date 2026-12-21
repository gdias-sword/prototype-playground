'use client';

import { Button } from '@/design/components/button';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { cn } from '@/design/utils';
import movementCheck from './assets/movement-check.webp';
import type { CardLayout } from './home';
import { useDiscovery } from './parts';

// Focal point in percent and a zoom factor, for tuning a photo's crop live
export type ImageCrop = { x: number; y: number; zoom: number };

// How far the title block drops toward the card's floor, where the
// darkening gradient starts, how dark it gets at the bottom, and its midpoint:
// the share of the gradient's length where it reaches half its darkness.
// A late midpoint keeps the photo clean longer and darkens only near the floor
export type HeroOverlay = {
  titleOffset: number;
  gradientStart: number;
  gradientMidpoint: number;
  gradientOpacity: number;
};

function overlayGradient({
  gradientStart: start,
  gradientMidpoint: midpoint,
  gradientOpacity: opacity,
}: HeroOverlay) {
  const hint = start + ((100 - start) * midpoint) / 100;
  return `linear-gradient(to bottom, transparent ${start}%, ${hint}%, rgb(0 0 0 / ${opacity}))`;
}

export function MovementCheckCard({
  layout,
  image = movementCheck.src,
  crop,
  overlay,
  hasAction = true,
  className,
}: {
  layout: CardLayout;
  image?: string;
  crop?: ImageCrop;
  overlay?: HeroOverlay;
  hasAction?: boolean;
  className?: string;
}) {
  const { startAssessment } = useDiscovery();
  const isHero = layout === 'hero';

  return (
    <div
      className={cn(
        'text-foreground-neutral-inverse relative isolate flex shrink-0 flex-col justify-end gap-4 overflow-hidden p-4',
        isHero ? 'h-105 rounded-b-3xl' : 'h-95 rounded-2xl',
        className,
      )}
    >
      <img
        src={image}
        alt=""
        className={cn(
          'absolute inset-0 -z-1 size-full object-cover',
          !crop && 'object-[center_35%]',
        )}
        style={
          crop && {
            objectPosition: `${crop.x}% ${crop.y}%`,
            transform: `scale(${crop.zoom})`,
            transformOrigin: `${crop.x}% ${crop.y}%`,
          }
        }
      />
      <div
        className="to-background-overlay-default absolute inset-0 -z-1 bg-linear-to-b from-transparent from-50%"
        style={
          overlay && {
            backgroundImage: overlayGradient(overlay),
          }
        }
      />
      <div
        className="flex flex-col gap-2"
        style={overlay && { transform: `translateY(${overlay.titleOffset}px)` }}
      >
        <p className="text-title-large-strong">
          {isHero ? 'Show us how you’re moving' : 'Movement Assessment'}
        </p>
        <p className="text-body-large-subtle flex items-center gap-1">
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
