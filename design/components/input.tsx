'use client';

import { cn } from '@/design/utils';
import { Field } from '@base-ui/react/field';
import { Input as InputPrimitive } from '@base-ui/react/input';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';

const inputVariants = cva(
  'border-border-neutral-default bg-background-neutral-default text-body-medium-default text-foreground-neutral-default placeholder:text-foreground-neutral-faded focus-visible:ring-background-brand-default w-full rounded-2xl border px-4 focus-visible:ring-2 focus-visible:outline-none',
  {
    variants: {
      size: {
        small: 'h-9.5',
        medium: 'h-11.5',
        large: 'h-13',
      },
    },
    defaultVariants: {
      size: 'medium',
    },
  },
);

type InputProps = Omit<ComponentProps<typeof InputPrimitive>, 'size'> &
  VariantProps<typeof inputVariants> & {
    label?: ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
  };

export function Input({
  label,
  icon,
  action,
  size,
  className,
  ...props
}: InputProps) {
  return (
    <Field.Root
      data-slot={label != null ? 'input-field' : undefined}
      className={label != null ? 'flex flex-col gap-3' : undefined}
    >
      {label != null ? (
        <Field.Label className="text-body-medium-strong text-foreground-neutral-default">
          {label}
        </Field.Label>
      ) : null}
      <div className="relative">
        {icon ? (
          <span className="text-foreground-neutral-faded pointer-events-none absolute inset-y-0 left-4 flex items-center [&_svg]:size-5">
            {icon}
          </span>
        ) : null}
        <InputPrimitive
          data-slot="input"
          className={cn(
            inputVariants({ size }),
            icon && 'pl-11',
            action && 'pr-12',
            className,
          )}
          {...props}
        />
        {action ? (
          <span className="absolute inset-y-0 right-4 flex items-center">
            {action}
          </span>
        ) : null}
      </div>
    </Field.Root>
  );
}
