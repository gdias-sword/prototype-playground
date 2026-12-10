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

// Crop for the standing march photo in the Discovery Home hero, plus the
// title position and gradient that keep the title legible over it
const hero = {
  x: {
    label: 'Focus X',
    value: 50,
    min: 0,
    max: 100,
    unit: '%',
    group: 'Crop',
  },
  y: {
    label: 'Focus Y',
    value: 50,
    min: 0,
    max: 100,
    unit: '%',
    group: 'Crop',
  },
  zoom: {
    label: 'Zoom',
    value: 1.25,
    min: 1,
    max: 2.5,
    step: 0.01,
    unit: '×',
    group: 'Crop',
  },
  titleOffset: {
    label: 'Push down',
    value: 0,
    min: 0,
    max: 80,
    unit: 'px',
    group: 'Title',
  },
  gradientStart: {
    label: 'Starts at',
    value: 25,
    min: 0,
    max: 90,
    unit: '%',
    group: 'Gradient',
  },
  gradientMidpoint: {
    label: 'Midpoint',
    value: 50,
    min: 10,
    max: 90,
    unit: '%',
    group: 'Gradient',
  },
  gradientOpacity: {
    label: 'Intensity',
    value: 1,
    min: 0.3,
    max: 1,
    step: 0.01,
    group: 'Gradient',
  },
};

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
        <ControlsSidebar title="Hero" controls={hero}>
          {({
            x,
            y,
            zoom,
            titleOffset,
            gradientStart,
            gradientMidpoint,
            gradientOpacity,
          }) => (
            <Flow
              key={variant}
              version={variant as Version}
              heroCrop={{ x, y, zoom }}
              heroOverlay={{
                titleOffset,
                gradientStart,
                gradientMidpoint,
                gradientOpacity,
              }}
            />
          )}
        </ControlsSidebar>
      )}
    </VariantSidebar>
  );
}
