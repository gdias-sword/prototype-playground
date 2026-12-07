'use client';

import {
  ChevronRight,
  Gift,
  Lock,
  Settings,
  Stethoscope,
  Watch,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Fragment, type ReactNode } from 'react';
import natalie from '@/design/assets/specialists/natalie-aceves.webp';
import { IconCalories } from '@/design/icons/calories';
import { IconCheck } from '@/design/icons/check';
import { IconMagicStars } from '@/design/icons/magic-stars';
import { IconTrophy } from '@/design/icons/trophy';
import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import conditionBack from './assets/condition-back.webp';
import conditionKnee from './assets/condition-knee.webp';
import ptIntro from './assets/pt-intro.webp';
import sessionCard from './assets/session-card.webp';
import { member, therapist, type Tab, useDiscovery } from './parts';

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

export function LockedTab({ tab }: { tab: Exclude<Tab, 'home'> }) {
  const screen = screens[tab];
  const isReducedMotion = useReducedMotion();
  const { startAssessment } = useDiscovery();

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="pointer-events-none flex flex-1 flex-col gap-5 overflow-hidden mask-[linear-gradient(to_bottom,black_10%,transparent_45%)] px-5 pt-4 select-none">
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
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center"
      >
        <motion.span
          initial={{ scale: 0.8, rotate: 0 }}
          animate={
            isReducedMotion
              ? { scale: 1 }
              : { scale: 1, rotate: [0, -14, 12, -8, 5, 0] }
          }
          transition={{
            scale: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
            rotate: { duration: 0.6, delay: 0.3, ease: 'easeOut' },
          }}
          className="bg-background-neutral-default flex size-14 origin-top items-center justify-center rounded-full shadow-[0_8px_24px_rgb(0_0_0/0.08)]"
        >
          <Lock className="text-foreground-neutral-subtle size-5" />
        </motion.span>
        <div className="flex flex-col gap-1">
          <p className="text-title-small-strong">{screen.unlock}</p>
          <p className="text-body-medium-default text-foreground-neutral-faded">
            {screen.detail}
          </p>
        </div>
        <Button size="small" onClick={startAssessment}>
          Start your assessment
        </Button>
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
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <div className="bg-background-neutral-default flex items-center rounded-2xl p-3 shadow-[0_6px_17px_rgb(13_13_13/0.07)]">
          {[
            {
              icon: <IconCheck className="text-blue-500" />,
              tint: 'bg-blue-100',
              value: 4,
              label: 'Sessions',
            },
            {
              icon: <IconCalories className="text-[#fbc241]" />,
              tint: 'bg-[#fff4d6]',
              value: 2,
              label: 'Streak',
            },
            {
              icon: <IconTrophy className="text-green-700" />,
              tint: 'bg-green-100',
              value: 4,
              label: 'Streak record',
            },
          ].map((stat, index) => (
            <Fragment key={stat.label}>
              {index > 0 && (
                <span className="bg-border-neutral-subtle h-19 w-px" />
              )}
              <div className="flex flex-1 flex-col items-center gap-1 text-center">
                <span className={cn('rounded-full p-1.5', stat.tint)}>
                  {stat.icon}
                </span>
                <div className="flex flex-col">
                  <p className="text-body-large-strong">{stat.value}</p>
                  <p className="text-body-small-default text-foreground-neutral-faded">
                    {stat.label}
                  </p>
                </div>
              </div>
            </Fragment>
          ))}
        </div>

        <div className="bg-background-neutral-default flex flex-col gap-4 rounded-2xl p-1 shadow-[0_6px_17px_rgb(13_13_13/0.07)]">
          <div className="flex flex-col gap-4 px-3 pt-3">
            <div className="flex items-center gap-2">
              <p className="text-body-large-strong flex-1">Active days</p>
              <span className="text-body-medium-subtle rounded-full bg-blue-50 px-2 py-0.5 text-blue-700">
                Sep 24–30
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-display-small-strong text-foreground-neutral-strong font-medium">
                5
              </p>
              <p className="text-body-large-default text-foreground-neutral-faded">
                sessions this week
              </p>
            </div>
            <div className="flex items-start justify-between py-3">
              {[
                { day: 'Mon', isActive: true },
                { day: 'Tue', isActive: false },
                { day: 'Wed', isActive: false },
                { day: 'Thu', isActive: true },
                { day: 'Fri', isActive: true, isToday: true },
                { day: 'Sat', isActive: false },
                { day: 'Sun', isActive: false },
              ].map(({ day, isActive, isToday }) => (
                <div
                  key={day}
                  className={cn(
                    'flex flex-col items-center gap-1',
                    isToday &&
                      'bg-border-neutral-subtle gap-0.5 rounded-full px-0.5 pt-0.5 pb-1',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-10 items-center justify-center rounded-full',
                      isActive
                        ? 'bg-[#fbc241] text-white'
                        : 'border-border-neutral-subtle bg-background-neutral-faded border',
                    )}
                  >
                    {isActive && <IconCalories />}
                  </span>
                  <p
                    className={cn(
                      'py-px',
                      isToday
                        ? 'text-body-medium-strong'
                        : 'text-body-medium-subtle text-foreground-neutral-faded',
                    )}
                  >
                    {day}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2 rounded-xl bg-[linear-gradient(-55deg,rgb(231_215_245/0.6)_5%,rgb(255_233_233/0.6)_45%,rgb(242_242_242/0.6)_103%)] p-2">
            <IconMagicStars className="text-foreground-neutral-strong shrink-0" />
            <p className="text-body-medium-default">
              Perform your session today to keep your streak ongoing
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-title-small-strong">How you’re feeling</p>
          <p className="text-body-large-default text-foreground-neutral-faded">
            Self-reported after each session
          </p>
        </div>
        <div className="bg-background-neutral-default flex flex-col gap-4 rounded-2xl px-4 py-4 shadow-[0_6px_17px_rgb(13_13_13/0.07)]">
          <div className="flex items-center gap-2">
            <p className="text-body-large-strong flex-1">Pain</p>
            <span className="text-body-medium-subtle rounded-full bg-green-400 px-2">
              ↓ 6 since session 1
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <p className="text-display-small-strong font-medium">2</p>
            <p className="text-title-small-strong text-foreground-neutral-faded font-normal">
              of 10
            </p>
          </div>
          <div className="relative flex h-45 flex-col justify-between">
            {[10, 8, 6, 4, 2, 0].map((value) => (
              <div key={value} className="flex items-center">
                <span className="text-body-medium-default text-foreground-neutral-faded w-6">
                  {value || ''}
                </span>
                <span className="bg-border-neutral-default h-px flex-1" />
              </div>
            ))}
            <svg
              viewBox="0 0 287 163"
              preserveAspectRatio="none"
              fill="none"
              className="absolute inset-[9px_0_10px_24px] text-blue-500"
            >
              <path
                d="M21 33C34.7 33 48.3 33 62 33C75.7 33 89.3 65.5 103 65.5H144C157.7 65.5 171.3 97.9 185 97.9H226C239.7 97.9 253.3 119.5 267 130.3V163H21Z"
                className="fill-blue-100"
              />
              <path
                d="M21 33C34.7 33 48.3 33 62 33C75.7 33 89.3 65.5 103 65.5H144C157.7 65.5 171.3 97.9 185 97.9H226C239.7 97.9 253.3 119.5 267 130.3"
                stroke="currentColor"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <div className="text-body-medium-default text-foreground-neutral-faded flex pl-6 text-center">
            {['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'].map((session) => (
              <span
                key={session}
                className={cn(
                  'flex-1',
                  session === 'S7' &&
                    'text-body-medium-strong text-foreground-neutral-default',
                )}
              >
                {session}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatPreview() {
  return (
    <>
      <div className="flex items-center gap-3">
        <img
          src={natalie.src}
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
