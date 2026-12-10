'use client';

// Non-happy path of the activation journey: the member doesn't start the
// movement assessment from the Ready screen right away
// Control — no way out of Ready, exactly what ships today
// Reminder — "I can't right now" sets a reminder up to 4 days out, then Discovery Home
// The other three add the educational video offer after the reminder. They
// disagree on where the offer shows up (still on Ready, or on Discovery Home)
// and how many surfaces it takes (two sheets, one sheet, a toast then a sheet):
// Back to back — the reminder sheet closes, the video sheet opens over Ready,
//   and the toast confirms the reminder on Discovery Home
// One sheet, two steps — the reminder sheet turns into the confirmation and
//   the video offer in place, with no toast
// Land, then offer — Discovery Home and the toast first, the video sheet rises after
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
              id: 'back-to-back',
              label: 'Back to back',
              hint: 'Reminder, then video sheet over Ready',
            },
            {
              id: 'two-step',
              label: 'One sheet, two steps',
              hint: 'Reminder sheet turns into the offer',
            },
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
