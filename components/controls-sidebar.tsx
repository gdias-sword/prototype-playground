'use client';

// Playground sidebar for fine-tuning a prototype's values live: sliders,
// toggles and options on the right, mirroring the variant sidebar on the left.
// Values persist per page until reset, and "Copy values" hands them back to be
// baked into code. It sets `--controls-inset` on the root, so other fixed UI on
// the right can move clear of the panel and its reveal button.
// Key: C shows or hides the sidebar. Neutral on purpose, so it never picks up a
// product theme.

import { IconChevronRight } from '@/design/icons/chevron-right';
import { cn } from '@/design/utils';
import { motion } from 'motion/react';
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

function isEditableTarget(target: EventTarget | null) {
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

function NumberField({
  control,
  value,
  onChange,
}: {
  control: NumberControl;
  value: number;
  onChange: (value: number) => void;
}) {
  const step = control.step ?? 1;

  return (
    <label className="flex flex-col gap-2 px-2">
      <span className="flex items-center justify-between gap-2">
        <span className="text-body-medium-strong text-foreground-neutral-default truncate">
          {control.label}
        </span>
        <span className="text-body-small-default text-foreground-neutral-faded flex items-center tabular-nums">
          <input
            type="number"
            min={control.min}
            max={control.max}
            step={step}
            value={value.toFixed(decimalsOf(step))}
            onChange={(event) => {
              const next = Number(event.target.value);
              if (!Number.isNaN(next)) onChange(next);
            }}
            className="hover:bg-background-neutral-faded focus:bg-background-neutral-subtle w-14 [appearance:textfield] rounded-md px-1 py-0.5 text-right outline-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          {control.unit}
        </span>
      </span>
      <input
        type="range"
        min={control.min}
        max={control.max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="accent-foreground-neutral-default h-1 w-full cursor-pointer"
      />
    </label>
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
    <button
      type="button"
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
      className="hover:bg-background-neutral-faded flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-2 py-1.5 text-left transition-colors"
    >
      <span className="text-body-medium-strong text-foreground-neutral-default truncate">
        {control.label}
      </span>
      <span
        className={cn(
          'relative flex h-5 w-8 shrink-0 rounded-full p-0.5 transition-colors',
          value ? 'bg-foreground-neutral-default' : 'bg-border-neutral-default',
        )}
      >
        <motion.span
          animate={{ x: value ? 12 : 0 }}
          transition={{ duration: 0.25, ease }}
          className="bg-background-neutral-default size-4 rounded-full shadow-sm"
        />
      </span>
    </button>
  );
}

function SelectField({
  control,
  value,
  onChange,
}: {
  control: SelectControl;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2 px-2">
      <span className="text-body-medium-strong text-foreground-neutral-default truncate">
        {control.label}
      </span>
      <div
        role="radiogroup"
        aria-label={control.label}
        className="bg-background-neutral-subtle flex flex-wrap gap-0.5 rounded-xl p-0.5"
      >
        {control.options.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={value === option}
            onClick={() => onChange(option)}
            className={cn(
              'text-body-small-strong min-w-0 flex-1 cursor-pointer truncate rounded-[10px] px-2 py-1.5 transition-colors',
              value === option
                ? 'bg-background-neutral-default text-foreground-neutral-default shadow-sm'
                : 'text-foreground-neutral-faded hover:text-foreground-neutral-default',
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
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
          'fixed top-4 right-4 bottom-4 z-50 flex w-70 flex-col',
          'bg-background-neutral-default/85 border-border-neutral-subtle rounded-3xl border',
          'shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_rgba(0,0,0,0.10)] backdrop-blur-2xl',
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

        <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-3 pb-3">
          {[...groups].map(([group, keys], groupIndex) => (
            <section
              key={group || 'controls'}
              aria-label={group || title}
              className="flex flex-col gap-4"
            >
              {group ? (
                <h2 className="text-body-small-strong text-foreground-neutral-faded px-2 tracking-wide uppercase">
                  {group}
                </h2>
              ) : null}
              {keys.map((key) => {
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
              })}
              {groupIndex < groups.size - 1 ? (
                <div className="bg-border-neutral-subtle mx-2 h-px shrink-0" />
              ) : null}
            </section>
          ))}
        </div>

        <div className="px-3 pb-3">
          <button
            type="button"
            onClick={copy}
            className="text-body-medium-strong bg-background-neutral-subtle text-foreground-neutral-default hover:bg-background-neutral-faded w-full cursor-pointer rounded-2xl px-3 py-2.5 transition-colors"
          >
            {hasCopied ? 'Copied' : 'Copy values'}
          </button>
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
