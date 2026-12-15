'use client';

import {
  Container,
  Footer,
  Header,
  SubHeader,
} from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import { motion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

export const EASE = [0.2, 0.8, 0, 1] as const;

// Content from the PM's original results page, with the meta-copy removed.
export const RESULTS = {
  pain: 7,
  painLabel: 'Severe',
  area: 'Lower back',
  since: '1 to 3 months ago',
  goal: 'Back to hiking',
};

export const TAKE =
  'Lower back injuries usually heal well with the right exercise. Because your pain is high right now, we’ll start gently, calming it down before building strength. From there, we work toward getting you back on the trail.';

export function ResultsScreen({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-background-neutral-default relative isolate flex h-dvh flex-col overflow-hidden text-[#0d0d0d]">
        <Header />
        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <Container
            header={
              <SubHeader title="Here’s where you are, and where you’re going" />
            }
          >
            {children}
          </Container>
          <Footer
            label="See my plan"
            onPrevious={() => {}}
            onContinue={() => {}}
          />
        </main>
      </div>
    </MotionConfig>
  );
}

// Teal → blue → red, the same severity read as the PM's slider.
export function painColor(index: number) {
  const t = index / 9;
  return t < 0.5
    ? `color-mix(in oklch, var(--color-teal-400), var(--color-blue-500) ${t * 200}%)`
    : `color-mix(in oklch, var(--color-blue-500), var(--color-red-500) ${(t - 0.5) * 200}%)`;
}

export function PainMeter({
  level,
  delay = 0.8,
  className,
}: {
  level: number;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      role="meter"
      aria-label="Pain level"
      aria-valuemin={0}
      aria-valuemax={10}
      aria-valuenow={level}
      className={cn('flex gap-1', className)}
    >
      {Array.from({ length: 10 }, (_, index) => (
        <span
          key={index}
          className="bg-background-neutral-subtle relative h-1.5 flex-1 overflow-hidden rounded-full"
        >
          {index < level && (
            <motion.span
              className="absolute inset-0 origin-left rounded-full"
              style={{ background: painColor(index) }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                delay: delay + index * 0.06,
                duration: 0.4,
                ease: EASE,
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}

export function Label({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'text-body-medium-default text-foreground-neutral-faded tracking-[0.2px]',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function PainRow({ delay }: { delay?: number }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <Label>Pain last week</Label>
        <span className="text-body-medium-strong tracking-[0.2px]">
          {RESULTS.pain}/10 · {RESULTS.painLabel}
        </span>
      </div>
      <PainMeter level={RESULTS.pain} delay={delay} />
    </div>
  );
}

export function Take({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <span className="text-body-medium-strong text-foreground-brand-default tracking-[0.2px]">
        Our take
      </span>
      <p className="text-body-large-default text-foreground-neutral-subtle tracking-[0.2px]">
        {TAKE}
      </p>
    </div>
  );
}

export function GradientText({ children }: { children: ReactNode }) {
  return (
    <span className="from-foreground-gradient-default-start via-foreground-gradient-default-center to-foreground-gradient-default-end bg-linear-to-r bg-clip-text text-transparent">
      {children}
    </span>
  );
}
