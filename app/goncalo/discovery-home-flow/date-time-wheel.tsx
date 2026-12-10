'use client';

import { cn } from '@/design/utils';
import { useEffect, useRef } from 'react';

const rowHeight = 34;
const visibleRows = 7;

export interface WheelOption {
  label: string;
  isDisabled?: boolean;
}

function Wheel({
  options,
  value,
  onChange,
  align,
  className,
}: {
  options: WheelOption[];
  value: number;
  onChange: (index: number) => void;
  align: 'left' | 'center' | 'right';
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const element = ref.current!;
    if (Math.round(element.scrollTop / rowHeight) !== value) {
      element.scrollTo({ top: value * rowHeight, behavior: 'smooth' });
    }
  }, [value]);

  // The wheel can unmount mid-settle, when its sheet closes or changes step
  useEffect(() => () => clearTimeout(settle.current), []);

  function handleScroll() {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      if (!ref.current) return;
      const index = Math.round(ref.current.scrollTop / rowHeight);
      if (index !== value) onChange(index);
    }, 90);
  }

  return (
    <div
      ref={ref}
      onScroll={handleScroll}
      className={cn(
        'relative z-1 snap-y snap-mandatory [scrollbar-width:none] overflow-y-scroll overscroll-contain [&::-webkit-scrollbar]:hidden',
        className,
      )}
      style={{ height: rowHeight * visibleRows }}
    >
      <div style={{ height: rowHeight * 3 }} />
      {options.map((option, index) => (
        <button
          key={option.label + index}
          type="button"
          onClick={() => onChange(index)}
          className={cn(
            'flex w-full cursor-pointer snap-center items-center text-[21px] tabular-nums transition-colors duration-150',
            align === 'left' && 'justify-start',
            align === 'center' && 'justify-center',
            align === 'right' && 'justify-end',
            option.isDisabled
              ? 'text-foreground-neutral-subtle'
              : 'text-foreground-neutral-default',
          )}
          style={{ height: rowHeight }}
        >
          {option.label}
        </button>
      ))}
      <div style={{ height: rowHeight * 3 }} />
    </div>
  );
}

// The iOS UIDatePicker in dateAndTime wheel mode: day · hour · minute · AM/PM,
// with a soft selection band and rows fading toward the edges of the drum
export function DateTimeWheel({
  days,
  hours,
  minutes,
  periods,
  value,
  onChange,
}: {
  days: WheelOption[];
  hours: WheelOption[];
  minutes: WheelOption[];
  periods: WheelOption[];
  value: { day: number; hour: number; minute: number; period: number };
  onChange: (value: {
    day: number;
    hour: number;
    minute: number;
    period: number;
  }) => void;
}) {
  return (
    <div
      className="relative flex items-center gap-1 mask-[linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)] px-4"
      style={{ height: rowHeight * visibleRows }}
    >
      <span
        aria-hidden
        className="bg-background-neutral-subtle absolute inset-x-3 top-1/2 -translate-y-1/2 rounded-lg"
        style={{ height: rowHeight }}
      />
      <Wheel
        options={days}
        value={value.day}
        onChange={(day) => onChange({ ...value, day })}
        align="right"
        className="flex-[1.6] pr-3"
      />
      <Wheel
        options={hours}
        value={value.hour}
        onChange={(hour) => onChange({ ...value, hour })}
        align="right"
        className="w-10 pr-1"
      />
      <Wheel
        options={minutes}
        value={value.minute}
        onChange={(minute) => onChange({ ...value, minute })}
        align="center"
        className="w-12"
      />
      <Wheel
        options={periods}
        value={value.period}
        onChange={(period) => onChange({ ...value, period })}
        align="left"
        className="flex-1 pl-2"
      />
    </div>
  );
}
