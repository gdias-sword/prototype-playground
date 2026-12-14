'use client';

import { SwordLogo } from '@/design/assets/logos/sword';
import { IconAccessibility } from '@/design/icons/accessibility';
import { IconChevronDown } from '@/design/icons/chevron-down';
import { IconChevronDownSmall } from '@/design/icons/chevron-down-small';
import { IconWorld } from '@/design/icons/world';
import { cn } from '@/design/utils';
import { ArrowLeft, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

export const EASE = [0.2, 0.8, 0, 1] as const;

function rise(delay: number) {
  return {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.4, 0.8, 0.2, 1] as const },
  };
}

export function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

export function Header() {
  return (
    <header className="relative z-20 flex h-16 shrink-0 items-center gap-12 px-6 lg:h-20 lg:px-16">
      <SwordLogo className="h-6 w-[97px]" />
      <div className="flex-1" />
      <div className="text-body-medium-strong hidden items-center gap-6 tracking-[0.2px] lg:flex">
        <button
          type="button"
          className="flex cursor-pointer items-center gap-2"
        >
          <IconWorld className="text-[#0d0d0d]" />
          <span className="flex items-center gap-1">
            <span>
              US <span className="font-normal">(EN)</span>
            </span>
            <IconChevronDownSmall className="text-[#0d0d0d]" />
          </span>
        </button>
        <button
          type="button"
          aria-label="Accessibility"
          className="flex size-6 cursor-pointer items-center justify-center"
        >
          <IconAccessibility className="text-[#0d0d0d]" />
        </button>
        <button
          type="button"
          className="flex h-10 cursor-pointer items-center gap-2 rounded-xl text-[#1f222c]"
        >
          Member Name
          <IconChevronDown className="text-[#0d0d0d]" />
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
  delay = 1.2,
  onPrevious,
  onContinue,
}: FooterProps) {
  return (
    <motion.div
      {...rise(delay)}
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
            className="text-body-medium-strong flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#e8e8e8] tracking-[0.2px] transition-colors hover:bg-[#dedede] max-lg:w-12 lg:w-[180px] lg:rounded-2xl"
          >
            <ArrowLeft className="size-5 lg:hidden" strokeWidth={1.75} />
            <span className="max-lg:hidden">Previous</span>
          </button>
        )}
        <button
          type="button"
          onClick={onContinue}
          className="text-body-medium-strong flex h-12 cursor-pointer items-center justify-center rounded-2xl bg-[#4a89e8] px-8 tracking-[0.2px] text-white transition-colors hover:bg-[#3f7bd6] max-lg:flex-1 lg:min-w-[180px]"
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
  className,
}: {
  header: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-(--breakpoint-md) flex-col gap-8 px-6 pt-6 pb-40 lg:gap-10 lg:pt-8',
        className,
      )}
    >
      <motion.div {...rise(0.2)} className="flex flex-col gap-8 lg:gap-10">
        {header}
      </motion.div>
      {children && (
        <motion.div {...rise(0.6)} className="flex flex-col gap-8 lg:gap-10">
          {children}
        </motion.div>
      )}
    </div>
  );
}

export function ProgressBar({
  sections,
  section,
  step,
}: {
  sections: number[];
  section: number;
  step: number;
}) {
  return (
    <div className="-mt-2 flex gap-1 lg:-mt-4">
      {sections.map((stepsInSection, index) => {
        const fill =
          index < section
            ? 1
            : index === section
              ? (step + 1) / stepsInSection
              : 0;
        return (
          <span
            key={index}
            className="relative h-1 flex-1 overflow-hidden rounded-full bg-[#c2c2c2]"
          >
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full bg-[#4a89e8]"
              initial={false}
              animate={{ width: `${fill * 100}%` }}
              transition={{ duration: 0.8, ease: [0.4, 0.8, 0.2, 1] as const }}
            />
          </span>
        );
      })}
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
      <h1 className="font-serif text-[28px] leading-9 tracking-[-0.4px]">
        {title}
      </h1>
      {description && (
        <p className="text-[16px] leading-[22px] tracking-[0.2px]">
          {description}
        </p>
      )}
    </div>
  );
}
