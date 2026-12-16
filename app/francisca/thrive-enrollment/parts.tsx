'use client';

import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import { IconChevronDown } from '@/design/icons/chevron-down';
import { IconChevronRight } from '@/design/icons/chevron-right';
import { Avatar, AvatarFallback } from '@/design/components/avatar';
import { pressable } from '@/design/components/button';
import { cn } from '@/design/utils';
import gradient from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import { SwordLogo } from '@/design/assets/logos/sword';
import gradientLayer01 from './assets/gradient/layer-01.svg';
import gradientLayer02 from './assets/gradient/layer-02.svg';
import gradientLayer02Mobile from './assets/gradient/layer-02-mobile.svg';
import gradientLayer03 from './assets/gradient/layer-03.svg';
import quoteIcon from './assets/quote.svg';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Footprints,
  MapPin,
  Lightbulb,
  Plus,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { isValidElement, useRef, useState, type ReactNode } from 'react';

type ImageSource = string | { src: string };

// The design system's press timing, with a gentler scale for large cards.
const pressableCard = cn(
  pressable,
  'transition-[border-color,background-color,box-shadow,scale] motion-safe:active:not-disabled:not-data-disabled:scale-98',
);

export function ChoiceCard({
  label,
  description,
  image,
  imageClassName,
  isImageCompact = false,
  icon: Icon,
  iconTone,
  isSelected,
  isMulti = false,
  isDisabled = false,
  onSelect,
  children,
}: {
  label: string;
  description?: string;
  image?: ImageSource;
  imageClassName?: string;
  /** A small round photo, so the card is the regular height. */
  isImageCompact?: boolean;
  icon?: LucideIcon;
  /** Colours for the icon badge; brand blue when left out. */
  iconTone?: string;
  isSelected: boolean;
  isMulti?: boolean;
  /** Greyed out and not clickable, e.g. an option we don't offer yet. */
  isDisabled?: boolean;
  onSelect: () => void;
  /** Shown under the card once it's picked, as a follow-up question (its aria-label is the question). */
  children?: ReactNode;
}) {
  const isOpen = isSelected && !!children;
  const frame = cn(
    'w-full rounded-2xl border',
    // Figma web radio button: light brand fill and brand border when picked.
    isSelected
      ? 'border-background-brand-default bg-background-brand-faded/50'
      : isDisabled
        ? 'border-border-neutral-subtle bg-background-neutral-default'
        : 'border-border-neutral-default bg-background-neutral-default hover:border-border-neutral-strong',
  );
  const button = (
    <button
      type="button"
      role={isMulti ? 'checkbox' : 'radio'}
      aria-checked={isSelected}
      disabled={isDisabled}
      onClick={onSelect}
      className={cn(
        pressableCard,
        'flex min-h-[62px] w-full cursor-pointer items-center px-4 text-left',
        isDisabled && 'cursor-not-allowed opacity-50',
        image && !isImageCompact
          ? 'gap-5 py-4 lg:py-5'
          : Icon || image
            ? 'gap-4 py-3'
            : 'gap-4 py-3.5',
        isOpen ? 'rounded-t-2xl' : frame,
      )}
    >
      {image && (
        <img
          alt=""
          src={assetSrc(image)}
          className={cn(
            'bg-background-neutral-faded size-20 shrink-0 rounded-xl object-cover lg:size-24',
            isImageCompact && 'size-12 lg:size-12',
            imageClassName,
          )}
        />
      )}
      {Icon && !image && <IconBadge icon={Icon} size="small" tone={iconTone} />}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-body-large-subtle text-foreground-neutral-default">
          {label}
        </span>
        {description && (
          <span className="text-body-medium-default text-foreground-neutral-faded">
            {description}
          </span>
        )}
      </span>
      {isMulti && (
        <span
          className={cn(
            'flex size-6 shrink-0 items-center justify-center rounded-md border transition-colors',
            isSelected
              ? 'border-background-brand-default bg-background-brand-default text-foreground-neutral-inverse'
              : 'border-border-neutral-default',
          )}
        >
          {isSelected && <IconCheck className="size-4" />}
        </span>
      )}
    </button>
  );
  if (!isOpen) return button;
  // The text box's label becomes the follow-up question.
  const question =
    isValidElement<{ 'aria-label'?: string }>(children)
      ? children.props['aria-label']
      : undefined;
  return (
    <div className="flex flex-col">
      {button}
      <FollowUp label={question ?? ''}>{children}</FollowUp>
    </div>
  );
}

/**
 * Figma conditional question: a curved line from the answer above, then the
 * question and its text box.
 */
export function FollowUp({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      transition={{ duration: 0.25 }}
      className="scroll-mb-36 overflow-hidden"
      // Bring the new question into view, clear of the Continue button.
      onAnimationComplete={() =>
        ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }
      ref={ref}
    >
      <div className="flex gap-4 pt-6">
        <svg
          aria-hidden="true"
          width="25"
          height="33"
          viewBox="0 0 24.5 32.5"
          fill="none"
          className="text-(--color-border-neutral-default) shrink-0"
        >
          <path
            d="M0.5 0V16C0.5 24.8366 7.66344 32 16.5 32H24.5"
            stroke="currentColor"
          />
        </svg>
        <div className="flex min-w-0 flex-1 flex-col gap-4 pt-5">
          {label && (
            <p className="text-body-medium-strong text-foreground-neutral-default tracking-[0.2px]">
              {label}
            </p>
          )}
          <div className="[&_input]:text-body-medium-subtle [&_input]:h-16 [&_input]:px-4">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Chip({
  label,
  isSelected,
  onToggle,
}: {
  label: string;
  isSelected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isSelected}
      onClick={onToggle}
      className={cn(
        pressableCard,
        'bg-background-neutral-default text-body-medium-subtle text-foreground-neutral-default inline-flex min-h-12 max-w-full cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left',
        isSelected
          ? 'border-background-brand-default shadow-[inset_0_0_0_1px_var(--color-background-brand-default)]'
          : 'border-border-neutral-default hover:border-border-neutral-strong',
      )}
    >
      <span>{label}</span>
      <span className="text-foreground-brand-default shrink-0">
        {isSelected ? (
          <IconCheck className="size-4" />
        ) : (
          <Plus className="size-4" strokeWidth={2} />
        )}
      </span>
    </button>
  );
}

// Starts empty: no thumb and no value until the person touches it.
// onRelease fires when they let go, so feedback can wait until then.
export function Scale({
  value,
  min,
  max,
  step = 1,
  label,
  lowLabel,
  highLabel,
  isEmpty = false,
  onChange,
  onRelease,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  label: string;
  lowLabel: string;
  highLabel: string;
  isEmpty?: boolean;
  onChange: (value: number) => void;
  onRelease: (value: number) => void;
}) {
  // Empty: a grey dot waits in the middle; tapping it answers with that value.
  const middle = min + Math.round((max - min) / 2 / step) * step;
  const fill = isEmpty ? 0 : ((value - min) / (max - min)) * 100;
  return (
    <div className="flex flex-col gap-2">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={isEmpty ? middle : value}
        aria-label={label}
        onChange={(event) => onChange(Number(event.target.value))}
        onPointerUp={(event) => onRelease(Number(event.currentTarget.value))}
        onKeyUp={(event) => onRelease(Number(event.currentTarget.value))}
        style={{
          background: `linear-gradient(to right, var(--color-background-brand-default) ${fill}%, var(--color-border-neutral-default) ${fill}%)`,
        }}
        className={cn(
          'my-3 h-2 w-full cursor-pointer appearance-none rounded-full',
          '[&::-webkit-slider-thumb]:bg-background-neutral-default [&::-webkit-slider-thumb]:border-background-brand-default [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:shadow-md',
          '[&::-moz-range-thumb]:bg-background-neutral-default [&::-moz-range-thumb]:border-background-brand-default [&::-moz-range-thumb]:size-7 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2',
          isEmpty &&
            '[&::-moz-range-thumb]:border-border-neutral-strong [&::-webkit-slider-thumb]:border-border-neutral-strong [&::-webkit-slider-thumb]:shadow-none',
        )}
      />
      <div className="text-body-small-default text-foreground-neutral-faded flex justify-between">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </div>
  );
}

export function Consent({
  isChecked,
  onToggle,
  isCompact = false,
  children,
}: {
  isChecked: boolean;
  onToggle: () => void;
  isCompact?: boolean;
  children: ReactNode;
}) {
  return (
    <label
      className={cn(
        'text-foreground-neutral-default flex cursor-pointer items-start',
        isCompact
          ? 'text-body-small-default gap-3'
          : 'text-body-medium-default gap-4',
      )}
    >
      <span
        className={cn(
          'flex shrink-0 items-center justify-center border transition-colors',
          isCompact ? 'size-6 rounded-md' : 'size-8 rounded-lg',
          isChecked
            ? 'border-background-brand-default bg-background-brand-default text-foreground-neutral-inverse'
            : 'border-border-neutral-default bg-background-neutral-default',
        )}
      >
        {isChecked && (
          <IconCheck className={isCompact ? 'size-3.5' : 'size-4'} />
        )}
      </span>
      <input
        type="checkbox"
        className="sr-only"
        checked={isChecked}
        onChange={onToggle}
      />
      <span className={isCompact ? 'pt-0.5' : 'pt-1.5'}>{children}</span>
    </label>
  );
}

export function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'bg-background-neutral-default border-border-neutral-subtle flex flex-col gap-3 rounded-2xl border p-5',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-body-medium-strong text-foreground-brand-default tracking-[0.4px] uppercase">
      {children}
    </p>
  );
}

/** The soft gradient along the bottom of every screen (Figma: web-gradient-background). */
export function GradientBackground() {
  const layer = 'absolute max-w-none opacity-40 blur-[100px]';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <img
        alt=""
        src={assetSrc(gradientLayer02Mobile)}
        className={cn(layer, 'bottom-[-640px] left-1/2 size-[800px] -translate-x-1/2 lg:hidden')}
      />
      <img
        alt=""
        src={assetSrc(gradientLayer02)}
        className={cn(layer, 'bottom-[-1840px] left-1/2 size-[2000px] -translate-x-1/2 max-lg:hidden')}
      />
      <img
        alt=""
        src={assetSrc(gradientLayer03)}
        className={cn(layer, 'right-[-120px] bottom-[-400px] size-[480px]')}
      />
      <img
        alt=""
        src={assetSrc(gradientLayer01)}
        className={cn(layer, 'bottom-[-160px] left-[-80px] size-[240px]')}
      />
    </div>
  );
}

export function Footer({
  label = 'Continue',
  missing,
  secondary,
  onContinue,
}: {
  label?: string;
  /** What's still needed. The button stays enabled, and pressing it shows this. */
  missing?: string | false;
  secondary?: { label: string; onClick: () => void };
  onContinue: () => void;
}) {
  const [isReminding, setIsReminding] = useState(false);
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-3 [mask-image:linear-gradient(to_bottom,transparent,black_24px)] px-6 py-6 backdrop-blur-xl lg:py-8">
      <p
        role="alert"
        className="text-body-medium-subtle text-foreground-negative-default text-center empty:hidden"
      >
        {isReminding && missing}
      </p>
      <div
        className={cn(
          'flex w-full max-w-(--breakpoint-md) gap-4 lg:w-auto',
          secondary ? 'flex-col gap-3 lg:w-80' : 'flex-row justify-center',
        )}
      >
        <button
          type="button"
          onClick={missing ? () => setIsReminding(true) : onContinue}
          className={cn(
            'text-body-medium-strong text-foreground-neutral-inverse bg-background-brand-default hover:bg-background-brand-strong flex h-12 cursor-pointer items-center justify-center rounded-2xl px-8 transition-colors',
            !secondary && 'flex-1 lg:min-w-[180px] lg:flex-none',
          )}
        >
          {label}
        </button>
        {secondary && (
          <button
            type="button"
            onClick={secondary.onClick}
            className="text-body-medium-strong border-border-neutral-strong hover:bg-background-neutral-subtle flex h-12 cursor-pointer items-center justify-center rounded-2xl border px-8 transition-colors"
          >
            {secondary.label}
          </button>
        )}
      </div>
    </div>
  );
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Previous"
      className="text-foreground-neutral-default hover:bg-background-neutral-subtle flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors lg:size-12"
    >
      <ArrowLeft className="size-5" strokeWidth={1.5} />
    </button>
  );
}

export function IconBadge({
  icon: Icon,
  size = 'medium',
  tone,
}: {
  icon: LucideIcon;
  size?: 'small' | 'medium' | 'large';
  /** Background and icon colour classes, to replace the brand blue. */
  tone?: string;
}) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center rounded-xl',
        tone ?? 'bg-(--color-product-100) text-(--color-product-900)',
        size === 'small' && 'size-12',
        size === 'medium' && 'size-16',
        size === 'large' && 'size-24',
      )}
    >
      <Icon
        className={cn(
          size === 'small' && 'size-6',
          size === 'medium' && 'size-8',
          size === 'large' && 'size-12',
        )}
        strokeWidth={1.5}
      />
    </span>
  );
}

export function Tile({
  label,
  icon,
  image,
  imageClassName,
  isSelected,
  isMulti = false,
  isCompact = false,
  onSelect,
}: {
  label: string;
  description?: string;
  isCompact?: boolean;
  icon?: LucideIcon;
  image?: ImageSource;
  imageClassName?: string;
  isSelected: boolean;
  isMulti?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role={isMulti ? 'checkbox' : 'radio'}
      aria-checked={isSelected}
      onClick={onSelect}
      className={cn(
        pressableCard,
        'group relative flex w-full cursor-pointer flex-col rounded-2xl border',
        image
          ? 'overflow-hidden text-left'
          : 'min-h-36 items-center justify-center gap-3 px-3 py-5 text-center',
        isSelected
          ? 'border-background-brand-default bg-background-brand-faded/40 shadow-[inset_0_0_0_1px_var(--color-background-brand-default)]'
          : 'bg-background-neutral-default border-border-neutral-default hover:border-border-neutral-strong',
      )}
    >
      {image ? (
        <>
          {/* Photo fills the card; the arrow row says it's tappable. */}
          <img
            alt=""
            src={assetSrc(image)}
            className={cn(
              'bg-background-neutral-faded aspect-4/3 w-full object-cover lg:aspect-square',
              imageClassName,
            )}
          />
          <span
            className={cn(
              'flex items-center justify-between gap-2 px-4 py-3',
              isCompact && 'max-md:px-3 max-md:py-2',
            )}
          >
            <span className="text-body-medium-subtle text-foreground-neutral-default">
              {label}
            </span>
            <IconChevronRight className="text-foreground-neutral-faded size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </span>
        </>
      ) : (
        <>
          {icon && <IconBadge icon={icon} />}
          <span className="text-body-medium-subtle text-foreground-neutral-default">
            {label}
          </span>
        </>
      )}
      {isSelected && (
        <span className="bg-background-brand-default text-foreground-neutral-inverse absolute top-3 right-3 flex size-6 items-center justify-center rounded-full">
          <IconCheck className="size-3.5" />
        </span>
      )}
    </button>
  );
}

export function Hero({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'bg-background-brand-faded relative isolate flex min-h-56 items-center justify-center overflow-hidden rounded-3xl px-6 py-8 lg:min-h-72',
        className,
      )}
    >
      <img
        alt=""
        src={assetSrc(gradient)}
        className="absolute inset-0 -z-10 size-full scale-150 object-cover mix-blend-multiply"
      />
      {children}
    </div>
  );
}

export function SectionProgress({
  names,
  sections,
  section,
  step,
}: {
  names: string[];
  sections: number[];
  section: number;
  step: number;
}) {
  return (
    <div className="flex flex-col items-center gap-2 lg:gap-3">
      <span
        aria-current="step"
        className="text-body-medium-strong lg:text-body-large-strong text-foreground-neutral-default tracking-[0.2px]"
      >
        {names[section]}
      </span>
      <div className="flex w-40 gap-1 lg:w-60" aria-hidden="true">
        {sections.map((size, index) => {
          const fill =
            index < section ? 1 : index === section ? (step + 1) / size : 0;
          return (
            <span
              key={index}
              className="bg-background-neutral-strong relative h-1 flex-1 overflow-hidden rounded-full"
            >
              <motion.span
                className="bg-background-brand-default absolute inset-y-0 left-0 rounded-full"
                initial={false}
                animate={{ width: `${fill * 100}%` }}
                transition={{ duration: 0.8, ease: [0.4, 0.8, 0.2, 1] }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function FeatureList({
  items,
}: {
  items: { icon: LucideIcon; head: string; body: string }[];
}) {
  return (
    <ul className="flex flex-col gap-5">
      {items.map((item) => (
        <li key={item.head} className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-(--color-product-100) text-(--color-product-900)">
            <item.icon className="size-6" strokeWidth={1.5} />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="text-body-large-strong">{item.head}</span>
            <span className="text-body-medium-default text-foreground-neutral-faded">
              {item.body}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function AreaCard({
  label,
  image,
  onSelect,
}: {
  label: string;
  image: ImageSource;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={false}
      onClick={onSelect}
      className={cn(
        pressableCard,
        'group bg-background-neutral-default border-border-neutral-subtle flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left shadow-sm hover:shadow-md',
      )}
    >
      <span className="relative block overflow-hidden">
        <img
          alt=""
          src={assetSrc(image)}
          className="aspect-3/4 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 lg:aspect-square"
        />
      </span>
      <span className="text-foreground-neutral-default relative flex flex-1 items-center justify-between gap-2 px-4 py-3">
        <span className="text-body-medium-strong">{label}</span>
        <IconChevronRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}

/** Figma intro card: photo on top, label and a round chevron below. */
export function GenderCard({
  label,
  image,
  imageClassName,
  onSelect,
}: {
  label: string;
  image: ImageSource;
  imageClassName?: string;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={false}
      onClick={onSelect}
      className={cn(
        pressableCard,
        'group bg-background-neutral-default border-border-neutral-subtle hover:border-border-neutral-strong flex flex-1 cursor-pointer flex-col gap-4 rounded-3xl border p-1 pb-4 text-left',
      )}
    >
      <span className="relative block h-[264px] overflow-hidden rounded-[20px]">
        <img
          alt=""
          src={assetSrc(image)}
          className={cn(
            'size-full object-cover',
            imageClassName,
          )}
        />
      </span>
      <span className="text-foreground-neutral-default flex items-center justify-between gap-2 px-4">
        <span className="text-title-small-strong">{label}</span>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full">
          <IconChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </span>
    </button>
  );
}

export function SummaryCard({ rows }: { rows: [string, string][] }) {
  return (
    <Card className="gap-0 py-1">
      {rows.map(([label, value], index) => (
        <div
          key={label}
          className={cn(
            'flex items-baseline justify-between gap-4 py-3.5',
            index < rows.length - 1 && 'border-border-neutral-faded border-b',
          )}
        >
          <span className="text-body-medium-default text-foreground-neutral-faded">
            {label}
          </span>
          <span className="text-body-medium-strong shrink-0 text-right">
            {value}
          </span>
        </div>
      ))}
    </Card>
  );
}

// Without a head, the body is the message: shown larger, in the main text colour.
export function Insight({ head, body }: { head?: string; body: ReactNode }) {
  return (
    <div className="bg-background-brand-default/10 flex gap-4 rounded-2xl p-5">
      <Lightbulb
        className={cn(
          'text-foreground-brand-default size-5 shrink-0',
          head ? 'mt-0.5' : 'mt-0.5 lg:mt-1',
        )}
      />
      <div className="flex flex-col gap-1">
        {head && (
          <span className="text-body-large-strong text-foreground-neutral-default">
            {head}
          </span>
        )}
        <span
          className={
            head
              ? 'text-body-medium-default text-foreground-neutral-faded'
              : 'text-body-large-default text-foreground-neutral-default'
          }
        >
          {body}
        </span>
      </div>
    </div>
  );
}

/**
 * The reply under a picked option. Opening and closing share one curve, so when
 * the pick changes the cards in between glide instead of jumping.
 */
export function ChoiceFeedback({
  isOpen,
  children,
}: {
  isOpen: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isReduced = useReducedMotion();
  const height = {
    duration: isReduced ? 0 : 0.4,
    ease: [0.4, 0.8, 0.2, 1] as const,
  };
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          ref={ref}
          initial="closed"
          animate="open"
          exit="closed"
          variants={{
            open: {
              height: 'auto',
              opacity: 1,
              transition: {
                height,
                opacity: { duration: 0.25, delay: 0.1, ease: 'easeOut' },
              },
            },
            closed: {
              height: 0,
              opacity: 0,
              transition: {
                height,
                opacity: { duration: 0.15, ease: 'easeOut' },
              },
            },
          }}
          className="scroll-mb-32 overflow-hidden"
          onAnimationComplete={(state) => {
            if (state === 'open')
              ref.current?.scrollIntoView({
                behavior: isReduced ? 'auto' : 'smooth',
                block: 'nearest',
              });
          }}
        >
          <div className="pt-3">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Where each body area sits on the figure (front view, so the person's left is
// on the viewer's right). Sided areas list [right, left].
export const BODY_SPOTS: Record<string, [number, number][]> = {
  neck: [[60, 45]],
  back: [[60, 100]],
  upper: [[60, 78]],
  lower: [[60, 116]],
  shoulder: [
    [39, 60],
    [81, 60],
  ],
  elbow: [
    [29, 103],
    [91, 103],
  ],
  wrist: [
    [22, 146],
    [98, 146],
  ],
  hip: [
    [47, 134],
    [73, 134],
  ],
  knee: [
    [48, 198],
    [72, 198],
  ],
  ankle: [
    [47, 256],
    [73, 256],
  ],
};

/** A simple body figure with a pulsing dot on the area that hurts. */
export function BodyMap({ area, side }: { area: string; side?: string }) {
  const all = BODY_SPOTS[area] ?? BODY_SPOTS.back;
  const spots =
    all.length === 2 && side === 'right'
      ? [all[0]]
      : all.length === 2 && side === 'left'
        ? [all[1]]
        : all;
  return (
    <svg
      viewBox="0 0 120 280"
      className="mx-auto h-auto max-h-64 w-full lg:max-h-80"
      aria-hidden
    >
      <defs>
        <linearGradient id="body-fill" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0"
            className="[stop-color:var(--color-background-brand-default)] [stop-opacity:0.3]"
          />
          <stop
            offset="1"
            className="[stop-color:var(--color-background-brand-default)] [stop-opacity:0.16]"
          />
        </linearGradient>
      </defs>
      <g fill="url(#body-fill)">
        {/* Head and neck */}
        <ellipse cx="60" cy="23" rx="13" ry="15.5" />
        <path d="M54 35 h12 v14 h-12 z" />
        {/* Torso, shoulders to hips */}
        <path d="M45 47 Q60 44 75 47 L83 50 Q91 53 90 62 L86 92 Q82 104 81 116 L83 138 Q72 147 60 147 Q48 147 37 138 L39 116 Q38 104 34 92 L30 62 Q29 53 37 50 Z" />
        {/* Arms, tapering to the hands */}
        <path d="M31 56 Q25 58 24 68 L22 100 L17 146 Q16 153 21 154 Q26 155 27 148 L34 104 L38 72 Z" />
        <path d="M89 56 Q95 58 96 68 L98 100 L103 146 Q104 153 99 154 Q94 155 93 148 L86 104 L82 72 Z" />
        {/* Legs, tapering to the feet */}
        <path d="M38 134 Q36 168 41 198 L42 252 Q40 262 46 264 L54 264 Q57 262 54 254 L55 198 Q59 172 59 146 Z" />
        <path d="M82 134 Q84 168 79 198 L78 252 Q80 262 74 264 L66 264 Q63 262 66 254 L65 198 Q61 172 61 146 Z" />
      </g>
      {spots.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle
            cx={x}
            cy={y}
            r="16"
            className="fill-background-brand-default/15"
          />
          <circle
            cx={x}
            cy={y}
            r="9"
            className="fill-background-brand-default/30 animate-ping"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
          <circle
            cx={x}
            cy={y}
            r="6"
            className="fill-background-brand-default stroke-background-neutral-default"
            strokeWidth="2"
          />
        </g>
      ))}
    </svg>
  );
}

/** "Analyzing your answers": pulsing rings around the Sword mark and a checklist that ticks off. */
export function AnalyzingScreen({
  title,
  load,
  items,
}: {
  title: string;
  load: number;
  items: string[];
}) {
  const share = 100 / items.length;
  return (
    <div className="relative isolate flex min-h-full flex-1 flex-col items-center overflow-hidden px-6 pt-6 pb-16 lg:pt-10">
      <motion.img
        alt=""
        src={assetSrc(gradient)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="absolute inset-x-0 bottom-0 -z-10 h-3/5 w-full [mask-image:linear-gradient(to_bottom,transparent,black_60%)] object-cover"
      />
      <div className="relative flex size-64 items-center justify-center lg:size-72">
        {/* Rings ripple out from the logo one by one, then keep breathing. */}
        {[0, 1, 2].map((ring) => (
          <motion.span
            key={ring}
            className="absolute flex items-center justify-center"
            style={{
              width: `${44 + ring * 28}%`,
              height: `${44 + ring * 28}%`,
            }}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.25 + ring * 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.span
              className="border-background-brand-default size-full rounded-full border-2"
              initial={{ opacity: 0.8 - ring * 0.25 }}
              animate={{
                opacity: [0.8 - ring * 0.25, 0.2, 0.8 - ring * 0.25],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: 1.1 + ring * 0.3,
                ease: 'easeInOut',
              }}
            />
          </motion.span>
        ))}
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <SwordLogo viewBox="0 3 34 61" className="h-14 w-8" />
        </motion.span>
      </div>
      <div className="flex w-full max-w-(--breakpoint-sm) flex-col items-center gap-8 pt-6">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center font-serif text-[28px] leading-9 tracking-[-0.4px]"
        >
          {title}
        </motion.h1>
        <ul className="flex flex-col gap-5" aria-live="polite">
          {items.map((item, index) => {
            const isDone = load >= (index + 1) * share - 0.5;
            const isNow = !isDone && load >= index * share;
            // One at a time: the next point appears once the one before is checked.
            if (!isDone && !isNow) return null;
            return (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index === 0 ? 0.8 : 0 }}
                className="text-body-large-default flex items-center gap-4"
              >
                <span className="flex size-6 shrink-0 items-center justify-center">
                  {isDone ? (
                    <motion.span
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-background-brand-default text-foreground-neutral-inverse flex size-6 items-center justify-center rounded-full"
                    >
                      <IconCheck className="size-3.5" />
                    </motion.span>
                  ) : (
                    <span className="border-background-brand-default size-5 animate-spin rounded-full border-2 border-t-transparent" />
                  )}
                </span>
                {item}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/** Mild / Moderate / Severe bar, filled up to their pain score. */
export function SeverityBar({ pain }: { pain: number }) {
  const level = pain <= 3 ? 0 : pain <= 6 ? 1 : 2;
  return (
    <div className="flex flex-col gap-3">
      <div className="text-body-medium-default flex justify-between">
        {['Mild', 'Moderate', 'Severe'].map((label, index) => (
          <span
            key={label}
            className={
              index === level
                ? 'text-body-medium-strong'
                : 'text-foreground-neutral-faded'
            }
          >
            {label}
          </span>
        ))}
      </div>
      <div className="bg-background-neutral-subtle h-2.5 overflow-hidden rounded-full">
        <motion.div
          className="from-background-brand-default/50 to-background-brand-default h-full rounded-full bg-linear-to-r"
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(8, pain * 10)}%` }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

/** Small tiles that play back their key answers. */
export function AnswerTiles({ tiles }: { tiles: [string, string][] }) {
  return (
    <div className="grid grid-cols-2 gap-3 [&>*:last-child:nth-child(odd)]:col-span-2">
      {tiles.map(([label, value]) => (
        <div
          key={label}
          className="bg-background-neutral-faded flex flex-col gap-1 rounded-2xl p-4"
        >
          <span className="text-body-small-default text-foreground-neutral-faded">
            {label}
          </span>
          <span className="text-body-medium-strong">{value}</span>
        </div>
      ))}
    </div>
  );
}

/** Two curves on a soft gradient: Sword members rise higher and sooner. */
export function ComparisonChart() {
  const ends = [
    { label: 'Sword members', x: 76, y: 31, isMain: true },
    { label: 'Traditional PT', x: 76, y: 62, isMain: false },
  ];
  return (
    <div className="bg-background-brand-faded relative isolate aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-video">
      <img
        alt=""
        src={assetSrc(gradient)}
        className="absolute inset-0 -z-10 size-full scale-150 object-cover opacity-60 mix-blend-multiply"
      />
      <svg
        viewBox="0 0 300 200"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden
      >
        {[62, 124, 176].map((y) => (
          <line
            key={y}
            x1="0"
            x2="300"
            y1={y}
            y2={y}
            className="stroke-background-neutral-default"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <motion.path
          d="M-5 196 C 80 196, 140 130, 228 124"
          fill="none"
          className="stroke-background-brand-default/40"
          strokeWidth="10"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.6, ease: 'easeInOut' }}
        />
        <motion.path
          d="M-5 176 C 70 170, 120 66, 228 62"
          fill="none"
          className="stroke-background-brand-default"
          strokeWidth="10"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }}
        />
      </svg>
      {ends.map((end, index) => (
        <motion.div
          key={end.label}
          className="absolute flex -translate-x-1/2 -translate-y-full flex-col items-center gap-2 pb-0"
          style={{ left: `${end.x}%`, top: `${end.y}%` }}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 1.7 + index * 0.2 }}
        >
          <span
            className={cn(
              'bg-background-neutral-default/80 rounded-full px-3 py-1.5 whitespace-nowrap backdrop-blur',
              end.isMain
                ? 'text-body-small-strong text-foreground-brand-default'
                : 'text-body-small-default',
            )}
          >
            {end.label}
          </span>
          <span className="bg-background-neutral-default border-background-brand-default size-3 translate-y-1.5 rounded-full border-2" />
        </motion.div>
      ))}
    </div>
  );
}

export interface MemberQuote {
  name: string;
  condition: string;
  quote: string;
  /** Members without a photo get their initial instead. */
  photo?: ImageSource;
}

/** Swipeable member quotes. */
export function QuoteCarousel({ quotes }: { quotes: MemberQuote[] }) {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 [scrollbar-width:none] gap-3 overflow-x-auto scroll-smooth px-6 pb-2 lg:-mx-10 lg:scroll-px-10 lg:px-10">
      {quotes.map(({ name, condition, quote, photo }) => (
        <figure
          key={name}
          className="border-border-neutral-subtle bg-background-neutral-default flex w-[82%] shrink-0 snap-start flex-col justify-between gap-8 rounded-3xl border p-6 lg:w-[58%]"
        >
          <div className="flex flex-col gap-2">
            <img alt="" src={assetSrc(quoteIcon)} width={32} height={32} />
            <blockquote className="text-body-large-default">{quote}</blockquote>
          </div>
          <figcaption className="flex items-center gap-3">
            {photo ? (
              <img
                alt=""
                src={assetSrc(photo)}
                className="size-12 shrink-0 rounded-full object-cover"
              />
            ) : (
              <Avatar className="size-12 bg-linear-to-r from-[#fff2f3] to-[#eaf2fe]">
                <AvatarFallback className="text-foreground-brand-default text-lg font-bold">
                  {name[0]}
                </AvatarFallback>
              </Avatar>
            )}
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-body-large-strong">{name}</span>
              <span className="text-body-medium-default text-foreground-neutral-faded">
                {condition}
              </span>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Results: where they are today, an arrow, and where they want to be. */
const PAIN_WORDS = ['No pain', 'Mild', 'Moderate', 'Severe'];

export function TodayToGoal({
  area,
  areaLabel,
  side,
  facts,
  pain,
  goalIcon: GoalIcon,
  goal,
}: {
  area: string;
  /** Shown as a tag on the body, e.g. "Lower back". */
  areaLabel: string;
  side?: string;
  facts: [string, string][];
  /** 0–10, drawn as a small meter under the facts. */
  pain?: number;
  goalIcon: LucideIcon;
  goal: string;
}) {
  // Pull the facts apart so each layout can place them its own way.
  const painWord = facts
    .find(([label]) => label === 'Pain level')?.[1]
    .split(' · ')[1];
  const since = facts.find(([label]) => label.startsWith('Since'));
  const hardest =
    facts.find(([label]) => label === 'Hardest right now')?.[1].split(', ') ??
    [];
  // Where the "You" marker sits on the 0–10 scale, in %.
  const markerAt = pain === undefined ? 0 : (pain / 10) * 100;
  return (
    <div className="border-border-neutral-subtle relative grid overflow-hidden rounded-3xl border lg:grid-cols-2">
      {/* Today */}
      <div className="bg-background-neutral-default flex flex-col gap-5 p-5 lg:p-6 lg:pr-8">
        <div className="flex flex-col">
          <span className="text-body-large-strong">Your care profile</span>
          <span className="text-body-small-default text-foreground-neutral-faded">
            Where you’re starting from
          </span>
        </div>
        <div className="flex flex-col gap-5">
          {pain !== undefined && (
            <div className="border-border-neutral-subtle flex flex-col gap-3 rounded-2xl border p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-body-medium-strong">Pain level</span>
                <span className="text-body-small-default text-foreground-neutral-faded">
                  Last week
                </span>
              </div>
              <div className="relative mt-9">
                <div className="h-2 rounded-full bg-linear-to-r from-(--color-teal-200) via-(--color-blue-300) to-(--color-red-400)" />
                <motion.div
                  initial={{ left: '0%', opacity: 0 }}
                  animate={{ left: `${markerAt}%`, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                  className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                >
                  <span
                    className={cn(
                      'bg-background-brand-default text-foreground-neutral-inverse text-body-small-strong absolute bottom-full mb-2.5 rounded-lg px-2.5 py-1 whitespace-nowrap shadow-sm',
                      // Keep the tag inside the card at the ends.
                      markerAt <= 10
                        ? 'left-0 -translate-x-2'
                        : markerAt >= 90
                          ? 'right-0 translate-x-2'
                          : 'left-1/2 -translate-x-1/2',
                    )}
                  >
                    You · {pain}
                  </span>
                  <span className="bg-background-neutral-default border-background-brand-default size-5 rounded-full border-[5px] shadow-md" />
                </motion.div>
              </div>
              <div className="text-body-small-default text-foreground-neutral-faded grid grid-cols-4">
                {PAIN_WORDS.map((word, i) => (
                  <span
                    key={word}
                    className={cn(
                      i === 0
                        ? 'text-left'
                        : i === 3
                          ? 'text-right'
                          : 'text-center',
                      word === painWord &&
                        'text-foreground-neutral-default text-body-small-strong',
                    )}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className="flex items-center gap-4">
            <ul className="flex min-w-0 flex-1 flex-col gap-4">
              {(
                [
                  [MapPin, 'Focus area', areaLabel],
                  ...(since ? [[CalendarDays, since[0], since[1]]] : []),
                  ...(hardest.length
                    ? [[Footprints, 'Hardest right now', hardest.join(', ')]]
                    : []),
                ] as [LucideIcon, string, string][]
              ).map(([Icon, label, value]) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--color-product-100) text-(--color-product-900)">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-body-small-default text-foreground-neutral-faded">
                      {label}
                    </span>
                    <span className="text-body-medium-strong">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="w-20 shrink-0">
              <BodyMap area={area} side={side} />
            </div>
          </div>
        </div>
      </div>
      {/* Your goal, on the brand gradient */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="bg-background-brand-default/10 relative flex flex-col justify-center gap-4 overflow-hidden p-5 lg:p-8 lg:pl-12"
      >
        <img
          alt=""
          src={assetSrc(gradient)}
          className="absolute -right-1/4 -bottom-1/2 w-[140%] max-w-none opacity-70"
        />
        <span className="bg-background-neutral-default text-foreground-brand-default relative flex size-14 items-center justify-center rounded-xl shadow-sm">
          <GoalIcon className="size-7" strokeWidth={1.5} />
        </span>
        <span className="relative flex flex-col gap-1">
          <span className="text-body-small-strong text-foreground-brand-default">
            Your goal
          </span>
          <span className="text-title-large-strong">{goal}</span>
        </span>
      </motion.div>
      {/* Arrow sitting on the seam between today and the goal */}
      <motion.span
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.4 }}
        className="bg-background-neutral-default text-foreground-brand-default border-border-neutral-subtle absolute top-1/2 left-1/2 z-10 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border shadow-md max-lg:hidden"
      >
        <ArrowRight className="size-5" />
      </motion.span>
    </div>
  );
}

/** What the answers mean, written as plain insights (no person attached). */
export function AnswerInsights({
  items,
}: {
  items: { icon: LucideIcon; head: string; body: string }[];
}) {
  return (
    <div className="bg-background-brand-default/5 flex flex-col gap-5 rounded-3xl p-5 lg:p-6">
      <span className="text-body-large-strong">What your answers tell us</span>
      <ul className="flex flex-col gap-5">
        {items.map(({ icon: Icon, head, body }, i) => (
          <motion.li
            key={head}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.15 }}
            className="flex items-start gap-4"
          >
            <span className="bg-background-neutral-default text-foreground-brand-default flex size-10 shrink-0 items-center justify-center rounded-xl">
              <Icon className="size-5" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-body-medium-strong">{head}</span>
              <span className="text-body-medium-default text-foreground-neutral-faded">
                {body}
              </span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** A short note on what the answers mean, in Sword's voice. */
export function ClinicianNote({ children }: { children: ReactNode }) {
  return (
    <div className="border-border-neutral-subtle flex flex-col gap-4 rounded-3xl border p-5 lg:p-6">
      <div className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--color-product-100)">
          <SwordLogo viewBox="0 3 34 61" className="h-5 w-auto" />
        </span>
        <div className="flex flex-col">
          <span className="text-body-medium-strong">
            Our take on your answers
          </span>
          <span className="text-body-small-default text-foreground-neutral-faded">
            What this means for your plan
          </span>
        </div>
      </div>
      <p className="text-body-large-default">{children}</p>
    </div>
  );
}

/** A vertical path of milestones, from the first week to the goal. */
export function Milestones({
  steps,
}: {
  steps: { when: string; head: string; body: string; icon?: LucideIcon }[];
}) {
  return (
    <ol className="flex flex-col">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const StepIcon = step.icon;
        return (
          <motion.li
            key={step.when}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.25, duration: 0.5 }}
            className="flex gap-4"
          >
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full',
                  isLast
                    ? 'bg-background-brand-default text-foreground-neutral-inverse'
                    : 'border-background-brand-default text-foreground-brand-default border-2',
                )}
              >
                {StepIcon ? (
                  <StepIcon className="size-4" />
                ) : (
                  <span className="text-body-small-strong">{index + 1}</span>
                )}
              </span>
              {!isLast && (
                <span className="bg-background-brand-default/30 my-1 w-0.5 flex-1" />
              )}
            </div>
            <div className={cn('flex flex-col gap-1', !isLast && 'pb-6')}>
              <span className="text-body-small-strong text-foreground-brand-default">
                {step.when}
              </span>
              <span className="text-body-large-strong">{step.head}</span>
              <span className="text-body-medium-default text-foreground-neutral-faded">
                {step.body}
              </span>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}

// Each time of day gets its own sky: dawn, daylight, dusk, and a neutral mix.
const SKIES: Record<string, { sky: string; icon: string; hint: string }> = {
  morning: {
    sky: 'from-red-100 via-red-50 to-blue-50',
    icon: 'text-red-500',
    hint: 'Before 12 pm',
  },
  afternoon: {
    sky: 'from-blue-200 via-blue-100 to-teal-50',
    icon: 'text-blue-600',
    hint: '12 to 6 pm',
  },
  evening: {
    sky: 'from-(--color-lilac-300) via-(--color-lilac-100) to-red-50',
    icon: 'text-(--color-lilac-800)',
    hint: 'After 6 pm',
  },
  varies: {
    sky: 'from-gray-100 via-gray-50 to-blue-50',
    icon: 'text-foreground-neutral-faded',
    hint: 'Whenever I can',
  },
};

// Each goal gets its own colored scene, so the grid reads at a glance.
export const GOAL_SCENES: Record<string, { sky: string; icon: string; hint: string }> =
  {
    hiking: {
      sky: 'from-teal-200 via-teal-100 to-blue-50',
      icon: 'text-teal-700',
      hint: 'Trails, parks and nature',
    },
    kids: {
      sky: 'from-red-200 via-red-100 to-red-50',
      icon: 'text-red-600',
      hint: 'Lifting, chasing, playing',
    },
    garden: {
      sky: 'from-green-200 via-green-100 to-teal-50',
      icon: 'text-green-700',
      hint: 'Bending, kneeling, carrying',
    },
    travel: {
      sky: 'from-blue-200 via-blue-100 to-blue-50',
      icon: 'text-blue-700',
      hint: 'Long flights and drives',
    },
    sport: {
      sky: 'from-(--color-lilac-300) via-(--color-lilac-100) to-blue-50',
      icon: 'text-(--color-lilac-800)',
      hint: 'Running, lifting, playing',
    },
    myself: {
      sky: 'from-blue-300 via-(--color-lilac-200) to-(--color-lilac-50)',
      icon: 'text-blue-800',
      hint: 'Confident in my body',
    },
    work: {
      sky: 'from-gray-200 via-gray-100 to-blue-50',
      icon: 'text-gray-700',
      hint: 'Sitting, standing, focusing',
    },
    other: {
      sky: 'from-gray-100 via-gray-50 to-blue-50',
      icon: 'text-foreground-neutral-faded',
      hint: 'Tell us in your own words',
    },
  };

/** A goal option with its own colored scene. */
export function GoalTile(props: {
  id: string;
  label: string;
  icon?: LucideIcon;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return <SceneTile {...props} scene={GOAL_SCENES[props.id]} />;
}

/** A tile with a small sky scene for each time of day. */
export function TimeTile(props: {
  id: string;
  label: string;
  icon?: LucideIcon;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return <SceneTile {...props} scene={SKIES[props.id]} />;
}

function SceneTile({
  label,
  icon: Icon,
  scene,
  isSelected,
  onSelect,
}: {
  label: string;
  icon?: LucideIcon;
  scene?: { sky: string; icon: string; hint: string };
  isSelected: boolean;
  onSelect: () => void;
}) {
  const sky = scene ?? SKIES.varies;
  return (
    <ListCard
      label={label}
      hint={sky.hint}
      isSelected={isSelected}
      onSelect={onSelect}
      media={
        <span
          className={cn(
            'flex size-full items-center justify-center bg-linear-to-b',
            sky.sky,
          )}
        >
          {Icon && <Icon className={cn('size-6', sky.icon)} strokeWidth={1.5} />}
        </span>
      }
    />
  );
}

/**
 * A 48px picture on the left, the same size as the icons on the other options,
 * and the label on the right. Two per row on wider screens, one per row on phones.
 */
export function ListCard({
  label,
  hint,
  media,
  image,
  isSelected,
  onSelect,
}: {
  label: string;
  hint?: string;
  /** A photo… */
  image?: ImageSource;
  /** …or anything else to show in the square. */
  media?: ReactNode;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={isSelected}
      onClick={onSelect}
      className={cn(
        pressableCard,
        'group flex w-full cursor-pointer items-center gap-4 rounded-2xl border px-4 py-3 text-left',
        isSelected
          ? 'border-background-brand-default bg-background-brand-faded/50'
          : 'border-border-neutral-default bg-background-neutral-default hover:border-border-neutral-strong',
      )}
    >
      <span className="bg-background-neutral-faded relative size-12 shrink-0 overflow-hidden rounded-xl">
        {image ? (
          <img
            alt=""
            src={assetSrc(image)}
            className="size-full object-cover"
          />
        ) : (
          media
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-body-large-subtle text-foreground-neutral-default">
          {label}
        </span>
        {hint && (
          <span className="text-body-small-default text-foreground-neutral-faded">
            {hint}
          </span>
        )}
      </span>
    </button>
  );
}

const fieldBox =
  'border-border-neutral-default bg-background-neutral-default text-body-medium-default text-foreground-neutral-default focus-visible:ring-background-brand-default h-[52px] w-full rounded-2xl border px-4 focus-visible:ring-2 focus-visible:outline-none';

/** Date of birth: number keypad, and the slashes fill in as you type. */
export function DateField({ label }: { label: string }) {
  const [value, setValue] = useState('');
  const digits = value.replace(/\D/g, '');
  const month = Number(digits.slice(0, 2));
  const day = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4, 8));
  const thisYear = new Date().getFullYear();
  const error =
    digits.length >= 2 && (month < 1 || month > 12)
      ? 'Enter a month from 01 to 12'
      : digits.length >= 4 && (day < 1 || day > 31)
        ? 'Enter a day from 01 to 31'
        : digits.length === 8 && (year < 1900 || year > thisYear - 18)
          ? 'You need to be 18 or older to join'
          : null;
  return (
    <label className="flex flex-col gap-3">
      <span className="text-body-medium-strong">{label}</span>
      <input
        inputMode="numeric"
        autoComplete="bday"
        placeholder="MM / DD / YYYY"
        value={value}
        aria-invalid={!!error}
        onChange={(event) => {
          const d = event.target.value.replace(/\D/g, '').slice(0, 8);
          setValue(
            [d.slice(0, 2), d.slice(2, 4), d.slice(4, 8)]
              .filter(Boolean)
              .join(' / '),
          );
        }}
        className={cn(
          fieldBox,
          'placeholder:text-foreground-neutral-faded tabular-nums',
          error && 'border-border-negative-default',
        )}
      />
      {error && (
        <span className="text-body-small-default text-foreground-negative-default">
          {error}
        </span>
      )}
    </label>
  );
}

const US_STATES = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'District of Columbia',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
];

/** State picker: the phone's own list on mobile, a dropdown on desktop. */
export function StateSelect({ label }: { label: string }) {
  const [value, setValue] = useState('');
  return (
    <label className="flex flex-col gap-3">
      <span className="text-body-medium-strong">{label}</span>
      <span className="relative">
        <select
          value={value}
          autoComplete="address-level1"
          onChange={(event) => setValue(event.target.value)}
          className={cn(
            fieldBox,
            'cursor-pointer appearance-none pr-12',
            !value && 'text-foreground-neutral-faded',
          )}
        >
          <option value="" disabled>
            Select your state
          </option>
          {US_STATES.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
        <IconChevronDown className="text-foreground-neutral-faded pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2" />
      </span>
    </label>
  );
}

// Country codes for the phone field. US first, as Thrive is US-only for now.
const COUNTRIES: [string, string, string, string][] = [
  ['US', '🇺🇸', 'United States', '+1'],
  ['CA', '🇨🇦', 'Canada', '+1'],
  ['MX', '🇲🇽', 'Mexico', '+52'],
  ['PR', '🇵🇷', 'Puerto Rico', '+1'],
  ['GB', '🇬🇧', 'United Kingdom', '+44'],
  ['PT', '🇵🇹', 'Portugal', '+351'],
  ['ES', '🇪🇸', 'Spain', '+34'],
  ['FR', '🇫🇷', 'France', '+33'],
  ['DE', '🇩🇪', 'Germany', '+49'],
  ['BR', '🇧🇷', 'Brazil', '+55'],
  ['IN', '🇮🇳', 'India', '+91'],
  ['AU', '🇦🇺', 'Australia', '+61'],
];

/**
 * Phone number with a country code picker. The picker shows the flag and
 * code; tapping it opens the phone's own list with the full country names.
 */
export function PhoneField() {
  const [country, setCountry] = useState('US');
  const [, flag, , code] =
    COUNTRIES.find(([id]) => id === country) ?? COUNTRIES[0];
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="phone" className="text-body-medium-strong">
        Phone number
      </label>
      <div className="flex gap-2">
        <span className="relative shrink-0">
          <span
            aria-hidden
            className={cn(
              fieldBox,
              'pointer-events-none flex items-center gap-1.5 pr-10',
            )}
          >
            <span className="text-body-large-default leading-none">{flag}</span>
            <span>{code}</span>
          </span>
          <IconChevronDown className="text-foreground-neutral-faded pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2" />
          <select
            aria-label="Country code"
            value={country}
            autoComplete="tel-country-code"
            onChange={(event) => setCountry(event.target.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
          >
            {COUNTRIES.map(([id, countryFlag, name, dial]) => (
              <option key={id} value={id}>
                {countryFlag} {name} ({dial})
              </option>
            ))}
          </select>
        </span>
        <input
          id="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={
            country === 'US' || country === 'CA' || country === 'PR'
              ? '(555) 123-4567'
              : 'Phone number'
          }
          className={cn(fieldBox, 'min-w-0 flex-1')}
        />
      </div>
    </div>
  );
}

export { EndScreen } from './summary/end-screen';
