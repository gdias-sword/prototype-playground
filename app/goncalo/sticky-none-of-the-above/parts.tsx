'use client';

import icAccessibility from '@/app/goncalo/thrive-summary-app-download/assets/ic-accessibility.svg';
import icChevronDown16 from '@/app/goncalo/thrive-summary-app-download/assets/ic-chevron-down-16.svg';
import icChevronDown20 from '@/app/goncalo/thrive-summary-app-download/assets/ic-chevron-down-20.svg';
import icWorld from '@/app/goncalo/thrive-summary-app-download/assets/ic-world.svg';
import pageGradient from '@/app/goncalo/thrive-summary-app-download/assets/page-gradient.svg';
import { SwordLogo } from '@/design/assets/logos/sword';
import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import { ArrowLeft } from 'lucide-react';
import {
  useEffect,
  useId,
  useState,
  type CSSProperties,
  type ReactNode,
  type Ref,
  type RefObject,
} from 'react';

export const FLAGS = [
  'I’m pregnant',
  'I’m seeking help to recover from a surgery that happened less than 3 months ago',
  'A health condition (cardiac, respiratory, neurological, immune) that may limit light to moderate exercise',
  'I’ve had 2 or more unexplained falls in the past 12 months',
  'I need help or a device (like a cane, walker, or crutches) to stand or walk',
  'I use an artificial limb or prosthesis',
  'I have a cancer diagnosis',
  'My pain started after a serious injury, fracture, or accident',
  'Since my pain started, I’ve had fever, chills, or redness/swelling at the site',
  'I’ve had a new, sudden change in bowel or bladder control in the past 2 weeks',
  'I’ve had new, rapid loss of strength or feeling in my arms or legs in the past 2 weeks',
] as const;

export const NONE_LABEL = 'None of these apply to me';

export const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

export const FADE = 48;

const PROGRESS = [1, 1, 0.5, 0, 0, 0];

function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

export function useAnswers() {
  const [flags, setFlags] = useState<ReadonlySet<number>>(() => new Set());
  const [none, setNone] = useState(false);

  function toggleFlag(index: number) {
    setNone(false);
    setFlags((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  function toggleNone() {
    setFlags(new Set());
    setNone((value) => !value);
  }

  return {
    flags,
    none,
    toggleFlag,
    toggleNone,
    canContinue: none || flags.size > 0,
  };
}

export function useHeight(ref: RefObject<HTMLElement | null>) {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setHeight(entry.borderBoxSize[0]?.blockSize ?? el.offsetHeight);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return height;
}

export function useClipped(
  listRef: RefObject<HTMLElement | null>,
  footerRef: RefObject<HTMLElement | null>,
) {
  const [clipped, setClipped] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    const footer = footerRef.current;
    if (!list || !footer) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const listBottom = list.getBoundingClientRect().bottom;
      const footerTop = footer.getBoundingClientRect().top;
      setClipped(listBottom > footerTop + 1);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(list);
    observer.observe(footer);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
    };
  }, [listRef, footerRef]);

  return clipped;
}

export function FadeSurface({ height }: { height: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 z-10 overflow-hidden motion-safe:transition-[height] motion-safe:duration-300"
      style={{
        height,
        transitionTimingFunction: EASE_OUT,
        maskImage: `linear-gradient(to top, #000 calc(100% - ${FADE}px), transparent)`,
      }}
    >
      <Backdrop className="absolute inset-x-0 bottom-0 h-dvh" />
    </div>
  );
}

export function Backdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'bg-background-neutral-default pointer-events-none overflow-hidden',
        className,
      )}
    >
      <div className="absolute -bottom-460 left-1/2 size-500 -translate-x-1/2">
        <img
          alt=""
          src={assetSrc(pageGradient)}
          className="absolute top-[-12%] left-[-12%] block max-w-none"
        />
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="relative z-4 flex h-16 shrink-0 items-center gap-6 px-4 lg:h-20 lg:gap-12 lg:px-16">
      <SwordLogo className="h-6 w-24.25 shrink-0" />
      <div className="flex-1" />
      <div className="text-body-medium-strong flex items-center gap-4 lg:gap-6">
        <button
          type="button"
          className="flex cursor-pointer items-center gap-2"
        >
          <img alt="" src={assetSrc(icWorld)} />
          <span className="flex items-center gap-1">
            <span>
              US <span className="font-normal">(EN)</span>
            </span>
            <img alt="" src={assetSrc(icChevronDown16)} />
          </span>
        </button>
        <button
          type="button"
          aria-label="Accessibility"
          className="flex size-6 cursor-pointer items-center justify-center"
        >
          <img alt="" src={assetSrc(icAccessibility)} />
        </button>
        <button
          type="button"
          className="text-foreground-neutral-strong flex h-10 cursor-pointer items-center gap-2 rounded-xl"
        >
          Member Name
          <img alt="" src={assetSrc(icChevronDown20)} />
        </button>
      </div>
    </header>
  );
}

function Progress() {
  return (
    <div
      role="progressbar"
      aria-label="Onboarding progress"
      aria-valuemin={0}
      aria-valuemax={PROGRESS.length}
      aria-valuenow={2.5}
      className="flex gap-1"
    >
      {PROGRESS.map((fill, index) => (
        <div
          key={index}
          className="bg-background-neutral-strong h-1 flex-1 overflow-hidden rounded-full"
        >
          <div
            className="bg-background-brand-default h-full rounded-full"
            style={{ width: `${fill * 100}%` }}
          />
        </div>
      ))}
    </div>
  );
}

export function OptionCard({
  ref,
  label,
  checked,
  disabled = false,
  onToggle,
}: {
  ref?: Ref<HTMLButtonElement>;
  label: string;
  checked: boolean;
  disabled?: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      ref={ref}
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={onToggle}
      className={cn(
        'text-body-medium-subtle w-full rounded-2xl border px-4 py-5 text-left transition-colors duration-150 outline-none',
        'focus-visible:ring-background-brand-default focus-visible:ring-2 focus-visible:ring-offset-2',
        disabled
          ? 'border-border-neutral-default bg-background-neutral-subtle cursor-not-allowed text-[#8f8f8f]'
          : cn(
              'text-foreground-neutral-default cursor-pointer',
              checked
                ? 'border-border-brand-default bg-background-neutral-subtle'
                : 'border-border-neutral-default bg-background-neutral-default hover:border-border-neutral-strong',
            ),
      )}
    >
      {label}
    </button>
  );
}

export function Screen({
  footerRef,
  canContinue,
  label,
  surface,
  children,
}: {
  footerRef: RefObject<HTMLDivElement | null>;
  canContinue: boolean;
  label?: string;
  surface: ReactNode;
  children: (labelId: string) => ReactNode;
}) {
  const labelId = useId();
  const footerHeight = useHeight(footerRef);
  const style = footerHeight
    ? ({ '--footer-h': `${footerHeight}px` } as CSSProperties)
    : undefined;

  return (
    <div
      className="text-foreground-neutral-default relative isolate min-h-dvh [--footer-h:80px] [--footer-pad:16px] lg:[--footer-h:112px] lg:[--footer-pad:32px]"
      style={style}
    >
      <Backdrop className="fixed inset-x-0 bottom-0 -z-10 h-dvh" />
      <Header />

      <main className="mx-auto w-full max-w-148 px-4 pt-4 pb-[calc(var(--footer-h)+32px)] lg:pt-8">
        <Progress />
        <div className="mt-8 flex flex-col gap-4">
          <h1 className="text-title-xlarge-strong font-serif font-normal">
            Do any of these apply to you?
          </h1>
          <p className="text-body-large-default">
            This helps us understand if anything needs to be considered as we
            put your program together.
          </p>
        </div>

        <section className="mt-10 flex flex-col gap-6">
          {label && (
            <p
              id={labelId}
              className="text-body-large-strong text-foreground-neutral-strong"
            >
              {label}
            </p>
          )}
          {children(labelId)}
        </section>
      </main>

      {surface}

      <div
        ref={footerRef}
        className="fixed inset-x-0 bottom-0 z-30 flex justify-center gap-3 px-4 pt-(--footer-pad) pb-[max(var(--footer-pad),env(safe-area-inset-bottom))] lg:gap-4"
      >
        <Button
          aria-label="Previous"
          className="bg-background-neutral-subtle text-foreground-neutral-default hover:bg-background-neutral-strong size-12 rounded-full p-0 lg:hidden"
        >
          <ArrowLeft className="size-5" strokeWidth={1.75} />
        </Button>
        <Button className="bg-background-neutral-subtle text-body-medium-strong text-foreground-neutral-default hover:bg-background-neutral-strong hidden h-12 w-45 rounded-2xl px-8 lg:inline-flex">
          Previous
        </Button>
        <Button
          disabled={!canContinue}
          className="bg-background-brand-default text-body-medium-strong text-foreground-neutral-inverse hover:bg-background-brand-strong disabled:bg-background-brand-subtle h-12 flex-1 rounded-2xl px-8 disabled:cursor-not-allowed lg:w-45 lg:flex-none"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
