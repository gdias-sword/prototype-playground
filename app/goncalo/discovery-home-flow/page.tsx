'use client';

// Non-happy path of the activation journey: the member doesn't start the
// movement assessment from the Ready screen right away
// Control — no way out of Ready, exactly what ships today
// Reminder — "I can't right now" sets a reminder up to 4 days out, then Discovery Home
// Land, then offer — the reminder, then Discovery Home and the toast, and only
//   then the educational video sheet rises, so the member has landed before
//   we offer anything
// "Relaunch app" mimics killing and reopening the app at any point

import { VariantSidebar } from '@/components/variant-sidebar';
import { Flow, type Version } from './flow';

export default function DiscoveryHomeFlow() {
  return (
    <VariantSidebar
      title="Discovery Home Flow"
      author="Gonçalo"
      groups={[
        {
          param: 'variant',
          title: 'Exit from Ready',
          options: [
            { id: 'control', label: 'Control · No exit' },
            { id: 'reminder', label: 'Remind me later' },
            {
              id: 'land-then-offer',
              label: 'Land, then offer',
              hint: 'Discovery Home and toast, then the sheet',
            },
          ],
        },
      ]}
    >
      {({ variant }) => <Flow key={variant} version={variant as Version} />}
    </VariantSidebar>
  );
}
