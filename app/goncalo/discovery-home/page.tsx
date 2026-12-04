'use client';

// Where the welcome kit lives, off the photo (see welcome-kit.tsx):
// A — Tucked tray: the kit sits in a pocket beneath the inset card
// B — Reward stage: a kit card overlaps the hero's floor and owns the start button
// C — Goal first: the kit is framed above the check as the goal, with a two-step path
// D — Unlock banner: the PM's original take, a slim tappable banner above the check

import { VariantSwitcher } from '@/components/variant-switcher';
import {
  DiscoveryHomeScreen,
  type CardLayout,
  type KitPlacement,
} from './home';
import { DeviceFrame } from './parts';

const screens: Record<string, { layout: CardLayout; kit: KitPlacement }> = {
  A: { layout: 'inset', kit: 'tray' },
  B: { layout: 'hero', kit: 'stage' },
  C: { layout: 'inset', kit: 'goal' },
  D: { layout: 'inset', kit: 'unlock' },
};

export default function DiscoveryHome() {
  return (
    <VariantSwitcher
      variants={[
        { id: 'A', label: 'Kit tucked tray' },
        { id: 'B', label: 'Kit reward stage' },
        { id: 'C', label: 'Kit goal first' },
        { id: 'D', label: 'Kit unlock banner' },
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
