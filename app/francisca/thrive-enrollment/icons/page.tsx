'use client';

import { IconBadge } from '../parts';
import { ICON_SET } from './icon-set';

// Temporary page for reviewing icons. Delete this folder once they are agreed.
export default function StruggleIconsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {ICON_SET.map(({ label, icon }) => (
          <li key={label} className="flex items-center gap-4">
            <IconBadge icon={icon} size="small" />
            <span className="text-body-large-subtle">{label}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
