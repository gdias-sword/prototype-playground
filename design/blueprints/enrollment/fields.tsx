'use client';

import { Input } from '@/design/components/input';
import { cn } from '@/design/utils';
import { Check } from 'lucide-react';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { assetSrc } from './shell';

export function TextField(props: ComponentProps<typeof Input>) {
  return <Input size="large" {...props} />;
}

export function Checkbox({ children }: { children: ReactNode }) {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <label className="text-body-medium-default flex cursor-pointer items-start gap-4">
      <span
        className={cn(
          'flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors',
          isChecked
            ? 'border-border-brand-default bg-background-brand-default'
            : 'border-border-neutral-default bg-background-neutral-default',
        )}
      >
        {isChecked && (
          <Check
            className="text-foreground-neutral-inverse size-4"
            strokeWidth={2.5}
          />
        )}
      </span>
      <input
        type="checkbox"
        className="sr-only"
        checked={isChecked}
        onChange={(event) => setIsChecked(event.target.checked)}
      />
      <span className="pt-1.5">{children}</span>
    </label>
  );
}

interface OptionsProps {
  options: { label: string; image?: string | { src: string } }[];
  value: string;
  onChange: (value: string) => void;
}

export function Options({ options, value, onChange }: OptionsProps) {
  const hasImages = options.some((option) => option.image);
  return (
    <div
      role="radiogroup"
      className={cn('grid gap-4', hasImages && 'sm:grid-cols-2')}
    >
      {options.map((option) => {
        const isSelected = option.label === value;
        return (
          <button
            key={option.label}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(option.label)}
            className={cn(
              'bg-background-neutral-default flex cursor-pointer items-center gap-4 rounded-2xl border text-left transition-[border-color,box-shadow]',
              option.image
                ? 'text-body-large-subtle p-4'
                : 'text-body-medium-subtle min-h-16 px-4 py-3',
              isSelected
                ? 'border-border-brand-default inset-ring-border-brand-default inset-ring'
                : 'border-border-neutral-default hover:border-border-neutral-strong',
            )}
          >
            {option.image && (
              <img
                alt=""
                src={assetSrc(option.image)}
                className="bg-background-neutral-faded size-18 shrink-0 rounded-2xl object-cover"
              />
            )}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
