'use client';

import { cn } from '@/design/utils';
import { Field } from '@base-ui/react/field';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactNode } from 'react';

const textareaVariants = cva(
  'border-border-neutral-default bg-background-neutral-default text-body-medium-default text-foreground-neutral-default placeholder:text-foreground-neutral-faded focus-visible:ring-background-brand-default block w-full resize-y rounded-2xl border px-4 focus-visible:ring-2 focus-visible:outline-none',
  {
    variants: {
      size: {
        small: 'py-2',
        medium: 'py-3',
      },
    },
    defaultVariants: {
      size: 'medium',
    },
  },
);

type TextareaProps = ComponentProps<'textarea'> &
  VariantProps<typeof textareaVariants> & {
    label?: ReactNode;
    action?: ReactNode;
  };

export function Textarea({
  label,
  action,
  size,
  className,
  ref,
  ...props
}: TextareaProps) {
  return (
    <Field.Root
      data-slot={label != null ? 'textarea-field' : undefined}
      className={label != null ? 'flex flex-col gap-3' : undefined}
    >
      {label != null ? (
        <Field.Label className="text-body-medium-strong text-foreground-neutral-default">
          {label}
        </Field.Label>
      ) : null}
      <div className="relative">
        <textarea
          ref={ref}
          data-slot="textarea"
          className={cn(
            textareaVariants({ size }),
            action && 'pr-11',
            className,
          )}
          {...props}
        />
        {action ? (
          <span className="absolute right-1.5 bottom-1.5">{action}</span>
        ) : null}
      </div>
    </Field.Root>
  );
}
