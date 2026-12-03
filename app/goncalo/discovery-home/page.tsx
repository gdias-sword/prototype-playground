'use client';

// Variants — how the primary movement check card sits on the discovery home:
// A — Inset card: a greeting, then the check as a rounded card with the education list below
// F — Full-bleed hero: the check runs edge to edge under the status bar, the list follows

import { VariantSwitcher } from '@/components/variant-switcher';
import { DiscoveryHomeScreen } from './home';
import { DeviceFrame } from './parts';

export default function DiscoveryHome() {
  return (
    <VariantSwitcher
      variants={[
        { id: 'A', label: 'Inset card' },
        { id: 'F', label: 'Full-bleed hero' },
      ]}
    >
      {(variant) => (
        <DeviceFrame key={variant}>
          <DiscoveryHomeScreen layout={variant === 'A' ? 'inset' : 'hero'} />
        </DeviceFrame>
      )}
    </VariantSwitcher>
  );
}
