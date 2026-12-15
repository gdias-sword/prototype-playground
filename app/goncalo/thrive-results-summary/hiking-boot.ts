import { createLucideIcon } from 'lucide-react';

/** Lucide has no boot, so this one is drawn on its 24px grid. */
export const HikingBoot = createLucideIcon('HikingBoot', [
  [
    'path',
    {
      d: 'M3 16V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5h3.5a5 5 0 0 1 5 5v1Z',
      key: 'upper',
    },
  ],
  [
    'path',
    {
      d: 'M3 16v3a1 1 0 0 0 1 1h2.5l1.5-1 1.5 1h3l1.5-1 1.5 1h5a1 1 0 0 0 1-1v-3',
      key: 'sole',
    },
  ],
  ['path', { d: 'M13 7h-3', key: 'lace-top' }],
  ['path', { d: 'M13 10h-3', key: 'lace-bottom' }],
]);
