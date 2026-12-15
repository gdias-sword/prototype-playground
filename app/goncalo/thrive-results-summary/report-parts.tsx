'use client';

import therapist from '@/design/assets/specialists/julie-scott.webp';
import { Footer, Header } from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import { motion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE } from './parts';
import { TAKE } from './insights';

/** App chrome only. Each direction owns everything between header and footer. */
export function ReportChrome({
  children,
  label = 'See my plan',
  isFooterSolid,
  onPrevious,
  onContinue = () => {},
}: {
  children: ReactNode;
  label?: string;
  isFooterSolid?: boolean;
  onPrevious?: () => void;
  onContinue?: () => void;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-background-neutral-default relative isolate flex h-dvh flex-col overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_0%_110%,var(--color-red-300),transparent),radial-gradient(60%_70%_at_55%_120%,var(--color-lilac-200),transparent),radial-gradient(60%_70%_at_100%_105%,var(--color-blue-200),transparent)]"
        />
        <Header />
        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          {children}
        </main>
        <Footer
          label={label}
          isSolid={isFooterSolid}
          delay={0.6}
          onPrevious={onPrevious}
          onContinue={onContinue}
        />
      </div>
    </MotionConfig>
  );
}

export function Card({
  title,
  aside,
  children,
  className,
  order = 0,
}: {
  title?: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
  order?: number;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + order * 0.07, duration: 0.7, ease: EASE }}
      className={cn(
        'bg-background-neutral-default border-border-neutral-subtle flex min-w-0 flex-col gap-5 rounded-3xl border p-5 shadow-[0_2px_12px_rgba(31,34,44,0.04)]',
        className,
      )}
    >
      {title && (
        <header className="flex items-baseline justify-between gap-4">
          <h2 className="text-body-medium-strong">{title}</h2>
          {aside && (
            <span className="text-body-small-default text-foreground-neutral-faded text-right">
              {aside}
            </span>
          )}
        </header>
      )}
      {children}
    </motion.section>
  );
}

/** The orb callout from the care profile: what a chart means for this member. */
export function Insight({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('relative mt-auto pt-1.5 pl-1.5', className)}>
      <span
        aria-hidden
        className="absolute top-0 left-0 z-10 size-5 rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--color-white),var(--color-red-400)_45%,var(--color-blue-400))] shadow-sm"
      />
      <p className="text-body-medium-default to-background-brand-faded from-background-neutral-faded rounded-2xl bg-linear-to-r py-3 pr-4 pl-5">
        {children}
      </p>
    </div>
  );
}

export function Take({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-start gap-4', className)}>
      <img
        alt=""
        src={therapist.src}
        className="bg-background-brand-faded size-12 shrink-0 rounded-full object-cover"
      />
      <div className="flex flex-col gap-1">
        <h2 className="text-body-medium-strong">Our take</h2>
        <p className="text-body-large-default text-foreground-neutral-subtle">
          {TAKE}
        </p>
      </div>
    </div>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        'text-body-small-default text-foreground-neutral-faded',
        className,
      )}
    >
      Estimates are based on your answers and aren’t a guarantee. Your physical
      therapist will adjust your plan as you progress.
    </p>
  );
}
