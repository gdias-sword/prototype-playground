import icAccessibility from '@/app/goncalo/thrive-summary-app-download/assets/ic-accessibility.svg';
import icChevronDown16 from '@/app/goncalo/thrive-summary-app-download/assets/ic-chevron-down-16.svg';
import icChevronDown20 from '@/app/goncalo/thrive-summary-app-download/assets/ic-chevron-down-20.svg';
import icWorld from '@/app/goncalo/thrive-summary-app-download/assets/ic-world.svg';
import { SwordLogo } from '@/design/assets/logos/sword';
import { cn } from '@/design/utils';
import { ArrowLeft, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

const STEP_DURATION = 1.6;
const STEP_DISTANCE = 40;
const HEADER_DELAY = 0.2;
const CONTENT_DELAY = 0.6;
const FOOTER_DELAY = 1.2;

function rise(delay: number) {
  return {
    initial: { opacity: 0, y: STEP_DISTANCE },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: STEP_DURATION,
      delay,
      ease: [0.2, 0.8, 0, 1] as const,
    },
  };
}

export function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

export function Header() {
  return (
    <header className="relative z-20 flex h-16 shrink-0 items-center gap-12 px-6 lg:h-20 lg:px-16">
      <SwordLogo className="h-6 w-24.25" />
      <div className="flex-1" />
      <div className="text-body-medium-strong hidden items-center gap-6 lg:flex">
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
      <button type="button" aria-label="Menu" className="p-2 lg:hidden">
        <Menu className="size-6" strokeWidth={1.75} />
      </button>
    </header>
  );
}

interface FooterProps {
  label?: string;
  note?: ReactNode;
  isSolid?: boolean;
  delay?: number;
  onPrevious?: () => void;
  onContinue: () => void;
}

export function Footer({
  label = 'Continue',
  note,
  isSolid = true,
  delay,
  onPrevious,
  onContinue,
}: FooterProps) {
  return (
    <motion.div
      {...rise(delay ?? FOOTER_DELAY)}
      className={cn(
        'absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-4 px-6 py-6 lg:py-8',
        isSolid &&
          'bg-background-neutral-default/70 [mask-image:linear-gradient(to_bottom,transparent,black_24px)] backdrop-blur-xl',
      )}
    >
      {note}
      <div className="flex w-full items-center justify-center gap-4">
        {onPrevious && (
          <button
            type="button"
            onClick={onPrevious}
            aria-label="Previous"
            className="bg-background-neutral-subtle text-body-medium-strong hover:bg-background-neutral-strong flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-2xl transition-colors max-lg:w-12 lg:w-45"
          >
            <ArrowLeft className="size-5 lg:hidden" strokeWidth={1.75} />
            <span className="max-lg:hidden">Previous</span>
          </button>
        )}
        <button
          type="button"
          onClick={onContinue}
          className="bg-background-brand-default text-body-medium-strong text-foreground-neutral-inverse hover:bg-background-brand-strong flex h-12 cursor-pointer items-center justify-center rounded-2xl px-8 transition-colors max-lg:flex-1 lg:min-w-45"
        >
          {label}
        </button>
      </div>
    </motion.div>
  );
}

export function Container({
  header,
  children,
}: {
  header: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-152 flex-col gap-8 px-6 pt-6 pb-40 lg:gap-10 lg:pt-8">
      <motion.div
        {...rise(HEADER_DELAY)}
        className="flex flex-col gap-8 lg:gap-10"
      >
        {header}
      </motion.div>
      {children && (
        <motion.div
          {...rise(CONTENT_DELAY)}
          className="flex flex-col gap-8 lg:gap-10"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

export function ProgressBar({
  total,
  current,
}: {
  total: number;
  current: number;
}) {
  return (
    <div className="-mt-2 flex gap-1 lg:-mt-4">
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={cn(
            'h-1 flex-1 rounded-full',
            index <= current
              ? 'bg-background-brand-default'
              : 'bg-background-neutral-strong',
          )}
        />
      ))}
    </div>
  );
}

export function SubHeader({
  title,
  description,
}: {
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-title-xlarge-strong font-serif font-normal">
        {title}
      </h1>
      {description && <p className="text-body-large-default">{description}</p>}
    </div>
  );
}
