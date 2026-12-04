'use client';

import { StatusBar } from '@/app/goncalo/discovery-home/parts';
import { BellRing } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

export interface Toast {
  title: string;
  detail: string;
}

// A full-bleed banner that drops over the status bar and owns the top of the
// screen for a moment: tap or swipe it up to dismiss, otherwise it leaves on its own
export function TopToast({
  toast,
  onDismiss,
}: {
  toast: Toast | null;
  onDismiss: () => void;
}) {
  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(onDismiss, 4500);
    return () => clearTimeout(timeout);
  }, [toast, onDismiss]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.5, ease }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0.8, bottom: 0.1 }}
          onDragEnd={(_, info) => {
            if (info.offset.y < -24 || info.velocity.y < -300) onDismiss();
          }}
          onClick={onDismiss}
          className="bg-background-neutral-inverse absolute inset-x-0 top-0 z-60 cursor-pointer rounded-b-3xl text-white shadow-[0_12px_32px_rgb(13_13_13/0.25)]"
        >
          <StatusBar isInverse />
          <div className="flex items-center gap-3 px-5 pt-3 pb-5">
            <motion.span
              initial={{ rotate: -18 }}
              animate={{ rotate: [-18, 14, -8, 4, 0] }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="bg-background-brand-default flex size-10 shrink-0 items-center justify-center rounded-full"
            >
              <BellRing className="size-5" strokeWidth={1.75} />
            </motion.span>
            <div className="flex flex-col">
              <p className="text-body-large-strong leading-[22px]">
                {toast.title}
              </p>
              <p className="text-body-medium-default text-white/70">
                {toast.detail}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
