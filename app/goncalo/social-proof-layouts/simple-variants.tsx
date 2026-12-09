'use client';

// Converged direction, built from the Figma frame: one big number, one testimonial.
// The number counts up in grey-900, then the gradient fades in over it.

import { cn } from '@/design/utils';
import { animate, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Avatar, MEMBERS, ProofScreen, QuoteMark } from './parts';

const START = 100_000;
const TARGET = 1_000_000;
const EASE = [0.16, 1, 0.3, 1] as const;

// Copy from the Figma frame; the role is the member's condition there.
const MARCELO = { ...MEMBERS[0], role: 'Low back pain' };

// Starts at six digits so the number is already wide from the first frame;
// only the leading "1," opens up at the end. It counts from the first frame and
// stays hidden until the first tick, so a static value is never visible.
function useCountUp() {
  const reduce = useReducedMotion();
  const [state, setState] = useState({ value: START, done: false, started: false });

  useEffect(() => {
    if (reduce) return;
    const controls = animate(START, TARGET, {
      duration: 2.2,
      ease: EASE,
      onUpdate: (v) =>
        setState((s) => ({ ...s, value: Math.round(v), started: true })),
      onComplete: () => setState({ value: TARGET, done: true, started: true }),
    });
    return () => controls.stop();
  }, [reduce]);

  return reduce ? { value: TARGET, done: true, started: true } : state;
}

/** Fixed-width digit cells so nothing jitters while the value changes. */
function Digits({ text }: { text: string }) {
  return text.split('').map((char, key) =>
    /\d/.test(char) ? (
      <span key={key} className="inline-block w-[0.58em] text-center">
        {char}
      </span>
    ) : (
      char
    ),
  );
}

function NumberText({ value, done }: { value: number; done: boolean }) {
  const body = done ? '000,000' : Math.min(value, 999_999).toLocaleString('en-US');
  return (
    <>
      <motion.span
        initial={false}
        animate={{ width: done ? 'auto' : 0, opacity: done ? 1 : 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-bottom whitespace-nowrap"
      >
        <Digits text="1," />
      </motion.span>
      <Digits text={body} />+
    </>
  );
}

/** Foreground-default while counting; the gradient fades in once it lands. */
function BigNumber({
  value,
  done,
  started,
}: {
  value: number;
  done: boolean;
  started: boolean;
}) {
  return (
    <span
      role="img"
      aria-label="1,000,000+"
      style={{ opacity: started ? 1 : 0 }}
      className="inline-grid justify-items-center font-serif transition-opacity duration-500 ease-out text-[56px] leading-[64px] tracking-[-1.12px] whitespace-nowrap sm:text-[72px] sm:leading-[80px] sm:tracking-[-1.44px] lg:text-[96px] lg:leading-[104px] lg:tracking-[-1.92px]"
    >
      <span
        aria-hidden
        className="text-foreground-neutral-default col-start-1 row-start-1"
      >
        <NumberText value={value} done={done} />
      </span>
      <span
        aria-hidden
        className="col-start-1 row-start-1 bg-linear-[169deg] from-foreground-gradient-default-start via-foreground-gradient-default-center to-foreground-gradient-default-end bg-clip-text text-transparent transition-opacity duration-1000 ease-out"
        style={{ opacity: done ? 1 : 0 }}
      >
        <NumberText value={value} done={done} />
      </span>
    </span>
  );
}

export function VariantG() {
  const { value, done, started } = useCountUp();
  return (
    <ProofScreen>
      <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-center justify-center gap-10 px-6 pt-4 pb-40 text-center lg:pt-0 lg:pb-28">
        <div className="flex flex-col items-center gap-4">
          <BigNumber value={value} done={done} started={started} />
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
