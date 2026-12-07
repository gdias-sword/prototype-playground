'use client';

import { Footer, Header } from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import type { ReactNode } from 'react';

import dana from './assets/dana.webp';
import gary from './assets/gary.webp';
import linda from './assets/linda.webp';
import marcelo from './assets/marcelo.webp';
import rob from './assets/rob.webp';

export interface Member {
  name: string;
  role: string;
  quote: string;
  photo: string;
  // Vertical focus so faces stay in frame when cropped.
  focus: string;
}

// Marcelo's quote comes from the Figma file. The other quotes and names are
// placeholders so the interactive variants have something to switch between.
export const MEMBERS: Member[] = [
  {
    name: 'Marcelo',
    role: 'Thrive member',
    quote:
      'Sword helped me stay away from obesity… and it helped me find my path as a father so my kids have a good role model. Being able to move is a blessing.',
    photo: marcelo.src,
    focus: '50% 22%',
  },
  {
    name: 'Dana',
    role: 'Thrive member',
    quote:
      'I stopped planning my day around my back pain. Now I plan it around the things I actually want to do.',
    photo: dana.src,
    focus: '50% 20%',
  },
  {
    name: 'Rob',
    role: 'Thrive member',
    quote:
      'Ten minutes a day. That was all it took to feel stronger and more confident than I have in years.',
    photo: rob.src,
    focus: '50% 22%',
  },
  {
    name: 'Linda',
    role: 'Thrive member',
    quote:
      'Exercise used to feel like a chore. Now it is just a normal part of my week, and I miss it when I skip.',
    photo: linda.src,
    focus: '50% 18%',
  },
  {
    name: 'Gary',
    role: 'Thrive member',
    quote:
      'I got back to playing with my grandkids without thinking twice about my knees.',
    photo: gary.src,
    focus: '50% 18%',
  },
];

export const HEADLINE = '1M+ members are feeling better';
export const SUBLINE = 'People just like you, getting back to the things they love.';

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

/** Two-column frame used by most variants. Content is vertically centred on desktop. */
export function Split({
  start,
  end,
  className,
}: {
  start: ReactNode;
  end: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-[960px] flex-1 flex-col gap-8 px-6 pt-4 pb-40 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 lg:pt-0 lg:pb-32',
        className,
      )}
    >
      {start}
      {end}
    </div>
  );
}

export function Heading({
  align = 'start',
  className,
  title = HEADLINE,
  description = SUBLINE,
}: {
  align?: 'start' | 'center';
  className?: string;
  title?: string;
  description?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <h1 className="font-serif text-[32px] leading-[1.1] tracking-[-0.5px] lg:text-[48px]">
        {title}
      </h1>
      <p className="text-[16px] leading-[22px] tracking-[0.2px]">
        {description}
      </p>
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

export function Byline({
  member,
  className,
  inverse,
}: {
  member: Member;
  className?: string;
  inverse?: boolean;
}) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <Avatar member={member} />
      <div className="flex flex-col">
        <span className="text-[16px] leading-[22px] font-semibold">
          {member.name}
        </span>
        <span
          className={cn(
            'text-[14px] leading-5',
            inverse ? 'text-white/80' : 'text-[#6b6b6b]',
          )}
        >
          {member.role}
        </span>
      </div>
    </div>
  );
}

export function QuoteCard({
  member,
  className,
}: {
  member: Member;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        'flex flex-col gap-5 rounded-3xl border border-[#d6d6dc] bg-white/85 p-6 backdrop-blur-sm',
        className,
      )}
    >
      <div className="flex flex-col gap-2">
        <QuoteMark />
        <blockquote className="text-[16px] leading-6 tracking-[0.2px]">
          {member.quote}
        </blockquote>
      </div>
      <figcaption>
        <Byline member={member} />
      </figcaption>
    </figure>
  );
}
