'use client';

import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { endLabelsOf, verdictOf, type RangeScale } from './content';

/** Past this many pixels sideways, a press is a drag rather than a tap. */
export const DRAG_THRESHOLD = 4;
/** How the thumb travels to a tapped or keyed value. While dragging it follows the finger with no easing. */
export const THUMB_SPRING = { type: 'spring', duration: 0.3, bounce: 0 } as const;
export const EMPTY_HINT = 'Tap or slide to answer';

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

  function valueAt(clientX: number) {
    const rect = track.current!.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    return min + Math.round(ratio * steps) * step;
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
    const direction = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    const next =
      event.key === 'Home'
        ? min
        : event.key === 'End'
          ? max
          : direction === undefined
            ? undefined
            : Math.min(Math.max((value ?? middle) + direction * step, min), max);
    if (next === undefined) return;
    event.preventDefault();
    onChange(next, true);
  }

  return (
    <div
      ref={track}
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
      className="group relative flex h-12 cursor-pointer touch-pan-y items-center outline-none select-none"
    >
      <div className="flex w-full gap-0.5">
        {Array.from({ length: steps }, (_, index) => (
          <div
            key={index}
            className={cn(
              'h-2 flex-1 transition-colors duration-150 first:rounded-l-full last:rounded-r-full',
              value !== null && index < fraction * steps
                ? 'bg-background-brand-default'
                : 'bg-border-neutral-default',
            )}
          />
        ))}
      </div>
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={false}
        animate={{ x: `${fraction * 100}%` }}
        transition={isDragging ? { duration: 0 } : THUMB_SPRING}
      >
        <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
          <Thumb isAnswered={value !== null} isDragging={isDragging} />
        </div>
      </motion.div>
    </div>
  );
}

interface RangeQuestionProps extends ScaleProps {
  /** The sentence being rated. Leave out when the page title already asks it. */
  prompt?: ReactNode;
}

export function RangeQuestion({ prompt, ...props }: RangeQuestionProps) {
  const { scale, value } = props;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        {prompt ? (
          <p className="text-body-large-default">{prompt}</p>
        ) : (
          <span className="text-body-medium-default text-foreground-neutral-faded self-center">
            {value === null && EMPTY_HINT}
          </span>
        )}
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
        <div className="text-body-small-strong text-foreground-neutral-faded flex justify-between gap-4">
          <span>{endLabelsOf(scale)[0]}</span>
          <span className="text-right">{endLabelsOf(scale)[1]}</span>
        </div>
      </div>
    </div>
  );
}
