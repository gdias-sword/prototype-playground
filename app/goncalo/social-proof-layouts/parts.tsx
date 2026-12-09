'use client';

import { Footer, Header } from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import type { ReactNode } from 'react';

import marcelo from './assets/marcelo.webp';

export interface Member {
  name: string;
  role: string;
  quote: string;
  photo: string;
  // Vertical focus so faces stay in frame when cropped.
  focus: string;
}

// Copy from the Figma frame.
export const MARCELO: Member = {
  name: 'Marcelo',
  role: 'Low back pain',
  quote:
    'Sword helped me stay away from obesity… and it helped me find my path as a father so my kids have a good role model. Being able to move is a blessing.',
  photo: marcelo.src,
  focus: '50% 22%',
};

export function ProofScreen({
  children,
  onPrevious,
}: {
  children: ReactNode;
  onPrevious?: () => void;
}) {
  return (
    <div className="relative isolate flex h-dvh flex-col overflow-hidden bg-white text-[#0d0d0d]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 55% 38% at 0% 100%, var(--color-background-gradient-default-end) 0%, transparent 70%), radial-gradient(ellipse 55% 38% at 100% 100%, var(--color-background-gradient-default-start) 0%, transparent 70%), linear-gradient(to top, var(--color-background-gradient-default-center) 0%, transparent 38%)',
        }}
      />
      <Header />
      <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        {children}
      </main>
      <Footer
        label="I want to feel better"
        delay={0}
        isSolid={false}
        onPrevious={onPrevious ?? (() => {})}
        onContinue={() => {}}
      />
    </div>
  );
}

export function QuoteMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 32"
      className={cn('size-8', className)}
    >
      <defs>
        <linearGradient id="quote-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e58bb4" />
          <stop offset="1" stopColor="#7a7be8" />
        </linearGradient>
      </defs>
      <path
        fill="url(#quote-mark)"
        d="M4 20c0-6 3-10 8-12l1.4 2.4C10.6 11.8 9.6 13.4 9.6 15H13v9H4v-4zm15 0c0-6 3-10 8-12l1.4 2.4c-2.8 1.4-3.8 3-3.8 4.6H28v9h-9v-4z"
      />
    </svg>
  );
}

export function Portrait({
  member,
  className,
}: {
  member: Member;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={member.photo}
      alt=""
      draggable={false}
      className={cn('size-full object-cover select-none', className)}
      style={{ objectPosition: member.focus }}
    />
  );
}

export function Avatar({
  member,
  className,
}: {
  member: Member;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'block size-12 shrink-0 overflow-hidden rounded-full bg-[#e8e8e8]',
        className,
      )}
    >
      <Portrait member={member} />
    </span>
  );
}

