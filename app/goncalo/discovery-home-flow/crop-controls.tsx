'use client';

import type { ImageCrop } from '@/app/goncalo/discovery-home/movement-check-card';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { useState } from 'react';

export const defaultCrop: ImageCrop = { x: 50, y: 50, zoom: 1 };

const sliders = [
  { key: 'x', label: 'Focus X', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'y', label: 'Focus Y', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'zoom', label: 'Zoom', min: 1, max: 2.5, step: 0.01, unit: '×' },
] as const;

// Demo-only panel for fine-tuning the hero photo's crop on Discovery Home
export function CropControls({
  crop,
  onChange,
}: {
  crop: ImageCrop;
  onChange: (crop: ImageCrop) => void;
}) {
  const [hasCopied, setHasCopied] = useState(false);
  const values = `x: ${crop.x}, y: ${crop.y}, zoom: ${crop.zoom}`;

  async function copy() {
    await navigator.clipboard.writeText(`{ ${values} }`);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 1500);
  }

  return (
    <div className="bg-background-neutral-inverse text-foreground-neutral-inverse mt-2 flex w-60 flex-col gap-3 rounded-2xl p-4 shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-body-small-strong">Hero crop</p>
        <button
          type="button"
          onClick={() => onChange(defaultCrop)}
          aria-label="Reset crop"
          className="cursor-pointer rounded-full p-1 opacity-70 hover:opacity-100"
        >
          <RotateCcw className="size-3.5" />
        </button>
      </div>
      {sliders.map(({ key, label, min, max, step, unit }) => (
        <label key={key} className="text-body-small-default flex flex-col gap-1">
          <span className="flex justify-between">
            {label}
            <span className="tabular-nums opacity-70">
              {key === 'zoom' ? crop[key].toFixed(2) : crop[key]}
              {unit}
            </span>
          </span>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={crop[key]}
            onChange={(event) =>
              onChange({ ...crop, [key]: Number(event.target.value) })
            }
            className="accent-background-brand-default w-full cursor-pointer"
          />
        </label>
      ))}
      <button
        type="button"
        onClick={copy}
        className="text-body-small-strong flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white/10 py-2 hover:bg-white/15"
      >
        {hasCopied ? (
          <Check className="size-3.5" />
        ) : (
          <Copy className="size-3.5" />
        )}
        {hasCopied ? 'Copied' : 'Copy values'}
      </button>
    </div>
  );
}
