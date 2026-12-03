'use client';

// Variants — how the primary movement check card sits on the discovery home:
// A — Inset card: a greeting, then the check as a rounded card with the education list below
// F — Full-bleed hero: the check runs edge to edge under the status bar, the list follows
// Where the welcome kit lives, off the photo (see welcome-kit.tsx):
// G — Tucked tray: the kit sits in a pocket beneath the inset card
// H — Reward stage: a kit card overlaps the hero's floor and owns the start button
// I — Goal first: the kit is framed above the check as the goal, with a two-step path

import { VariantSwitcher } from '@/components/variant-switcher';
import {
  DiscoveryHomeScreen,
  type CardLayout,
  type KitPlacement,
} from './home';
import { DeviceFrame } from './parts';

const screens: Record<string, { layout: CardLayout; kit: KitPlacement }> = {
  A: { layout: 'inset', kit: 'overlay' },
  F: { layout: 'hero', kit: 'overlay' },
  G: { layout: 'inset', kit: 'tray' },
  H: { layout: 'hero', kit: 'stage' },
  I: { layout: 'inset', kit: 'goal' },
};

export default function DiscoveryHome() {
  return (
    <VariantSwitcher
      variants={[
        { id: 'A', label: 'Inset card' },
        { id: 'F', label: 'Full-bleed hero' },
        { id: 'G', label: 'Kit tucked tray' },
        { id: 'H', label: 'Kit reward stage' },
        { id: 'I', label: 'Kit goal first' },
      ]}
    >
      {(variant) => (
        <DeviceFrame key={variant}>
          <DiscoveryHomeScreen {...(screens[variant] ?? screens.A)} />
        </DeviceFrame>
      )}
    </VariantSwitcher>
  );
}
