'use client';

// Variants — how the discovery home sells the program, and where the education fallback sits relative to the movement check:
// A — Locked preview: the real home and every tab are there, dimmed; each tab ends on its own unlock CTA
// B — Journey path: a vertical roadmap from check to Fitbit; the video is an optional step 0 on the path itself
// D — Unlock inventory: a visual bento of everything the check opens, plus the rewards ladder; one sticky CTA
// E — Story-led: a full-bleed check hero owns the screen; stories are a secondary rail that ends on the check
// F — Reminder set: A’s structure for members who scheduled the check; the hero becomes the booking, the fallback becomes prep

import { VariantSwitcher } from '@/components/variant-switcher';
import { DeviceFrame } from './parts';
import { VariantA } from './variant-a';
import { VariantB } from './variant-b';
import { VariantD } from './variant-d';
import { VariantE } from './variant-e';
import { VariantF } from './variant-f';

export default function DiscoveryHome() {
  return (
    <VariantSwitcher
      variants={[
        { id: 'A', label: 'Locked preview' },
        { id: 'B', label: 'Journey path' },
        { id: 'D', label: 'Unlock inventory' },
        { id: 'E', label: 'Story-led' },
        { id: 'F', label: 'Reminder set' },
      ]}
    >
      {(variant) => (
        <DeviceFrame key={variant}>
          {variant === 'A' && <VariantA />}
          {variant === 'B' && <VariantB />}
          {variant === 'D' && <VariantD />}
          {variant === 'E' && <VariantE />}
          {variant === 'F' && <VariantF />}
        </DeviceFrame>
      )}
    </VariantSwitcher>
  );
}
