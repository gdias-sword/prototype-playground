'use client';

// Converged direction, built from the Figma frame: one big number, one testimonial.
// The number counts up in grey-900, then the gradient fades in over it.

import { cn } from '@/design/utils';
import { animate, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Avatar, MEMBERS, ProofScreen, QuoteMark } from './parts';

const TARGET = 1_000_000;

// Copy from the Figma frame; the role is the member's condition there.
const MARCELO = { ...MEMBERS[0], role: 'Low back pain' };

function useCountUp() {
  const reduce = useReducedMotion();
  const [state, setState] = useState({ value: 0, done: false });

  useEffect(() => {
    if (reduce) return;
    const controls = animate(0, TARGET, {
      duration: 2.4,
      delay: 0.4,
      ease: [0.3, 0.5, 0.2, 1],
      onUpdate: (v) => setState((s) => ({ ...s, value: Math.round(v) })),
      onComplete: () => setState({ value: TARGET, done: true }),
    });
    return () => controls.stop();
  }, [reduce]);

  return reduce ? { value: TARGET, done: true } : state;
}

/** Foreground-default while counting; the gradient fades in once it lands. */
function BigNumber({ value, done }: { value: number; done: boolean }) {
  const text = `${value.toLocaleString('en-US')}+`;
  return (
    <span
      role="img"
      aria-label="1,000,000+"
      className="inline-grid font-serif text-[56px] leading-[64px] tracking-[-1.12px] tabular-nums sm:text-[72px] sm:leading-[80px] sm:tracking-[-1.44px] lg:text-[96px] lg:leading-[104px] lg:tracking-[-1.92px]"
    >
      <span
        aria-hidden
        className="text-foreground-neutral-default col-start-1 row-start-1"
      >
        {text}
      </span>
      <span
        aria-hidden
        className="col-start-1 row-start-1 bg-linear-[169deg] from-foreground-gradient-default-start via-foreground-gradient-default-center to-foreground-gradient-default-end bg-clip-text text-transparent transition-opacity duration-700 ease-out"
        style={{ opacity: done ? 1 : 0 }}
      >
        {text}
      </span>
    </span>
  );
}

export function VariantG() {
  const { value, done } = useCountUp();
  return (
    <ProofScreen>
      <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-center justify-center gap-10 px-6 pt-4 pb-40 text-center lg:pt-0 lg:pb-28">
        <div className="flex flex-col items-center gap-4">
          <BigNumber value={value} done={done} />
          <h1 className="font-serif text-[28px] leading-9 tracking-[-0.4px] sm:text-[32px] sm:leading-10 lg:text-[40px] lg:leading-[48px]">
            members are feeling better
          </h1>
        </div>
        <div className="flex w-full flex-col items-center gap-6">
          <p className="text-[16px] leading-[22px] tracking-[0.2px]">
            People just like you are getting back to the things they love
          </p>
          <figure
            className={cn(
              'border-border-neutral-subtle flex w-full max-w-[560px] flex-col gap-8 rounded-3xl border bg-white p-6 text-left',
            )}
          >
            <div className="flex flex-col gap-2">
              <QuoteMark />
              <blockquote className="text-[16px] leading-[22px] tracking-[0.2px]">
                {MARCELO.quote}
              </blockquote>
            </div>
            <figcaption className="flex items-center gap-3">
              <Avatar member={MARCELO} />
              <div className="flex flex-col gap-0.5">
                <span className="text-[16px] leading-[22px] font-semibold tracking-[0.2px]">
                  {MARCELO.name}
                </span>
                <span className="text-foreground-neutral-faded text-[14px] leading-5 tracking-[0.2px]">
                  {MARCELO.role}
                </span>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </ProofScreen>
  );
}
