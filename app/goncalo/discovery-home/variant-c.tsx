'use client';

import { Button } from '@/design/components/button';
import { AlarmClock, Lock, Watch } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import assessmentMember from './assets/assessment-member.webp';
import kitClosed from './assets/kit-closed.webp';
import sessionCard from './assets/session-card.webp';
import virtualPt from './assets/virtual-pt.webp';
import { member, Phoenix, StatusBar, therapist, useDiscovery } from './parts';

export function VariantC() {
  const { startAssessment, openIntro, hasWatchedIntro } = useDiscovery();

  return (
    <div className="from-background-brand-faded/50 to-background-neutral-default flex h-full flex-col bg-linear-to-b">
      <StatusBar />
      <header className="flex shrink-0 items-center gap-3 px-5 pt-2 pb-4">
        <span className="relative">
          <img
            src={virtualPt.src}
            alt=""
            className="size-12 rounded-full bg-[#dfe7f3] object-cover"
          />
          <Phoenix className="ring-background-neutral-default absolute -right-1 -bottom-1 size-5 ring-2" />
        </span>
        <div className="flex flex-col">
          <p className="text-body-large-strong">{therapist.fullName}</p>
          <p className="text-body-small-default text-foreground-neutral-faded">
            Your Physical Therapist · with Phoenix
          </p>
        </div>
      </header>

      <main className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-5 pb-4">
        <Bubble delay={0.1}>
          Hi {member.name}, I’m {therapist.name} 👋 I’ll be your PT for the
          whole program.
        </Bubble>
        <Bubble delay={0.5}>
          Before I build your plan, I need to see how you move. It’s 3 simple
          movements in front of your phone.
        </Bubble>
        <Bubble delay={0.9} isCard>
          <div className="relative h-36">
            <img
              src={assessmentMember.src}
              alt=""
              className="size-full object-cover object-[50%_8%]"
            />
          </div>
          <div className="flex flex-col gap-3 p-3">
            <div className="flex flex-col">
              <p className="text-body-large-strong">Movement check</p>
              <p className="text-body-small-default text-foreground-neutral-faded flex items-center gap-1">
                <AlarmClock className="size-3.5" /> 3 min
              </p>
            </div>
            <Button onClick={startAssessment} className="w-full">
              Start now
            </Button>
          </div>
        </Bubble>
        <Bubble delay={1.3}>
          Once you’re done, here’s what I’ll unlock for you:
        </Bubble>
        <Bubble delay={1.6} isCard>
          <ul className="divide-border-neutral-faded flex flex-col divide-y">
            <Unlock
              image={kitClosed.src}
              title="Your welcome kit"
              detail="Shipped to your door"
            />
            <Unlock
              image={sessionCard.src}
              title="A program made for you"
              detail="10-min sessions, 3× a week"
            />
            <Unlock
              icon={<Watch className="size-5" />}
              title="A free Fitbit"
              detail="After 5 sessions"
            />
          </ul>
        </Bubble>
        <Bubble delay={1.9}>
          And this chat opens, so you can message me anytime.
        </Bubble>

        {hasWatchedIntro && (
          <Bubble delay={0.3}>
            Thanks for watching, {member.name}! Ready when you are 💙
          </Bubble>
        )}

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.3 }}
          className="flex flex-wrap justify-end gap-2 pt-2"
        >
          {!hasWatchedIntro && (
            <button
              type="button"
              onClick={openIntro}
              className="border-border-neutral-default text-body-medium-strong cursor-pointer rounded-full border px-4 py-2.5"
            >
              Tell me more first
            </button>
          )}
          <button
            type="button"
            onClick={startAssessment}
            className="bg-background-brand-default text-foreground-neutral-inverse text-body-medium-strong cursor-pointer rounded-full px-4 py-2.5"
          >
            I’m ready, let’s go
          </button>
        </motion.div>
      </main>

      <div className="shrink-0 px-5 pt-2 pb-10">
        <div className="bg-background-neutral-subtle text-body-medium-default text-foreground-neutral-faded flex h-12 items-center gap-2 rounded-full px-4">
          <Lock className="size-4" />
          Chat opens after your movement check
        </div>
      </div>
    </div>
  );
}

function Bubble({
  delay,
  isCard = false,
  children,
}: {
  delay: number;
  isCard?: boolean;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={
        isCard
          ? 'bg-background-neutral-default w-[85%] shrink-0 overflow-hidden rounded-3xl rounded-tl-md shadow-[0_2px_12px_rgb(0_0_0/0.06)]'
          : 'bg-background-neutral-default text-body-large-default w-fit max-w-[85%] shrink-0 rounded-3xl rounded-tl-md px-4 py-3 shadow-[0_2px_12px_rgb(0_0_0/0.06)]'
      }
    >
      {children}
    </motion.div>
  );
}

function Unlock({
  image,
  icon,
  title,
  detail,
}: {
  image?: string;
  icon?: ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <li className="flex items-center gap-3 p-3">
      <span className="bg-background-neutral-subtle text-foreground-neutral-faded flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl">
        {image ? (
          <img src={image} alt="" className="size-full object-cover" />
        ) : (
          icon
        )}
      </span>
      <span className="flex flex-col">
        <span className="text-body-medium-strong">{title}</span>
        <span className="text-body-small-default text-foreground-neutral-faded">
          {detail}
        </span>
      </span>
    </li>
  );
}
