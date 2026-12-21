'use client';

// Playground sidebar for switching variants or steps of a prototype: one floating panel that holds every switcher for the
// prototype, so nothing sits on top of the phone frame.
// The canvas view shows every variant of every group at once.
// Key: S shows or hides the sidebar, F fits the canvas on screen. Neutral on purpose, so it never picks up a
// product theme.

import { isEditableTarget } from '@/components/controls-sidebar';
import {
  CANVAS_ID,
  fitCamera,
  frameId,
  useCamera,
  VariantCanvas,
} from '@/components/variant-canvas';
import { IconChevronRight } from '@/design/icons/chevron-right';
import { cn } from '@/design/utils';
import { LayoutGrid } from 'lucide-react';
import { LayoutGroup, motion } from 'motion/react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState, type ReactNode } from 'react';

export interface SidebarOption {
  id: string;
  label: string;
  hint?: string;
}

export interface SidebarGroup {
  param: string;
  title: string;
  options: SidebarOption[];
  /** Query params the group's canvas frames open with, such as the step. */
  start?: Record<string, string>;
}

interface VariantSidebarProps {
  title: string;
  author?: string;
  groups: SidebarGroup[];
  children: (values: Record<string, string>) => ReactNode;
}

const ease = [0.22, 1, 0.36, 1] as const;
const TOGGLE_KEY = 's';
const FIT_KEY = 'f';
const INSET = 296;

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="text-body-small-strong text-foreground-neutral-faded bg-background-neutral-subtle border-border-neutral-subtle flex size-5 items-center justify-center rounded-md border font-sans">
      {children}
    </kbd>
  );
}

function VariantSidebarInner({
  title,
  author,
  groups,
  children,
}: VariantSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(true);
  const camera = useCamera();
  const isCanvas = searchParams.get('view') === 'canvas';
  const inset = open ? INSET : 0;

  const values: Record<string, string> = {};
  for (const group of groups) {
    const requested = searchParams.get(group.param);
    values[group.param] = group.options.some((o) => o.id === requested)
      ? (requested as string)
      : group.options[0].id;
  }

  function select(group: SidebarGroup, id: string) {
    if (isCanvas) fitCamera(camera, frameId(group, id), inset);
    if (values[group.param] === id) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set(group.param, id);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function handleOpen(group: SidebarGroup, id: string) {
    const params = new URLSearchParams({
      ...Object.fromEntries(searchParams),
      ...group.start,
      [group.param]: id,
    });
    params.delete('view');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function handleViewToggle() {
    const params = new URLSearchParams(searchParams.toString());
    if (isCanvas) params.delete('view');
    else params.set('view', 'canvas');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      const key = event.key.toLowerCase();
      if (key === TOGGLE_KEY) {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (key === FIT_KEY && isCanvas) {
        event.preventDefault();
        fitCamera(camera, CANVAS_ID, inset);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [camera, inset, isCanvas]);

  return (
    <>
      {isCanvas ? (
        <VariantCanvas
          camera={camera}
          groups={groups}
          inset={inset}
          values={values}
          onOpen={handleOpen}
        />
      ) : (
        children(values)
      )}

      <motion.aside
        aria-label="Prototype variants"
        initial={false}
        animate={{ x: open ? 0 : -INSET }}
        transition={{ duration: 0.45, ease }}
        className={cn(
          'fixed top-4 bottom-4 left-4 z-50 flex w-70 flex-col in-data-framed:hidden',
          'bg-background-neutral-default/85 border-border-neutral-subtle rounded-3xl border',
          'shadow-[0_1px_2px_color-mix(in_oklab,var(--color-background-overlay-default)_4%,transparent),0_16px_48px_color-mix(in_oklab,var(--color-background-overlay-default)_10%,transparent)] backdrop-blur-2xl',
        )}
      >
        <header className="flex items-start justify-between gap-2 pt-5 pr-3 pb-4 pl-5">
          <div className="min-w-0">
            <h1 className="text-body-large-strong text-foreground-neutral-default truncate">
              {title}
            </h1>
            {author ? (
              <p className="text-body-small-default text-foreground-neutral-faded truncate">
                {author}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            aria-label="Canvas view"
            aria-pressed={isCanvas}
            title={isCanvas ? 'Back to one variant' : 'See all on a canvas'}
            onClick={handleViewToggle}
            className={cn(
              'hover:bg-background-neutral-subtle hover:text-foreground-neutral-default flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors',
              isCanvas
                ? 'bg-background-neutral-subtle text-foreground-neutral-default'
                : 'text-foreground-neutral-faded',
            )}
          >
            <LayoutGrid className="size-4" />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-3 pb-3">
          {groups.map((group, groupIndex) => (
            <LayoutGroup key={group.param} id={group.param}>
              <section aria-label={group.title}>
                <div className="flex items-center justify-between px-2 pb-2">
                  <h2 className="text-body-small-strong text-foreground-neutral-faded uppercase">
                    {group.title}
                  </h2>
                  <span className="text-body-small-subtle text-foreground-neutral-faded tabular-nums">
                    {group.options.findIndex(
                      (o) => o.id === values[group.param],
                    ) + 1}
                    /{group.options.length}
                  </span>
                </div>
                <div role="radiogroup" className="flex flex-col gap-0.5">
                  {group.options.map((option) => {
                    const selected = values[group.param] === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => select(group, option.id)}
                        className={cn(
                          'relative flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors',
                          selected
                            ? 'text-foreground-neutral-default'
                            : 'text-foreground-neutral-default hover:bg-background-neutral-faded',
                        )}
                      >
                        {selected ? (
                          <motion.span
                            layoutId="active"
                            transition={{ duration: 0.35, ease }}
                            className="bg-background-neutral-subtle absolute inset-0 rounded-2xl"
                          />
                        ) : null}
                        <span
                          className={cn(
                            'relative size-2 shrink-0 rounded-full transition-colors',
                            selected
                              ? 'bg-foreground-neutral-default'
                              : 'bg-border-neutral-default',
                          )}
                        />
                        <span className="relative min-w-0 flex-1">
                          <span className="text-body-medium-strong block truncate">
                            {option.label}
                          </span>
                          {option.hint ? (
                            <span className="text-body-small-default text-foreground-neutral-faded block truncate">
                              {option.hint}
                            </span>
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
              {groupIndex < groups.length - 1 ? (
                <div className="bg-border-neutral-subtle mx-2 h-px shrink-0" />
              ) : null}
            </LayoutGroup>
          ))}
        </div>

        <footer className="border-border-neutral-subtle text-body-small-default text-foreground-neutral-faded flex items-center gap-1.5 border-t px-5 py-3.5">
          <Kbd>S</Kbd>
          Toggle sidebar
          {isCanvas ? (
            <span className="ml-auto flex items-center gap-1.5">
              <Kbd>F</Kbd>
              Fit
            </span>
          ) : null}
        </footer>

        <button
          type="button"
          aria-label={open ? 'Hide variants' : 'Show variants'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="bg-background-neutral-default border-border-neutral-subtle text-foreground-neutral-default hover:bg-background-neutral-subtle absolute top-5 left-full ml-2 flex size-8 cursor-pointer items-center justify-center rounded-full border shadow-sm transition-colors"
        >
          <IconChevronRight
            className={cn(
              'size-4 transition-transform duration-300',
              open && 'rotate-180',
            )}
          />
        </button>
      </motion.aside>
    </>
  );
}

export function VariantSidebar(props: VariantSidebarProps) {
  return (
    <Suspense fallback={null}>
      <VariantSidebarInner {...props} />
    </Suspense>
  );
}
