'use client';

// Variants for the answers block on the "We got you" screen:
// A — Current: one card, a heading per group, answers as grey lines
// B — Tags: answers as tags under a small label, no card around them
// C — One row each: every answer is its own row, with what we'll do about it
// D — Note from your PT: a PT photo and a short note that lists the answers

import { VariantSwitcher } from '@/components/variant-switcher';
import { assetSrc } from '@/design/blueprints/enrollment/shell';
import { IconCheck } from '@/design/icons/check';
import juliePhoto from '@/design/assets/specialists/julie-scott.webp';
import type { LucideIcon } from 'lucide-react';

export type GotYouRow = {
  icon: LucideIcon;
  head: string;
  /** What we'll do about each answer in this group. */
  action: string;
  items: string[];
};

function Current({ rows }: { rows: GotYouRow[] }) {
  return (
    <div className="bg-background-neutral-default border-border-neutral-subtle flex flex-col gap-5 rounded-2xl border p-5">
      {rows.map((row) => (
        <div key={row.head} className="flex gap-4">
          <row.icon className="text-foreground-brand-default mt-0.5 size-5 shrink-0" />
          <div className="flex flex-col gap-1">
            <span className="text-body-medium-strong">{row.head}</span>
            <ul className="text-body-medium-default text-foreground-neutral-faded flex flex-col gap-0.5">
              {row.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

function Tags({ rows }: { rows: GotYouRow[] }) {
  return (
    <div className="flex flex-col gap-6">
      {rows.map((row) => (
        <div key={row.head} className="flex flex-col gap-3">
          <span className="text-body-small-strong text-foreground-neutral-faded tracking-[0.4px] uppercase">
            {row.head}
          </span>
          <ul className="flex flex-wrap gap-2">
            {row.items.map((item) => (
              <li
                key={item}
                className="bg-background-brand-faded text-body-medium-default text-foreground-neutral-default inline-flex items-center gap-2 rounded-full px-4 py-2"
              >
                <row.icon className="text-foreground-brand-default size-4 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function RowEach({ rows }: { rows: GotYouRow[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {rows.flatMap((row) =>
        row.items.map((item) => (
          <li
            key={row.head + item}
            className="border-border-neutral-subtle flex items-center gap-4 rounded-2xl border p-4"
          >
            <span className="bg-background-brand-faded text-foreground-brand-default flex size-10 shrink-0 items-center justify-center rounded-full">
              <row.icon className="size-5" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-body-medium-strong">{item}</span>
              <span className="text-body-small-default text-foreground-neutral-faded">
                {row.action}
              </span>
            </span>
            <IconCheck className="text-foreground-brand-default size-5 shrink-0" />
          </li>
        )),
      )}
    </ul>
  );
}

function PtNote({ rows }: { rows: GotYouRow[] }) {
  const items = rows.flatMap((row) => row.items);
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
        Thanks for telling us. I&rsquo;ll plan your sessions around:
      </p>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="text-body-medium-default flex items-start gap-3"
          >
            <IconCheck className="text-foreground-brand-default mt-0.5 size-5 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GotYouAnswers({ rows }: { rows: GotYouRow[] }) {
  return (
    <VariantSwitcher
      className="top-20 bottom-auto"
      variants={[
        { id: 'A', label: 'Current' },
        { id: 'B', label: 'Tags' },
        { id: 'C', label: 'One row each' },
        { id: 'D', label: 'Note from your PT' },
      ]}
    >
      {(variant) => (
        <>
          {variant === 'A' && <Current rows={rows} />}
          {variant === 'B' && <Tags rows={rows} />}
          {variant === 'C' && <RowEach rows={rows} />}
          {variant === 'D' && <PtNote rows={rows} />}
        </>
      )}
    </VariantSwitcher>
  );
}
