'use client';

// Playground sidebar for fine-tuning a prototype's values live: sliders,
// toggles and options on the right, mirroring the variant sidebar on the left.
// The controls take DialKit's (dialkit.dev) look and feel, built from design
// system tokens and components.
// Values persist per page until reset, and "Copy values" hands them back to be
// baked into code. It sets `--controls-inset` on the root, so other fixed UI on
// the right can move clear of the panel and its reveal button.
// Key: C shows or hides the sidebar. Neutral on purpose, so it never picks up a
// product theme.

import { Button, pressable } from '@/design/components/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/design/components/collapsible';
import { IconChevronRight } from '@/design/icons/chevron-right';
import { cn } from '@/design/utils';
import { LayoutGroup, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface BaseControl {
  label: string;
  group?: string;
}

export interface NumberControl extends BaseControl {
  type?: 'number';
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}

export interface BooleanControl extends BaseControl {
  type: 'boolean';
  value: boolean;
}

export interface SelectControl extends BaseControl {
  type: 'select';
  value: string;
  options: readonly string[];
}

export type Control = NumberControl | BooleanControl | SelectControl;
export type ControlSchema = Record<string, Control>;

export type ControlValues<S extends ControlSchema> = {
  [K in keyof S]: S[K] extends BooleanControl
    ? boolean
    : S[K] extends SelectControl
      ? string
      : number;
};

interface ControlsSidebarProps<S extends ControlSchema> {
  title?: string;
  controls: S;
  children: (values: ControlValues<S>) => ReactNode;
}

const ease = [0.22, 1, 0.36, 1] as const;
const TOGGLE_KEY = 'c';
const INSET = 296;
const TOGGLE_CLEARANCE = 40;
const STORAGE_PREFIX = 'playground-controls:';

export function isEditableTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
  );
}

function defaultsOf<S extends ControlSchema>(controls: S) {
  return Object.fromEntries(
    Object.entries(controls).map(([key, control]) => [key, control.value]),
  ) as ControlValues<S>;
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="text-body-small-strong text-foreground-neutral-faded bg-background-neutral-subtle border-border-neutral-subtle flex size-5 items-center justify-center rounded-md border font-sans">
      {children}
    </kbd>
  );
}

function decimalsOf(step: number) {
  return step.toString().split('.')[1]?.length ?? 0;
}

// DialKit-style rows: a faint pill per control, label left, value right
const row =
  'text-body-small-subtle bg-background-neutral-subtle text-foreground-neutral-faded relative flex h-9 items-center justify-between gap-2 overflow-hidden rounded-lg';

function NumberField({
  control,
  value,
  onChange,
}: {
  control: NumberControl;
  value: number;
  onChange: (value: number) => void;
}) {
  const { min, max } = control;
  const step = control.step ?? 1;
  const decimals = decimalsOf(step);
  const track = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const progress = Math.min(1, Math.max(0, (value - min) / (max - min)));

  function snap(raw: number) {
    const clamped = Math.min(max, Math.max(min, raw));
    const stepped = min + Math.round((clamped - min) / step) * step;
    return Number(stepped.toFixed(decimals));
  }

  function valueAt(clientX: number) {
    const rect = track.current!.getBoundingClientRect();
    return snap(min + ((clientX - rect.left) / rect.width) * (max - min));
  }

  function commit() {
    const next = Number(draft?.replace(',', '.'));
    if (draft !== null && !Number.isNaN(next)) onChange(snap(next));
    setDraft(null);
  }

  return (
    <div
      ref={track}
      role="slider"
      tabIndex={0}
      aria-label={control.label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      onPointerDown={(event) => {
        if (draft !== null) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        setIsDragging(true);
        onChange(valueAt(event.clientX));
      }}
      onPointerMove={(event) => {
        if (isDragging) onChange(valueAt(event.clientX));
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerCancel={() => setIsDragging(false)}
      onKeyDown={(event) => {
        const delta = event.shiftKey ? step * 10 : step;
        const next =
          event.key === 'ArrowRight' || event.key === 'ArrowUp'
            ? value + delta
            : event.key === 'ArrowLeft' || event.key === 'ArrowDown'
              ? value - delta
              : event.key === 'Home'
                ? min
                : event.key === 'End'
                  ? max
                  : null;
        if (next === null) return;
        event.preventDefault();
        onChange(snap(next));
      }}
      className={cn(
        row,
        'group focus-visible:ring-border-neutral-strong cursor-ew-resize touch-none px-3 outline-none select-none focus-visible:ring-2',
      )}
    >
      <span
        className="bg-background-neutral-strong absolute inset-y-0 left-0"
        style={{ width: `${progress * 100}%` }}
      />
      <span
        className={cn(
          'bg-foreground-neutral-default absolute top-2 bottom-2 w-px rounded-full transition-opacity',
          isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
        )}
        style={{ left: `max(6px, calc(${progress * 100}% - 6px))` }}
      />
      <span className="relative truncate">{control.label}</span>
      {draft === null ? (
        <button
          type="button"
          tabIndex={-1}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => setDraft(value.toFixed(decimals))}
          className="relative cursor-text tabular-nums"
        >
          {value.toFixed(decimals)}
          {control.unit}
        </button>
      ) : (
        <input
          autoFocus
          inputMode="decimal"
          value={draft}
          onPointerDown={(event) => event.stopPropagation()}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commit}
          onKeyDown={(event) => {
            event.stopPropagation();
            if (event.key === 'Enter') commit();
            if (event.key === 'Escape') setDraft(null);
          }}
          onFocus={(event) => event.target.select()}
          className="text-foreground-neutral-default relative w-16 bg-transparent text-right tabular-nums outline-none"
        />
      )}
    </div>
  );
}

function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { id: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className={cn(row, 'pr-0.5 pl-3')}>
      <span className="truncate">{label}</span>
      <LayoutGroup id={label}>
        <div role="radiogroup" aria-label={label} className="flex p-0.5">
          {options.map((option) => {
            const isSelected = option.id === value;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onChange(option.id)}
                className={cn(
                  pressable,
                  'relative cursor-pointer px-2 py-1.5 transition-colors',
                  isSelected
                    ? 'text-foreground-neutral-default'
                    : 'hover:text-foreground-neutral-default',
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="pill"
                    transition={{ duration: 0.3, ease }}
                    className="bg-background-neutral-strong absolute inset-0 rounded-md"
                  />
                ) : null}
                <span className="relative">{option.label}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>
    </div>
  );
}

function BooleanField({
  control,
  value,
  onChange,
}: {
  control: BooleanControl;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <Segmented
      label={control.label}
      options={[
        { id: 'off', label: 'Off' },
        { id: 'on', label: 'On' },
      ]}
      value={value ? 'on' : 'off'}
      onChange={(id) => onChange(id === 'on')}
    />
  );
}

// Up to three options read as a segmented control, more as a dropdown
function SelectField({
  control,
  value,
  onChange,
}: {
  control: SelectControl;
  value: string;
  onChange: (value: string) => void;
}) {
  if (control.options.length <= 3) {
    return (
      <Segmented
        label={control.label}
        options={control.options.map((option) => ({
          id: option,
          label: option,
        }))}
        value={value}
        onChange={onChange}
      />
    );
  }

  return (
    <label
      className={cn(
        row,
        'hover:bg-background-neutral-strong cursor-pointer pr-2 pl-3 transition-colors',
      )}
    >
      <span className="truncate">{control.label}</span>
      <span className="flex items-center gap-1">
        {value}
        <IconChevronRight className="size-4 rotate-90 opacity-40" />
      </span>
      <select
        aria-label={control.label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {control.options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function ControlGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Collapsible defaultOpen aria-label={title} className="flex flex-col">
      <CollapsibleTrigger className="group/trigger text-body-medium-strong text-foreground-neutral-default flex cursor-pointer items-center justify-between px-1 pt-1 pb-2">
        {title}
        <IconChevronRight className="text-foreground-neutral-faded size-4 rotate-90 transition-transform duration-300 group-data-panel-open/trigger:-rotate-90" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-1.5">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function ControlsSidebar<S extends ControlSchema>({
  title = 'Controls',
  controls,
  children,
}: ControlsSidebarProps<S>) {
  const pathname = usePathname();
  const defaults = defaultsOf(controls);
  const defaultsKey = JSON.stringify(defaults);
  const storageKey = `${STORAGE_PREFIX}${pathname}`;
  const [values, setValues] = useState<ControlValues<S>>(defaults);
  const [open, setOpen] = useState(true);
  const [hasCopied, setHasCopied] = useState(false);
  const copiedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Restore tuned values, unless the defaults in code have changed since, so
  // baked-in values always win over a stale session
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
      if (stored?.defaults === defaultsKey) {
        setValues({ ...JSON.parse(defaultsKey), ...stored.values });
      } else {
        setValues(JSON.parse(defaultsKey));
      }
    } catch {
      setValues(JSON.parse(defaultsKey));
    }
  }, [storageKey, defaultsKey]);

  function update(key: keyof S, value: number | boolean | string) {
    setValues((current) => {
      const next = { ...current, [key]: value };
      localStorage.setItem(
        storageKey,
        JSON.stringify({ defaults: defaultsKey, values: next }),
      );
      return next;
    });
  }

  function reset() {
    localStorage.removeItem(storageKey);
    setValues(JSON.parse(defaultsKey));
  }

  async function copy() {
    await navigator.clipboard.writeText(JSON.stringify(values, null, 2));
    setHasCopied(true);
    clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setHasCopied(false), 1500);
  }

  useEffect(() => {
    const root = document.documentElement;
    // Clear the panel and its reveal button, which stays in the corner when hidden
    root.style.setProperty(
      '--controls-inset',
      `${(open ? INSET : 0) + TOGGLE_CLEARANCE}px`,
    );
    return () => {
      root.style.removeProperty('--controls-inset');
    };
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      if (event.key.toLowerCase() !== TOGGLE_KEY) return;
      event.preventDefault();
      setOpen((value) => !value);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const groups = new Map<string, (keyof S & string)[]>();
  for (const key of Object.keys(controls)) {
    const group = controls[key].group ?? '';
    groups.set(group, [...(groups.get(group) ?? []), key]);
  }
  const isDirty = JSON.stringify(values) !== defaultsKey;

  return (
    <>
      {children(values)}

      <motion.aside
        aria-label="Prototype controls"
        initial={false}
        animate={{ x: open ? 0 : INSET }}
        transition={{ duration: 0.45, ease }}
        className={cn(
          'fixed top-4 right-4 bottom-4 z-50 flex w-70 flex-col in-data-framed:hidden in-data-[history=open]:invisible',
          'bg-background-neutral-default/85 border-border-neutral-subtle rounded-3xl border',
          'shadow-[0_1px_2px_color-mix(in_oklab,var(--color-background-overlay-default)_4%,transparent),0_16px_48px_color-mix(in_oklab,var(--color-background-overlay-default)_10%,transparent)] backdrop-blur-2xl',
        )}
      >
        <header className="flex items-center justify-between gap-2 px-5 pt-5 pb-4">
          <h1 className="text-body-large-strong text-foreground-neutral-default truncate">
            {title}
          </h1>
          <button
            type="button"
            onClick={reset}
            disabled={!isDirty}
            className="text-body-small-strong text-foreground-neutral-faded hover:text-foreground-neutral-default cursor-pointer transition-colors disabled:cursor-default disabled:opacity-40"
          >
            Reset
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-3 pb-3">
          {[...groups].map(([group, keys]) => {
            const fields = keys.map((key) => {
              const control = controls[key];
              if (control.type === 'boolean') {
                return (
                  <BooleanField
                    key={key}
                    control={control}
                    value={values[key] as boolean}
                    onChange={(value) => update(key, value)}
                  />
                );
              }
              if (control.type === 'select') {
                return (
                  <SelectField
                    key={key}
                    control={control}
                    value={values[key] as string}
                    onChange={(value) => update(key, value)}
                  />
                );
              }
              return (
                <NumberField
                  key={key}
                  control={control}
                  value={values[key] as number}
                  onChange={(value) => update(key, value)}
                />
              );
            });

            return group ? (
              <ControlGroup key={group} title={group}>
                {fields}
              </ControlGroup>
            ) : (
              <div key="controls" className="flex flex-col gap-1.5">
                {fields}
              </div>
            );
          })}
        </div>

        <div className="px-3 pb-3">
          <Button
            variant="ghost"
            size="small"
            onClick={copy}
            className="w-full"
          >
            {hasCopied ? 'Copied' : 'Copy values'}
          </Button>
        </div>

        <footer className="border-border-neutral-subtle text-body-small-default text-foreground-neutral-faded flex items-center gap-1.5 border-t px-5 py-3.5">
          <Kbd>C</Kbd>
          Toggle controls
        </footer>

        <button
          type="button"
          aria-label={open ? 'Hide controls' : 'Show controls'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="bg-background-neutral-default border-border-neutral-subtle text-foreground-neutral-default hover:bg-background-neutral-subtle absolute top-5 right-full mr-2 flex size-8 cursor-pointer items-center justify-center rounded-full border shadow-sm transition-colors"
        >
          <IconChevronRight
            className={cn(
              'size-4 transition-transform duration-300',
              !open && 'rotate-180',
            )}
          />
        </button>
      </motion.aside>
    </>
  );
}
