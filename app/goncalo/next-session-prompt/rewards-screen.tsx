'use client';

// Reference for the screen the member just saw. Its CTA now leads to the
// second session prompt instead of straight to Home.

import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import { Check } from 'lucide-react';
import block from './assets/block.webp';
import fitbit from './assets/fitbit.webp';
import kit from './assets/kit.webp';
import bloomKit from '@/design/assets/kits/bloom-kit-box-pod.webp';
import travelBag from '@/design/assets/kits/sword-travel-bag.webp';
import fitbitAngled from '@/design/assets/devices/fitbit-front-left.webp';
import type { Product } from './copy';

const tile = 'flex items-center gap-2 rounded-2xl py-2 pr-4 pl-2 shadow-medium';
const thumb =
  'from-background-brand-faded flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br to-background-negative-faded';

// Thumbnails per product, from the shared design assets where they exist.
const thumbs = {
  thrive: {
    kit: <img src={kit.src} alt="" className="size-full object-contain" />,
    fitbit: <img src={fitbit.src} alt="" className="size-full object-cover" />,
    extra: <img src={block.src} alt="" className="size-full object-cover" />,
    extraLabel: 'Yoga block',
  },
  bloom: {
    kit: <img src={bloomKit.src} alt="" className="size-full object-contain" />,
    fitbit: (
      <img src={fitbitAngled.src} alt="" className="size-full object-contain" />
    ),
    extra: (
      <img src={travelBag.src} alt="" className="size-full object-cover" />
    ),
    extraLabel: 'Travel bag',
  },
} satisfies Record<Product, unknown>;

export function RewardsScreen({
  product,
  onContinue,
}: {
  product: Product;
  onContinue: () => void;
}) {
  const t = thumbs[product];
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="from-background-gradient-default-start via-background-gradient-default-center to-background-gradient-default-end pointer-events-none absolute inset-x-0 top-0 h-105 bg-linear-to-br mask-[linear-gradient(to_bottom,black,transparent)] opacity-70" />
      <div className="relative flex flex-1 items-center justify-center pb-12">
        <div className="flex gap-2">
          <div className="flex w-8 flex-col items-center gap-1 self-stretch">
            <span className="from-background-brand-subtle to-background-brand-default text-foreground-neutral-inverse flex rounded-full bg-gradient-to-b p-1">
              <Check className="size-4" strokeWidth={3} />
            </span>
            <span className="from-background-brand-default to-border-neutral-subtle w-px flex-1 bg-gradient-to-b" />
            <span className="border-border-neutral-subtle bg-background-neutral-default size-3 rounded-full border-2" />
            <span className="bg-border-neutral-subtle w-px flex-1" />
            <span className="border-border-neutral-subtle bg-background-neutral-default size-3 rounded-full border-2" />
          </div>
          <div className="flex flex-col items-center gap-4 py-2">
            <div className={cn(tile, 'bg-background-brand-faded w-66')}>
              <div className={cn(thumb, 'size-12')}>{t.kit}</div>
              <div className="flex flex-col">
                <span className="text-body-medium-default text-foreground-brand-default">
                  Unlocked
                </span>
                <span className="text-body-large-default">Welcome kit</span>
              </div>
            </div>
            <div
              className={cn(
                tile,
                'bg-background-neutral-default border-background-brand-subtle w-74.25 border shadow-[0_6px_8.5px_color-mix(in_oklab,var(--color-background-brand-default)_30%,transparent)]',
              )}
            >
              <div className={cn(thumb, 'size-17')}>{t.fitbit}</div>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between">
                  <span className="text-body-medium-default text-foreground-brand-default">
                    4 more sessions
                  </span>
                  <span className="text-body-medium-default bg-background-brand-subtle rounded-full px-2">
                    Next
                  </span>
                </div>
                <span className="text-body-large-strong">Fitbit</span>
              </div>
            </div>
            <div className={cn(tile, 'bg-background-neutral-default w-66')}>
              <div className={cn(thumb, 'size-12')}>{t.extra}</div>
              <div className="flex flex-col">
                <span className="text-body-medium-default text-foreground-brand-default">
                  8 more sessions
                </span>
                <span className="text-body-large-default">{t.extraLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative flex flex-col gap-4 px-4 text-center">
        <h1 className="text-foreground-neutral-default text-title-large-strong">
          Keep going to earn more{' '}
          <span className="from-foreground-gradient-default-start via-foreground-gradient-default-center to-background-brand-default bg-gradient-to-br bg-clip-text text-transparent">
            free equipment
          </span>
        </h1>
        <p className="text-body-large-default text-foreground-neutral-faded">
          At session 5, you’ll get a free Fitbit. It tracks how you move, sleep
          and recover, so your program keeps up with you.
        </p>
      </div>
      <div className="relative px-4 pt-8 pb-8">
        <Button size="large" className="w-full" onClick={onContinue}>
          Let’s go
        </Button>
      </div>
    </div>
  );
}
