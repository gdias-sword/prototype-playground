'use client';

// Simplified direction: one big number, one testimonial, no face collage.
// The number counts up in gray, then the gradient wipes across it on arrival.
//
// Variants:
// G — Centered stage: number is the hero, soft glow wakes up behind it, quote card rises in last
// H — Editorial split: number left, big serif pull-quote right, no card chrome
// I — Dark stage: number on a black panel, gradient pops hardest, quote card overlaps the panel edge
// J — Dot field: a field of dots fills with colour as the count climbs, quote sits unframed beneath

import { cn } from '@/design/utils';
import { animate, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { Avatar, MEMBERS, ProofScreen, QuoteCard, QuoteMark } from './parts';

const TARGET = 1_000_000;
const EASE = [0.2, 0.8, 0, 1] as const;

// Copy from the Figma frame; the role is the member's condition there.
const MARCELO = { ...MEMBERS[0], role: 'Low back pain' };
const SUBLINE = 'People just like you are getting back to the things they love';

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

/** Gray while counting; the gradient wipes in left to right once it lands. */
function BigNumber({
  value,
  done,
  className,
  pendingClassName = 'text-[#77777f]',
}: {
  value: number;
  done: boolean;
  className?: string;
  pendingClassName?: string;
}) {
  const text = `${value.toLocaleString('en-US')}+`;
  return (
    <span
      role="img"
      aria-label="1,000,000+"
      className={cn(
        'inline-grid font-serif leading-none tracking-[-0.02em] tabular-nums',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn('col-start-1 row-start-1 pb-[0.14em]', pendingClassName)}
      >
        {text}
      </span>
      <span
        aria-hidden
        className="from-foreground-gradient-default-start via-foreground-gradient-default-center to-foreground-gradient-default-end col-start-1 row-start-1 bg-linear-to-r bg-clip-text pb-[0.14em] text-transparent"
        style={{
          clipPath: done ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
          transition: 'clip-path 1000ms cubic-bezier(0.65, 0, 0.35, 1)',
        }}
      >
        {text}
      </span>
    </span>
  );
}

/** Fades and lifts in once the count has landed. */
function Reveal({
  show,
  delay = 0,
  className,
  children,
}: {
  show: boolean;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      className={className}
      initial={false}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.7, delay: show ? delay : 0, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Lede({ className }: { className?: string }) {
  return (
    <h1
      className={cn(
        'font-serif text-[28px] leading-[1.1] tracking-[-0.4px] lg:text-[48px]',
        className,
      )}
    >
      members are feeling better
    </h1>
  );
}

/* ------------------------------------------------------------------ */
/* G — Centered stage                                                  */
/* ------------------------------------------------------------------ */

export function VariantG() {
  const { value, done } = useCountUp();
  return (
    <ProofScreen>
      <div className="mx-auto flex w-full max-w-[640px] flex-1 flex-col items-center justify-center gap-8 px-6 pt-4 pb-40 text-center lg:gap-10 lg:pt-0 lg:pb-32">
        <div className="relative flex flex-col items-center gap-3 lg:gap-4">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[140%] w-[160%] -translate-x-1/2 -translate-y-[12%] blur-3xl"
            style={{
              background:
                'radial-gradient(closest-side, var(--color-background-gradient-default-center), transparent)',
            }}
            initial={false}
            animate={done ? { opacity: 0.9, scale: 1 } : { opacity: 0, scale: 0.7 }}
            transition={{ duration: 1.4, ease: EASE }}
          />
          <BigNumber
            value={value}
            done={done}
            className="text-[64px] sm:text-[88px] lg:text-[128px]"
          />
          <Lede />
        </div>
        <Reveal show={done} className="flex w-full flex-col items-center gap-8">
          <p className="text-[16px] leading-[22px] tracking-[0.2px]">
            {SUBLINE}
          </p>
          <QuoteCard
            member={MARCELO}
            className="w-full text-left shadow-[0_8px_32px_-12px_rgba(90,80,200,0.25)]"
          />
        </Reveal>
      </div>
    </ProofScreen>
  );
}

/* ------------------------------------------------------------------ */
/* H — Editorial split                                                 */
/* ------------------------------------------------------------------ */

export function VariantH() {
  const { value, done } = useCountUp();
  return (
    <ProofScreen>
      <div className="mx-auto flex w-full max-w-[1040px] flex-1 flex-col gap-10 px-6 pt-6 pb-40 lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:pt-0 lg:pb-32">
        <div className="flex flex-col gap-4">
          <BigNumber
            value={value}
            done={done}
            className="justify-items-start text-[56px] sm:text-[80px] lg:text-[104px]"
          />
          <Lede className="lg:text-[44px]" />
          <p className="mt-1 max-w-[380px] text-[16px] leading-[22px] tracking-[0.2px]">
            {SUBLINE}
          </p>
        </div>
        <Reveal
          show={done}
          className="relative flex flex-col gap-6 border-t border-[#e2e2e8] pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14"
        >
          <QuoteMark className="size-10" />
          <blockquote className="font-serif text-[22px] leading-[1.3] tracking-[-0.2px] lg:text-[28px]">
            {MARCELO.quote}
          </blockquote>
          <figcaption className="flex items-center gap-3">
            <Avatar member={MARCELO} />
            <div className="flex flex-col">
              <span className="text-[16px] leading-[22px] font-semibold">
                {MARCELO.name}
              </span>
              <span className="text-[14px] leading-5 text-[#6b6b6b]">
                {MARCELO.role}
              </span>
            </div>
          </figcaption>
        </Reveal>
      </div>
    </ProofScreen>
  );
}

/* ------------------------------------------------------------------ */
/* I — Dark stage                                                      */
/* ------------------------------------------------------------------ */

export function VariantI() {
  const { value, done } = useCountUp();
  return (
    <ProofScreen>
      <div className="mx-auto flex w-full max-w-[880px] flex-1 flex-col px-4 pt-2 pb-40 lg:justify-center lg:px-6 lg:pt-0 lg:pb-32">
        <div className="relative flex flex-col items-center gap-3 overflow-hidden rounded-[32px] bg-[#0d0d0d] px-6 pt-12 pb-28 text-center text-white lg:gap-4 lg:pt-16 lg:pb-32">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4"
            style={{
              background:
                'radial-gradient(ellipse 70% 100% at 50% 100%, color-mix(in oklab, var(--color-foreground-gradient-default-center) 45%, transparent), transparent)',
            }}
            initial={false}
            animate={{ opacity: done ? 1 : 0 }}
            transition={{ duration: 1.2, ease: EASE }}
          />
          <BigNumber
            value={value}
            done={done}
            pendingClassName="text-[#8a8a92]"
            className="relative text-[56px] sm:text-[80px] lg:text-[120px]"
          />
          <Lede className="relative text-white" />
          <p className="relative text-[16px] leading-[22px] tracking-[0.2px] text-white/70">
            {SUBLINE}
          </p>
        </div>
        <Reveal show={done} className="relative z-10 mx-auto -mt-20 w-full max-w-[560px] px-2 lg:px-0">
          <QuoteCard
            member={MARCELO}
            className="bg-white shadow-[0_16px_48px_-16px_rgba(0,0,0,0.35)]"
          />
        </Reveal>
      </div>
    </ProofScreen>
  );
}

/* ------------------------------------------------------------------ */
/* J — Dot field                                                       */
/* ------------------------------------------------------------------ */

const COLS = 30;
const ROWS = 8;
const DOTS = COLS * ROWS;

// 137 is coprime with 240, so this visits every dot once in a scattered order.
const ORDER = Array.from({ length: DOTS }, (_, i) => (i * 137) % DOTS);
const RANK = (() => {
  const rank = new Array<number>(DOTS);
  ORDER.forEach((dot, position) => {
    rank[dot] = position;
  });
  return rank;
})();

function dotColor(column: number) {
  const x = column / (COLS - 1);
  const s = 'var(--color-foreground-gradient-default-start)';
  const c = 'var(--color-foreground-gradient-default-center)';
  const e = 'var(--color-foreground-gradient-default-end)';
  return x < 0.5
    ? `color-mix(in oklab, ${s} ${Math.round((1 - x * 2) * 100)}%, ${c})`
    : `color-mix(in oklab, ${c} ${Math.round((1 - (x - 0.5) * 2) * 100)}%, ${e})`;
}

function DotField({ value, done }: { value: number; done: boolean }) {
  const lit = Math.floor((value / TARGET) * DOTS);
  return (
    <div
      aria-hidden
      className="grid w-full gap-[6px] lg:gap-2"
      style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: DOTS }, (_, i) => {
        const isLit = RANK[i] < lit;
        return (
          <span
            key={i}
            className="aspect-square rounded-full transition-[background-color,transform] duration-300"
            style={{
              backgroundColor: isLit ? dotColor(i % COLS) : '#dcdce2',
              transform: done ? 'scale(1)' : isLit ? 'scale(1)' : 'scale(0.75)',
            }}
          />
        );
      })}
    </div>
  );
}

export function VariantJ() {
  const { value, done } = useCountUp();
  return (
    <ProofScreen>
      <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col items-center justify-center gap-8 px-6 pt-4 pb-40 text-center lg:gap-10 lg:pt-0 lg:pb-32">
        <div className="flex w-full flex-col items-center gap-6 lg:gap-8">
          <div className="flex flex-col items-center gap-3">
            <BigNumber
              value={value}
              done={done}
              className="text-[56px] sm:text-[80px] lg:text-[104px]"
            />
            <Lede className="lg:text-[40px]" />
          </div>
          <DotField value={value} done={done} />
          <p className="text-[16px] leading-[22px] tracking-[0.2px]">
            {SUBLINE}
          </p>
        </div>
        <Reveal show={done} className="flex flex-col items-center gap-5">
          <blockquote className="font-serif text-[20px] leading-[1.35] tracking-[-0.2px] lg:text-[24px]">
            “{MARCELO.quote}”
          </blockquote>
          <figcaption className="flex items-center gap-3 text-left">
            <Avatar member={MARCELO} className="size-10" />
            <div className="flex flex-col">
              <span className="text-[16px] leading-[22px] font-semibold">
                {MARCELO.name}
              </span>
              <span className="text-[14px] leading-5 text-[#6b6b6b]">
                {MARCELO.role}
              </span>
            </div>
          </figcaption>
        </Reveal>
      </div>
    </ProofScreen>
  );
}
