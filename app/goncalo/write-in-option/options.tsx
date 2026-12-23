'use client';

import { RadioGroupItem } from '@/design/components/radio-group';
import { IconCheck } from '@/design/icons/check';
import { cn } from '@/design/utils';
import { useRef } from 'react';

function cardStyles(isSelected: boolean) {
  return cn(
    'text-body-medium-subtle text-foreground-neutral-default flex min-h-16 w-full items-center rounded-2xl border text-left transition-colors',
    isSelected
      ? 'border-border-brand-default bg-background-brand-default/5'
      : 'border-border-neutral-default bg-background-neutral-default hover:bg-background-neutral-faded',
  );
}

function CheckMark({ isChecked }: { isChecked: boolean }) {
  return (
    <span
      className={cn(
        'flex size-6 shrink-0 items-center justify-center rounded-md border transition-colors',
        isChecked
          ? 'border-background-brand-default bg-background-brand-default text-foreground-neutral-inverse'
          : 'border-border-neutral-default bg-background-neutral-default',
      )}
    >
      {isChecked && <IconCheck className="size-4" />}
    </span>
  );
}

interface RadioOptionProps {
  label: string;
  isSelected: boolean;
}

export function RadioOption({ label, isSelected }: RadioOptionProps) {
  return (
    <label
      className={cn(
        cardStyles(isSelected),
        'has-focus-visible:ring-background-brand-default relative cursor-pointer px-4 py-3 has-focus-visible:ring-2',
      )}
    >
      <span className="sr-only">
        <RadioGroupItem value={label} />
      </span>
      {label}
    </label>
  );
}

interface CheckboxOptionProps {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

export function CheckboxOption({
  label,
  isSelected,
  onSelect,
}: CheckboxOptionProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isSelected}
      onClick={onSelect}
      className={cn(
        cardStyles(isSelected),
        'focus-visible:ring-background-brand-default cursor-pointer gap-4 px-4 py-3 outline-none focus-visible:ring-2',
      )}
    >
      <span className="flex-1">{label}</span>
      <CheckMark isChecked={isSelected} />
    </button>
  );
}

interface WriteInOptionProps {
  label: string;
  text: string;
  isSelected: boolean;
  /** Shows the checkbox that multi-select options carry. */
  hasCheckbox?: boolean;
  onTextChange: (text: string) => void;
  onSelectedChange: (isSelected: boolean) => void;
  /** Runs on Enter. Without it, Enter closes the keyboard. */
  onSubmit?: () => void;
}

export function WriteInOption({
  label,
  text,
  isSelected,
  hasCheckbox,
  onTextChange,
  onSelectedChange,
  onSubmit,
}: WriteInOptionProps) {
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const hasText = text.trim() !== '';

  function handleCheck() {
    if (hasText) onSelectedChange(!isSelected);
    else if (isSelected) fieldRef.current?.blur();
    else fieldRef.current?.focus();
  }

  return (
    <label
      className={cn(
        cardStyles(isSelected),
        'cursor-pointer focus-within:cursor-text',
      )}
    >
      <textarea
        ref={fieldRef}
        rows={1}
        spellCheck={false}
        aria-label={label}
        enterKeyHint={onSubmit ? 'go' : 'done'}
        placeholder={label}
        value={text}
        onChange={(event) => onTextChange(event.target.value)}
        onFocus={(event) => {
          onSelectedChange(true);
          event.currentTarget.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          });
        }}
        onBlur={() => {
          if (!hasText) onSelectedChange(false);
        }}
        onKeyDown={(event) => {
          // Keeps arrow keys moving the caret instead of the radio selection.
          event.stopPropagation();
          if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
          event.preventDefault();
          if (onSubmit) onSubmit();
          else event.currentTarget.blur();
        }}
        className={cn(
          // 16px on touch screens, where iOS zooms into smaller fields.
          'text-body-large-subtle placeholder:text-body-medium-subtle pointer-fine:text-body-medium-subtle leading-6 placeholder:leading-6 pointer-fine:leading-5 pointer-fine:placeholder:leading-5',
          'placeholder:text-foreground-neutral-default focus:placeholder:text-foreground-neutral-faded',
          'field-sizing-content min-w-0 flex-1 cursor-[inherit] resize-none scroll-mb-32 bg-transparent py-3 pl-4 outline-none',
          !hasCheckbox && 'pr-4',
        )}
      />
      {hasCheckbox && (
        <span className="-my-px flex h-16 w-14 shrink-0 items-center justify-center self-end">
          <button
            type="button"
            role="checkbox"
            aria-checked={isSelected}
            aria-label={hasText ? text : label}
            // Keeps the field focused, so its blur doesn't undo this tap.
            onMouseDown={(event) => event.preventDefault()}
            onClick={handleCheck}
            className="focus-visible:ring-background-brand-default flex size-10 cursor-pointer items-center justify-center rounded-xl outline-none focus-visible:ring-2"
          >
            <CheckMark isChecked={isSelected} />
          </button>
        </span>
      )}
    </label>
  );
}
