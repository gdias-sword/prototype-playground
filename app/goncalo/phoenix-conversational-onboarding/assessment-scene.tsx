'use client';

import { cn } from '@/design/utils';
import { ArrowDown, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import assessmentMember from './assets/assessment-member.webp';

function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

export type AssessmentBeat = 'placement' | 'exercise';

type PlacementPhase = 'dial' | 'confirmed' | 'step-back';

function timing(fastDemo: boolean, ms: number) {
  return fastDemo ? Math.min(ms, 280) : ms;
}

export function AssessmentScene({
  beat,
  fastDemo = false,
  onAdvance,
}: {
  beat: AssessmentBeat;
  fastDemo?: boolean;
  onAdvance: () => void;
}) {
  const [placementPhase, setPlacementPhase] = useState<PlacementPhase>('dial');
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;

  useEffect(() => {
    setPlacementPhase('dial');
  }, [beat]);

  useEffect(() => {
    if (beat !== 'placement') return;
    if (placementPhase === 'dial') {
      const id = window.setTimeout(
        () => setPlacementPhase('confirmed'),
        timing(fastDemo, 1400),
      );
      return () => window.clearTimeout(id);
    }
    if (placementPhase === 'confirmed') {
      const id = window.setTimeout(
        () => setPlacementPhase('step-back'),
        timing(fastDemo, 900),
      );
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(
      () => onAdvanceRef.current(),
      timing(fastDemo, 1800),
    );
    return () => window.clearTimeout(id);
  }, [beat, placementPhase, fastDemo]);

  useEffect(() => {
    if (beat !== 'exercise') return;
    const id = window.setTimeout(
      () => onAdvanceRef.current(),
      timing(fastDemo, 1800),
    );
    return () => window.clearTimeout(id);
  }, [beat, fastDemo]);

  function handleSkip() {
    if (beat === 'placement') {
      if (placementPhase === 'dial') {
        setPlacementPhase('confirmed');
        return;
      }
      if (placementPhase === 'confirmed') {
        setPlacementPhase('step-back');
        return;
      }
      onAdvance();
      return;
    }
    onAdvance();
  }

  const showStepBack = beat === 'placement' && placementPhase === 'step-back';

  return (
    <button
      type="button"
      onClick={handleSkip}
      className="bg-background-overlay-default absolute inset-0 cursor-pointer overflow-hidden text-left"
      aria-label={
        beat === 'exercise'
          ? 'Continue after movement check'
          : 'Continue after camera setup'
      }
    >
      <img
        alt=""
        src={assetSrc(assessmentMember)}
        className={cn(
          'absolute inset-0 size-full object-cover object-[center_15%]',
          beat === 'placement' && 'scale-110 blur-md',
        )}
      />
      <div className="bg-background-overlay-default/35 absolute inset-0" />

      {beat === 'placement' && !showStepBack ? (
        <PlacementDial confirmed={placementPhase === 'confirmed'} />
      ) : null}

      {showStepBack ? (
        <div className="bg-background-overlay-default/55 absolute inset-0 flex items-center justify-center px-8">
          <p className="text-display-small-strong text-foreground-neutral-inverse text-center font-serif font-medium">
            Now take a step back so we can see your entire body within the
            circle.
          </p>
        </div>
      ) : null}
    </button>
  );
}

function PlacementDial({ confirmed }: { confirmed: boolean }) {
  return (
    <div className="absolute inset-0">
      <div className="absolute top-22 left-1/2 size-128 -translate-x-1/2">
        {[176, 288, 400, 512].map((size) => (
          <div
            key={size}
            className="border-border-overlay-default/35 absolute top-1/2 left-1/2 rounded-full border"
            style={{
              width: size,
              height: size,
              marginLeft: -size / 2,
              marginTop: -size / 2,
            }}
          />
        ))}
        <div
          className={cn(
            'border-border-overlay-default/70 absolute left-1/2 flex size-29.5 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-dashed transition-[top,background-color,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
            confirmed
              ? 'border-background-positive-default bg-background-positive-default top-1/2 -translate-y-1/2 border-solid'
              : 'bg-background-neutral-default/90 top-8',
          )}
        >
          {confirmed ? (
            <Check
              className="text-foreground-neutral-inverse size-10"
              strokeWidth={3}
            />
          ) : (
            <ArrowDown className="text-foreground-neutral-default size-10" />
          )}
        </div>
      </div>
      <p className="text-title-xlarge-strong text-foreground-neutral-inverse absolute inset-x-6 bottom-16 text-center font-serif font-medium">
        Place your device on the floor and tilt it toward you
      </p>
    </div>
  );
}
