'use client';

import { RadioGroupItem } from '@/design/components/radio-group';
import { IconCheck } from '@/design/icons/check';
import { cn } from '@/design/utils';
import { useRef, type KeyboardEvent } from 'react';

function cardStyles(isSelected: boolean) {
  return cn(
    // 16px on touch screens: iOS zooms into smaller fields, and every option matches the write-in.
    'text-body-large-subtle pointer-fine:text-body-medium-subtle text-foreground-neutral-default flex min-h-16 w-full items-center rounded-2xl border text-left transition-colors',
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
        'has-focus-visible:ring-background-brand-default relative cursor-pointer p-4 has-focus-visible:ring-2',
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
        'focus-visible:ring-background-brand-default cursor-pointer outline-none focus-visible:ring-2',
      )}
    >
      <span className="flex flex-1 items-start gap-4 p-4">
        <span className="flex-1">{label}</span>
        <span className="flex h-lh items-center">
          <CheckMark isChecked={isSelected} />
        </span>
      </span>
    </button>
  );
}

interface WriteInOptionProps {
  label: string;
  text: string;
  isSelected: boolean;
  /** Identifies the option within a `RadioGroup`. Without it, the option carries a checkbox. */
  radioValue?: string;
  onTextChange: (text: string) => void;
  onSelectedChange: (isSelected: boolean) => void;
  /** Runs on Enter. Without it, Enter closes the keyboard. */
  onSubmit?: () => void;
}

export function WriteInOption({
  label,
  text,
  isSelected,
  radioValue,
  onTextChange,
  onSelectedChange,
  onSubmit,
}: WriteInOptionProps) {
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const radioRef = useRef<HTMLElement>(null);
  const hasText = text.trim() !== '';

  function handleCheck() {
    if (hasText) onSelectedChange(!isSelected);
    else if (isSelected) fieldRef.current?.blur();
    else fieldRef.current?.focus();
  }

  // Arrow keys move the caret, then leave for the next radio once it reaches either end of the text.
  function handleArrow(event: KeyboardEvent<HTMLTextAreaElement>) {
    const { selectionStart, selectionEnd, value } = event.currentTarget;
    const isForward = ['ArrowDown', 'ArrowRight'].includes(event.key);
    if (event.shiftKey || selectionStart !== selectionEnd) return;
    if (selectionStart !== (isForward ? value.length : 0)) return;
    const radios = [
      ...event.currentTarget
        .closest('[role=radiogroup]')!
        .querySelectorAll<HTMLElement>('[role=radio]'),
    ];
    const next = radios.at(
      (radios.indexOf(radioRef.current!) + (isForward ? 1 : -1)) %
        radios.length,
    )!;
    event.preventDefault();
    next.focus();
    next.click();
  }

  return (
    <label
      className={cn(
        cardStyles(isSelected),
        'relative cursor-pointer focus-within:cursor-text',
      )}
    >
      <span className="flex min-w-0 flex-1 items-start">
        {/* The hidden copy of the text gives the field its height. Older Safari lacks `field-sizing`. */}
        <span className="grid min-w-0 flex-1">
          <span
            aria-hidden
            className="invisible col-start-1 row-start-1 p-4 wrap-break-word whitespace-pre-wrap"
          >
            {`${text} `}
          </span>
          <textarea
            ref={fieldRef}
            rows={1}
            spellCheck={false}
            aria-label={label}
            // Tabbing past an unselected draft must not select it again.
            tabIndex={hasText && !isSelected ? -1 : 0}
            enterKeyHint={onSubmit ? 'go' : 'done'}
            placeholder={label}
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
            onFocus={() => onSelectedChange(true)}
            onBlur={() => {
              if (!hasText) onSelectedChange(false);
            }}
            onKeyDown={(event) => {
              event.stopPropagation();
              if (radioValue && event.key.startsWith('Arrow'))
                handleArrow(event);
              if (event.key !== 'Enter' || event.nativeEvent.isComposing)
                return;
              event.preventDefault();
              if (onSubmit) onSubmit();
              else event.currentTarget.blur();
            }}
            className="placeholder:text-foreground-neutral-default focus:placeholder:text-foreground-neutral-faded col-start-1 row-start-1 cursor-[inherit] resize-none overflow-hidden bg-transparent p-4 outline-none"
          />
        </span>
        {radioValue ? (
          <span className="sr-only">
            <RadioGroupItem
              ref={radioRef}
              value={radioValue}
              aria-label={label}
              tabIndex={-1}
              onFocus={() => fieldRef.current?.focus()}
            />
          </span>
        ) : (
          <span className="flex h-lh w-14 shrink-0 translate-y-4 items-center justify-center">
            <button
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              aria-label={hasText ? text : label}
              // Keeps the field focused, so its blur doesn't undo this tap.
              onMouseDown={(event) => event.preventDefault()}
              onClick={handleCheck}
              className="focus-visible:ring-background-brand-default flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl outline-none focus-visible:ring-2"
            >
              <CheckMark isChecked={isSelected} />
            </button>
          </span>
        )}
      </span>
    </label>
  );
}
