'use client';

import { cn } from '@/design/utils';
import { ChevronDown } from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import icCalendar from './assets/ic-calendar.svg';
import icClock from './assets/ic-clock.svg';
import icSecurity from './assets/ic-security.svg';
import icTagClock from './assets/ic-tag-clock.svg';
import icWorld from './assets/ic-world.svg';
import sessionCard from './assets/session-card.webp';
import welcomeKitBox from './assets/welcome-kit-box.webp';
import { GlassCheckRow, GlassChip, glassSurfaceClasses } from './glass';
import {
  ACTIVITIES,
  CALL_NO_LABEL,
  CALL_YES_LABEL,
  CAMERA_PRIVACY,
  ENABLE_CAMERA_LABEL,
  LATER_LABEL,
  OPEN_SETTINGS_LABEL,
  REMIND_NO_LABEL,
  REMIND_YES_LABEL,
  SAFETY_FLAGS,
  SAFETY_NONE_LABEL,
  SCHEDULE_DAYS,
  SCHEDULE_MONTH,
  SCHEDULE_ZONE,
  SEND_KIT_LABEL,
  SESSION_LATER_LABEL,
  START_SESSION_LABEL,
  appointmentDayLabel,
  checkupTitle,
  scheduleTimesForDay,
  type ActivityId,
  type ScheduleDay,
} from './script';
import { useScrollFade } from './use-scroll-fade';

function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

const SESSION_PREVIEW_SRC = new URL(
  './assets/session-preview.mp4',
  import.meta.url,
).href;

const WELCOME_KIT_REVEAL_SRC = new URL(
  './assets/welcome-kit-reveal.mp4',
  import.meta.url,
).href;

const PANEL_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const PANEL_CONTENT_MS = 800;
const CAMERA_CONTINUE_FALLBACK_MS = 10_000;

// welcome-kit-box.webp is 1566×2052 with the open lid above the tray.
// This window keeps the bands and the tray rim, so the lid stays clipped.
const WELCOME_KIT_CROP = {
  sourceWidth: 1566,
  sourceHeight: 2052,
  left: 381,
  top: 848,
  width: 786,
  bottom: 1529,
  displayWidth: 96,
};

function welcomeKitFrameStyle(): CSSProperties {
  const scale = WELCOME_KIT_CROP.displayWidth / WELCOME_KIT_CROP.width;
  return {
    width: WELCOME_KIT_CROP.displayWidth,
    height: (WELCOME_KIT_CROP.bottom - WELCOME_KIT_CROP.top) * scale,
  };
}

function welcomeKitImageStyle(): CSSProperties {
  const scale = WELCOME_KIT_CROP.displayWidth / WELCOME_KIT_CROP.width;
  return {
    width: WELCOME_KIT_CROP.sourceWidth * scale,
    height: WELCOME_KIT_CROP.sourceHeight * scale,
    left: -WELCOME_KIT_CROP.left * scale,
    top: -WELCOME_KIT_CROP.top * scale,
  };
}

export function PrimaryAction({
  children,
  disabled,
  onClick,
  autoSubmitMs,
}: {
  children: string;
  disabled?: boolean;
  onClick: () => void;
  autoSubmitMs?: number;
}) {
  const prevLabelRef = useRef<string | null>(null);
  const onClickRef = useRef(onClick);
  const submittedRef = useRef(false);
  const shouldAnimate =
    prevLabelRef.current !== null && prevLabelRef.current !== children;

  onClickRef.current = onClick;

  useEffect(() => {
    prevLabelRef.current = children;
  }, [children]);

  useEffect(() => {
    if (!autoSubmitMs || disabled) return;

    const id = window.setTimeout(() => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      onClickRef.current();
    }, autoSubmitMs);

    return () => window.clearTimeout(id);
  }, [autoSubmitMs, disabled]);

  function handleClick() {
    if (submittedRef.current || disabled) return;
    submittedRef.current = true;
    onClick();
  }

  return (
    // oxlint-disable-next-line sword/no-rebuilt-primitives -- dark button, no matching variant
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className="text-body-large-strong bg-background-neutral-inverse text-foreground-neutral-inverse relative flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl disabled:cursor-not-allowed disabled:opacity-40"
    >
      {autoSubmitMs ? (
        <span
          aria-hidden
          className="phoenix-cta-autosubmit-fill bg-background-neutral-default/20 pointer-events-none absolute inset-0 origin-left"
          style={{ animationDuration: `${autoSubmitMs}ms` }}
        />
      ) : null}
      <span className="relative z-10 grid overflow-hidden">
        <span
          key={children}
          className={cn(
            'col-start-1 row-start-1',
            shouldAnimate && 'phoenix-cta-label-wipe',
          )}
        >
          {children}
        </span>
      </span>
    </button>
  );
}

function SecondaryAction({
  children,
  onClick,
}: {
  children: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-body-large-strong text-foreground-neutral-default h-12 w-full cursor-pointer"
    >
      {children}
    </button>
  );
}

export function FooterActions({ children }: { children: ReactNode }) {
  return (
    <div className="mt-auto flex shrink-0 flex-col items-center gap-2 pb-2">
      {children}
    </div>
  );
}

export function useRewindDraft<T>(
  saved: T | null | undefined,
  options?: { commitOnFirstSelect?: boolean },
) {
  const commitOnFirstSelect = options?.commitOnFirstSelect ?? true;
  const [draft, setDraft] = useState<T | null>(() => saved ?? null);

  useEffect(() => {
    setDraft(saved ?? null);
  }, [saved]);

  const isRewind = saved != null;
  const isDirty = isRewind && draft !== saved;
  const value = draft ?? saved ?? null;

  function choose(next: T, commit: (value: T) => void) {
    if (!isRewind) {
      if (commitOnFirstSelect) {
        commit(next);
        return;
      }
      setDraft(next);
      return;
    }
    if (next === saved && draft === saved) {
      commit(next);
      return;
    }
    setDraft(next);
  }

  function confirm(commit: (value: T) => void) {
    if (value == null) return;
    commit(value);
  }

  return { value, isRewind, isDirty, choose, confirm };
}

export function SubmitReveal({
  visible,
  onClick,
  children,
  className,
}: {
  visible: boolean;
  onClick: () => void;
  children: string;
  className?: string;
}) {
  const [isPresented, setIsPresented] = useState(visible);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setIsPresented(true);
      setIsLeaving(false);
      return;
    }

    if (!isPresented) return;

    setIsLeaving(true);
    const id = window.setTimeout(() => {
      setIsPresented(false);
      setIsLeaving(false);
    }, PANEL_CONTENT_MS);
    return () => window.clearTimeout(id);
  }, [visible, isPresented]);

  if (!isPresented) return null;

  return (
    <div
      inert={isLeaving || undefined}
      className={cn('phoenix-tool-shell w-full shrink-0', className)}
      style={{
        animation: isLeaving
          ? `rise-out ${PANEL_CONTENT_MS}ms ${PANEL_EASE} both`
          : `rise-in ${PANEL_CONTENT_MS}ms ${PANEL_EASE} both`,
      }}
    >
      <PrimaryAction onClick={onClick}>{children}</PrimaryAction>
    </div>
  );
}

export function CameraPanel({ onEnable }: { onEnable: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [continueMs, setContinueMs] = useState<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playFromStart = () => {
      video.currentTime = 0;
      const durationMs = Number.isFinite(video.duration)
        ? Math.round(video.duration * 1000)
        : CAMERA_CONTINUE_FALLBACK_MS;
      setContinueMs((current) => current ?? durationMs);
      void video.play();
    };

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      playFromStart();
    } else {
      video.addEventListener('loadeddata', playFromStart, { once: true });
    }

    const handleError = () => {
      setContinueMs((current) => current ?? CAMERA_CONTINUE_FALLBACK_MS);
    };
    video.addEventListener('error', handleError, { once: true });

    return () => {
      video.removeEventListener('loadeddata', playFromStart);
      video.removeEventListener('error', handleError);
    };
  }, []);

  return (
    <div className="mt-8 flex min-h-0 flex-1 flex-col">
      <OfferPiece
        index={0}
        ready
        className="bg-background-neutral-default relative h-75 overflow-hidden rounded-3xl"
      >
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          aria-hidden
          src={SESSION_PREVIEW_SRC}
          className="absolute inset-0 size-full object-cover"
        />
      </OfferPiece>
      <div className="mt-auto flex w-full shrink-0 flex-col gap-4 pb-2">
        <OfferPiece index={0} ready className="w-full">
          <div className="flex items-center gap-1.5">
            <span className="relative size-4 shrink-0 overflow-clip">
              <img
                alt=""
                aria-hidden
                src={assetSrc(icSecurity)}
                className="absolute inset-0 size-full"
              />
            </span>
            <p className="text-body-small-default text-foreground-neutral-default">
              {CAMERA_PRIVACY}
            </p>
          </div>
        </OfferPiece>
        <OfferPiece index={1} ready className="w-full">
          <PrimaryAction
            onClick={onEnable}
            autoSubmitMs={continueMs ?? undefined}
          >
            {ENABLE_CAMERA_LABEL}
          </PrimaryAction>
        </OfferPiece>
      </div>
    </div>
  );
}

const CAMERA_SETTINGS_STEPS = [
  'Open Settings',
  'Turn on Camera',
  'Come back to Sword',
] as const;

export function CameraBlockedPanel({
  onOpenSettings,
  onLater,
}: {
  onOpenSettings: () => void;
  onLater: () => void;
}) {
  return (
    <div className="mt-8 flex min-h-0 flex-1 flex-col">
      <div className="bg-background-neutral-default overflow-hidden rounded-3xl">
        {CAMERA_SETTINGS_STEPS.map((title, index) => (
          <div
            key={title}
            className="border-border-neutral-subtle flex items-center gap-4 px-4 py-3.5 [&+&]:border-t"
          >
            <span className="text-foreground-neutral-default bg-background-neutral-subtle text-body-large-strong flex size-7 shrink-0 items-center justify-center rounded-full">
              {index + 1}
            </span>
            <span className="text-body-medium-subtle text-foreground-neutral-default">
              {title}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 px-1 pt-4">
        <span className="relative size-4 shrink-0 overflow-clip">
          <img
            alt=""
            aria-hidden
            src={assetSrc(icSecurity)}
            className="absolute inset-0 size-full"
          />
        </span>
        <p className="text-body-small-default text-foreground-neutral-default">
          {CAMERA_PRIVACY}
        </p>
      </div>
      <FooterActions>
        {/* oxlint-disable-next-line sword/no-rebuilt-primitives -- dark button, no matching variant */}
        <button
          type="button"
          onClick={onOpenSettings}
          className="text-body-large-strong bg-background-neutral-inverse text-foreground-neutral-inverse flex h-12 w-full cursor-pointer items-center justify-center rounded-2xl"
        >
          {OPEN_SETTINGS_LABEL}
        </button>
        <SecondaryAction onClick={onLater}>
          {SESSION_LATER_LABEL}
        </SecondaryAction>
      </FooterActions>
    </div>
  );
}

function OfferPiece({
  index,
  ready,
  className,
  children,
}: {
  index: number;
  ready: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        className,
        ready ? 'phoenix-offer-piece' : 'pointer-events-none opacity-0',
      )}
      style={
        ready ? ({ '--offer-stagger': index } as CSSProperties) : undefined
      }
    >
      {children}
    </div>
  );
}

function drawCover(
  context: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  width: number,
  height: number,
) {
  const videoAspect = video.videoWidth / video.videoHeight;
  const frameAspect = width / height;
  let sx = 0;
  let sy = 0;
  let sw = video.videoWidth;
  let sh = video.videoHeight;

  if (videoAspect > frameAspect) {
    sw = video.videoHeight * frameAspect;
    sx = (video.videoWidth - sw) / 2;
  } else {
    sh = video.videoWidth / frameAspect;
    sy = (video.videoHeight - sh) / 2;
  }

  context.drawImage(video, sx, sy, sw, sh, 0, 0, width, height);
  const frame = context.getImageData(0, 0, width, height);
  const pixels = frame.data;
  for (let index = 0; index < pixels.length; index += 4) {
    const red = pixels[index];
    const green = pixels[index + 1];
    const blue = pixels[index + 2];
    const chroma = Math.max(red, green, blue) - Math.min(red, green, blue);
    const luminance = (red + green + blue) / 3;
    if (chroma < 14 && luminance > 198) {
      const fade = Math.min(1, (luminance - 198) / 48);
      pixels[index + 3] = Math.round(pixels[index + 3] * (1 - fade));
    }
  }
  context.putImageData(frame, 0, 0);
}

export function KitTeaserPanel({ onContinue }: { onContinue: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return;

    const playFromStart = () => {
      video.currentTime = 0;
      void video.play();
    };

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      playFromStart();
    } else {
      video.addEventListener('loadeddata', playFromStart, { once: true });
    }

    let frame = 0;
    const paint = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (
        width > 0 &&
        height > 0 &&
        video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
        video.videoWidth > 0
      ) {
        const pixelRatio = window.devicePixelRatio || 1;
        const pixelWidth = Math.round(width * pixelRatio);
        const pixelHeight = Math.round(height * pixelRatio);
        if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
          canvas.width = pixelWidth;
          canvas.height = pixelHeight;
        }
        drawCover(context, video, pixelWidth, pixelHeight);
      }
      frame = window.requestAnimationFrame(paint);
    };

    frame = window.requestAnimationFrame(paint);
    return () => {
      window.cancelAnimationFrame(frame);
      video.removeEventListener('loadeddata', playFromStart);
    };
  }, []);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative mt-2 min-h-0 w-full flex-1 overflow-hidden">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          aria-hidden
          src={WELCOME_KIT_REVEAL_SRC}
          className="pointer-events-none absolute size-px opacity-0"
        />
        <canvas
          ref={canvasRef}
          aria-label="Welcome kit opening"
          className="absolute inset-0 size-full mix-blend-multiply"
        />
      </div>
      <div className="mt-auto w-full shrink-0 pt-4 pb-2">
        <PrimaryAction onClick={onContinue}>Continue</PrimaryAction>
      </div>
    </div>
  );
}

export function OfferPanel({
  area,
  onStart,
  onLater,
}: {
  area: string;
  onStart: () => void;
  onLater: () => void;
}) {
  const [headlineReady] = useState(true);

  return (
    <div
      className="mt-8 flex min-h-0 flex-1 flex-col"
      inert={!headlineReady || undefined}
    >
      <div>
        <OfferPiece
          index={0}
          ready={headlineReady}
          className="relative aspect-[3/2] overflow-hidden rounded-t-2xl"
        >
          <img
            alt=""
            src={assetSrc(sessionCard)}
            className="absolute inset-0 size-full object-cover object-[center_30%]"
          />
          <div className="to-background-overlay-default/50 absolute inset-0 bg-gradient-to-b from-transparent via-transparent" />
          <div className="absolute inset-x-3 top-3 flex items-center justify-between">
            <span className="text-body-medium-subtle bg-background-overlay-default/40 text-foreground-neutral-inverse rounded-full px-2 py-1">
              Mobility
            </span>
            <span className="text-body-medium-subtle bg-background-overlay-default/40 text-foreground-neutral-inverse flex items-center gap-1 rounded-full px-2 py-1">
              <span className="relative size-4 overflow-clip">
                <img
                  alt=""
                  aria-hidden
                  src={assetSrc(icTagClock)}
                  className="absolute inset-0 size-full"
                />
              </span>
              8:00
            </span>
          </div>
          <p className="text-title-medium-strong text-foreground-neutral-inverse absolute inset-x-5 bottom-4 font-sans">
            {checkupTitle(area)}
          </p>
        </OfferPiece>
        <OfferPiece
          index={1}
          ready={headlineReady}
          className="border-border-overlay-default bg-background-neutral-default/80 flex items-center gap-5 overflow-hidden rounded-b-2xl border pr-5 pb-1.5 pl-1.5"
        >
          <span
            aria-hidden
            className="relative shrink-0 self-start overflow-hidden"
            style={welcomeKitFrameStyle()}
          >
            <img
              alt=""
              src={assetSrc(welcomeKitBox)}
              className="absolute max-w-none"
              style={welcomeKitImageStyle()}
            />
          </span>
          <p className="text-body-medium-subtle text-foreground-neutral-default">
            Complete the session to unlock your welcome kit
          </p>
        </OfferPiece>
      </div>
      <FooterActions>
        <OfferPiece index={2} ready={headlineReady} className="w-full">
          <PrimaryAction onClick={onStart}>{START_SESSION_LABEL}</PrimaryAction>
        </OfferPiece>
        <OfferPiece index={3} ready={headlineReady} className="w-full">
          <SecondaryAction onClick={onLater}>{LATER_LABEL}</SecondaryAction>
        </OfferPiece>
      </FooterActions>
    </div>
  );
}

export function SafetyPanel({
  initialSelected,
  initialNone = false,
  onContinue,
}: {
  initialSelected?: string[];
  initialNone?: boolean;
  onContinue: (flags: string[]) => void;
}) {
  const [selected, setSelected] = useState<string[]>(() =>
    initialNone ? [] : (initialSelected ?? []),
  );
  const [isNone, setIsNone] = useState(initialNone);
  const [headlineReady] = useState(true);
  const { scrollerRef, fadeTop, fadeBottom, onScroll } = useScrollFade([
    headlineReady,
  ]);

  useEffect(() => {
    setSelected(initialNone ? [] : (initialSelected ?? []));
    setIsNone(initialNone);
  }, [initialNone, initialSelected]);

  function toggle(flag: string) {
    if (isNone) return;
    setSelected((current) =>
      current.includes(flag)
        ? current.filter((item) => item !== flag)
        : [...current, flag],
    );
  }

  function toggleNone() {
    setIsNone((current) => !current);
    setSelected([]);
  }

  const hasSelection = isNone || selected.length > 0;

  return (
    <div
      className="flex min-h-0 flex-1 flex-col"
      inert={!headlineReady || undefined}
    >
      <OfferPiece
        index={0}
        ready={headlineReady}
        className="flex min-h-0 flex-1 flex-col pb-4"
      >
        <div
          ref={scrollerRef}
          role="group"
          aria-label="Safety considerations"
          className="phoenix-chip-scroller -mx-4 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pb-2"
          data-fade-top={fadeTop || undefined}
          data-fade-bottom={fadeBottom || undefined}
          onScroll={onScroll}
        >
          {SAFETY_FLAGS.map((flag) => (
            <GlassCheckRow
              key={flag}
              selected={selected.includes(flag)}
              disabled={isNone}
              onClick={() => toggle(flag)}
            >
              {flag}
            </GlassCheckRow>
          ))}
          <GlassCheckRow selected={isNone} onClick={toggleNone}>
            {SAFETY_NONE_LABEL}
          </GlassCheckRow>
        </div>
      </OfferPiece>
      <OfferPiece
        index={1}
        ready={headlineReady}
        className="mt-auto w-full pb-2"
      >
        <PrimaryAction
          disabled={!hasSelection}
          onClick={() => onContinue(isNone ? [] : selected)}
        >
          Continue
        </PrimaryAction>
      </OfferPiece>
    </div>
  );
}

export function SchedulePanel({
  onContinue,
}: {
  onContinue: (day: ScheduleDay, time: string) => void;
}) {
  const [day, setDay] = useState<ScheduleDay>(SCHEDULE_DAYS[0]);
  const [time, setTime] = useState<string | null>(null);
  const slots = scheduleTimesForDay(day);
  const { scrollerRef, fadeTop, fadeBottom, onScroll } = useScrollFade([
    day.date,
  ]);

  function selectDay(item: ScheduleDay) {
    setDay(item);
    const nextSlots = scheduleTimesForDay(item);
    setTime((current) =>
      current && nextSlots.includes(current) ? current : null,
    );
  }

  return (
    <div
      className="mt-8 flex min-h-0 flex-1 flex-col gap-6"
      style={{
        animation: `rise-in ${PANEL_CONTENT_MS}ms ${PANEL_EASE} both`,
      }}
    >
      <p className="text-body-large-strong text-foreground-neutral-default">
        {SCHEDULE_MONTH}
      </p>
      <div className="phoenix-chip-scroller -mx-4 overflow-x-auto px-4">
        <div className="flex justify-between gap-x-2">
          {SCHEDULE_DAYS.map((item) => {
            const isSelected = item.date === day.date;
            return (
              <button
                key={item.date}
                type="button"
                disabled={!item.available}
                onClick={() => selectDay(item)}
                className="flex shrink-0 cursor-pointer flex-col items-center gap-1.5 disabled:cursor-not-allowed"
              >
                <span
                  className={cn(
                    'text-title-small-strong flex size-12 items-center justify-center rounded-full',
                    isSelected &&
                      'bg-background-brand-default border-background-brand-default text-foreground-neutral-inverse shadow-large border',
                    !isSelected &&
                      item.available &&
                      glassSurfaceClasses({
                        className: 'text-foreground-neutral-default',
                      }),
                    !item.available &&
                      'border-background-neutral-subtle bg-background-neutral-subtle text-foreground-neutral-faded border',
                  )}
                >
                  {item.date}
                </span>
                <span
                  className={cn(
                    'text-body-small-subtle',
                    item.available
                      ? 'text-foreground-neutral-default'
                      : 'text-foreground-neutral-faded',
                  )}
                >
                  {item.weekday}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div
        ref={scrollerRef}
        className="phoenix-chip-scroller -mx-4 grid min-h-0 flex-1 auto-rows-min grid-cols-2 content-start gap-4 overflow-y-auto px-4 pb-2"
        data-fade-top={fadeTop || undefined}
        data-fade-bottom={fadeBottom || undefined}
        onScroll={onScroll}
      >
        {slots.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => setTime(slot)}
            className={glassSurfaceClasses({
              selected: time === slot,
              className:
                'text-body-medium-subtle text-foreground-neutral-default h-15.5 cursor-pointer rounded-2xl px-4 text-left',
            })}
          >
            {slot}
          </button>
        ))}
      </div>
      <FooterActions>
        <PrimaryAction
          disabled={!time}
          onClick={() => {
            if (!time) return;
            onContinue(day, time);
          }}
        >
          Continue
        </PrimaryAction>
      </FooterActions>
    </div>
  );
}

function SummaryRow({
  icon,
  label,
  value,
  ready,
}: {
  icon: string | { src: string };
  label: string;
  value: string;
  ready: boolean;
}) {
  return (
    <div
      className={cn(
        'border-border-neutral-faded bg-background-neutral-default flex items-center gap-4 rounded-3xl border p-3',
        ready ? 'phoenix-summary-row' : 'pointer-events-none opacity-0',
      )}
    >
      <div className="from-background-neutral-subtle to-background-brand-faded flex size-13 items-center justify-center rounded-xl bg-gradient-to-b">
        <span className="relative size-5 overflow-clip">
          <img
            alt=""
            aria-hidden
            src={assetSrc(icon)}
            className="absolute inset-0 size-full"
          />
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-body-small-subtle text-foreground-neutral-faded">
          {label}
        </p>
        <p className="text-body-medium-subtle text-foreground-neutral-default">
          {value}
        </p>
      </div>
    </div>
  );
}

export function ConfirmPanel({
  day,
  time,
  onConfirm,
}: {
  day: ScheduleDay;
  time: string;
  onConfirm: () => void;
}) {
  return (
    <div className="mt-8 flex min-h-0 flex-1 flex-col">
      <div className="flex w-full flex-col gap-3">
        <SummaryRow
          ready
          icon={icCalendar}
          label="Day"
          value={appointmentDayLabel(day)}
        />
        <SummaryRow ready icon={icClock} label="Time" value={time} />
        <SummaryRow
          ready
          icon={icWorld}
          label="Time Zone"
          value={SCHEDULE_ZONE}
        />
      </div>
      <FooterActions>
        <PrimaryAction onClick={onConfirm}>Confirm appointment</PrimaryAction>
      </FooterActions>
    </div>
  );
}

function AddressField({
  placeholder,
  type = 'text',
}: {
  placeholder: string;
  type?: string;
}) {
  return (
    // oxlint-disable-next-line sword/no-rebuilt-primitives -- 64px field, no matching size
    <input
      type={type}
      placeholder={placeholder}
      className="border-border-neutral-faded bg-background-neutral-default text-body-medium-default text-foreground-neutral-default placeholder:text-foreground-neutral-faded h-16 w-full rounded-2xl border px-4 outline-none"
    />
  );
}

export function AddressPanel({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="mt-8 flex min-h-0 flex-1 flex-col">
      <div className="flex flex-col gap-6">
        <AddressField placeholder="Address" />
        <AddressField placeholder="City" />
        <button
          type="button"
          className="border-border-neutral-faded bg-background-neutral-default text-body-medium-default text-foreground-neutral-faded flex h-16 w-full items-center justify-between rounded-2xl border px-4"
        >
          Country
          <ChevronDown className="size-5 shrink-0" />
        </button>
        <AddressField placeholder="Postal code" />
      </div>
      <FooterActions>
        <PrimaryAction onClick={onSubmit}>{SEND_KIT_LABEL}</PrimaryAction>
      </FooterActions>
    </div>
  );
}

const ACTIVITY_EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

function activityIdFromAnswer(answer?: string | null) {
  if (!answer) return null;
  return ACTIVITIES.find((activity) => activity.label === answer)?.id ?? null;
}

export function ActivityTool({
  selected: savedAnswer,
  onCommit,
}: {
  selected?: string | null;
  onCommit: (id: ActivityId) => void;
}) {
  const rewind = useRewindDraft<ActivityId>(activityIdFromAnswer(savedAnswer), {
    commitOnFirstSelect: false,
  });
  const selected = rewind.value;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="-mx-4 flex flex-col gap-2 px-4">
        {ACTIVITIES.map((activity) => {
          const isSelected = selected === activity.id;
          return (
            <GlassChip
              key={activity.id}
              selected={isSelected}
              rewindSelected={rewind.isRewind && !rewind.isDirty && isSelected}
              onClick={() => rewind.choose(activity.id, onCommit)}
              className={cn(
                'grid justify-items-center overflow-hidden text-center',
                'transition-[grid-template-rows,padding,gap,transform,background-color,box-shadow] duration-500',
                ACTIVITY_EASE,
                isSelected
                  ? 'grid-rows-[auto_1fr] gap-0.5 py-4'
                  : 'grid-rows-[auto_0fr]',
              )}
            >
              <span>{activity.label}</span>
              <span
                className="min-h-0 overflow-hidden"
                aria-hidden={!isSelected}
              >
                <span
                  className={cn(
                    'text-body-medium-default text-foreground-neutral-subtle block transition-opacity duration-500',
                    ACTIVITY_EASE,
                    isSelected ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  {activity.hint}
                </span>
              </span>
            </GlassChip>
          );
        })}
      </div>
      <SubmitReveal
        visible={rewind.isRewind ? rewind.isDirty : Boolean(selected)}
        className="mt-auto pb-2"
        onClick={() => rewind.confirm(onCommit)}
      >
        Continue
      </SubmitReveal>
    </div>
  );
}

export function DualActionTool({
  primary,
  secondary,
  selected,
  onPrimary,
  onSecondary,
}: {
  primary: string;
  secondary: string;
  selected?: string | null;
  onPrimary: () => void;
  onSecondary: () => void;
}) {
  const rewind = useRewindDraft(selected ?? null);

  function commit(label: string) {
    if (label === primary) onPrimary();
    else onSecondary();
  }

  return (
    <div className="mt-auto flex flex-col items-center gap-2 pb-2">
      <div
        className={cn(
          'w-full rounded-2xl',
          rewind.isRewind &&
            !rewind.isDirty &&
            rewind.value === primary &&
            'phoenix-rewind-selected',
        )}
      >
        <PrimaryAction onClick={() => rewind.choose(primary, commit)}>
          {primary}
        </PrimaryAction>
      </div>
      <SecondaryAction onClick={() => rewind.choose(secondary, commit)}>
        {secondary}
      </SecondaryAction>
      <SubmitReveal
        visible={rewind.isDirty}
        onClick={() => rewind.confirm(commit)}
      >
        Continue
      </SubmitReveal>
    </div>
  );
}

export function CallActions({
  selected,
  onYes,
  onNo,
}: {
  selected?: string | null;
  onYes: () => void;
  onNo: () => void;
}) {
  return (
    <DualActionTool
      primary={CALL_YES_LABEL}
      secondary={CALL_NO_LABEL}
      selected={selected}
      onPrimary={onYes}
      onSecondary={onNo}
    />
  );
}

export function RemindActions({
  selected,
  onYes,
  onNo,
}: {
  selected?: string | null;
  onYes: () => void;
  onNo: () => void;
}) {
  return (
    <DualActionTool
      primary={REMIND_YES_LABEL}
      secondary={REMIND_NO_LABEL}
      selected={selected}
      onPrimary={onYes}
      onSecondary={onNo}
    />
  );
}
