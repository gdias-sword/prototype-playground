'use client';

// Variants — where the exclusive “none” answer lives:
// A — the button reads “None of the above” until a limitation is chosen, then Continue
// B — exclusive none stays above the fold, separated from the list by “or”
// C — none is the last checkbox in the scrolling list
// D — none is the same list row, stuck to the bottom of the list

import { VariantSwitcher } from '@/components/variant-switcher';
import { Popover } from '@base-ui/react/popover';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Settings2,
  Zap,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { JUMP_DESTINATIONS, type JumpDestinationId } from './checkpoint-jumps';
import { DeviceFrame } from './device-frame';
import {
  Experience,
  type ExperienceControls,
  type ExperienceHandle,
} from './experience';
import { type ImpactLayout } from './script';
import './motion.css';
import './reward-motion.css';

const EMPTY_CONTROLS: ExperienceControls = {
  canPrev: false,
  canNext: false,
};

const variants = [
  { id: 'A', label: 'None of the above, then Continue', layout: 'action' },
  { id: 'B', label: 'None first, with or', layout: 'first' },
  { id: 'C', label: 'None in the list', layout: 'list' },
  { id: 'D', label: 'None stuck to the list', layout: 'sticky' },
] as const satisfies ReadonlyArray<{
  id: string;
  label: string;
  layout: ImpactLayout;
}>;

function layoutFor(variant: string): ImpactLayout {
  return variants.find((item) => item.id === variant)?.layout ?? 'action';
}

export default function PhoenixConversationalOnboarding() {
  return (
    <VariantSwitcher
      variants={variants.map(({ id, label }) => ({ id, label }))}
    >
      {(variant) => <Onboarding impactLayout={layoutFor(variant)} />}
    </VariantSwitcher>
  );
}

function Onboarding({ impactLayout }: { impactLayout: ImpactLayout }) {
  const navigatorRef = useRef<ExperienceHandle | null>(null);
  const jumpsRef = useRef(JUMP_DESTINATIONS);
  jumpsRef.current = JUMP_DESTINATIONS;
  const [replayKey, setReplayKey] = useState(0);
  const [fastDemo, setFastDemo] = useState(false);
  const [controls, setControls] = useState(EMPTY_CONTROLS);
  const [controlsReady, setControlsReady] = useState(false);

  useEffect(() => {
    setControlsReady(true);
  }, []);

  function handleReplay() {
    setReplayKey((value) => value + 1);
    setControls(EMPTY_CONTROLS);
  }

  function handlePrev() {
    navigatorRef.current?.prevQuestion();
  }

  function handleNext() {
    navigatorRef.current?.nextQuestion();
  }

  function handleJump(destinationId: JumpDestinationId) {
    navigatorRef.current?.jumpTo(destinationId);
  }

  function toggleFastDemo() {
    setFastDemo((value) => !value);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }

      if (event.key.toLowerCase() === 'r') {
        event.preventDefault();
        handleReplay();
        return;
      }

      if (event.key.toLowerCase() === 'f') {
        event.preventDefault();
        toggleFastDemo();
        return;
      }

      if (event.key === '[') {
        event.preventDefault();
        handlePrev();
        return;
      }

      if (event.key === ']') {
        event.preventDefault();
        handleNext();
        return;
      }

      const destination = jumpsRef.current.find(
        (item) => item.shortcut === event.key,
      );
      if (destination) {
        event.preventDefault();
        handleJump(destination.id);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative flex min-h-dvh w-full min-w-0 flex-1 items-center justify-center overflow-auto p-6">
      <div className="phoenix-device-stage">
        <DeviceFrame>
          <Experience
            key={replayKey}
            fastDemo={fastDemo}
            impactLayout={impactLayout}
            navigatorRef={navigatorRef}
            onControlsChange={setControls}
          />
        </DeviceFrame>
      </div>

      {controlsReady ? (
        <Popover.Root>
          <Popover.Trigger
            aria-label="Prototype controls"
            className="bg-background-neutral-inverse/90 text-foreground-neutral-inverse hover:bg-background-neutral-inverse group border-border-overlay-default/12 fixed right-6 bottom-6 z-50 flex size-11 cursor-pointer items-center justify-center rounded-2xl border shadow-[0_8px_28px_color-mix(in_oklab,var(--color-background-overlay-default)_22%,transparent)] backdrop-blur-xl transition-colors duration-200"
          >
            <Settings2 className="size-4 transition-transform duration-200 group-data-popup-open:rotate-90" />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="top" align="end" sideOffset={8}>
              <Popover.Popup className="bg-background-neutral-inverse/90 text-foreground-neutral-inverse border-border-overlay-default/12 z-50 w-60 overflow-hidden rounded-2xl border shadow-[0_12px_40px_color-mix(in_oklab,var(--color-background-overlay-default)_24%,transparent)] backdrop-blur-xl transition-[opacity,translate] duration-200 ease-out data-ending-style:translate-y-1 data-ending-style:opacity-0 data-starting-style:translate-y-1 data-starting-style:opacity-0">
                <Popover.Close
                  onClick={handleReplay}
                  className="text-body-small-subtle hover:bg-background-neutral-default/10 flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2.5 text-left"
                >
                  <RotateCcw className="size-3.5" />
                  Replay
                  <kbd className="text-body-small-subtle text-foreground-neutral-inverse/40 ml-auto">
                    R
                  </kbd>
                </Popover.Close>
                <button
                  type="button"
                  aria-pressed={fastDemo}
                  onClick={toggleFastDemo}
                  className="text-body-small-subtle hover:bg-background-neutral-default/10 aria-pressed:bg-background-neutral-default/10 flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2.5 text-left"
                >
                  <Zap className="size-3.5" />
                  Fast Mode
                  <kbd className="text-body-small-subtle text-foreground-neutral-inverse/40 ml-auto">
                    F
                  </kbd>
                </button>
                <div className="border-border-overlay-default/10 border-t px-3.5 py-2">
                  <p className="text-body-small-subtle text-foreground-neutral-inverse/50">
                    Jump to
                  </p>
                </div>
                {JUMP_DESTINATIONS.map((destination) => (
                  <button
                    key={destination.id}
                    type="button"
                    onClick={() => handleJump(destination.id)}
                    className="text-body-small-subtle hover:bg-background-neutral-default/10 flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left"
                  >
                    {destination.label}
                    {destination.shortcut ? (
                      <kbd className="text-body-small-subtle text-foreground-neutral-inverse/40 ml-auto">
                        {destination.shortcut}
                      </kbd>
                    ) : null}
                  </button>
                ))}
                <div className="border-border-overlay-default/10 border-t" />
                <button
                  type="button"
                  disabled={!controls.canPrev}
                  onClick={handlePrev}
                  className="text-body-small-subtle hover:bg-background-neutral-default/10 flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2.5 text-left disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                >
                  <ChevronLeft className="size-3.5" />
                  Previous
                  <kbd className="text-body-small-subtle text-foreground-neutral-inverse/40 ml-auto">
                    [
                  </kbd>
                </button>
                <button
                  type="button"
                  disabled={!controls.canNext}
                  onClick={handleNext}
                  className="text-body-small-subtle hover:bg-background-neutral-default/10 flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2.5 text-left disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                >
                  <ChevronRight className="size-3.5" />
                  Next
                  <kbd className="text-body-small-subtle text-foreground-neutral-inverse/40 ml-auto">
                    ]
                  </kbd>
                </button>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      ) : (
        <button
          type="button"
          aria-label="Prototype controls"
          className="bg-background-neutral-inverse/90 text-foreground-neutral-inverse border-border-overlay-default/12 fixed right-6 bottom-6 z-50 flex size-11 items-center justify-center rounded-2xl border shadow-[0_8px_28px_color-mix(in_oklab,var(--color-background-overlay-default)_22%,transparent)] backdrop-blur-xl"
        >
          <Settings2 className="size-4" />
        </button>
      )}
    </div>
  );
}
