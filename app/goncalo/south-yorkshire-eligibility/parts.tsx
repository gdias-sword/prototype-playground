'use client';

import alert from '@/app/goncalo/south-yorkshire-eligibility/assets/alert.svg';
import layer01 from '@/app/goncalo/south-yorkshire-eligibility/assets/layer-01.svg';
import layer02Mobile from '@/app/goncalo/south-yorkshire-eligibility/assets/layer-02-mobile.svg';
import layer02 from '@/app/goncalo/south-yorkshire-eligibility/assets/layer-02.svg';
import layer03 from '@/app/goncalo/south-yorkshire-eligibility/assets/layer-03.svg';
import { SwordLogo } from '@/design/assets/logos/sword';
import { Button } from '@/design/components/button';
import { RadioGroup, RadioGroupItem } from '@/design/components/radio-group';
import { Select } from '@/design/components/select';
import { IconAccessibility } from '@/design/icons/accessibility';
import { IconArrowLeft } from '@/design/icons/arrow-left';
import { IconCheck } from '@/design/icons/check';
import { IconChevronDown } from '@/design/icons/chevron-down';
import { IconMenu } from '@/design/icons/menu';
import { IconWorld } from '@/design/icons/world';
import { cn } from '@/design/utils';
import { Checkbox } from '@base-ui/react/checkbox';
import { useId, type ReactNode } from 'react';

const AREAS = [
  { value: 'barnsley', label: 'Barnsley' },
  { value: 'doncaster', label: 'Doncaster' },
  { value: 'rotherham', label: 'Rotherham' },
  { value: 'sheffield', label: 'Sheffield' },
  { value: 'elsewhere', label: 'Somewhere else' },
];

const LEGAL = 'https://cdn.swordhealth.tech/assets/legal_documents/2022/07/01';

interface FieldProps {
  value: string;
  isSubmitted: boolean;
  onChange: (value: string) => void;
}

interface ScreenProps {
  onPrevious?: () => void;
  onContinue?: () => void;
  children: ReactNode;
}

function Backdrop() {
  return (
    <div
      aria-hidden
      className="bg-background-neutral-default pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 blur-[120px]">
        <img
          src={layer03.src}
          alt=""
          className="absolute -right-30 -bottom-100 max-w-none -scale-y-100 opacity-40"
        />
        <img
          src={layer02Mobile.src}
          alt=""
          className="absolute -bottom-160 left-1/2 max-w-none -translate-x-1/2 -scale-y-100 opacity-40 lg:hidden"
        />
        <img
          src={layer02.src}
          alt=""
          className="absolute -bottom-460 left-1/2 hidden max-w-none -translate-x-1/2 -scale-y-100 opacity-40 lg:block"
        />
        <img
          src={layer01.src}
          alt=""
          className="absolute -bottom-40 -left-20 max-w-none -scale-x-100 opacity-40"
        />
      </div>
    </div>
  );
}

export function Screen({ onPrevious, onContinue, children }: ScreenProps) {
  return (
    <div className="text-foreground-neutral-default relative isolate flex min-h-dvh flex-col">
      <Backdrop />

      <header className="flex h-16 shrink-0 items-center justify-between px-6 lg:h-20 lg:px-16">
        <SwordLogo className="h-6 w-24.25" />
        <div className="text-body-medium-strong hidden items-center gap-6 lg:flex">
          <button
            type="button"
            className="flex cursor-pointer items-center gap-2"
          >
            <IconWorld className="size-6" />
            <span>
              UK <span className="font-normal">(EN)</span>
            </span>
            <IconChevronDown className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Accessibility"
            className="cursor-pointer"
          >
            <IconAccessibility className="size-6" />
          </button>
          <button
            type="button"
            className="flex cursor-pointer items-center gap-2"
          >
            Member Name
            <IconChevronDown className="size-5" />
          </button>
        </div>
        <button
          type="button"
          aria-label="Menu"
          className="cursor-pointer p-2 lg:hidden"
        >
          <IconMenu className="size-6" />
        </button>
      </header>

      <main className="mx-auto flex w-full max-w-152 flex-1 flex-col gap-10 px-6 pt-6 pb-10 lg:pt-8">
        {children}
      </main>

      {onContinue ? (
        <footer className="flex justify-center gap-4 px-6 pt-6 pb-8">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Previous"
            className="lg:hidden"
            onClick={onPrevious}
          >
            <IconArrowLeft className="size-5" />
          </Button>
          <Button
            variant="ghost"
            className="hidden w-45 lg:inline-flex"
            onClick={onPrevious}
          >
            Previous
          </Button>
          <Button className="flex-1 lg:w-45 lg:flex-none" onClick={onContinue}>
            Continue
          </Button>
        </footer>
      ) : null}
    </div>
  );
}

export function Intro({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-title-xlarge-strong font-serif font-normal">
        {title}
      </h1>
      <p className="text-body-large-default">{children}</p>
    </div>
  );
}

function ErrorMessage({ id, children }: { id: string; children?: string }) {
  return (
    <div id={id} aria-live="polite">
      {children ? (
        <p className="text-body-small-default text-foreground-negative-default flex items-start gap-2 pl-2">
          <img src={alert.src} alt="" className="shrink-0" />
          {children}
        </p>
      ) : null}
    </div>
  );
}

export function AreaField({ value, isSubmitted, onChange }: FieldProps) {
  const id = useId();
  const error =
    value === 'elsewhere'
      ? 'Unfortunately, South Yorkshire doesn’t cover Sword treatments for residents in your area.'
      : isSubmitted && !value
        ? 'Choose where you live to continue.'
        : undefined;

  return (
    <div className="flex flex-col gap-3">
      <Select
        label="Where do you live?"
        size="large"
        options={AREAS}
        value={value || null}
        onValueChange={(next) => onChange(next as string)}
        invalid={Boolean(error)}
        aria-describedby={`${id}-error`}
      />
      <ErrorMessage id={`${id}-error`}>{error}</ErrorMessage>
    </div>
  );
}

export function WorkField({
  isPage = false,
  value,
  isSubmitted,
  onChange,
}: FieldProps & { isPage?: boolean }) {
  const id = useId();
  const Question = isPage ? 'h1' : 'p';
  const error =
    isSubmitted && !value ? 'Choose Yes or No to continue.' : undefined;

  return (
    <div className={cn('flex flex-col', isPage ? 'gap-10' : 'gap-3')}>
      <Question
        id={`${id}-label`}
        className={
          isPage
            ? 'text-title-xlarge-strong font-serif font-normal'
            : 'text-body-medium-strong'
        }
      >
        Do your muscle, joint problems, or long-term pain impact your ability to
        work or make it more difficult for you to do your job?
      </Question>
      <div className="flex flex-col gap-3">
        <RadioGroup
          value={value}
          onValueChange={(next) => onChange(next as string)}
          aria-labelledby={`${id}-label`}
          aria-describedby={`${id}-error`}
          aria-invalid={Boolean(error)}
        >
          {['yes', 'no'].map((option) => (
            <label
              key={option}
              className={cn(
                'text-body-medium-default bg-background-neutral-default hover:bg-background-neutral-faded has-data-checked:border-border-brand-default has-data-checked:bg-background-brand-default/5 has-focus-visible:ring-background-brand-default relative flex min-h-16 cursor-pointer items-center rounded-2xl border px-4 py-3 capitalize transition-colors has-focus-visible:ring-2',
                error
                  ? 'border-border-negative-default'
                  : 'border-border-neutral-default',
              )}
            >
              <span className="sr-only">
                <RadioGroupItem value={option} />
              </span>
              {option}
            </label>
          ))}
        </RadioGroup>
        <ErrorMessage id={`${id}-error`}>{error}</ErrorMessage>
      </div>
    </div>
  );
}

export function Consent({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const id = useId();

  return (
    <div className="flex items-start gap-4">
      <Checkbox.Root
        checked={checked}
        onCheckedChange={onChange}
        aria-labelledby={id}
        className="border-border-neutral-default bg-background-neutral-default data-checked:border-border-brand-default data-checked:bg-background-brand-default focus-visible:ring-background-brand-default text-foreground-neutral-inverse flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border outline-none focus-visible:ring-2"
      >
        <Checkbox.Indicator>
          <IconCheck className="size-5" />
        </Checkbox.Indicator>
      </Checkbox.Root>
      <p id={id} className="text-body-medium-subtle pt-1">
        I have read and agree to Sword Health’s{' '}
        <LegalLink file="terms-and-conditions-en">
          Terms and Conditions
        </LegalLink>
        ,{' '}
        <LegalLink file="telehealth-consent-en">
          Consent to Telehealth Services
        </LegalLink>{' '}
        and <LegalLink file="privacy-statement-en">Privacy Statement</LegalLink>
        .
      </p>
    </div>
  );
}

function LegalLink({ file, children }: { file: string; children: ReactNode }) {
  return (
    <a
      href={`${LEGAL}/${file}.pdf`}
      target="_blank"
      rel="noreferrer"
      className="text-foreground-brand-default underline"
    >
      {children}
    </a>
  );
}
