'use client';

import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';

import { cn } from '@/design/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const avatarVariants = cva(
  'relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full',
  {
    variants: {
      variant: {
        neutral: 'bg-background-neutral-subtle',
        gradient:
          'text-foreground-brand-default from-background-gradient-default-end/50 to-background-gradient-default-start/50 bg-linear-to-r',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

function Avatar({
  className,
  variant,
  ...props
}: AvatarPrimitive.Root.Props & VariantProps<typeof avatarVariants>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(avatarVariants({ variant }), className)}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn('size-full object-cover', className)}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      aria-hidden
      className={cn(
        'text-body-small-subtle flex size-full items-center justify-center',
        className,
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarFallback, AvatarImage };
