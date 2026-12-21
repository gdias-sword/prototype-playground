'use client';

import { cn } from '@/design/utils';
import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';

const pressable =
  'transition-transform duration-150 ease-out motion-safe:active:not-disabled:not-data-disabled:scale-[0.97]';

const buttonVariants = cva(
  cn(
    pressable,
    'inline-flex shrink-0 cursor-pointer items-center justify-center text-body-medium-strong whitespace-nowrap transition-all disabled:cursor-not-allowed',
  ),
  {
    variants: {
      variant: {
        solid:
          'bg-background-brand-default text-foreground-neutral-inverse hover:bg-background-brand-strong disabled:bg-background-brand-subtle',
        outline:
          'border border-border-neutral-inverse hover:bg-background-neutral-inverse hover:text-foreground-neutral-inverse',
        ghost:
          'bg-background-neutral-subtle hover:bg-background-neutral-strong',
        link: 'underline-offset-4 hover:underline',
      },
      size: {
        small: 'py-2.5 gap-2 px-4 rounded-xl',
        medium: 'py-3 gap-2 px-5 rounded-2xl',
        large: 'py-3.5 gap-2 px-6 rounded-2xl',
        icon: 'size-12 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'solid',
      size: 'medium',
    },
  },
);

function Button({
  className,
  variant = 'solid',
  size = 'medium',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants, pressable };
