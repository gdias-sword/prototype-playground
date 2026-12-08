'use client';

import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import { IconChevronDown } from '@/design/icons/chevron-down';
import { IconChevronRight } from '@/design/icons/chevron-right';
import { cn } from '@/design/utils';
import gradient from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import kitBox from '@/design/assets/kits/sword-welcome-kit-box.webp';
import lungePhoto from '@/design/assets/exercises/side-lunge-female-caucasian-55.webp';
import { SwordLogo } from '@/design/assets/logos/sword';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  Plus,
  Quote,
  Star,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState, type ReactNode } from 'react';

type ImageSource = string | { src: string };

export function ChoiceCard({
  label,
  description,
  image,
  imageClassName,
  icon: Icon,
  isSelected,
  isMulti = false,
  onSelect,
  children,
}: {
  label: string;
  description?: string;
  image?: ImageSource;
  imageClassName?: string;
  icon?: LucideIcon;
  isSelected: boolean;
  isMulti?: boolean;
  onSelect: () => void;
  /** Shown inside the card once it's picked, e.g. a text box for "Something else". */
  children?: ReactNode;
}) {
  const isOpen = isSelected && !!children;
  const frame = cn(
    'bg-background-neutral-default w-full rounded-2xl border transition-[border-color,box-shadow]',
    isSelected
      ? 'border-background-brand-default shadow-[inset_0_0_0_1px_var(--color-background-brand-default)]'
      : 'border-border-neutral-default hover:border-border-neutral-strong',
  );
  const button = (
    <button
      type="button"
      role={isMulti ? 'checkbox' : 'radio'}
      aria-checked={isSelected}
      onClick={onSelect}
      className={cn(
        'flex min-h-[62px] w-full cursor-pointer items-center px-4 text-left',
        image ? 'gap-5 py-4 lg:py-5' : Icon ? 'gap-4 py-3' : 'gap-4 py-3.5',
        isOpen ? 'rounded-t-2xl' : frame,
      )}
    >
      {image && (
        <img
          alt=""
          src={assetSrc(image)}
          className={cn(
            'bg-background-neutral-faded size-20 shrink-0 rounded-xl object-cover lg:size-24',
            imageClassName,
          )}
        />
      )}
      {Icon && !image && <IconBadge icon={Icon} size="small" />}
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
  return (
    <div className={frame}>
      {button}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        {/* Lines up with the option's label, like a description under it.
            The box loses its own border and focus ring: the card is the frame. */}
        <div
          className={cn(
            '[&_input]:border-border-neutral-subtle [&_input]:focus-visible:border-background-brand-default -mt-1 pb-4 [&_input]:h-auto [&_input]:rounded-none [&_input]:border-0 [&_input]:border-b [&_input]:bg-transparent [&_input]:px-0 [&_input]:pt-0 [&_input]:pb-2 [&_input]:focus-visible:ring-0',
            Icon && !image ? 'pl-20' : 'pl-4',
            isMulti ? 'pr-14' : 'pr-4',
          )}
        >
          {children}
        </div>
      </motion.div>
    </div>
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
        'bg-background-neutral-default text-body-medium-subtle text-foreground-neutral-default inline-flex min-h-12 max-w-full cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-[border-color,box-shadow]',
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

export function Footer({
  label = 'Continue',
  isDisabled = false,
  secondary,
  onContinue,
}: {
  label?: string;
  isDisabled?: boolean;
  secondary?: { label: string; onClick: () => void };
  onContinue: () => void;
}) {
  return (
    <div className="bg-background-neutral-default/70 absolute inset-x-0 bottom-0 z-10 flex flex-col items-center [mask-image:linear-gradient(to_bottom,transparent,black_24px)] px-6 py-6 backdrop-blur-xl lg:py-8">
      <div className="flex w-full max-w-(--breakpoint-md) flex-col gap-3 lg:w-80">
        <button
          type="button"
          onClick={isDisabled ? undefined : onContinue}
          aria-disabled={isDisabled}
          className={cn(
            'text-body-medium-strong text-foreground-neutral-inverse flex h-12 items-center justify-center rounded-2xl px-8 transition-colors',
            isDisabled
              ? 'bg-background-neutral-strong cursor-not-allowed'
              : 'bg-background-brand-default hover:bg-background-brand-strong cursor-pointer',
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
      className="text-foreground-neutral-faded hover:text-foreground-neutral-default flex size-10 shrink-0 cursor-pointer items-center justify-center transition-colors"
    >
      <ArrowLeft className="size-6" strokeWidth={1.5} />
    </button>
  );
}

export function IconBadge({
  icon: Icon,
  size = 'medium',
}: {
  icon: LucideIcon;
  size?: 'small' | 'medium' | 'large';
}) {
  return (
    <span
      className={cn(
        'bg-background-brand-faded text-foreground-brand-default flex shrink-0 items-center justify-center rounded-full',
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
  onSelect,
}: {
  label: string;
  description?: string;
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
        'group relative flex w-full cursor-pointer flex-col rounded-2xl border transition-[border-color,box-shadow,background-color]',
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
          <span className="flex items-center justify-between gap-2 px-4 py-3">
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
    <div className="flex flex-1 flex-col items-center gap-2">
      <span
        aria-current="step"
        className="text-body-large-strong text-foreground-neutral-default"
      >
        {names[section]}
      </span>
      <div className="flex gap-1.5" aria-hidden="true">
        {sections.map((size, index) => {
          const fill =
            index < section ? 1 : index === section ? (step + 1) / size : 0;
          return (
            <span
              key={index}
              className="bg-background-neutral-subtle relative h-1 w-10 overflow-hidden rounded-full sm:w-12"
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
          <span className="bg-background-brand-faded/60 text-foreground-brand-default flex size-12 shrink-0 items-center justify-center rounded-2xl">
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
      className="group bg-background-neutral-faded flex cursor-pointer flex-col overflow-hidden rounded-2xl text-left"
    >
      <img
        alt=""
        src={assetSrc(image)}
        className="aspect-3/4 w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="bg-background-neutral-inverse text-foreground-neutral-inverse relative flex flex-1 items-center justify-between gap-2 px-4 py-3">
        <span className="text-body-medium-strong">{label}</span>
        <span className="bg-background-neutral-default text-foreground-neutral-default flex size-6 shrink-0 items-center justify-center rounded-full">
          <IconChevronRight className="size-4" />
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

// Where each body area sits on the figure (front view, so the person's left is
// on the viewer's right). Sided areas list [right, left].
const BODY_SPOTS: Record<string, [number, number][]> = {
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
  const limb = 'stroke-border-neutral-subtle';
  return (
    <svg
      viewBox="0 0 120 280"
      className="mx-auto h-auto max-h-64 w-full lg:max-h-80"
      aria-hidden
    >
      <g className={limb} strokeLinecap="round" fill="none">
        <path d="M36 60 L28 104 L22 148" strokeWidth="13" />
        <path d="M84 60 L92 104 L98 148" strokeWidth="13" />
        <path d="M49 132 L48 198 L47 260" strokeWidth="17" />
        <path d="M71 132 L72 198 L73 260" strokeWidth="17" />
        <path d="M60 38 L60 52" strokeWidth="12" />
      </g>
      <g className="fill-border-neutral-subtle">
        <circle cx="60" cy="24" r="16" />
        <rect x="35" y="50" width="50" height="92" rx="20" />
      </g>
      {spots.map(([x, y]) => (
        <g key={`${x}-${y}`}>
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
      <img
        alt=""
        src={assetSrc(gradient)}
        className="absolute inset-x-0 bottom-0 -z-10 h-3/5 w-full [mask-image:linear-gradient(to_bottom,transparent,black_60%)] object-cover opacity-50"
      />
      <div className="relative flex size-64 items-center justify-center lg:size-72">
        {[0, 1, 2].map((ring) => (
          <motion.span
            key={ring}
            className="border-background-brand-default absolute rounded-full border-2"
            style={{
              width: `${44 + ring * 28}%`,
              height: `${44 + ring * 28}%`,
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: [0.8 - ring * 0.25, 0.2, 0.8 - ring * 0.25],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: ring * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}
        <SwordLogo viewBox="0 3 34 61" className="h-14 w-8" />
      </div>
      <div className="flex w-full max-w-(--breakpoint-sm) flex-col items-center gap-8 pt-6">
        <h1 className="text-center font-serif text-[28px] leading-9 tracking-[-0.4px]">
          {title}
        </h1>
        <ul className="flex flex-col gap-5" aria-live="polite">
          {items.map((item, index) => {
            const isDone = load >= (index + 1) * share - 0.5;
            const isNow = !isDone && load >= index * share;
            return (
              <li
                key={item}
                className={cn(
                  'text-body-large-default flex items-center gap-4 transition-colors',
                  !isDone && !isNow && 'text-foreground-neutral-faded',
                )}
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
                  ) : isNow ? (
                    <span className="border-background-brand-default size-5 animate-spin rounded-full border-2 border-t-transparent" />
                  ) : (
                    <span className="border-border-neutral-default size-5 rounded-full border-2" />
                  )}
                </span>
                {item}
              </li>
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

/** Swipeable member quotes. */
export function QuoteCarousel({ quotes }: { quotes: [string, string][] }) {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto scroll-smooth px-6 pb-2 lg:-mx-10 lg:px-10">
      {quotes.map(([text, name]) => (
        <div
          key={name}
          className="border-border-neutral-subtle bg-background-neutral-default flex w-[82%] shrink-0 snap-center flex-col gap-4 rounded-3xl border p-6 lg:w-[46%]"
        >
          <Quote className="text-foreground-brand-default size-6 fill-current" />
          <p className="text-body-large-default flex-1">{text}</p>
          <span className="text-body-medium-strong">– {name}</span>
        </div>
      ))}
    </div>
  );
}

/** Results: where they are today, an arrow, and where they want to be. */
export function TodayToGoal({
  name,
  area,
  areaLabel,
  side,
  facts,
  pain,
  goalIcon: GoalIcon,
  goal,
}: {
  name?: string;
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
  return (
    <div className="border-border-neutral-subtle relative grid overflow-hidden rounded-3xl border lg:grid-cols-2">
      {/* Today */}
      <div className="bg-background-neutral-default flex flex-col gap-5 p-5 lg:p-6 lg:pr-8">
        <div className="flex flex-col">
          <span className="text-body-large-strong">
            {name ? `${name}, today` : 'You, today'}
          </span>
          <span className="text-body-small-default text-foreground-neutral-faded">
            Where you’re starting from
          </span>
        </div>
        <div className="flex items-center gap-5">
          <div className="bg-background-brand-default/5 relative w-24 shrink-0 rounded-2xl px-3 pt-8 pb-3">
            <span className="text-body-small-strong text-foreground-brand-default bg-background-neutral-default absolute top-2 left-1/2 -translate-x-1/2 rounded-full px-2 py-0.5 whitespace-nowrap shadow-sm">
              {areaLabel}
            </span>
            <BodyMap area={area} side={side} />
          </div>
          <dl className="flex min-w-0 flex-1 flex-col gap-4">
            {facts.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1">
                <dt className="text-body-small-default text-foreground-neutral-faded">
                  {label}
                </dt>
                {label === 'Pain level' && pain !== undefined ? (
                  <dd className="flex flex-col gap-2">
                    <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                      <span className="text-title-large-strong">{pain}</span>
                      <span className="text-body-medium-default text-foreground-neutral-faded">
                        /10 · {value.split(' · ')[1]}
                      </span>
                    </span>
                    <span className="flex gap-0.5">
                      {Array.from({ length: 10 }, (_, i) => (
                        <motion.span
                          key={i}
                          initial={{ scaleY: 0.3, opacity: 0 }}
                          animate={{ scaleY: 1, opacity: 1 }}
                          transition={{ delay: 0.3 + i * 0.04 }}
                          className={cn(
                            'h-1.5 flex-1 rounded-full',
                            i < pain
                              ? 'bg-background-brand-default'
                              : 'bg-background-brand-default/10',
                          )}
                        />
                      ))}
                    </span>
                  </dd>
                ) : label === 'Hardest right now' ? (
                  <dd className="flex flex-wrap gap-1.5">
                    {value.split(', ').map((item) => (
                      <span
                        key={item}
                        className="text-body-small-strong bg-background-neutral-faded rounded-full px-2.5 py-1"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                ) : (
                  <dd className="text-body-medium-strong">{value}</dd>
                )}
              </div>
            ))}
          </dl>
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
        <span className="bg-background-neutral-default text-foreground-brand-default relative flex size-14 items-center justify-center rounded-2xl shadow-sm">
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
        <span className="bg-background-brand-default/10 flex size-11 shrink-0 items-center justify-center rounded-full">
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
const GOAL_SCENES: Record<string, { sky: string; icon: string; hint: string }> =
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
    sleep: {
      sky: 'from-blue-300 via-(--color-lilac-200) to-(--color-lilac-50)',
      icon: 'text-blue-800',
      hint: 'Waking up rested',
    },
    work: {
      sky: 'from-gray-200 via-gray-100 to-blue-50',
      icon: 'text-gray-700',
      hint: 'Sitting, standing, focusing',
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
    <button
      type="button"
      role="radio"
      aria-checked={isSelected}
      onClick={onSelect}
      className={cn(
        'group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-[border-color,box-shadow]',
        isSelected
          ? 'border-background-brand-default shadow-[inset_0_0_0_1px_var(--color-background-brand-default)]'
          : 'border-border-neutral-default hover:border-border-neutral-strong',
      )}
    >
      <span
        className={cn(
          'relative flex h-24 items-center justify-center overflow-hidden bg-linear-to-b lg:h-28',
          sky.sky,
        )}
      >
        {/* Soft shapes give each scene some depth. */}
        <span className="bg-background-neutral-default/40 absolute -bottom-6 -left-4 size-20 rounded-full" />
        <span className="bg-background-neutral-default/30 absolute -top-5 -right-3 size-14 rounded-full" />
        {Icon && (
          <Icon
            className={cn(
              'size-10 transition-transform duration-300 group-hover:-translate-y-1 lg:size-12',
              sky.icon,
            )}
            strokeWidth={1.5}
          />
        )}
        {isSelected && (
          <span className="bg-background-brand-default text-foreground-neutral-inverse absolute top-2.5 right-2.5 flex size-6 items-center justify-center rounded-full">
            <IconCheck className="size-3.5" />
          </span>
        )}
      </span>
      <span className="bg-background-neutral-default flex flex-col gap-0.5 px-4 py-3">
        <span className="text-body-medium-strong">{label}</span>
        <span className="text-body-small-default text-foreground-neutral-faded">
          {sky.hint}
        </span>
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

/** A stand-in QR code: fixed pattern with the Sword mark in the middle. */
function FakeQr() {
  const size = 25;
  const finder = (x: number, y: number) =>
    [
      [0, 0],
      [size - 7, 0],
      [0, size - 7],
    ].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  const center = (x: number, y: number) =>
    x >= 9 && x <= 15 && y >= 9 && y <= 15;
  const cells: [number, number][] = [];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++)
      if (!finder(x, y) && !center(x, y) && (x * 7 + y * 13 + x * y) % 5 < 2)
        cells.push([x, y]);
  return (
    <div className="relative size-36 shrink-0">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="fill-foreground-neutral-default size-full"
      >
        {cells.map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            x={x + 0.1}
            y={y + 0.1}
            width={0.8}
            height={0.8}
            rx={0.3}
          />
        ))}
        {[
          [0, 0],
          [size - 7, 0],
          [0, size - 7],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect
              x={x + 0.5}
              y={y + 0.5}
              width={6}
              height={6}
              rx={1.6}
              fill="none"
              className="stroke-foreground-neutral-default"
              strokeWidth={1}
            />
            <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.8} />
          </g>
        ))}
      </svg>
      <span className="bg-foreground-neutral-default absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg">
        <SwordLogo
          viewBox="0 3 34 61"
          className="[&_*]:fill-background-neutral-default h-5 w-auto"
        />
      </span>
    </div>
  );
}

function StoreButton({ top, name }: { top: string; name: string }) {
  return (
    <a
      href="#app"
      className="bg-foreground-neutral-default text-foreground-neutral-inverse flex h-12 min-w-36 flex-col justify-center rounded-lg px-4 leading-none"
    >
      <span className="text-[10px] tracking-wide">{top}</span>
      <span className="text-body-large-strong">{name}</span>
    </a>
  );
}

function NextStep({
  index,
  lead,
  head,
  isHighlighted = false,
  children,
}: {
  index: number;
  lead: string;
  head: string;
  isHighlighted?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl',
        // The last step gets a pink-to-blue gradient border.
        isHighlighted
          ? 'bg-linear-to-br from-red-300 via-(--color-lilac-300) to-blue-400 p-0.5'
          : 'shadow-[inset_0_0_0_1px_var(--color-border-neutral-subtle)]',
      )}
    >
      <div
        className={cn(
          'bg-background-neutral-default/85 relative flex overflow-hidden backdrop-blur-md',
          isHighlighted
            ? 'flex-row items-center gap-4 rounded-[22px] p-5 lg:min-h-52 lg:flex-col lg:items-start lg:justify-between lg:p-7'
            : 'min-h-28 items-center gap-4 rounded-3xl p-5 lg:min-h-36 lg:gap-6 lg:p-7',
        )}
      >
        <span
          className={cn(
            'text-body-large-strong text-foreground-neutral-inverse relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full',
            isHighlighted
              ? 'bg-linear-to-br from-red-400 via-(--color-lilac-400) to-blue-500'
              : 'bg-foreground-neutral-default',
          )}
        >
          {index}
        </span>
        <span className="text-body-large-default lg:text-title-large-subtle relative z-10 flex flex-col leading-tight lg:max-w-[50%]">
          {lead}
          <strong className="text-body-large-strong lg:text-title-large-strong">
            {head}
          </strong>
        </span>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex w-[38%] items-center justify-end max-lg:hidden">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Last page: get the app on the left, what comes next on a full-height gradient on the right. */
export function EndScreen({ name, area }: { name: string; area: string }) {
  return (
    <div className="relative min-h-full lg:grid lg:grid-cols-[56fr_44fr]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col justify-center gap-8 px-6 pt-6 pb-10 lg:gap-12 lg:py-16 lg:pr-16 lg:pl-[max(4rem,calc((100vw-80rem)/2))]"
      >
        <div className="flex flex-col gap-6">
          <span className="bg-foreground-neutral-default text-foreground-neutral-inverse flex size-10 items-center justify-center rounded-full">
            <IconCheck className="size-5" />
          </span>
          <div className="flex flex-col gap-3">
            <span className="text-body-large-default text-foreground-neutral-faded">
              You’re all set{name ? `, ${name}` : ''}
            </span>
            <h1 className="font-serif text-[32px] leading-10 tracking-[-0.4px] lg:text-[52px] lg:leading-[60px] [&_strong]:font-semibold">
              <strong>Download the Sword Health app</strong> to start your{' '}
              {area} program
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <span className="max-lg:hidden">
            <FakeQr />
          </span>
          <div className="flex flex-col gap-4">
            <span className="text-title-medium-strong font-normal max-lg:hidden">
              <strong className="font-semibold">Scan the QR code</strong> to
              download
            </span>
            <span className="flex items-center gap-3">
              <span className="bg-background-neutral-default flex size-10 items-center justify-center rounded-xl shadow-md">
                <SwordLogo viewBox="0 3 34 61" className="h-5 w-auto" />
              </span>
              <span className="text-foreground-neutral-default flex gap-0.5">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className={cn(
                      'size-4 fill-current',
                      star === 4 && 'opacity-50',
                    )}
                  />
                ))}
              </span>
              <span className="text-body-large-strong">4.8/5</span>
            </span>
            <span className="flex flex-wrap gap-3 max-lg:hidden">
              <StoreButton top="GET IT ON" name="Google Play" />
              <StoreButton top="Download on the" name="App Store" />
            </span>
          </div>
        </div>
      </motion.div>
      {/* Right side: full-height gradient panel that runs behind the header on desktop. */}
      <div className="relative lg:static">
        <div className="relative isolate flex flex-col justify-center gap-5 overflow-hidden px-6 pt-8 pb-40 lg:fixed lg:inset-y-0 lg:right-0 lg:-z-10 lg:w-[44%] lg:px-12 lg:py-24 xl:px-16">
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-blue-50 via-blue-100 to-red-100" />
          <img
            alt=""
            src={assetSrc(gradient)}
            className="absolute top-1/4 -right-1/3 -z-10 w-[160%] max-w-none opacity-80"
          />
          <span className="text-body-large-default text-foreground-neutral-faded">
            Here’s what comes next
          </span>
          {[
            <NextStep
              key="1"
              index={1}
              lead="Log in to the"
              head="Sword Health app"
            >
              <div className="border-border-neutral-subtle bg-background-neutral-default/60 -mr-2 grid h-[120%] grid-cols-3 content-center gap-3 rounded-3xl border px-4">
                <span className="bg-background-neutral-default flex size-12 items-center justify-center rounded-xl shadow-md">
                  <SwordLogo viewBox="0 3 34 61" className="h-6 w-auto" />
                </span>
                {[0, 1, 2, 3, 4].map((tile) => (
                  <span
                    key={tile}
                    className="bg-background-neutral-faded size-12 rounded-xl"
                  />
                ))}
              </div>
            </NextStep>,
            <NextStep
              key="2"
              index={2}
              lead="Unlock your"
              head="personalized program"
            >
              <div className="flex h-full w-full flex-col justify-center gap-2">
                <span className="text-body-medium-default text-foreground-neutral-faded bg-background-neutral-default/60 rounded-l-xl py-1.5 pl-4 opacity-60">
                  Bridge · 12 reps
                </span>
                <span className="bg-background-neutral-default flex items-center gap-3 rounded-l-2xl py-2 pl-2 shadow-lg">
                  <img
                    alt=""
                    src={assetSrc(lungePhoto)}
                    className="size-12 rounded-lg object-cover"
                  />
                  <span className="flex flex-col">
                    <span className="text-body-medium-strong">Side lunge</span>
                    <span className="text-body-small-default text-foreground-neutral-faded">
                      10 reps
                    </span>
                  </span>
                </span>
                <span className="text-body-medium-default text-foreground-neutral-faded bg-background-neutral-default/60 rounded-l-xl py-1.5 pl-4 opacity-60">
                  Hamstring stretch
                </span>
              </div>
            </NextStep>,
            <NextStep
              key="3"
              index={3}
              lead="Claim your"
              head="free welcome kit"
              isHighlighted
            >
              <img
                alt=""
                src={assetSrc(kitBox)}
                className="-mr-4 h-[110%] w-auto max-w-none object-contain"
              />
            </NextStep>,
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
            >
              {step}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
