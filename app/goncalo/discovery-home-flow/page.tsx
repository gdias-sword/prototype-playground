'use client';

// Non-happy path of the activation journey: the member doesn't start the
// movement assessment from the Ready screen right away
// Control — no way out of Ready, exactly what ships today
// V1 — an ✕ on Ready offers an educational video, then Discovery Home
// V2 — "I can't right now" sets a reminder up to 4 days out, then Discovery Home
// "Relaunch app" mimics killing and reopening the app at any point

import { VariantSwitcher } from '@/components/variant-switcher';
import { Flow, type Version } from './flow';

export default function DiscoveryHomeFlow() {
  return (
    <VariantSwitcher
      variants={[
        { id: 'control', label: 'Control · No exit' },
        { id: 'video', label: 'V1 · Exit to video' },
        { id: 'reminder', label: 'V2 · Remind me later' },
      ]}
    >
      {(version) => <Flow key={version} version={version as Version} />}
    </VariantSwitcher>
  );
}
