'use client';

// Variants — how the discovery home sells the program, and where the education fallback sits relative to the movement check:
// A — Locked preview: the real home is already there, dimmed; the check is the key, the video a row under it
// B — Journey path: a vertical roadmap from check to Fitbit; the video is an optional step 0 on the path itself
// C — PT conversation: Lauren talks the member through it; “Tell me more first” is a reply, not a card
// D — Unlock inventory: the locked kit plus a grid of everything the check opens; one sticky CTA, preview as its quiet sibling
// E — Story-led: education comes first as auto-playing stories that end on the check; a slim shortcut skips ahead

import { VariantSwitcher } from '@/components/variant-switcher';
import { DeviceFrame } from './parts';
import { VariantA } from './variant-a';
import { VariantB } from './variant-b';
import { VariantC } from './variant-c';
import { VariantD } from './variant-d';
import { VariantE } from './variant-e';

export default function DiscoveryHome() {
  return (
    <VariantSwitcher
      variants={[
        { id: 'A', label: 'Locked preview' },
        { id: 'B', label: 'Journey path' },
        { id: 'C', label: 'PT conversation' },
        { id: 'D', label: 'Unlock inventory' },
        { id: 'E', label: 'Story-led' },
      ]}
    >
      {(variant) => (
        <DeviceFrame key={variant}>
          {variant === 'A' && <VariantA />}
          {variant === 'B' && <VariantB />}
          {variant === 'C' && <VariantC />}
          {variant === 'D' && <VariantD />}
          {variant === 'E' && <VariantE />}
        </DeviceFrame>
      )}
    </VariantSwitcher>
  );
}
