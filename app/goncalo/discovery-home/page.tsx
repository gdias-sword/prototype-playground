'use client';

// Where the welcome kit lives, off the photo (see welcome-kit.tsx):
// G — Tucked tray: the kit sits in a pocket beneath the inset card
// H — Reward stage: a kit card overlaps the hero's floor and owns the start button
// I — Goal first: the kit is framed above the check as the goal, with a two-step path
// J — Unlock banner: the PM's original take, a slim tappable banner above the check

import { VariantSwitcher } from '@/components/variant-switcher';
import {
  DiscoveryHomeScreen,
  type CardLayout,
  type KitPlacement,
} from './home';
import { DeviceFrame } from './parts';

const screens: Record<string, { layout: CardLayout; kit: KitPlacement }> = {
  G: { layout: 'inset', kit: 'tray' },
  H: { layout: 'hero', kit: 'stage' },
  I: { layout: 'inset', kit: 'goal' },
  J: { layout: 'inset', kit: 'unlock' },
};

export default function DiscoveryHome() {
  return (
    <VariantSwitcher
      variants={[
        { id: 'G', label: 'Kit tucked tray' },
        { id: 'H', label: 'Kit reward stage' },
        { id: 'I', label: 'Kit goal first' },
        { id: 'J', label: 'Kit unlock banner' },
      ]}
    >
      {(variant) => (
        <DeviceFrame key={variant}>
          <DiscoveryHomeScreen {...(screens[variant] ?? screens.G)} />
        </DeviceFrame>
      )}
    </VariantSwitcher>
  );
}
