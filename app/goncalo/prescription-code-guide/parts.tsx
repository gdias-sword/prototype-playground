'use client';

import { SwordLogo } from '@/design/assets/logos/sword';
import { cn } from '@/design/utils';
import {
  Accessibility,
  ArrowLeft,
  ChevronDown,
  Globe,
  Menu,
} from 'lucide-react';
import type { FocusEvent, KeyboardEvent, ReactNode } from 'react';
import type { CodeId, PrescriptionCode } from './codes';

export function EnrollmentScreen({
  children,
  topInset = 0,
}: {
  children: ReactNode;
  topInset?: number;
}) {
  return (
    <div className="bg-background-neutral-default text-foreground-neutral-default relative isolate flex min-h-dvh flex-col">
      {topInset > 0 ? (
        <div aria-hidden className="lg:hidden" style={{ height: topInset }} />
      ) : null}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(42%_36%_at_8%_100%,var(--color-background-gradient-default-end),transparent_70%),radial-gradient(46%_40%_at_92%_88%,color-mix(in_oklab,var(--color-background-gradient-default-start)_80%,transparent),transparent_68%),radial-gradient(28%_24%_at_62%_100%,color-mix(in_oklab,var(--color-background-gradient-default-center)_40%,transparent),transparent_70%)]"
      />
      <header className="bg-background-neutral-default flex items-center justify-between px-6 py-3 lg:px-16 lg:py-5">
        <SwordLogo className="h-6 w-auto" />
        <div className="hidden items-center gap-6 lg:flex">
          <span className="text-body-medium-default text-foreground-neutral-default inline-flex items-center gap-2">
            <Globe className="size-6" strokeWidth={1.5} aria-hidden />
            <span className="font-semibold">
              PT <span className="font-normal">(PT)</span>
            </span>
            <ChevronDown className="size-4" strokeWidth={1.5} aria-hidden />
          </span>
          <Accessibility className="size-6" strokeWidth={1.5} aria-hidden />
          <span className="text-body-medium-strong text-foreground-neutral-strong inline-flex items-center gap-2">
            Nome Membro
            <ChevronDown className="size-5" strokeWidth={1.5} aria-hidden />
          </span>
        </div>
        <button
          type="button"
          aria-label="Menu"
          className="grid size-10 place-items-center lg:hidden"
        >
          <Menu className="size-6" strokeWidth={1.75} aria-hidden />
        </button>
      </header>
      {children}
    </div>
  );
}

export function Progress() {
  return (
    <div className="flex gap-1" aria-hidden>
      <div className="bg-background-brand-default h-1 flex-1 rounded-full" />
      <div className="bg-background-neutral-strong h-1 flex-1 rounded-full" />
      <div className="bg-background-neutral-strong h-1 flex-1 rounded-full" />
    </div>
  );
}

export function ScreenTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-title-xlarge-strong text-foreground-neutral-default font-serif font-normal">
      {children}
    </h1>
  );
}

export function CodeInput({
  code,
  value,
  active,
  onValue,
  onActivate,
  onBlur,
  onKeyDown,
  enterKeyHint,
  inputRef,
  labelAction,
  describedByCue = true,
}: {
  code: PrescriptionCode;
  value: string;
  active: boolean;
  onValue: (value: string) => void;
  onActivate: () => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  enterKeyHint?: 'next' | 'done';
  inputRef?: (node: HTMLInputElement | null) => void;
  labelAction?: ReactNode;
  describedByCue?: boolean;
}) {
  const inputId = `${code.id}-input`;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-1">
        <label
          htmlFor={inputId}
          className="text-body-medium-strong text-foreground-neutral-strong"
        >
          {code.label}
        </label>
        {labelAction}
      </div>
      <input
        id={inputId}
        ref={inputRef}
        value={value}
        inputMode="numeric"
        autoComplete="off"
        enterKeyHint={enterKeyHint}
        placeholder={code.placeholder}
        aria-describedby={describedByCue ? `${code.id}-cue` : undefined}
        onFocus={onActivate}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        onChange={(event) => onValue(event.target.value)}
        className={cn(
          'bg-background-neutral-default text-body-large-subtle text-foreground-neutral-default placeholder:text-foreground-neutral-faded focus-visible:outline-foreground-neutral-default lg:text-body-medium-subtle h-16 w-full rounded-2xl border px-4 focus-visible:outline-2 focus-visible:outline-offset-2',
          active
            ? 'border-border-brand-default'
            : 'border-border-neutral-default',
        )}
      />
    </div>
  );
}

export function Actions({
  onBack,
  onContinue,
  continueLabel = 'Continuar',
  className,
}: {
  onBack?: () => void;
  onContinue?: () => void;
  continueLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 flex justify-center px-6 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]',
        className,
      )}
    >
      <div className="flex w-full max-w-100 items-center gap-4 lg:w-auto">
        <button
          type="button"
          onClick={onBack}
          className="bg-background-neutral-subtle text-body-medium-strong text-foreground-neutral-default focus-visible:outline-foreground-neutral-default hidden h-12 min-w-45 cursor-pointer items-center justify-center rounded-2xl px-8 focus-visible:outline-2 focus-visible:outline-offset-2 lg:inline-flex"
        >
          Anterior
        </button>
        <button
          type="button"
          aria-label="Anterior"
          onClick={onBack}
          className="bg-background-neutral-subtle focus-visible:outline-foreground-neutral-default grid size-12 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
        >
          <ArrowLeft className="size-5" strokeWidth={1.75} aria-hidden />
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="bg-background-brand-default text-body-medium-strong text-foreground-neutral-inverse focus-visible:outline-foreground-neutral-default inline-flex h-12 min-w-45 flex-1 cursor-pointer items-center justify-center rounded-2xl px-8 focus-visible:outline-2 focus-visible:outline-offset-2 lg:flex-none"
        >
          {continueLabel}
        </button>
      </div>
    </div>
  );
}

export function ExampleNote() {
  return (
    <p className="text-body-medium-default text-foreground-neutral-faded">
      Exemplo de uma guia SNS. Os números impressos são ilustrativos — use os da
      sua guia.
    </p>
  );
}

export type Values = Record<CodeId, string>;

export const emptyValues: Values = {
  requisicao: '',
  acesso: '',
  prestacao: '',
};
