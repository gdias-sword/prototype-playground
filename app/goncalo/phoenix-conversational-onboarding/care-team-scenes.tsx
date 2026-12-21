'use client';

import { cn } from '@/design/utils';
import { AnimatePresence, easeOut, motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import arrowRight from './assets/ic-arrow-narrow-right.svg';
import notifyLauren from './assets/notify-lauren.webp';
import phoneChrome from './assets/phone-chrome.svg';
import pt1 from './assets/pts/pt-1.webp';
import pt2 from './assets/pts/pt-2.webp';
import pt3 from './assets/pts/pt-3.webp';
import pt4 from './assets/pts/pt-4.webp';
import pt5 from './assets/pts/pt-5.webp';
import pt6 from './assets/pts/pt-6.webp';
import pt7 from './assets/pts/pt-7.webp';
import pt8 from './assets/pts/pt-8.webp';
import sessionCard from './assets/session-card.webp';
import swordMark from './assets/sword-mark.svg';
import { HomeIndicator, StatusBar } from './device-frame';
import { PrimaryAction } from './extended-scenes';
import { LaurenPortrait } from './lauren-portrait';
import { PhoenixOrb } from './phoenix-orb';
import { ptQuoteStrokes, ptQuoteViewBox } from './pt-quote-paths';
import {
  CHAT_INTRO_BUBBLES,
  CHAT_INTRO_HINT,
  CHAT_INTRO_TITLE,
  NOTIFY_BODY,
  NOTIFY_PREVIEW,
  NOTIFY_SKIP,
  NOTIFY_TITLE,
  NOTIFY_YES,
  PT,
  PT_MEET_QUOTE,
  PT_REVEAL_LINES,
  chatTransitionLine,
} from './script';

function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

const RING = [
  { src: pt1, hero: true },
  { src: pt3, hero: false },
  { src: pt7, hero: false },
  { src: pt4, hero: false },
  { src: pt8, hero: false },
  { src: pt6, hero: false },
  { src: pt5, hero: false },
  { src: pt2, hero: false },
] as const;

const ORBIT_RADIUS = 200;
const SPIN_DEG_PER_MS = 0.05;
const SEARCH_BEAT_MS = 2000;
const RELEASE_MS = 1560;

// Release: spin speed never changes. Lauren peels off to the portrait
// while the rest of the ring keeps turning and fades.
const SEARCH_PULSE_MS = 2000;
const SEARCH_PULSE_FLOOR = 0.5;

const MEET_WORDS = [
  [
    { text: 'Meet', accent: false },
    { text: 'Lauren', accent: true },
    { text: ', your', accent: false },
  ],
  [
    { text: 'Physical', accent: false },
    { text: 'Therapist', accent: false },
  ],
] as const;

export function OsPermissionDialog({
  title,
  body,
  onAllow,
  onDeny,
}: {
  title: string;
  body: string;
  onAllow: () => void;
  onDeny: () => void;
}) {
  return (
    <div className="bg-background-overlay-default/35 absolute inset-0 z-50 flex items-center justify-center px-8">
      <div className="bg-background-neutral-subtle/95 w-full max-w-67.5 rounded-xl px-4 pt-4 pb-3 text-center shadow-[0_16px_40px_color-mix(in_oklab,var(--color-background-overlay-default)_18%,transparent)] backdrop-blur-xl">
        <p className="text-body-large-strong text-foreground-neutral-default">
          {title}
        </p>
        <p className="text-body-medium-default text-foreground-neutral-default/80 mt-1">
          {body}
        </p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onDeny}
            className="bg-background-neutral-subtle text-body-large-default text-foreground-neutral-default h-11 flex-1 cursor-pointer rounded-full"
          >
            Don&apos;t allow
          </button>
          <button
            type="button"
            onClick={onAllow}
            className="text-body-large-strong text-foreground-neutral-inverse h-11 flex-1 cursor-pointer rounded-full bg-[#007aff]"
          >
            Allow
          </button>
        </div>
      </div>
    </div>
  );
}

export function IosCameraSettings({
  enabled,
  onEnabledChange,
  onBack,
}: {
  enabled: boolean;
  onEnabledChange: (enabled: boolean) => void;
  onBack: () => void;
}) {
  return (
    <motion.div
      className="bg-background-neutral-subtle text-foreground-neutral-default absolute inset-0 z-50 flex flex-col"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      transition={{ duration: 0.42, ease: easeOut }}
    >
      <StatusBar />
      <div className="relative flex h-11 items-center px-2">
        <button
          type="button"
          onClick={onBack}
          className="text-body-large-default relative z-10 flex cursor-pointer items-center text-[#007aff]"
        >
          <ChevronLeft className="-mr-0.5 size-6" strokeWidth={2.25} />
          Sword
        </button>
        <p className="text-body-large-strong pointer-events-none absolute inset-x-0 text-center">
          Sword Health
        </p>
      </div>
      <p className="text-body-medium-default text-foreground-neutral-default/45 px-8 pt-6 pb-2">
        Allow Sword Health to Access
      </p>
      <div className="bg-background-neutral-default mx-4 overflow-hidden rounded-lg">
        <div className="flex h-11 items-center justify-between px-4">
          <span className="text-body-large-default">Camera</span>
          <IosSwitch
            checked={enabled}
            label="Camera"
            onChange={onEnabledChange}
          />
        </div>
      </div>
      <p className="text-body-medium-default text-foreground-neutral-default/45 px-8 pt-2">
        Phoenix uses the camera to guide each movement. Video is never recorded
        or stored.
      </p>
      <HomeIndicator />
    </motion.div>
  );
}

function IosSwitch({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-7.75 w-12.75 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-out',
        checked ? 'bg-[#34c759]' : 'bg-background-neutral-subtle',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'bg-background-neutral-default shadow-small absolute top-0.5 left-0.5 size-6.75 rounded-full transition-transform duration-200 ease-out',
          checked && 'translate-x-5',
        )}
      />
    </button>
  );
}

const PAIR_GAP_PX = 4;

export function PairSlot({
  pose,
  size,
}: {
  pose: 'intro' | 'handoff' | 'header';
  size: number;
}) {
  return (
    <div
      data-care-pair={pose}
      aria-hidden
      className="invisible shrink-0"
      style={{ width: size * 1.75, height: size }}
    />
  );
}

const PAIR_RENDER = 96;

export function CarePairFlight({
  pose,
  instant,
  stageRef,
}: {
  pose: 'intro' | 'handoff' | 'header' | null;
  instant: boolean;
  stageRef: RefObject<HTMLDivElement | null>;
}) {
  const [placed, setPlaced] = useState<{
    x: number;
    y: number;
    scale: number;
  } | null>(null);
  const [animate, setAnimate] = useState(false);
  const placedRef = useRef(placed);
  placedRef.current = placed;

  useLayoutEffect(() => {
    if (!pose) {
      setPlaced(null);
      setAnimate(false);
      return;
    }

    let frame = 0;
    let cancelled = false;

    const measure = () => {
      const stage = stageRef.current;
      if (!stage) return null;
      const node = stage.querySelector<HTMLElement>(
        `[data-care-pair="${pose}"]`,
      );
      if (!node || node.offsetWidth === 0) return null;
      const stageRect = stage.getBoundingClientRect();
      const nodeRect = node.getBoundingClientRect();
      const scale =
        stage.offsetWidth > 0 ? stageRect.width / stage.offsetWidth : 1;
      const width = nodeRect.width / scale;
      return {
        x: (nodeRect.left - stageRect.left) / scale,
        y: (nodeRect.top - stageRect.top) / scale,
        scale: width / (PAIR_RENDER * 1.75),
      };
    };

    const apply = () => {
      const next = measure();
      if (!next || cancelled) return false;
      const reduce = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      const canAnimate = Boolean(placedRef.current) && !instant && !reduce;
      if (!canAnimate) {
        setAnimate(false);
        setPlaced(next);
        return true;
      }
      setAnimate(true);
      frame = window.requestAnimationFrame(() => {
        if (!cancelled) setPlaced(next);
      });
      return true;
    };

    if (!apply()) {
      frame = window.requestAnimationFrame(() => {
        apply();
      });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [pose, instant, stageRef]);

  if (!pose || !placed) return null;

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute top-0 left-0 z-30 origin-top-left',
        animate
          ? 'transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
          : instant
            ? undefined
            : 'care-pair-arrive',
      )}
      style={{
        transform: `translate3d(${placed.x}px, ${placed.y}px, 0) scale(${placed.scale})`,
      }}
    >
      <DualAvatar size={PAIR_RENDER} />
    </div>
  );
}

function DualAvatar({ size = 80 }: { size?: number }) {
  const overlap = size * 0.25;
  const cutoutRadius = size / 2 + PAIR_GAP_PX;
  const cutoutMask = `radial-gradient(circle ${cutoutRadius}px at calc(100% + ${size / 2 - overlap}px) 50%, transparent ${cutoutRadius}px, #000 ${cutoutRadius + 1}px)`;

  return (
    <div
      className="relative"
      style={{ width: size + size * 0.75, height: size }}
    >
      <div
        className="absolute top-0 left-0 overflow-hidden rounded-full"
        style={{
          width: size,
          height: size,
          WebkitMaskImage: cutoutMask,
          maskImage: cutoutMask,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
        }}
      >
        <PhoenixOrb mood="breath" className="size-full" />
      </div>
      <div
        className="bg-background-neutral-subtle absolute top-0 overflow-hidden rounded-full"
        style={{ left: size * 0.75, width: size, height: size }}
      >
        <LaurenPortrait decorative />
      </div>
    </div>
  );
}

type OrbitPose = {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  z: number;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

function easeOutExpo(t: number) {
  return t >= 1 ? 1 : 1 - 2 ** (-10 * t);
}

function smoothstep(t: number) {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

function orbitPose(index: number, angle: number): OrbitPose {
  const theta = ((index / RING.length) * 360 + angle) * (Math.PI / 180);
  const front = (Math.sin(theta) + 1) / 2;
  return {
    x: Math.cos(theta) * ORBIT_RADIUS,
    y: Math.sin(theta) * ORBIT_RADIUS,
    scale: 0.88 + front * 0.14,
    opacity: 0.22 + front * 0.78,
    z: Math.round(front * 6),
  };
}

function searchOpacity(index: number, now: number) {
  const turn = now / SEARCH_PULSE_MS - index / RING.length;
  const wave = (Math.sin(turn * Math.PI * 2) + 1) / 2;
  const peak = wave ** 4;
  return SEARCH_PULSE_FLOOR + (1 - SEARCH_PULSE_FLOOR) * peak;
}

function revealOpacity(
  index: number,
  now: number,
  hero: boolean,
  heroBoost: number,
) {
  const pulsed = searchOpacity(index, now);
  if (hero) return Math.min(1, pulsed + heroBoost * (1 - pulsed));
  return lerp(pulsed, SEARCH_PULSE_FLOOR, heroBoost);
}

function applyPose(
  el: HTMLDivElement,
  x: number,
  y: number,
  scale: number,
  opacity: number,
  z: number,
  ring: number,
) {
  el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  el.style.opacity = String(opacity);
  el.style.zIndex = String(z);
  el.style.setProperty('--pt-ring', String(ring));
}

const AVATAR_PX = 80;
const INTRO_RING_PX = 280;
const INTRO_IN_MS = 700;
const INTRO_OUT_MS = 420;
const ORBIT_ENTRY_STAGGER_MS = 160;
const ORBIT_ENTRY_DURATION_MS = 1600;
const ORBIT_ENTRY_START_SCALE = 0.4;

function ringIntro(
  born: number,
  now: number,
  index: number,
  staggerMs: number,
  durationMs: number,
) {
  return easeOutExpo(
    clamp01((now - born - index * staggerMs) / Math.max(1, durationMs)),
  );
}

/** Scale the PT reveal orbit so its outer edge matches the 280px intro ring. */
export const PT_INTRO_ORBIT_FIT =
  INTRO_RING_PX / (2 * (ORBIT_RADIUS + (AVATAR_PX / 2) * 1.02));

function paintSpin(
  nodes: Array<HTMLDivElement | null>,
  angle: number,
  intro: number,
) {
  RING.forEach((_, index) => {
    const el = nodes[index];
    if (!el) return;
    const pose = orbitPose(index, angle);
    applyPose(
      el,
      pose.x,
      pose.y,
      pose.scale * (0.72 + 0.28 * intro),
      pose.opacity * intro,
      pose.z,
      0,
    );
  });
}

export function GuidePtOrbit({
  active,
  instant,
  onExit,
}: {
  active: boolean;
  instant: boolean;
  onExit?: () => void;
}) {
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const angleRef = useRef(0);
  const presenceRef = useRef(0);
  const onExitRef = useRef(onExit);
  onExitRef.current = onExit;
  const [shown, setShown] = useState(active);

  useEffect(() => {
    if (active) setShown(true);
  }, [active]);

  useLayoutEffect(() => {
    if (!shown) return;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const snap = instant || reduced;

    if (snap) {
      const presence = active ? 1 : 0;
      presenceRef.current = presence;
      paintSpin(nodeRefs.current, 0, presence);
      if (!active) {
        setShown(false);
        onExitRef.current?.();
      }
      return;
    }

    let frame = 0;
    let last = performance.now();
    let cancelled = false;
    const from = presenceRef.current;
    const to = active ? 1 : 0;
    const start = performance.now();
    const duration = to === 1 ? INTRO_IN_MS : INTRO_OUT_MS;

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(34, now - last);
      last = now;
      const t = easeOutExpo(clamp01((now - start) / duration));
      const presence = lerp(from, to, t);
      presenceRef.current = presence;
      angleRef.current += SPIN_DEG_PER_MS * dt;
      paintSpin(nodeRefs.current, angleRef.current, presence);
      if (t >= 1 && to === 0) {
        setShown(false);
        onExitRef.current?.();
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    paintSpin(nodeRefs.current, angleRef.current, from);
    frame = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [active, instant, shown]);

  if (!shown) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 size-0"
      style={{ transform: `scale(${PT_INTRO_ORBIT_FIT})` }}
    >
      {RING.map((avatar, index) => (
        <div
          key={assetSrc(avatar.src)}
          ref={(node) => {
            nodeRefs.current[index] = node;
          }}
          className="pt-orbit-avatar absolute top-0 left-0 size-0"
        >
          <div className="absolute top-0 left-0 size-20 -translate-x-1/2 -translate-y-1/2">
            <div className="relative size-full overflow-hidden rounded-full">
              <img
                alt=""
                src={assetSrc(avatar.src)}
                className="size-full object-cover"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function lineCopy(line: string) {
  if (line !== 'Finding your perfect match') return line;
  return (
    <>
      Finding your
      <br />
      perfect match
    </>
  );
}

function RevealLine({ text, instant }: { text: string; instant: boolean }) {
  const className =
    'text-title-large-subtle text-foreground-neutral-default origin-center font-sans';

  return (
    <div className="pt-cycle" aria-live="polite">
      {instant ? (
        <p className={className}>{lineCopy(text)}</p>
      ) : (
        <AnimatePresence mode="wait">
          <motion.p
            key={text}
            className={className}
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(2px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{
              opacity: 0,
              scale: 0.92,
              filter: 'blur(2px)',
              transition: { duration: 0.24, ease: easeOut },
            }}
            transition={{ duration: 0.24, ease: easeOut }}
          >
            {lineCopy(text)}
          </motion.p>
        </AnimatePresence>
      )}
    </div>
  );
}

function MeetTitle({ play }: { play: boolean }) {
  let delay = 0;
  return (
    <h1 className="text-title-large-subtle text-foreground-neutral-default mt-8 font-sans">
      {MEET_WORDS.map((line) => (
        <span key={line.map((word) => word.text).join('')} className="block">
          {line.map((word, index) => {
            const wordDelay = delay;
            delay += 55;
            return (
              <span
                key={word.text}
                className={
                  word.accent
                    ? 'pt-meet-word text-foreground-brand-default'
                    : 'pt-meet-word'
                }
                style={{
                  animationDelay: play ? `${wordDelay}ms` : undefined,
                  marginLeft:
                    index > 0 && !word.text.startsWith(',')
                      ? '0.28em'
                      : undefined,
                }}
                data-play={play ? '' : undefined}
              >
                {word.text}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

const QUOTE_START_MS = 780;
const QUOTE_WRITE_MS = 3400;

function HandwrittenQuote({ play }: { play: boolean }) {
  const totalLength = ptQuoteStrokes.reduce(
    (sum, stroke) => sum + stroke.length,
    0,
  );
  let elapsed = QUOTE_START_MS;

  return (
    <svg
      viewBox={ptQuoteViewBox}
      role="img"
      aria-label={PT_MEET_QUOTE}
      className="mt-8 w-[80%] overflow-visible"
    >
      {ptQuoteStrokes.map((stroke, index) => {
        const duration = (stroke.length / totalLength) * QUOTE_WRITE_MS;
        const delay = elapsed;
        elapsed += duration;
        return (
          <path
            key={index}
            d={stroke.d}
            pathLength={1}
            className={play ? 'pt-ink' : 'pt-ink pt-ink-still'}
            style={
              play
                ? {
                    animationDuration: `${duration}ms`,
                    animationDelay: `${delay}ms`,
                  }
                : undefined
            }
          />
        );
      })}
    </svg>
  );
}

function Portrait({ alt = '' }: { alt?: string }) {
  return (
    <img alt={alt} src={assetSrc(pt1)} className="size-full object-cover" />
  );
}

export function PtRevealScene({
  beat,
  fastDemo,
  onAdvance,
  onContinue,
}: {
  beat: 0 | 1 | 2;
  fastDemo: boolean;
  onAdvance: () => void;
  onContinue: () => void;
}) {
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;
  const sceneRef = useRef<HTMLDivElement>(null);
  const originRef = useRef<HTMLDivElement>(null);
  const padRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bornRef = useRef(0);
  const motionRef = useRef({
    mode: 'spin' as 'spin' | 'release' | 'done',
    angle: 0,
    release: null as null | { start: number; angle: number },
    target: { x: 0, y: -160 },
  });
  const copyShownRef = useRef(false);
  const searchLeftRef = useRef(false);
  const [live, setLive] = useState(beat < 2);
  const [showCopy, setShowCopy] = useState(false);
  const [searchLeaving, setSearchLeaving] = useState(false);
  const [searchGone, setSearchGone] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (beat < 2) {
      setLive(true);
      setSearchGone(false);
      setShowCopy(false);
      setSearchLeaving(false);
      copyShownRef.current = false;
      searchLeftRef.current = false;
    }
  }, [beat]);

  const instant = fastDemo || reduced || !live;
  const showOrbit = beat < 2 || (live && !instant);
  const revealCopy = beat === 2 && (instant || showCopy);

  useEffect(() => {
    if (beat === 2) return;
    const id = window.setTimeout(
      () => onAdvanceRef.current(),
      fastDemo ? 0 : SEARCH_BEAT_MS,
    );
    return () => window.clearTimeout(id);
  }, [beat, fastDemo]);

  useLayoutEffect(() => {
    if (!showOrbit) return;
    const motion = motionRef.current;
    const nodes = () => nodeRefs.current;

    const paintOrbit = (
      angle: number,
      now: number,
      heroBoost: number,
      settled: boolean,
      pulse: boolean,
    ) => {
      RING.forEach((avatar, index) => {
        const el = nodes()[index];
        if (!el) return;
        const pose = orbitPose(index, angle);
        const intro = settled
          ? 1
          : ringIntro(
              bornRef.current,
              now,
              index,
              ORBIT_ENTRY_STAGGER_MS,
              ORBIT_ENTRY_DURATION_MS,
            );
        const opacity = pulse
          ? revealOpacity(index, now, avatar.hero, heroBoost)
          : 1;
        applyPose(
          el,
          pose.x,
          pose.y,
          pose.scale *
            (ORBIT_ENTRY_START_SCALE + (1 - ORBIT_ENTRY_START_SCALE) * intro),
          opacity * intro,
          pose.z,
          0,
        );
      });
    };

    if (instant) {
      paintOrbit(0, 0, 0, true, false);
      return;
    }

    const readTarget = () => {
      const scene = sceneRef.current;
      const origin = originRef.current;
      const pad = padRef.current;
      if (!scene || !origin || !pad) return motion.target;
      const sceneBox = scene.getBoundingClientRect();
      const scale = scene.offsetWidth ? sceneBox.width / scene.offsetWidth : 1;
      const originBox = origin.getBoundingClientRect();
      const padBox = pad.getBoundingClientRect();
      return {
        x:
          (padBox.left +
            padBox.width / 2 -
            (originBox.left + originBox.width / 2)) /
          scale,
        y:
          (padBox.top +
            padBox.height / 2 -
            (originBox.top + originBox.height / 2)) /
          scale,
      };
    };

    const markSearchLeaving = () => {
      if (searchLeftRef.current) return;
      searchLeftRef.current = true;
      setSearchLeaving(true);
    };

    const markCopy = () => {
      if (copyShownRef.current) return;
      copyShownRef.current = true;
      setShowCopy(true);
    };

    const paintRelease = (now: number) => {
      const run = motion.release;
      if (!run) return false;

      const elapsed = now - run.start;
      const u = clamp01(elapsed / RELEASE_MS);
      const leave = smoothstep(u);
      const angle = run.angle + SPIN_DEG_PER_MS * elapsed;
      motion.angle = angle;

      RING.forEach((avatar, index) => {
        const el = nodes()[index];
        if (!el) return;
        const pose = orbitPose(index, angle);
        const pulsed = revealOpacity(index, now, avatar.hero, 0);
        if (avatar.hero) {
          applyPose(
            el,
            lerp(pose.x, motion.target.x, leave),
            lerp(pose.y, motion.target.y, leave),
            lerp(pose.scale, 1.5, leave),
            lerp(pulsed, 1, leave),
            20,
            0,
          );
          return;
        }
        applyPose(
          el,
          pose.x,
          pose.y,
          pose.scale * lerp(1, 0.94, leave),
          pulsed * (1 - leave),
          pose.z,
          0,
        );
      });

      if (u >= 0.12) markSearchLeaving();
      if (u >= 0.38) markCopy();
      if (u < 1) return false;
      motion.mode = 'done';
      return true;
    };

    if (bornRef.current === 0) {
      bornRef.current = performance.now();
      motion.angle = 0;
      motion.mode = 'spin';
      motion.release = null;
    }

    if (beat >= 2 && motion.mode === 'spin') {
      motion.target = readTarget();
      motion.mode = 'release';
      motion.release = {
        start: performance.now(),
        angle: motion.angle,
      };
    }

    if (beat < 2) {
      motion.mode = 'spin';
      motion.release = null;
    }

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(34, now - last);
      last = now;

      if (motion.mode === 'spin') {
        motion.angle += SPIN_DEG_PER_MS * dt;
        paintOrbit(motion.angle, now, 0, false, true);
      } else if (motion.mode === 'release') {
        if (paintRelease(now)) return;
      }

      if (motion.mode !== 'done') frame = window.requestAnimationFrame(tick);
    };

    if (motion.mode === 'release') paintRelease(performance.now());
    else paintOrbit(motion.angle, performance.now(), 0, beat >= 2, true);
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [beat, instant, showOrbit]);

  return (
    <div
      ref={sceneRef}
      className={
        instant
          ? 'pt-reveal-instant relative min-h-0 flex-1 overflow-hidden'
          : 'relative min-h-0 flex-1 overflow-hidden'
      }
    >
      <div ref={originRef} className="absolute top-1/2 left-1/2 size-0">
        {showOrbit
          ? RING.map((avatar, index) => (
              <div
                key={assetSrc(avatar.src)}
                ref={(node) => {
                  nodeRefs.current[index] = node;
                }}
                className="pt-orbit-avatar absolute top-0 left-0 size-0"
              >
                <div className="absolute top-0 left-0 size-20 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative size-full overflow-hidden rounded-full">
                    <img
                      alt=""
                      src={assetSrc(avatar.src)}
                      className="size-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))
          : null}
        {beat < 2 || (!instant && !searchGone) ? (
          <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div
              className={searchLeaving ? 'pt-search-out' : 'pt-search-in'}
              onAnimationEnd={(event) => {
                if (event.animationName === 'pt-search-out')
                  setSearchGone(true);
              }}
            >
              <div className="flex w-70 flex-col items-center gap-4 text-center">
                <div className="size-10">
                  <PhoenixOrb mood="search" className="size-full" />
                </div>
                <RevealLine
                  text={PT_REVEAL_LINES[beat === 2 ? 1 : beat]}
                  instant={instant}
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className="absolute inset-x-4 top-[18%] z-[2] flex flex-col items-center text-center">
        <div ref={padRef} className="size-30">
          {beat === 2 && !showOrbit ? (
            <div className="size-full overflow-hidden rounded-full">
              <Portrait alt={PT} />
            </div>
          ) : null}
        </div>
        {revealCopy ? (
          <>
            <MeetTitle play={!instant} />
            <p
              className={
                instant
                  ? 'text-body-large-default text-foreground-neutral-default mt-4'
                  : 'text-body-large-default text-foreground-neutral-default pt-meet-stat mt-4'
              }
            >
              Helped{' '}
              <span className="text-foreground-neutral-default font-medium">
                340 members
              </span>{' '}
              recover from pain
            </p>
            <HandwrittenQuote play={!instant} />
          </>
        ) : null}
      </div>

      {revealCopy ? (
        <div
          className={
            instant
              ? 'absolute inset-x-4 bottom-2 z-20'
              : 'pt-meet-cta absolute inset-x-4 bottom-2 z-20'
          }
        >
          <PrimaryAction onClick={onContinue}>Continue</PrimaryAction>
        </div>
      ) : null}
    </div>
  );
}

const CHAT_INTRO_STEPS = 4;
const CHAT_INTRO_FIRST_MS = 640;
const CHAT_INTRO_STEP_MS = 1700;
const CHAT_INTRO_COPY_STAGGER_MS = 180;
const CHAT_INTRO_COPY_REVEAL_MS = 720;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function IntroAvatar({ from }: { from: 'Phoenix' | 'Lauren' }) {
  if (from === 'Lauren') {
    return (
      <div className="size-9 shrink-0 overflow-hidden rounded-full">
        <LaurenPortrait decorative />
      </div>
    );
  }

  return (
    <div className="size-9 shrink-0">
      <PhoenixOrb mood="breath" className="size-full" />
    </div>
  );
}

function IntroBubble({
  from,
  text,
}: {
  from: 'member' | 'Phoenix' | 'Lauren';
  text: string;
}) {
  if (from === 'member') {
    return (
      <div className="chat-intro-bubble chat-intro-bubble-member flex justify-end">
        <p
          className="text-body-large-subtle text-foreground-neutral-default w-60 rounded-xl px-3 py-2 text-left"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(166, 201, 248, 0.6), rgba(166, 201, 248, 0.6)), linear-gradient(90deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9))',
          }}
        >
          {text}
        </p>
      </div>
    );
  }

  return (
    <div className="chat-intro-bubble chat-intro-bubble-care flex items-end gap-2">
      <IntroAvatar from={from} />
      <p className="bg-background-neutral-default text-body-large-subtle text-foreground-neutral-default shadow-medium w-60 rounded-xl px-3 py-2 text-left">
        {from === 'Phoenix' ? (
          <>
            Thanks for telling me. I&apos;m sharing this with{' '}
            <span className="text-foreground-brand-default font-semibold">
              {PT}
            </span>{' '}
            so she can review your session.
          </>
        ) : (
          text
        )}
      </p>
    </div>
  );
}

function SessionCardBubble() {
  return (
    <div className="chat-intro-bubble chat-intro-bubble-care flex items-end gap-2">
      <IntroAvatar from="Phoenix" />
      <div className="bg-background-neutral-default shadow-medium w-60 rounded-xl p-2">
        <p className="text-body-large-subtle text-foreground-neutral-strong px-1 text-left">
          Ready to start your next session?
        </p>
        <div className="relative mt-3 h-30 overflow-hidden rounded-lg">
          <img
            alt=""
            src={assetSrc(sessionCard)}
            className="size-full object-cover"
          />
          <div className="to-background-overlay-default/40 absolute inset-0 bg-gradient-to-b from-transparent" />
          <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-3">
            <span className="text-body-large-strong text-foreground-neutral-inverse">
              Start Session
            </span>
            <img alt="" src={assetSrc(arrowRight)} />
          </div>
        </div>
      </div>
    </div>
  );
}

const NOTIFY_HOME_APPS = [
  [92, 77],
  [156, 77],
  [220, 77],
  [92, 157],
  [156, 157],
  [220, 157],
  [92, 237],
  [156, 237],
] as const;

function NotifyHomeIllustration({ animate }: { animate: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const fit = () => {
      const { width, height } = frame.getBoundingClientRect();
      const next = Math.min(width / 360, height / 360);
      setScale(Number.isFinite(next) && next > 0 ? next : 1);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="absolute inset-0 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 size-90"
        style={{ transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        <div
          className="absolute inset-0"
          style={{
            maskImage:
              'linear-gradient(to bottom, #000 50.4808%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, #000 50.4808%, transparent 100%)',
          }}
        >
          <div className="border-border-neutral-strong absolute top-6 left-17 h-84 w-56 rounded-t-3xl border-[2.4px] opacity-20" />
          <div className="absolute top-8.5 left-41.5 h-1 w-7 rounded-full bg-[#ababab] opacity-20" />
          {NOTIFY_HOME_APPS.map(([left, top]) => (
            <div
              key={`${left}-${top}`}
              className="absolute size-12 rounded-2xl bg-[#ababab] opacity-20"
              style={{ left, top }}
            />
          ))}
          <div
            className={cn(
              'shadow-medium absolute top-59.25 left-55 size-12 overflow-hidden rounded-2xl border border-[rgba(153,153,153,0.2)]',
              animate && 'notify-home-logo',
            )}
            style={{
              backgroundImage:
                'linear-gradient(0deg, rgba(255,255,255,0) 51.923%, #fff 100%), linear-gradient(90deg, #f7f4f2, #f7f4f2)',
            }}
          >
            <div className="absolute inset-[calc(18.75%-0.63px)] overflow-hidden">
              <div className="absolute inset-y-0 right-[21.87%] left-[21.88%]">
                <img
                  alt=""
                  src={assetSrc(swordMark)}
                  className="absolute inset-0 size-full max-w-none"
                />
              </div>
            </div>
          </div>
        </div>
        <div
          className={cn(
            'border-border-overlay-default bg-background-neutral-default/80 absolute top-37 left-4 flex w-82 items-start gap-3 rounded-3xl border p-3',
            animate && 'notify-home-card',
          )}
        >
          <div className="border-border-neutral-faded from-background-neutral-subtle to-background-brand-subtle relative size-10 shrink-0 overflow-hidden rounded-full border-[1.333px] bg-gradient-to-b shadow-[0_2.667px_2.667px_color-mix(in_oklab,var(--color-background-overlay-default)_8%,transparent)]">
            <div className="absolute top-0.25 left-0 size-10 overflow-hidden">
              <img
                alt=""
                src={assetSrc(notifyLauren)}
                className="absolute top-[-8.57%] left-[-47.85%] h-[108.57%] w-[192.86%] max-w-none"
              />
            </div>
          </div>
          <div className="text-foreground-neutral-strong min-w-0 flex-1">
            <div className="flex items-center gap-4">
              <p className="text-body-medium-strong font-sans">{PT}</p>
              <p className="text-body-small-subtle ml-auto font-sans opacity-50">
                now
              </p>
            </div>
            <p className="text-body-medium-default font-sans">
              {NOTIFY_PREVIEW}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChatIntroScene({
  stage = 'intro',
  fastDemo = false,
  onContinue,
  onYes,
  onSkip,
}: {
  beat?: 0 | 1 | 2 | 3;
  stage?: 'intro' | 'notify';
  fastDemo?: boolean;
  onContinue: () => void;
  onYes?: () => void;
  onSkip?: () => void;
}) {
  const instant = fastDemo;
  const [copyReady, setCopyReady] = useState(instant);
  const [visible, setVisible] = useState(instant ? CHAT_INTRO_STEPS : 0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    if (instant || prefersReducedMotion()) {
      setCopyReady(true);
      setVisible(CHAT_INTRO_STEPS);
      return;
    }
    const id = window.setTimeout(
      () => setCopyReady(true),
      CHAT_INTRO_COPY_STAGGER_MS + CHAT_INTRO_COPY_REVEAL_MS,
    );
    return () => window.clearTimeout(id);
  }, [instant]);

  useEffect(() => {
    if (!copyReady || instant || prefersReducedMotion()) return;
    if (visible >= CHAT_INTRO_STEPS) return;
    const delay = visible === 0 ? CHAT_INTRO_FIRST_MS : CHAT_INTRO_STEP_MS;
    const id = window.setTimeout(() => setVisible((count) => count + 1), delay);
    return () => window.clearTimeout(id);
  }, [visible, instant, copyReady]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const stack = stackRef.current;
    if (!viewport || !stack) return;
    const overflow = Math.max(0, stack.scrollHeight - viewport.clientHeight);
    const frame = window.requestAnimationFrame(() => setShift(overflow));
    return () => window.cancelAnimationFrame(frame);
  }, [visible]);

  const notify = stage === 'notify';
  const arrivedOnNotify = useRef(notify);
  const [notifyMotion, setNotifyMotion] = useState(false);

  useEffect(() => {
    if (!notify || arrivedOnNotify.current) return;
    setNotifyMotion(true);
  }, [notify]);

  return (
    <div className="flex min-h-0 flex-1 flex-col px-4 pt-2">
      <div className="flex shrink-0 flex-col items-center text-center">
        <PairSlot pose="intro" size={80} />
        <div
          className={cn(
            'mt-6 grid w-full max-w-75',
            !instant && 'chat-intro-enter',
          )}
        >
          <h1
            className={cn(
              'text-title-large-subtle text-foreground-neutral-default col-start-1 row-start-1 font-sans',
              notify && 'pointer-events-none absolute inset-x-0 top-0',
              notify && (notifyMotion ? 'care-pitch-out' : 'opacity-0'),
            )}
          >
            {CHAT_INTRO_TITLE}
          </h1>
          <h1
            className={cn(
              'text-title-large-subtle text-foreground-neutral-default col-start-1 row-start-1 font-sans',
              notify
                ? notifyMotion
                  ? 'care-pitch-in'
                  : undefined
                : 'pointer-events-none absolute inset-x-0 top-0 opacity-0',
            )}
          >
            {NOTIFY_TITLE}
          </h1>
        </div>
        <div
          className={cn(
            'mt-4 grid w-full max-w-75',
            !instant && 'chat-intro-enter chat-intro-enter-late',
          )}
        >
          <p
            className={cn(
              'text-body-large-default text-foreground-neutral-default col-start-1 row-start-1',
              notify &&
                (notifyMotion
                  ? 'care-pitch-out'
                  : 'pointer-events-none opacity-0'),
            )}
          >
            {CHAT_INTRO_HINT}
          </p>
          <p
            className={cn(
              'text-body-large-default text-foreground-neutral-default col-start-1 row-start-1',
              notify
                ? notifyMotion
                  ? 'care-pitch-in'
                  : undefined
                : 'pointer-events-none opacity-0',
            )}
          >
            {NOTIFY_BODY}
          </p>
        </div>
      </div>
      <div
        className={cn(
          'relative mx-auto mt-6 min-h-0 w-full max-w-85.75 flex-1',
          !instant && 'chat-intro-enter',
        )}
      >
        <div
          className={cn(
            'absolute inset-0 overflow-hidden',
            notify &&
              (notifyMotion
                ? 'care-pitch-out'
                : 'pointer-events-none opacity-0'),
          )}
        >
          <img
            alt=""
            src={assetSrc(phoneChrome)}
            className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2"
          />
          <div
            ref={viewportRef}
            className="chat-intro-viewport absolute inset-0"
          >
            <div
              ref={stackRef}
              className="chat-intro-stack absolute inset-x-0 top-0 flex flex-col gap-4 pt-12 pb-10"
              style={{ transform: `translateY(-${shift}px)` }}
            >
              <div className="mx-auto flex w-71 flex-col gap-4">
                {CHAT_INTRO_BUBBLES.slice(0, Math.min(visible, 3)).map(
                  (bubble) => (
                    <IntroBubble
                      key={bubble.from}
                      from={bubble.from}
                      text={bubble.text}
                    />
                  ),
                )}
                {visible >= 4 ? <SessionCardBubble /> : null}
              </div>
            </div>
          </div>
        </div>
        <div
          className={cn(
            'absolute inset-0',
            notify
              ? notifyMotion
                ? 'care-pitch-in'
                : undefined
              : 'pointer-events-none opacity-0',
          )}
        >
          <NotifyHomeIllustration
            animate={notifyMotion && !instant && !prefersReducedMotion()}
          />
        </div>
      </div>
      <div
        className={cn(
          'mt-auto w-full shrink-0 pt-2 pb-2',
          !instant && 'chat-intro-enter',
        )}
      >
        <PrimaryAction onClick={notify ? () => onYes?.() : onContinue}>
          {notify ? NOTIFY_YES : 'Continue'}
        </PrimaryAction>
        <div
          className={cn(
            'grid',
            instant
              ? undefined
              : 'motion-safe:transition-[grid-template-rows] motion-safe:duration-[620ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]',
            notify ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <button
              type="button"
              onClick={onSkip}
              tabIndex={notify ? undefined : -1}
              aria-hidden={notify ? undefined : true}
              className={cn(
                'text-body-large-strong text-foreground-neutral-default mt-3 h-11 w-full cursor-pointer',
                notify
                  ? notifyMotion
                    ? 'care-pitch-in'
                    : undefined
                  : 'pointer-events-none opacity-0',
              )}
            >
              {NOTIFY_SKIP}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChatTransitionScene({
  fastDemo,
  onDone,
}: {
  fastDemo: boolean;
  onDone: () => void;
}) {
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const id = window.setTimeout(
      () => onDoneRef.current(),
      fastDemo ? 400 : 1600,
    );
    return () => window.clearTimeout(id);
  }, [fastDemo]);

  const [lead, trail] = chatTransitionLine().split('\n');

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 text-center">
      <PairSlot pose="handoff" size={96} />
      <h1
        className={cn(
          'text-title-large-subtle text-foreground-neutral-default mt-8 font-sans',
          !fastDemo && 'chat-intro-enter',
        )}
      >
        {lead}
        <br />
        {trail}
      </h1>
    </div>
  );
}
