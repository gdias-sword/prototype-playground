'use client';

// Canvas view of the variant sidebar: every group is a section and every
// variant a live, inert desktop and mobile frame of the prototype.
// Rows come from the ids. A, B and C sit side by side, and C1 and C2 start a
// new row under C.
// Scroll or Space-drag pans, pinch or Command-scroll zooms, F fits everything
// on screen.

import { isEditableTarget } from '@/components/controls-sidebar';
import type { SidebarGroup, SidebarOption } from '@/components/variant-sidebar';
import { cn } from '@/design/utils';
import {
  animate,
  motion,
  useMotionValue,
  type MotionStyle,
  type MotionValue,
} from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const FRAMES = [
  { name: 'Desktop', width: 1440, height: 900 },
  { name: 'Mobile', width: 390, height: 844 },
];

export interface Camera {
  x: MotionValue<number>;
  y: MotionValue<number>;
  zoom: MotionValue<number>;
}

interface VariantCanvasProps {
  camera: Camera;
  groups: SidebarGroup[];
  inset: number;
  values: Record<string, string>;
  onOpen: (group: SidebarGroup, id: string) => void;
}

export const CANVAS_ID = 'variant-canvas';
const FIT_PADDING = 64;
const MIN_ZOOM = 0.05;
const MAX_ZOOM = 2;

export function useCamera(): Camera {
  // A zoom of 0 means the canvas has not been fitted yet.
  return {
    x: useMotionValue(0),
    y: useMotionValue(0),
    zoom: useMotionValue(0),
  };
}

export function frameId(group: SidebarGroup, id: string) {
  return `frame-${group.param}-${id}`;
}

export function fitCamera(
  camera: Camera,
  id: string,
  inset: number,
  duration = 0.45,
) {
  const element = document.getElementById(id)!;
  const width = window.innerWidth - inset;
  const zoom = Math.min(
    (width - FIT_PADDING * 2) / element.offsetWidth,
    (window.innerHeight - FIT_PADDING * 2) / element.offsetHeight,
    1,
  );
  const transition = { duration, ease: [0.22, 1, 0.36, 1] as const };
  animate(camera.zoom, zoom, transition);
  animate(
    camera.x,
    inset +
      (width - element.offsetWidth * zoom) / 2 -
      element.offsetLeft * zoom,
    transition,
  );
  animate(
    camera.y,
    (window.innerHeight - element.offsetHeight * zoom) / 2 -
      element.offsetTop * zoom,
    transition,
  );
}

function placeOptions(options: SidebarOption[]) {
  const rows = new Map<string, { row: number; nextColumn: number }>();
  const columns = new Map<string, number>();

  return options.map((option) => {
    const prefix = /^[A-Z](\d+[a-z])*\d*$/.test(option.id)
      ? option.id.replace(/(\d+|[a-z])$/, '')
      : '';
    const parent = columns.has(prefix) ? prefix : '';
    const row = rows.get(parent) ?? {
      row: rows.size + 1,
      nextColumn: columns.get(parent) ?? 1,
    };
    const column = row.nextColumn;
    rows.set(parent, { ...row, nextColumn: column + 1 });
    columns.set(option.id, column);
    return { option, row: row.row, column };
  });
}

export function VariantCanvas({
  camera,
  groups,
  inset,
  values,
  onOpen,
}: VariantCanvasProps) {
  const pathname = usePathname();
  const viewport = useRef<HTMLDivElement>(null);
  const [isPanning, setIsPanning] = useState(false);

  useLayoutEffect(() => {
    if (camera.zoom.get() === 0) fitCamera(camera, CANVAS_ID, inset, 0);
  }, [camera, inset]);

  useEffect(() => {
    const element = viewport.current!;

    function handleWheel(event: WheelEvent) {
      event.preventDefault();
      const x = camera.x.get();
      const y = camera.y.get();
      if (!event.ctrlKey && !event.metaKey) {
        camera.x.jump(x - event.deltaX);
        camera.y.jump(y - event.deltaY);
        return;
      }
      const zoom = camera.zoom.get();
      const delta = Math.max(-25, Math.min(25, event.deltaY));
      const next = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, zoom * Math.exp(-delta * 0.01)),
      );
      camera.zoom.jump(next);
      camera.x.jump(event.clientX - ((event.clientX - x) * next) / zoom);
      camera.y.jump(event.clientY - ((event.clientY - y) * next) / zoom);
    }

    element.addEventListener('wheel', handleWheel, { passive: false });
    return () => element.removeEventListener('wheel', handleWheel);
  }, [camera]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.code !== 'Space' || isEditableTarget(event.target)) return;
      event.preventDefault();
      setIsPanning(true);
    }

    function handleKeyUp(event: KeyboardEvent) {
      if (event.code === 'Space') setIsPanning(false);
    }

    function handleBlur() {
      setIsPanning(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  return (
    <div
      ref={viewport}
      className="bg-background-neutral-subtle fixed inset-0 overflow-hidden"
    >
      <motion.div
        id={CANVAS_ID}
        style={
          {
            x: camera.x,
            y: camera.y,
            scale: camera.zoom,
            '--zoom': camera.zoom,
          } as MotionStyle
        }
        className="absolute top-0 left-0 flex w-max origin-top-left flex-col gap-80"
      >
        {groups.map((group) => (
          <section
            key={group.param}
            aria-label={group.title}
            className="flex flex-col gap-40"
          >
            <h2 className="text-title-small-strong text-foreground-neutral-default origin-bottom-left scale-[calc(1/var(--zoom))] self-start whitespace-nowrap">
              {group.title}
            </h2>
            <div className="grid justify-start gap-x-40 gap-y-60">
              {placeOptions(group.options).map(({ option, row, column }) => (
                <div
                  key={option.id}
                  id={frameId(group, option.id)}
                  className="group relative flex items-start gap-10"
                  style={{ gridRow: row, gridColumn: column }}
                >
                  {FRAMES.map(({ name, width, height }) => (
                    <iframe
                      key={name}
                      inert
                      title={`${option.label}, ${name}`}
                      src={`${pathname}?${new URLSearchParams({ ...group.start, [group.param]: option.id })}`}
                      style={{ width, height }}
                      className="bg-background-neutral-default outline-border-neutral-default group-hover:outline-border-neutral-strong rounded-3xl outline-[calc(1px/var(--zoom))]"
                    />
                  ))}
                  <button
                    type="button"
                    aria-label={`Open ${option.label}`}
                    onClick={() => onOpen(group, option.id)}
                    className="absolute inset-0 cursor-pointer rounded-3xl"
                  >
                    <span
                      className={cn(
                        'text-body-small-strong group-hover:text-foreground-neutral-default absolute bottom-full left-0 w-[calc(100%*var(--zoom))] origin-bottom-left scale-[calc(1/var(--zoom))] truncate pb-2 text-left transition-colors',
                        values[group.param] === option.id
                          ? 'text-foreground-neutral-default'
                          : 'text-foreground-neutral-faded',
                      )}
                    >
                      {option.label}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </motion.div>
      {isPanning ? (
        <div
          className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
          onPointerDown={(event) =>
            event.currentTarget.setPointerCapture(event.pointerId)
          }
          onPointerMove={(event) => {
            if (!(event.buttons & 1)) return;
            camera.x.jump(camera.x.get() + event.movementX);
            camera.y.jump(camera.y.get() + event.movementY);
          }}
        />
      ) : null}
    </div>
  );
}
