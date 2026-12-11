'use client';

// Non-happy path of the activation journey: the member doesn't start the
// movement assessment from the Ready screen right away
// Control — no way out of Ready, exactly what ships today
// Reminder — "I can't right now" sets a reminder up to 4 days out, then Discovery Home
// Land, then offer — the reminder, then Discovery Home and the toast, and only
//   then the educational video sheet rises, so the member has landed before
//   we offer anything
// "Relaunch app" mimics killing and reopening the app at any point

import { ControlsSidebar } from '@/components/controls-sidebar';
import { VariantSidebar } from '@/components/variant-sidebar';
import { Flow, type Version } from './flow';
import type { ExerciseImage } from './lock-screen';

// Lock screen Live Activity: which exercise it shows and how the cutout sits
const exerciseImage = {
  exercise: {
    label: 'Exercise',
    type: 'select',
    value: 'Standing march',
    options: ['Standing march', 'Quad stretch'],
  },
  size: {
    label: 'Tile size',
    value: 56,
    min: 40,
    max: 96,
    unit: 'px',
    group: 'Tile',
  },
  radius: {
    label: 'Radius',
    value: 14,
    min: 0,
    max: 48,
    unit: 'px',
    group: 'Tile',
  },
  hasTile: { label: 'Background', type: 'boolean', value: true, group: 'Tile' },
  zoom: {
    label: 'Zoom',
    value: 100,
    min: 50,
    max: 300,
    unit: '%',
    group: 'Image',
  },
  x: {
    label: 'Offset X',
    value: 0,
    min: -60,
    max: 60,
    unit: '%',
    group: 'Image',
  },
  y: {
    label: 'Offset Y',
    value: 0,
    min: -60,
    max: 60,
    unit: '%',
    group: 'Image',
  },
} as const;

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
              id: 'land-then-offer',
              label: 'Land, then offer',
              hint: 'Discovery Home and toast, then the sheet',
            },
          ],
        },
      ]}
    >
      {({ variant }) => (
        <ControlsSidebar title="Live Activity" controls={exerciseImage}>
          {(values) => (
            <Flow
              key={variant}
              version={variant as Version}
              exerciseImage={values as ExerciseImage}
            />
          )}
        </ControlsSidebar>
      )}
    </VariantSidebar>
  );
}
