'use client';

import { IconArrowRight } from '@/design/icons/arrow-right';
import { IconCheck } from '@/design/icons/check';
import { IconEdit } from '@/design/icons/edit';
import { cn } from '@/design/utils';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type ReactNode } from 'react';

function cardStyles(isSelected: boolean) {
  return cn(
    'text-body-large-subtle text-foreground-neutral-default flex min-h-14 w-full items-center rounded-2xl border text-left transition-[border-color,background-color,box-shadow]',
    isSelected
      ? 'border-border-brand-default inset-ring-border-brand-default bg-background-brand-faded/50 inset-ring'
      : 'border-border-neutral-default bg-background-neutral-default hover:border-border-neutral-strong',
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

interface OptionProps {
  label: string;
  isSelected: boolean;
  isMulti?: boolean;
  onSelect: () => void;
}

export function Option({ label, isSelected, isMulti, onSelect }: OptionProps) {
  return (
    <button
      type="button"
      role={isMulti ? 'checkbox' : 'radio'}
      aria-checked={isSelected}
      onClick={onSelect}
      className={cn(
        cardStyles(isSelected),
        'focus-visible:ring-background-brand-default cursor-pointer gap-4 px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      )}
    >
      <span className="flex-1">{label}</span>
      {isMulti && <CheckMark isChecked={isSelected} />}
    </button>
  );
}

interface WriteInOptionProps {
  label: string;
  /** Replaces the label while the field is focused and empty. */
  prompt: string;
  text: string;
  isSelected: boolean;
  /** `check` toggles the answer in a multi-select, `send` submits it. */
  action?: 'check' | 'send';
  onTextChange: (text: string) => void;
  onSelectedChange: (isSelected: boolean) => void;
  onSubmit?: () => void;
}

export function WriteInOption({
  label,
  prompt,
  text,
  isSelected,
  action,
  onTextChange,
  onSelectedChange,
  onSubmit,
}: WriteInOptionProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasText = text.trim() !== '';

  let trailing: ReactNode = null;
  if (!hasText) {
    trailing = (
      <Trailing key="edit">
        <IconEdit className="text-foreground-neutral-faded pointer-events-none size-5" />
      </Trailing>
    );
  } else if (action === 'check') {
    trailing = (
      <Trailing key="check">
        <button
          type="button"
          role="checkbox"
          aria-checked={isSelected}
          aria-label={text}
          onClick={() => onSelectedChange(!isSelected)}
          className="focus-visible:ring-background-brand-default flex size-10 cursor-pointer items-center justify-center rounded-xl outline-none focus-visible:ring-2"
        >
          <CheckMark isChecked={isSelected} />
        </button>
      </Trailing>
    );
  } else if (action === 'send' && isSelected) {
    trailing = (
      <Trailing key="send">
        <button
          type="button"
          aria-label="Continue"
          onClick={onSubmit}
          className="bg-background-brand-default text-foreground-neutral-inverse hover:bg-background-brand-strong focus-visible:ring-background-brand-default flex size-10 cursor-pointer items-center justify-center rounded-xl transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          <IconArrowRight className="size-5" />
        </button>
      </Trailing>
    );
  }

  return (
    <label className={cn(cardStyles(isSelected), 'cursor-text')}>
      <textarea
        rows={1}
        spellCheck={false}
        aria-label={`${label}. ${prompt}`}
        enterKeyHint={action === 'check' ? 'done' : 'go'}
        placeholder={isFocused ? prompt : label}
        value={text}
        onChange={(event) => onTextChange(event.target.value)}
        onFocus={(event) => {
          setIsFocused(true);
          onSelectedChange(true);
          event.currentTarget.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          });
        }}
        onBlur={() => {
          setIsFocused(false);
          if (!hasText) onSelectedChange(false);
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
          event.preventDefault();
          if (onSubmit) onSubmit();
          else event.currentTarget.blur();
        }}
        className={cn(
          'field-sizing-content min-w-0 flex-1 resize-none scroll-mb-32 bg-transparent py-3 pl-4 outline-none',
          isFocused
            ? 'placeholder:text-foreground-neutral-faded'
            : 'placeholder:text-foreground-neutral-default cursor-pointer',
        )}
      />
      <span className="-my-px flex size-14 shrink-0 items-center justify-center self-end">
        <AnimatePresence mode="popLayout" initial={false}>
          {trailing}
        </AnimatePresence>
      </span>
    </label>
  );
}

function Trailing({ children }: { children: ReactNode }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="flex"
    >
      {children}
    </motion.span>
  );
}
