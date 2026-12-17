'use client';

import type { ReactNode } from 'react';

import type { IconComponent } from '@/design/icons/types';

import { IconBadge } from '../parts';
import { ICON_SET, REASON_ICON_SET } from './icon-set';

// Icon handoff for the flow: each icon with its name in the Figma core icon set.
export default function StruggleIconsPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 py-16">
      <Section title="What brought you here?">
        <ul className="grid gap-6">
          {REASON_ICON_SET.map(({ label, answer, feedback }) => (
            <li
              key={label}
              className="grid items-center gap-4 sm:grid-cols-[1fr_1fr_1fr]"
            >
              <span className="text-body-large-subtle">{label}</span>
              <IconItem caption="Answer" {...answer} />
              <IconItem caption="Feedback screen" {...feedback} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Struggles">
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {ICON_SET.map(({ label, icon, figma }) => (
            <li key={label}>
              <IconItem caption={label} icon={icon} figma={figma} />
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-serif text-[28px] leading-9 tracking-[-0.4px]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function IconItem({
  caption,
  icon,
  figma,
}: {
  caption: string;
  icon: IconComponent;
  figma: string;
}) {
  return (
    <span className="flex items-center gap-4">
      <IconBadge icon={icon} size="small" />
      <span className="flex flex-col gap-0.5">
        <span className="text-body-large-subtle">{caption}</span>
        <code className="text-foreground-neutral-faded text-[12px] leading-4">
          {figma}
        </code>
      </span>
    </span>
  );
}
