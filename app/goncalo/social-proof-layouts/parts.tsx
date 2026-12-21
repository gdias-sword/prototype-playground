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
    <div className="bg-background-neutral-default text-foreground-neutral-default relative isolate flex h-dvh flex-col overflow-hidden">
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
        'bg-background-neutral-subtle block size-12 shrink-0 overflow-hidden rounded-full',
        className,
      )}
    >
      <Portrait member={member} />
    </span>
  );
}
