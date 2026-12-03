'use client';

// Variants — how the discovery home sells the program, and where the education fallback sits relative to the movement check:
// A — Locked preview: an open home focused on the check; every other tab is there but locked behind its own unlock CTA
// F — Reminder set: A’s structure for members who scheduled the check; the hero becomes the booking, the fallback becomes prep

import { VariantSwitcher } from '@/components/variant-switcher';
import { DeviceFrame } from './parts';
import { VariantA } from './variant-a';
import { VariantF } from './variant-f';

export default function DiscoveryHome() {
  return (
    <VariantSwitcher
      variants={[
        { id: 'A', label: 'Locked preview' },
        { id: 'F', label: 'Reminder set' },
      ]}
    >
      {(variant) => (
        <DeviceFrame key={variant}>
          {variant === 'A' && <VariantA />}
          {variant === 'F' && <VariantF />}
        </DeviceFrame>
      )}
    </VariantSwitcher>
  );
}
