'use client';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { cn } from '@/design/utils';
import type { ReactNode, RefObject } from 'react';

// The DS DrawerContent portals to <body>. This one portals into the device
// frame instead, so the sheet, backdrop and swipe stay inside the phone. The
// frame needs a transform so the `fixed` layers resolve to it. Use inside the
// DS <Drawer> root, which sets the swipe direction.
export function FramedDrawerContent({
  container,
  className,
  children,
}: {
  container: RefObject<HTMLDivElement | null>;
  className?: string;
  children: ReactNode;
}) {
  return (
    <DrawerPrimitive.Portal container={container}>
      <DrawerPrimitive.Backdrop
        className={cn(
          'bg-background-neutral-inverse/40 fixed inset-0 z-50 select-none',
          'opacity-[calc(1-var(--drawer-swipe-progress))]',
          'transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)]',
          'data-ending-style:pointer-events-none data-ending-style:opacity-0',
          'data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)]',
          'data-starting-style:opacity-0 data-swiping:duration-0',
        )}
      />
      <DrawerPrimitive.Viewport className="fixed inset-0 z-50 select-none">
        <DrawerPrimitive.Popup
          className={cn(
            'bg-background-neutral-default text-foreground-neutral-default fixed inset-x-0 bottom-0 flex max-h-[calc(100%-3rem)] min-h-0 w-full origin-bottom flex-col rounded-t-3xl outline-none will-change-transform select-none',
            'transform-[translate3d(0,var(--drawer-swipe-movement-y,0px),0)]',
            'transition-[transform,height] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
            // Keep the sheet's white under it while it overshoots on drag up
            'after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-12 after:bg-inherit',
            'data-ending-style:transform-[translate3d(0,calc(100%+2px),0)] data-starting-style:transform-[translate3d(0,calc(100%+2px),0)]',
            'data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-swiping:duration-0',
            className,
          )}
        >
          <DrawerPrimitive.Content className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[inherit] select-text">
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  );
}
