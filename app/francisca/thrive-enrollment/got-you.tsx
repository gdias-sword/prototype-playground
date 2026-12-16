'use client';

// Variants for the answers block on the "We got you" screen. Each answer is
// paired with what we'll do about it, so the two read as one thing:
// A — You said / So we'll: one card per answer, their words on top, our plan below
// B — Chat: their answer as a message, our reply right under it
// C — Two columns: "What you told us" next to "How we'll adapt"
// D — Note from your PT: a PT photo, then each answer with the plan for it
// E — Current: the previous design, for comparison

import { VariantSwitcher } from '@/components/variant-switcher';
import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import juliePhoto from '@/design/assets/specialists/julie-scott.webp';
import { IconArrowDown } from '@/design/icons/arrow-down';
import { IconArrowRight } from '@/design/icons/arrow-right';
import type { IconComponent } from '@/design/icons/types';

export type GotYouItem = {
  /** What they picked, in their words. */
  label: string;
  /** What we'll do about it. */
  adapt: string;
  icon: IconComponent;
};

// What we'll do for each limitation. Movements share one line.
export const ADAPT: Record<string, string> = {
  condition: 'Gentler sessions, with breaks whenever you need them',
  falls: 'Exercises with a chair or wall nearby for support',
  aid: 'Exercises you can do seated or with support',
  prosthesis: 'Exercises adapted to your prosthesis',
  movement: 'We’ll start gently and build up to it',
};

function YouSaid({ items }: { items: GotYouItem[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li
          key={item.label}
          className="border-border-neutral-subtle bg-background-neutral-default flex flex-col overflow-hidden rounded-2xl border"
        >
          <span className="bg-background-neutral-subtle flex flex-col gap-0.5 px-4 py-3">
            <span className="text-body-small-default text-foreground-neutral-faded">
              You said
            </span>
            <span className="text-body-medium-default">{item.label}</span>
          </span>
          <span className="flex items-start gap-3 px-4 py-3">
            <item.icon className="text-foreground-brand-default mt-0.5 size-5 shrink-0" />
            <span className="text-body-medium-strong">{item.adapt}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Chat({ items }: { items: GotYouItem[] }) {
  return (
    <ul className="flex flex-col gap-5">
      {items.map((item) => (
        <li key={item.label} className="flex flex-col gap-2">
          <span className="bg-background-neutral-subtle text-body-medium-default max-w-[80%] self-end rounded-2xl rounded-br-md px-4 py-2.5">
            {item.label}
          </span>
          <span className="bg-background-brand-faded/50 text-body-medium-default flex max-w-[85%] items-start gap-2 self-start rounded-2xl rounded-bl-md px-4 py-2.5">
            <IconCheck className="text-foreground-brand-default mt-0.5 size-4 shrink-0" />
            {item.adapt}
          </span>
        </li>
      ))}
    </ul>
  );
}

function TwoColumns({ items }: { items: GotYouItem[] }) {
  return (
    <div className="border-border-neutral-subtle bg-background-neutral-default flex flex-col rounded-2xl border">
      <div className="text-body-small-strong text-foreground-neutral-faded border-border-neutral-subtle hidden grid-cols-[1fr_auto_1fr] gap-4 border-b px-5 py-3 sm:grid">
        <span>What you told us</span>
        <span className="w-5" />
        <span>How we’ll adapt</span>
      </div>
      <ul className="divide-border-neutral-subtle flex flex-col divide-y">
        {items.map((item) => (
          <li
            key={item.label}
            className="grid gap-1 px-5 py-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4"
          >
            <span className="text-body-medium-default text-foreground-neutral-faded">
              {item.label}
            </span>
            <IconArrowRight className="text-foreground-brand-default hidden size-5 sm:block" />
            <IconArrowDown className="text-foreground-brand-default size-4 sm:hidden" />
            <span className="text-body-medium-strong">{item.adapt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PtNote({ items }: { items: GotYouItem[] }) {
  return (
    <div className="bg-background-neutral-subtle flex flex-col gap-4 rounded-3xl p-5 lg:p-6">
      <div className="flex items-center gap-3">
        <img
          alt=""
          src={assetSrc(juliePhoto)}
          className="size-11 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="text-body-medium-strong">
            Julie, your physical therapist
          </span>
          <span className="text-body-small-default text-foreground-neutral-faded">
            Noted on your profile
          </span>
        </div>
      </div>
      <p className="text-body-large-default">
        Thanks for telling us. Here’s how I’ll plan around it:
      </p>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.label} className="flex items-start gap-3">
            <IconCheck className="text-foreground-brand-default mt-0.5 size-5 shrink-0" />
            <span className="flex flex-col">
              <span className="text-body-medium-strong">{item.label}</span>
              <span className="text-body-medium-default text-foreground-neutral-faded">
                {item.adapt}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Current({ items }: { items: GotYouItem[] }) {
  return (
    <div className="bg-background-neutral-default border-border-neutral-subtle flex flex-col gap-1 rounded-2xl border p-5">
      <span className="text-body-medium-strong">We’ll adapt for</span>
      <ul className="text-body-medium-default text-foreground-neutral-faded flex flex-col gap-0.5">
        {items.map((item) => (
          <li key={item.label}>{item.label}</li>
        ))}
      </ul>
    </div>
  );
}

export function GotYouAnswers({ items }: { items: GotYouItem[] }) {
  return (
    <VariantSwitcher
      className="top-20 bottom-auto"
      variants={[
        { id: 'A', label: 'You said / So we’ll' },
        { id: 'B', label: 'Chat' },
        { id: 'C', label: 'Two columns' },
        { id: 'D', label: 'Note from your PT' },
        { id: 'E', label: 'Current' },
      ]}
    >
      {(variant) => (
        <>
          {variant === 'A' && <YouSaid items={items} />}
          {variant === 'B' && <Chat items={items} />}
          {variant === 'C' && <TwoColumns items={items} />}
          {variant === 'D' && <PtNote items={items} />}
          {variant === 'E' && <Current items={items} />}
        </>
      )}
    </VariantSwitcher>
  );
}
