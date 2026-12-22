'use client';

import { IconCheck } from '@/design/icons/check';
import { IconChevronDown } from '@/design/icons/chevron-down';
import { cn } from '@/design/utils';
import { Field } from '@base-ui/react/field';
import { Select as SelectPrimitive } from '@base-ui/react/select';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';

const selectVariants = cva(
  'border-border-neutral-default bg-background-neutral-default text-body-medium-default text-foreground-neutral-default data-placeholder:text-foreground-neutral-faded focus-visible:ring-background-brand-default data-invalid:border-border-negative-default data-invalid:focus-visible:ring-border-negative-default flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border px-4 text-left focus-visible:ring-2 focus-visible:outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50',
  {
    variants: {
      size: {
        small: 'h-10',
        medium: 'h-12',
        large: 'h-14',
      },
    },
    defaultVariants: {
      size: 'medium',
    },
  },
);

interface SelectOption {
  value: string;
  label: string;
}

type SelectProps = Omit<
  SelectPrimitive.Trigger.Props,
  'children' | 'value' | 'defaultValue' | 'onChange'
> &
  Pick<
    SelectPrimitive.Root.Props<string>,
    'name' | 'value' | 'defaultValue' | 'onValueChange' | 'required'
  > &
  VariantProps<typeof selectVariants> & {
    options: SelectOption[];
    label?: ReactNode;
    placeholder?: string;
    invalid?: boolean;
  };

export function Select({
  options,
  label,
  placeholder = 'Choose',
  invalid,
  size,
  className,
  name,
  value,
  defaultValue,
  onValueChange,
  required,
  disabled,
  ...props
}: SelectProps) {
  return (
    <Field.Root
      data-slot={label != null ? 'select-field' : undefined}
      invalid={invalid}
      disabled={disabled}
      className={label != null ? 'flex flex-col gap-3' : undefined}
    >
      <SelectPrimitive.Root
        items={options}
        name={name}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        required={required}
      >
        {label != null ? (
          <SelectPrimitive.Label className="text-body-medium-strong text-foreground-neutral-default">
            {label}
          </SelectPrimitive.Label>
        ) : null}
        <SelectPrimitive.Trigger
          data-slot="select"
          className={cn(selectVariants({ size }), className)}
          {...props}
        >
          <SelectPrimitive.Value
            placeholder={placeholder}
            className="truncate"
          />
          <SelectPrimitive.Icon className="text-foreground-neutral-faded shrink-0">
            <IconChevronDown className="size-5" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Positioner
            sideOffset={4}
            collisionPadding={8}
            alignItemWithTrigger={false}
            className="z-50 w-(--anchor-width) outline-none"
          >
            <SelectPrimitive.Popup
              data-slot="select-content"
              className="border-border-neutral-subtle bg-background-neutral-default shadow-medium max-h-(--available-height) origin-(--transform-origin) overflow-y-auto rounded-2xl border p-1 transition-[opacity,scale] duration-100 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
            >
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  className="text-body-medium-default text-foreground-neutral-default data-highlighted:bg-background-neutral-subtle flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-xl px-3 py-2 outline-none select-none"
                >
                  <SelectPrimitive.ItemText>
                    {option.label}
                  </SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <IconCheck className="size-5" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Popup>
          </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </Field.Root>
  );
}
