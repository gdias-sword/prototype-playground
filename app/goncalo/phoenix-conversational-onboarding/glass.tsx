import { cn } from '@/design/utils';
import { Check } from 'lucide-react';
import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from 'react';

/**
 * Shared glassmorphism surface treatment: translucent white surface with
 * blur and a soft violet-tinted shadow. Radius, sizing and layout are left
 * to the caller so this can back both pill-shaped chips and other shapes
 * (e.g. rounded-2xl buttons, circular date pickers) while staying visually
 * consistent.
 */
export function glassSurfaceClasses({
  selected,
  rewindSelected,
  interactive = true,
  className,
}: {
  selected?: boolean;
  rewindSelected?: boolean;
  interactive?: boolean;
  className?: string;
} = {}) {
  return cn(
    'border border-border-overlay-default/70 bg-background-neutral-default/55 shadow-large backdrop-blur-xl transition-[transform,background-color,box-shadow,border-color] duration-300',
    interactive && 'hover:bg-background-neutral-default/75 active:scale-[0.98]',
    selected &&
      !rewindSelected &&
      'border-border-overlay-default bg-background-neutral-default/88 shadow-large',
    rewindSelected &&
      'phoenix-rewind-selected border-background-brand-default/55 bg-background-brand-faded/35 shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-background-brand-default)_18%,transparent),0_10px_36px_color-mix(in_oklab,var(--color-background-brand-default)_14%,transparent)]',
    className,
  );
}

export function GlassChip({
  className,
  selected,
  rewindSelected,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
  rewindSelected?: boolean;
}) {
  return (
    <button
      type="button"
      {...props}
      aria-pressed={selected}
      className={glassSurfaceClasses({
        selected,
        rewindSelected,
        className: cn(
          'text-body-large-subtle text-foreground-neutral-strong w-full cursor-pointer rounded-full px-5 py-3.5 text-left',
          rewindSelected && 'text-foreground-brand-default font-medium',
          className,
        ),
      })}
    />
  );
}

export function GlassCheckRow({
  children,
  className,
  selected,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      disabled={disabled}
      className={glassSurfaceClasses({
        selected,
        interactive: !disabled,
        className: cn(
          'flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left',
          disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer',
          className,
        ),
      })}
      {...props}
    >
      <span className="text-body-large-subtle text-foreground-neutral-strong min-w-0 flex-1">
        {children}
      </span>
      <span
        aria-hidden
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-[background-color,border-color] duration-300',
          selected
            ? 'border-background-brand-default bg-background-brand-default'
            : 'border-border-neutral-default bg-background-neutral-default',
        )}
      >
        {selected ? (
          <Check
            className="text-foreground-neutral-inverse size-3"
            strokeWidth={3}
          />
        ) : null}
      </span>
    </button>
  );
}

export function GlassField({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    // oxlint-disable-next-line sword/no-rebuilt-primitives -- translucent glass field
    <input
      className={cn(
        'text-body-large-default text-foreground-neutral-strong placeholder:text-foreground-neutral-faded border-border-overlay-default/70 bg-background-neutral-default/55 shadow-large w-full rounded-full border px-5 py-3.5 backdrop-blur-xl outline-none',
        'focus:border-border-overlay-default focus:bg-background-neutral-default/80',
        className,
      )}
      {...props}
    />
  );
}
