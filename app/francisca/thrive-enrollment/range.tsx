'use client';

import { cn } from '@/design/utils';
import { animate, motion, useMotionValue, useTransform, type MotionStyle, type MotionValue } from 'motion/react';
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode, type Ref } from 'react';
import { endLabelsOf, verdictOf, type RangeScale } from './content';

/** Past this many pixels sideways, a press is a drag rather than a tap. */
export const DRAG_THRESHOLD = 4;
/** How the thumb travels to a new step, whether tapped, keyed or dragged to. */
export const THUMB_SPRING = { type: 'spring', duration: 0.2, bounce: 0 } as const;
export const EMPTY_HINT = 'Tap or slide to answer';

function clamp(value: number, lowest: number, highest: number) {
  return Math.min(Math.max(value, lowest), highest);
}

export function formatValue(scale: RangeScale, value: number) {
  return `${value}${scale.unit}`;
}

interface ThumbProps {
  isAnswered: boolean;
  isDragging?: boolean;
  /** Shows the focus ring regardless of focus, for the handoff specimens. */
  isFocused?: boolean;
}

export function Thumb({ isAnswered, isDragging = false, isFocused = false }: ThumbProps) {
  return (
    <div
      className={cn(
        'size-8 rounded-full border-4 transition-[transform,border-color,box-shadow] duration-150 ease-out',
        isAnswered
          ? 'border-background-brand-default bg-background-neutral-subtle shadow-[0_6px_17px_rgb(0_0_0/0.07)]'
          : 'border-border-neutral-default bg-background-neutral-default',
        'group-focus-visible:shadow-[0_0_0_2px_var(--color-background-neutral-default),0_0_0_3px_var(--color-background-brand-strong),0_0_0_8px_color-mix(in_srgb,var(--color-background-brand-default)_20%,transparent)]',
        isFocused &&
          'shadow-[0_0_0_2px_var(--color-background-neutral-default),0_0_0_3px_var(--color-background-brand-strong),0_0_0_8px_color-mix(in_srgb,var(--color-background-brand-default)_20%,transparent)]',
        isDragging && 'scale-110',
      )}
    />
  );
}

interface TrackProps extends ThumbProps {
  steps: number;
  /** How far along the bar the thumb and fill are, as a CSS percentage. */
  progress: MotionValue<string> | string;
  ref?: Ref<HTMLDivElement>;
}

/**
 * The bar and its thumb, both placed by one --progress variable. The brand
 * fill is a second copy of the segments clipped to it, so it sweeps across
 * the gaps left to right as the thumb moves.
 */
export function Track({ steps, progress, isAnswered, isDragging, isFocused, ref }: TrackProps) {
  const segments = (color: string) => (
    <div className="flex gap-0.5">
      {Array.from({ length: steps }, (_, index) => (
        <div key={index} className={cn('h-2 flex-1', color)} />
      ))}
    </div>
  );
  return (
    <motion.div ref={ref} className="relative w-full" style={{ '--progress': progress } as MotionStyle}>
      <div className="relative overflow-hidden rounded-full">
        {segments('bg-border-neutral-default')}
        <div
          className={cn(
            'absolute inset-0 transition-opacity duration-150 [clip-path:inset(0_calc(100%-var(--progress))_0_0)]',
            !isAnswered && 'opacity-0',
          )}
        >
          {segments('bg-background-brand-default')}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 translate-x-(--progress)">
        <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
          <Thumb isAnswered={isAnswered} isDragging={isDragging} isFocused={isFocused} />
        </div>
      </div>
    </motion.div>
  );
}

interface ScaleProps {
  scale: RangeScale;
  label: string;
  /** Null until answered: the thumb sits inactive in the middle. */
  value: number | null;
  /** isDone is false while dragging, true once the value is chosen. */
  onChange: (value: number, isDone: boolean) => void;
}

/**
 * The segmented bar. Unanswered, an inactive thumb waits in the middle and
 * counts for nothing until a tap, drag or key press. A sideways drag scrubs,
 * a vertical swipe scrolls the page untouched. Focus alone never answers.
 */
function Scale({ scale, label, value, onChange }: ScaleProps) {
  const { min, max, step } = scale;
  const track = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; isDragging: boolean } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const steps = Math.round((max - min) / step);
  const middle = min + Math.round(steps / 2) * step;
  const fraction = ((value ?? middle) - min) / (max - min);
  // Springs to each chosen step, the same way for a drag, a tap or a key.
  const position = useMotionValue(fraction);
  const progress = useTransform(position, (latest) => `${latest * 100}%`);

  useEffect(() => {
    const animation = animate(position, fraction, THUMB_SPRING);
    return () => animation.stop();
  }, [position, fraction]);

  function valueAt(clientX: number) {
    const rect = track.current!.getBoundingClientRect();
    return min + Math.round(clamp((clientX - rect.left) / rect.width, 0, 1) * steps) * step;
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    press.current = { x: event.clientX, isDragging: false };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!press.current) return;
    if (!press.current.isDragging) {
      if (Math.abs(event.clientX - press.current.x) < DRAG_THRESHOLD) return;
      press.current.isDragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
    }
    onChange(valueAt(event.clientX), false);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!press.current) return;
    press.current = null;
    setIsDragging(false);
    onChange(valueAt(event.clientX), true);
  }

  // The browser took the gesture to scroll: keep whatever was dragged to.
  function handlePointerCancel() {
    if (press.current?.isDragging && value !== null) onChange(value, true);
    press.current = null;
    setIsDragging(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = value ?? middle;
    const next = {
      Home: min,
      End: max,
      ArrowRight: current + step,
      ArrowUp: current + step,
      ArrowLeft: current - step,
      ArrowDown: current - step,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onChange(clamp(next, min, max), true);
  }

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value ?? undefined}
      aria-valuetext={
        value === null ? 'Not answered' : `${formatValue(scale, value)}, ${verdictOf(scale, value)}`
      }
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      className="group flex h-12 cursor-pointer touch-pan-y items-center px-4 outline-none select-none"
    >
      {/* 16px either side is half the thumb, so the centred thumb stays inside at 0 and 10. The end labels share it. */}
      <Track
        ref={track}
        steps={steps}
        progress={progress}
        isAnswered={value !== null}
        isDragging={isDragging}
      />
    </div>
  );
}

interface RangeQuestionProps extends ScaleProps {
  /** The sentence being rated. Leave out when the page title already asks it. */
  prompt?: ReactNode;
}

function EndLabels({ scale }: { scale: RangeScale }) {
  const [low, high] = endLabelsOf(scale);
  return (
    <div className="text-body-small-strong text-foreground-neutral-faded flex justify-between gap-4 px-4">
      <span>{low}</span>
      <span className="text-right">{high}</span>
    </div>
  );
}

/**
 * Two layouts. With a prompt, the score sits on the right, level with the
 * sentence. Without one, the page title asks, so a large score is centred
 * above the bar.
 */
export function RangeQuestion({ prompt, ...props }: RangeQuestionProps) {
  const { scale, value } = props;
  if (!prompt) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex min-h-[88px] flex-col items-center justify-center gap-1">
          <span
            className={cn(
              'text-display-large-strong tabular-nums',
              value === null ? 'text-foreground-neutral-faded' : 'text-foreground-brand-default',
            )}
          >
            {value === null ? '–' : formatValue(scale, value)}
          </span>
          <span
            className={
              value === null
                ? 'text-body-medium-default text-foreground-neutral-faded'
                : 'text-body-large-strong'
            }
          >
            {value === null ? EMPTY_HINT : verdictOf(scale, value)}
          </span>
        </div>
        <div className="flex flex-col">
          <Scale {...props} />
          <EndLabels scale={scale} />
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <p className="text-body-large-default">{prompt}</p>
        <div className="flex w-24 shrink-0 flex-col items-center">
          <span
            className={cn(
              'text-title-large-strong tabular-nums',
              value === null ? 'text-foreground-neutral-faded' : 'text-foreground-brand-default',
            )}
          >
            {value === null ? '–' : formatValue(scale, value)}
          </span>
          <span className="text-body-medium-default text-foreground-neutral-faded whitespace-nowrap">
            {value === null ? ' ' : verdictOf(scale, value)}
          </span>
        </div>
      </div>
      <div className="flex flex-col">
        <Scale {...props} />
        <EndLabels scale={scale} />
      </div>
    </div>
  );
}
