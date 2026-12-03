'use client';

import { Button } from '@/design/components/button';
import {
  ChevronRight,
  Gift,
  Lock,
  Settings,
  Stethoscope,
  Watch,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import conditionBack from './assets/condition-back.webp';
import conditionKnee from './assets/condition-knee.webp';
import kitClosed from './assets/kit-closed.webp';
import ptIntro from './assets/pt-intro.webp';
import sessionCard from './assets/session-card.webp';
import virtualPt from './assets/virtual-pt.webp';
import { member, therapist, useDiscovery, type Tab } from './parts';

const screens: Record<
  Exclude<Tab, 'home'>,
  { title: string; unlock: string; detail: string }
> = {
  progress: {
    title: 'Progress',
    unlock: 'See how you’re improving',
    detail: 'Track sessions, pain and milestones once your program starts.',
  },
  chat: {
    title: 'Chat',
    unlock: `Chat with ${therapist.name}, your PT`,
    detail: 'She reviews your movement check and builds your plan with you.',
  },
  library: {
    title: 'Library',
    unlock: 'Unlock the full library',
    detail: 'Guides, Mindset and Academy sessions picked for your condition.',
  },
  profile: {
    title: 'Profile',
    unlock: 'Unlock your rewards & care team',
    detail: 'Your welcome kit, Fitbit and yoga block all start here.',
  },
};

export function LockedTab({
  tab,
  note,
}: {
  tab: Exclude<Tab, 'home'>;
  note?: ReactNode;
}) {
  const { startAssessment } = useDiscovery();
  const screen = screens[tab];

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="pointer-events-none flex flex-1 flex-col gap-5 overflow-hidden mask-[linear-gradient(to_bottom,black_35%,transparent_80%)] px-5 pt-4 select-none">
        <p className="text-title-large-strong">{screen.title}</p>
        <div className="flex flex-col gap-3 opacity-50 grayscale-[0.4]">
          {tab === 'progress' && <ProgressPreview />}
          {tab === 'chat' && <ChatPreview />}
          {tab === 'library' && <LibraryPreview />}
          {tab === 'profile' && <ProfilePreview />}
        </div>
      </div>

      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="bg-background-neutral-default absolute inset-x-4 bottom-2 flex flex-col gap-4 rounded-3xl p-5 shadow-[0_8px_40px_rgb(0_0_0/0.12)]"
      >
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <img
              src={kitClosed.src}
              alt=""
              className="h-14 w-18 object-contain"
            />
            <span className="bg-background-neutral-default absolute right-0 bottom-0 flex size-6 items-center justify-center rounded-full shadow">
              <Lock
                className="text-foreground-neutral-faded size-3"
                strokeWidth={2.5}
              />
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="text-title-small-strong">{screen.unlock}</p>
            <p className="text-body-medium-default text-foreground-neutral-faded">
              {screen.detail}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Button size="large" onClick={startAssessment} className="w-full">
            Start movement check · 3 min
          </Button>
          {note}
        </div>
      </motion.div>
    </div>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="bg-background-neutral-default rounded-3xl p-4 shadow-[0_2px_12px_rgb(0_0_0/0.05)]">
      {children}
    </div>
  );
}

function ProgressPreview() {
  return (
    <>
      <Card>
        <p className="text-body-small-strong text-foreground-neutral-faded uppercase">
          Sessions this week
        </p>
        <p className="text-display-small-strong">3 / 3</p>
        <div className="flex h-24 items-end gap-2 pt-3">
          {[40, 70, 0, 85, 0, 60, 30].map((height, index) => (
            <span
              key={index}
              className="bg-background-brand-default flex-1 rounded-md"
              style={{
                height: `${Math.max(height, 8)}%`,
                opacity: height ? 1 : 0.2,
              }}
            />
          ))}
        </div>
      </Card>
      <Card>
        <p className="text-body-small-strong text-foreground-neutral-faded uppercase">
          Pain level
        </p>
        <p className="text-title-medium-strong">−42% since you started</p>
        <svg viewBox="0 0 300 80" className="mt-2 h-20 w-full" fill="none">
          <polyline
            points="0,15 50,22 100,30 150,42 200,50 250,62 300,66"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className="text-foreground-brand-default"
          />
        </svg>
      </Card>
      <Card>
        <div className="flex items-center gap-3">
          <Watch className="size-6" />
          <div className="flex flex-1 flex-col gap-1.5">
            <p className="text-body-medium-strong">
              Free Fitbit · 3 of 5 sessions
            </p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((step) => (
                <span
                  key={step}
                  className={
                    step <= 3
                      ? 'bg-background-brand-default h-1.5 flex-1 rounded-full'
                      : 'bg-background-neutral-strong h-1.5 flex-1 rounded-full'
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}

function ChatPreview() {
  return (
    <>
      <div className="flex items-center gap-3">
        <img
          src={virtualPt.src}
          alt=""
          className="size-12 rounded-full bg-[#dfe7f3] object-cover"
        />
        <div className="flex flex-col">
          <p className="text-body-large-strong">{therapist.fullName}</p>
          <p className="text-body-small-default text-foreground-neutral-faded">
            Your Physical Therapist
          </p>
        </div>
      </div>
      {[
        `Hi ${member.name}! I’ve looked at how you moved.`,
        'Your left knee compensates a little on the squat — totally normal. I’ve built your first week around it.',
      ].map((text) => (
        <p
          key={text}
          className="bg-background-neutral-default text-body-large-default w-fit max-w-[85%] rounded-3xl rounded-tl-md px-4 py-3 shadow-[0_2px_12px_rgb(0_0_0/0.05)]"
        >
          {text}
        </p>
      ))}
      <p className="bg-background-brand-default text-foreground-neutral-inverse text-body-large-default ml-auto w-fit max-w-[80%] rounded-3xl rounded-tr-md px-4 py-3">
        Amazing, thank you! Can I do it in the mornings?
      </p>
      <p className="bg-background-neutral-default text-body-large-default w-fit max-w-[85%] rounded-3xl rounded-tl-md px-4 py-3 blur-[2px]">
        Of course — I’ll set your reminders for 8am.
      </p>
    </>
  );
}

function LibraryPreview() {
  return (
    <>
      <div className="flex gap-2">
        {['For you', 'Knee', 'Mindset', 'Academy'].map((chip, index) => (
          <span
            key={chip}
            className={
              index === 0
                ? 'bg-background-neutral-inverse text-foreground-neutral-inverse text-body-medium-strong rounded-full px-3 py-1.5'
                : 'bg-background-neutral-default text-body-medium-strong rounded-full px-3 py-1.5'
            }
          >
            {chip}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[
          {
            image: conditionKnee,
            title: 'What’s behind knee pain',
            meta: '10 min',
          },
          {
            image: sessionCard,
            title: 'Mobility for desk days',
            meta: 'Session · 8 min',
          },
          {
            image: conditionBack,
            title: 'Why posture isn’t the whole story',
            meta: '3 min',
          },
          {
            image: ptIntro,
            title: 'Sleep better with less pain',
            meta: 'Mindset · 5 min',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-background-neutral-default flex flex-col overflow-hidden rounded-2xl"
          >
            <img
              src={item.image.src}
              alt=""
              className="aspect-4/3 w-full bg-[#dfe7f3] object-cover"
            />
            <div className="flex flex-col gap-0.5 p-3">
              <p className="text-body-medium-strong line-clamp-2">
                {item.title}
              </p>
              <p className="text-body-small-default text-foreground-neutral-faded">
                {item.meta}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ProfilePreview() {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="bg-background-brand-faded text-title-medium-strong flex size-14 items-center justify-center rounded-full">
          M
        </span>
        <div className="flex flex-col">
          <p className="text-title-small-strong">{member.name} Johnson</p>
          <p className="text-body-medium-default text-foreground-neutral-faded">
            Knee program · Week 1
          </p>
        </div>
      </div>
      <Card>
        <ul className="divide-border-neutral-faded flex flex-col divide-y">
          {[
            { icon: <Gift className="size-5" />, label: 'My rewards' },
            { icon: <Stethoscope className="size-5" />, label: 'Care team' },
            { icon: <Watch className="size-5" />, label: 'Connected devices' },
            {
              icon: <Settings className="size-5" />,
              label: 'Program settings',
            },
          ].map((row) => (
            <li
              key={row.label}
              className="text-body-large-subtle flex items-center gap-3 py-3"
            >
              {row.icon}
              <span className="flex-1">{row.label}</span>
              <ChevronRight className="text-foreground-neutral-faded size-4" />
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
