'use client';

import { cn } from '@/design/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';

export interface VariantOption {
  id: string;
  label: string;
}

interface VariantSwitcherProps {
  variants: VariantOption[];
  children: (variant: string) => ReactNode;
  param?: string;
  caption?: string;
  hotkeys?: boolean;
  className?: string;
}

function isEditableTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
  );
}

function VariantSwitcherInner({
  variants,
  children,
  param = 'variant',
  caption,
  hotkeys = true,
  className,
}: VariantSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const active = useMemo(() => {
    const requested = searchParams.get(param);
    if (requested && variants.some((variant) => variant.id === requested)) {
      return requested;
    }
    return variants[0]?.id ?? '';
  }, [param, searchParams, variants]);

  const activeOption = useMemo(
    () => variants.find((variant) => variant.id === active) ?? variants[0],
    [active, variants],
  );

  const setVariant = useCallback(
    (id: string) => {
      if (!id || id === active) return;
      const params = new URLSearchParams(searchParams.toString());
      params.set(param, id);
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [active, param, pathname, router, searchParams],
  );

  const cycle = useCallback(
    (direction: -1 | 1) => {
      if (variants.length === 0) return;
      const index = variants.findIndex((variant) => variant.id === active);
      const current = index === -1 ? 0 : index;
      const next = (current + direction + variants.length) % variants.length;
      setVariant(variants[next].id);
    },
    [active, setVariant, variants],
  );

  useEffect(() => {
    if (!hotkeys) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        cycle(-1);
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        cycle(1);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cycle, hotkeys]);

  if (variants.length === 0 || !activeOption) {
    return null;
  }

  return (
    <>
      {children(active)}
      <div
        role="navigation"
        aria-label={caption ? `${caption} variants` : 'Design variants'}
        className={cn(
          'bg-background-neutral-inverse/90 text-foreground-neutral-inverse',
          'fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1',
          'border-border-overlay-default/12 rounded-2xl border px-1.5 py-1.5 shadow-[0_8px_28px_color-mix(in_oklab,var(--color-background-overlay-default)_22%,transparent)]',
          'backdrop-blur-xl',
          className,
        )}
      >
        <button
          type="button"
          aria-label="Previous variant"
          onClick={() => cycle(-1)}
          className="hover:bg-background-neutral-default/10 flex size-9 cursor-pointer items-center justify-center rounded-xl"
        >
          <ChevronLeft className="size-4" />
        </button>
        <p
          className="text-body-small-strong min-w-40 px-2 text-center tabular-nums"
          aria-live="polite"
        >
          {caption ?? activeOption.id}
          <span className="text-foreground-neutral-inverse/50"> — </span>
          {activeOption.label}
        </p>
        <button
          type="button"
          aria-label="Next variant"
          onClick={() => cycle(1)}
          className="hover:bg-background-neutral-default/10 flex size-9 cursor-pointer items-center justify-center rounded-xl"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </>
  );
}

export function VariantSwitcher(props: VariantSwitcherProps) {
  return (
    <Suspense fallback={null}>
      <VariantSwitcherInner {...props} />
    </Suspense>
  );
}
