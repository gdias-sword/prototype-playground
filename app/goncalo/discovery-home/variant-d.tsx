'use client';

import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import {
  BookOpen,
  Dumbbell,
  Lock,
  MessageCircle,
  Package,
  Play,
  Watch,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import kitClosed from './assets/kit-closed.webp';
import { member, rewards, StatusBar, therapist, useDiscovery } from './parts';

export function VariantD() {
  const { startAssessment, openIntro, hasWatchedIntro } = useDiscovery();

  return (
    <div className="from-background-brand-faded/70 via-background-neutral-default to-background-neutral-default relative flex h-full flex-col bg-linear-to-b">
      <StatusBar />
      <main className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-5 pt-2 pb-48">
        <section className="flex flex-col items-center gap-4 pt-2 text-center">
          <p className="text-body-medium-default text-foreground-neutral-faded">
            Hi {member.name}, one step unlocks it all
          </p>
          <div className="relative flex h-44 w-full items-center justify-center">
            <motion.span
              aria-hidden
              animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
              className="border-background-brand-subtle absolute size-48 rounded-full border"
            />
            <img
              src={kitClosed.src}
              alt=""
              className="relative h-40 object-contain"
            />
            <span className="bg-background-neutral-default/90 absolute flex size-14 items-center justify-center rounded-full shadow-lg backdrop-blur">
              <Lock
                className="text-foreground-neutral-faded size-5"
                strokeWidth={2.5}
              />
            </span>
          </div>
          <p className="text-title-large-strong px-4">
            Show us how you move to unlock your program
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <p className="text-body-small-strong text-foreground-neutral-faded uppercase">
            What you unlock
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Tile
              icon={<Package className="size-5" />}
              title="Welcome kit"
              detail="Shipped free"
              isFeatured
            />
            <Tile
              icon={<MessageCircle className="size-5" />}
              title={`Chat with ${therapist.name}`}
              detail="Your own PT"
            />
            <Tile
              icon={<Dumbbell className="size-5" />}
              title="Your program"
              detail="Built from your check"
            />
            <Tile
              icon={<BookOpen className="size-5" />}
              title="Library"
              detail="Guides, Mindset, Academy"
            />
          </div>
          <div className="bg-background-neutral-subtle flex items-center gap-3 rounded-2xl p-3">
            <Watch className="text-foreground-neutral-faded size-5 shrink-0" />
            <p className="text-body-small-default text-foreground-neutral-faded flex-1">
              Then keep going:{' '}
              <span className="text-foreground-neutral-default font-semibold">
                {rewards[1].label}
              </span>{' '}
              {rewards[1].trigger.toLowerCase()},{' '}
              <span className="text-foreground-neutral-default font-semibold">
                {rewards[2].label.toLowerCase()}
              </span>{' '}
              {rewards[2].trigger.toLowerCase()}
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <p className="text-body-small-strong text-foreground-neutral-faded uppercase">
            How the check works
          </p>
          <ol className="flex flex-col gap-3">
            {[
              'Prop your phone up and step back',
              'Follow 3 simple movements',
              `${therapist.name} tailors your program`,
            ].map((text, index) => (
              <li
                key={text}
                className="text-body-medium-default flex items-center gap-3"
              >
                <span className="bg-background-brand-faded/60 text-foreground-brand-default text-body-small-strong flex size-7 items-center justify-center rounded-full">
                  {index + 1}
                </span>
                {text}
              </li>
            ))}
          </ol>
        </section>
      </main>

      <div className="from-background-neutral-default via-background-neutral-default absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t to-transparent px-5 pt-10 pb-10">
        <Button size="large" onClick={startAssessment} className="w-full">
          Start now · 3 min
        </Button>
        <button
          type="button"
          onClick={openIntro}
          className="text-body-medium-strong text-foreground-neutral-subtle flex h-11 cursor-pointer items-center justify-center gap-1.5"
        >
          <Play className="size-3.5" fill="currentColor" />
          {hasWatchedIntro
            ? 'Watch the 2-min preview again'
            : 'See it first · 2-min preview'}
        </button>
      </div>
    </div>
  );
}

function Tile({
  icon,
  title,
  detail,
  isFeatured = false,
}: {
  icon: ReactNode;
  title: string;
  detail: string;
  isFeatured?: boolean;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6 rounded-2xl p-3',
        isFeatured
          ? 'bg-background-brand-faded/50'
          : 'bg-background-neutral-default shadow-[0_2px_12px_rgb(0_0_0/0.05)]',
      )}
    >
      <div className="text-foreground-neutral-faded flex items-start justify-between">
        {icon}
        <Lock className="size-3" strokeWidth={2.5} />
      </div>
      <div className="flex flex-col">
        <p className="text-body-medium-strong">{title}</p>
        <p className="text-body-small-default text-foreground-neutral-faded">
          {detail}
        </p>
      </div>
    </div>
  );
}
