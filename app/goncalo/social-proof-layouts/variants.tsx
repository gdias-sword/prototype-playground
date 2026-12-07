'use client';

import { cn } from '@/design/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  animate,
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import {
  Byline,
  Heading,
  HEADLINE,
  MEMBERS,
  Portrait,
  ProofScreen,
  QuoteCard,
  QuoteMark,
  Split,
  SUBLINE,
  type Member,
} from './parts';

const EASE = [0.2, 0.8, 0, 1] as const;

const fadeY = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25, ease: EASE },
};

function useRotate(length: number, ms: number, paused = false) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setIndex((v) => (v + 1) % length), ms);
    return () => clearTimeout(timer);
  }, [index, paused, length, ms]);
  return [index, setIndex] as const;
}

/** Heading + media + caption. Stacks on mobile, media spans both rows on desktop. */
function Trio({
  media,
  caption,
}: {
  media: ReactNode;
  caption: ReactNode;
}) {
  return (
    <div className="mx-auto grid w-full max-w-[960px] flex-1 grid-cols-1 content-start gap-8 px-6 pt-4 pb-40 lg:grid-cols-2 lg:content-center lg:gap-x-10 lg:gap-y-8 lg:pt-0 lg:pb-32">
      <Heading className="lg:col-start-1 lg:row-start-1 lg:self-end" />
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        {media}
      </div>
      <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
        {caption}
      </div>
    </div>
  );
}

function SwapCard({ member }: { member: Member }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={member.name} {...fadeY}>
        <QuoteCard member={member} className="min-h-[220px]" />
      </motion.div>
    </AnimatePresence>
  );
}

function TickerStyles() {
  return (
    <style>{`
      @keyframes sp-up { to { transform: translateY(calc(-50% - 8px)); } }
      @keyframes sp-down { from { transform: translateY(calc(-50% - 8px)); } to { transform: translateY(0); } }
      @keyframes sp-left { to { transform: translateX(calc(-50% - 8px)); } }
      @keyframes sp-story { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      @media (prefers-reduced-motion: reduce) {
        .sp-anim { animation: none !important; }
      }
    `}</style>
  );
}

/* ------------------------------------------------------------------ */
/* A — Ticker (the current design, rebuilt)                            */
/* ------------------------------------------------------------------ */

const COLUMNS = [
  [0, 1, 2, 3, 4],
  [2, 3, 4, 0, 1],
  [4, 0, 1, 2, 3],
];

function VerticalColumn({
  order,
  reverse,
  duration,
  offset,
}: {
  order: number[];
  reverse?: boolean;
  duration: number;
  offset: string;
}) {
  const items = [...order, ...order];
  return (
    <div
      className="sp-anim flex flex-col gap-4"
      style={{
        animation: `${reverse ? 'sp-down' : 'sp-up'} ${duration}s linear infinite`,
        animationDelay: offset,
      }}
    >
      {items.map((index, key) => (
        <div
          key={key}
          className="aspect-[143/178] w-full shrink-0 overflow-hidden rounded-2xl bg-[#e8e8e8]"
        >
          <Portrait member={MEMBERS[index]} />
        </div>
      ))}
    </div>
  );
}

export function VariantA() {
  const items = [...MEMBERS, ...MEMBERS];
  return (
    <ProofScreen>
      <TickerStyles />
      <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col gap-8 pt-4 pb-40 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-6 lg:pt-0 lg:pb-32">
        {/* Mobile: one horizontal row above the copy */}
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] lg:hidden">
          <div
            className="sp-anim flex w-max gap-4"
            style={{ animation: 'sp-left 28s linear infinite' }}
          >
            {items.map((member, key) => (
              <div
                key={key}
                className="h-[120px] w-24 shrink-0 overflow-hidden rounded-2xl bg-[#e8e8e8]"
              >
                <Portrait member={member} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-8 px-6 lg:px-0">
          <Heading />
          <QuoteCard member={MEMBERS[0]} />
        </div>
        <div
          aria-hidden
          className="hidden h-[512px] grid-cols-3 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] lg:grid"
        >
          <VerticalColumn order={COLUMNS[0]} duration={44} offset="-6s" />
          <VerticalColumn order={COLUMNS[1]} duration={52} offset="-20s" reverse />
          <VerticalColumn order={COLUMNS[2]} duration={48} offset="-34s" />
        </div>
      </div>
    </ProofScreen>
  );
}

/* ------------------------------------------------------------------ */
/* B — Photo is the speaker                                            */
/* ------------------------------------------------------------------ */

export function VariantB() {
  const [index, setIndex] = useState(0);
  const member = MEMBERS[index];
  return (
    <ProofScreen>
      <Trio
        media={
          <div className="relative h-[320px] overflow-hidden rounded-3xl bg-[#e8e8e8] lg:h-[560px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={member.name}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <Portrait member={member} />
              </motion.div>
            </AnimatePresence>
          </div>
        }
        caption={
          <div className="flex flex-col gap-5">
            <SwapCard member={member} />
            <div className="flex gap-3" role="group" aria-label="Choose a member">
              {MEMBERS.map((item, key) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Show ${item.name}`}
                  aria-pressed={key === index}
                  onClick={() => setIndex(key)}
                  className={cn(
                    'size-14 cursor-pointer overflow-hidden rounded-2xl transition-[opacity,box-shadow] duration-200',
                    key === index
                      ? 'opacity-100 ring-[3px] ring-[#4a89e8] ring-offset-2'
                      : 'opacity-60 hover:opacity-100',
                  )}
                >
                  <Portrait member={item} />
                </button>
              ))}
            </div>
          </div>
        }
      />
    </ProofScreen>
  );
}

/* ------------------------------------------------------------------ */
/* C — Quote deck                                                      */
/* ------------------------------------------------------------------ */

export function VariantC() {
  const [order, setOrder] = useState(() => MEMBERS.map((_, key) => key));
  const top = order[0];

  function next() {
    setOrder(([first, ...rest]) => [...rest, first]);
  }
  function previous() {
    setOrder((current) => [current[current.length - 1], ...current.slice(0, -1)]);
  }

  return (
    <ProofScreen>
      <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-center gap-8 px-6 pt-4 pb-40 lg:justify-center lg:gap-10 lg:pt-0 lg:pb-32">
        <Heading align="center" />
        <div className="relative h-[430px] w-full max-w-[340px] lg:h-[400px] lg:max-w-[560px]">
          {MEMBERS.map((member, key) => {
            const position = order.indexOf(key);
            const isTop = position === 0;
            return (
              <motion.figure
                key={member.name}
                className={cn(
                  'absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-[#d6d6dc] bg-white shadow-[0_12px_32px_rgba(13,13,13,0.08)] lg:flex-row',
                  isTop && 'cursor-grab active:cursor-grabbing',
                )}
                style={{ zIndex: MEMBERS.length - position }}
                animate={{
                  x: 0,
                  y: Math.min(position, 3) * 26,
                  scale: 1 - Math.min(position, 3) * 0.05,
                  opacity: position > 2 ? 0 : 1,
                  rotate: isTop ? 0 : (position % 2 ? 1 : -1) * 1.5,
                }}
                transition={{ duration: 0.4, ease: EASE }}
                drag={isTop ? 'x' : false}
                dragSnapToOrigin
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 90) {
                    if (info.offset.x < 0) next();
                    else previous();
                  }
                }}
              >
                <div className="h-[200px] shrink-0 lg:h-auto lg:w-[220px]">
                  <Portrait member={member} />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-5 lg:p-6">
                  <div className="flex flex-col gap-2">
                    <QuoteMark className="size-7" />
                    <blockquote className="text-[15px] leading-[22px] tracking-[0.2px]">
                      {member.quote}
                    </blockquote>
                  </div>
                  <figcaption className="text-[14px] leading-5">
                    <span className="font-semibold">{member.name}</span>
                    <span className="text-[#6b6b6b]"> · {member.role}</span>
                  </figcaption>
                </div>
              </motion.figure>
            );
          })}
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Previous story"
            onClick={previous}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/80 ring-1 ring-[#d6d6dc] hover:bg-white"
          >
            <ChevronLeft className="size-5" strokeWidth={1.75} />
          </button>
          <div className="flex gap-2" aria-hidden>
            {MEMBERS.map((member, key) => (
              <span
                key={member.name}
                className={cn(
                  'h-2 rounded-full transition-all duration-300',
                  key === top ? 'w-6 bg-[#4a89e8]' : 'w-2 bg-[#c2c2c2]',
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next story"
            onClick={next}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/80 ring-1 ring-[#d6d6dc] hover:bg-white"
          >
            <ChevronRight className="size-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </ProofScreen>
  );
}

/* ------------------------------------------------------------------ */
/* D — Centered strip with a rotating quote                            */
/* ------------------------------------------------------------------ */

export function VariantD() {
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useRotate(MEMBERS.length, 6000, paused);
  const member = MEMBERS[index];
  const items = [...MEMBERS, ...MEMBERS];

  return (
    <ProofScreen>
      <TickerStyles />
      <div className="flex flex-1 flex-col items-center gap-8 pt-4 pb-40 lg:justify-center lg:gap-10 lg:pt-0 lg:pb-32">
        <div
          aria-hidden
          className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <div
            className="sp-anim flex w-max gap-4"
            style={{ animation: 'sp-left 40s linear infinite' }}
          >
            {items.map((item, key) => (
              <div
                key={key}
                className={cn(
                  'h-[120px] w-24 shrink-0 overflow-hidden rounded-2xl bg-[#e8e8e8] lg:h-[200px] lg:w-40',
                  key % 2 && 'lg:mt-6',
                )}
              >
                <Portrait member={item} />
              </div>
            ))}
          </div>
        </div>
        <div className="px-6">
          <Heading align="center" />
        </div>
        <div
          className="flex w-full max-w-[600px] flex-col items-center gap-4 px-6"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={member.name} {...fadeY} className="w-full">
              <QuoteCard member={member} className="min-h-[200px]" />
            </motion.div>
          </AnimatePresence>
          <div className="flex gap-2" role="group" aria-label="Choose a quote">
            {MEMBERS.map((item, key) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Show ${item.name}`}
                aria-pressed={key === index}
                onClick={() => setIndex(key)}
                className="flex size-4 cursor-pointer items-center justify-center"
              >
                <span
                  className={cn(
                    'h-2 rounded-full transition-all duration-300',
                    key === index ? 'w-6 bg-[#4a89e8]' : 'w-2 bg-[#c2c2c2]',
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </ProofScreen>
  );
}

/* ------------------------------------------------------------------ */
/* E — Bento, tap a face to feature it                                 */
/* ------------------------------------------------------------------ */

export function VariantE() {
  const [order, setOrder] = useState(() => MEMBERS.map((_, key) => key));
  const hero = MEMBERS[order[0]];

  function feature(key: number) {
    setOrder((current) => [key, ...current.filter((item) => item !== key)]);
  }

  return (
    <ProofScreen>
      <Trio
        media={
          <div className="mx-auto grid aspect-square w-full max-w-[460px] grid-cols-3 grid-rows-3 gap-3">
            {order.map((key, position) => {
              const member = MEMBERS[key];
              const isHero = position === 0;
              return (
                <motion.button
                  key={member.name}
                  layout
                  type="button"
                  aria-label={isHero ? `${member.name}, featured` : `Feature ${member.name}`}
                  aria-pressed={isHero}
                  onClick={() => feature(key)}
                  transition={{ duration: 0.5, ease: EASE }}
                  className={cn(
                    'relative cursor-pointer overflow-hidden rounded-2xl bg-[#e8e8e8]',
                    isHero ? 'col-span-2 row-span-2 cursor-default' : 'hover:opacity-90',
                  )}
                >
                  <Portrait member={member} />
                  {isHero && (
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[13px] leading-4 font-semibold">
                      {member.name}
                    </span>
                  )}
                </motion.button>
              );
            })}
            <motion.div
              layout
              className="from-background-gradient-default-end via-background-gradient-default-center to-background-gradient-default-start flex flex-col items-center justify-center rounded-2xl bg-linear-to-br"
            >
              <span className="font-serif text-[28px] leading-8 tracking-[-0.4px]">
                1M+
              </span>
              <span className="text-[12px] leading-4">members</span>
            </motion.div>
          </div>
        }
        caption={<SwapCard member={hero} />}
      />
    </ProofScreen>
  );
}

/* ------------------------------------------------------------------ */
/* F — Stories                                                         */
/* ------------------------------------------------------------------ */

export function VariantF() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const member = MEMBERS[index];
  const count = MEMBERS.length;

  const go = (step: number) => setIndex((v) => (v + step + count) % count);

  return (
    <ProofScreen>
      <TickerStyles />
      <Split
        start={<Heading />}
        end={
          <div
            className="relative mx-auto h-[480px] w-full max-w-[460px] overflow-hidden rounded-3xl bg-[#1d1d1d] lg:h-[560px]"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={member.name}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Portrait member={member} />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/80 to-transparent"
            />
            <div className="absolute inset-x-4 top-4 flex gap-1.5" aria-hidden>
              {MEMBERS.map((item, key) => (
                <span
                  key={item.name}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/35"
                >
                  <span
                    key={key === index ? `active-${index}` : key}
                    onAnimationEnd={key === index ? () => go(1) : undefined}
                    className={cn(
                      'sp-anim block h-full origin-left bg-white',
                      key < index ? 'scale-x-100' : 'scale-x-0',
                    )}
                    style={
                      key === index
                        ? {
                            animation: 'sp-story 6s linear forwards',
                            animationPlayState: paused ? 'paused' : 'running',
                          }
                        : undefined
                    }
                  />
                </span>
              ))}
            </div>
            <button
              type="button"
              aria-label="Previous story"
              onClick={() => go(-1)}
              className="absolute inset-y-0 left-0 w-1/3 cursor-pointer"
            />
            <button
              type="button"
              aria-label="Next story"
              onClick={() => go(1)}
              className="absolute inset-y-0 right-0 w-2/3 cursor-pointer"
            />
            <div className="pointer-events-none absolute inset-x-6 bottom-6 flex flex-col gap-4 text-white">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={member.name}
                  {...fadeY}
                  className="flex flex-col gap-4"
                >
                  <blockquote className="text-[17px] leading-6 tracking-[0.2px]">
                    {member.quote}
                  </blockquote>
                  <Byline member={member} inverse />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        }
      />
    </ProofScreen>
  );
}

/* ------------------------------------------------------------------ */
/* G — The number, then the faces                                      */
/* ------------------------------------------------------------------ */

function CountUp() {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? 1_000_000 : 0);

  useEffect(() => {
    if (reduce) return;
    const controls = animate(0, 1_000_000, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [reduce]);

  return (
    <span
      aria-label="1M+"
      className="from-foreground-gradient-default-start via-foreground-gradient-default-center to-foreground-gradient-default-end bg-linear-to-br bg-clip-text font-serif text-[64px] leading-none tracking-[-1px] text-transparent tabular-nums lg:text-[96px]"
    >
      {value.toLocaleString('en-US')}+
    </span>
  );
}

export function VariantG() {
  const [selected, setSelected] = useState<number | null>(null);
  const [auto, setAuto] = useRotate(MEMBERS.length, 7000, selected !== null);
  const index = selected ?? auto;
  const member = MEMBERS[index];

  return (
    <ProofScreen>
      <div className="mx-auto flex w-full max-w-[720px] flex-1 flex-col items-center gap-8 px-6 pt-6 pb-40 text-center lg:justify-center lg:gap-10 lg:pt-0 lg:pb-32">
        <div className="flex flex-col items-center gap-3">
          <CountUp />
          <h1 className="font-serif text-[28px] leading-9 tracking-[-0.4px] lg:text-[36px] lg:leading-10">
            members are feeling better
          </h1>
          <p className="sr-only">{HEADLINE}</p>
          <p className="text-[16px] leading-[22px] tracking-[0.2px]">{SUBLINE}</p>
        </div>
        <div className="flex items-center justify-center" role="group" aria-label="Choose a member">
          {MEMBERS.map((item, key) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show ${item.name}`}
              aria-pressed={key === index}
              onClick={() => {
                setSelected(key);
                setAuto(key);
              }}
              className={cn(
                'relative -ml-3 size-14 cursor-pointer overflow-hidden rounded-full ring-2 ring-white transition-transform duration-300 first:ml-0 lg:size-16',
                key === index ? 'z-10 scale-125' : 'hover:scale-110',
              )}
            >
              <Portrait member={item} />
            </button>
          ))}
        </div>
        <div className="flex min-h-[200px] w-full flex-col items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={member.name}
              {...fadeY}
              className="flex flex-col items-center gap-5"
            >
              <blockquote className="font-serif text-[22px] leading-[1.3] tracking-[-0.2px] lg:text-[28px]">
                “{member.quote}”
              </blockquote>
              <p className="text-[14px] leading-5">
                <span className="font-semibold">{member.name}</span>
                <span className="text-[#6b6b6b]"> · {member.role}</span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </ProofScreen>
  );
}
