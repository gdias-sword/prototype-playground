'use client';

import natalieAceves from '@/design/assets/specialists/natalie-aceves.webp';
import { Button } from '@/design/components/button';
import { IconCheck } from '@/design/icons/check';
import { cn } from '@/design/utils';
import { StatusBar } from '@/app/goncalo/discovery-home/parts';
import { Lock, X } from 'lucide-react';
import { motion } from 'motion/react';
import { IconPinMap, IconTimer } from './icons';
import type { ReactNode } from 'react';
import kitBox from './assets/kit-box.webp';
import onboardingGlow from './assets/onboarding-glow.webp';
import orbFx from './assets/orb-fx.svg';
import orb from './assets/orb.svg';
import readyMember from './assets/ready-member.webp';
import waves from './assets/waves.svg';

const ease = [0.22, 1, 0.36, 1] as const;

const gradientText =
  'bg-linear-[163deg] from-[#ff7e7e] via-[#be95e5] to-[#4a89e8] bg-clip-text text-transparent';

function OnboardingScreen({
  media,
  title,
  body,
  actions,
  header,
}: {
  media: ReactNode;
  title: ReactNode;
  body: string;
  actions: ReactNode;
  header?: ReactNode;
}) {
  return (
    <div className="relative isolate flex h-full flex-col">
      <img
        src={onboardingGlow.src}
        alt=""
        className="pointer-events-none absolute inset-0 -z-1 size-full object-cover"
      />
      <StatusBar />
      <div className="flex h-10 shrink-0 items-center justify-end pr-2">
        {header}
      </div>
      <div className="relative h-[372px] shrink-0">{media}</div>
      <div className="flex flex-col gap-4 px-4 pt-10 text-center">
        <h1 className="text-foreground-neutral-default text-[24px] leading-[30px] font-semibold text-balance">
          {title}
        </h1>
        <p className="text-body-large-default text-foreground-neutral-strong leading-[22px] font-medium">
          {body}
        </p>
      </div>
      <div className="mt-auto flex flex-col items-center gap-4 px-4 pt-8 pb-[34px]">
        {actions}
      </div>
    </div>
  );
}

function PaginationDots() {
  return (
    <div className="flex items-center gap-2" aria-hidden>
      <span className="size-2 rounded-full bg-[#c2c2c2]" />
      <span className="size-2 rounded-full bg-[#c2c2c2]" />
      <span className="size-2.5 rounded-full bg-[#2e2e2e]" />
    </div>
  );
}

function KitMedia({ isUnlocked }: { isUnlocked: boolean }) {
  return (
    <>
      <img
        src={waves.src}
        alt=""
        className="pointer-events-none absolute -top-[50px] left-1/2 size-[384px] max-w-none -translate-x-1/2"
      />
      <div className="absolute top-2.5 left-1/2 h-[241px] w-[330px] -translate-x-1/2">
        <img src={kitBox.src} alt="" className="size-full object-contain" />
        <div className="absolute top-1/2 left-1/2 -translate-1/2">
          {isUnlocked ? (
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: 'spring',
                duration: 0.6,
                bounce: 0.45,
                delay: 0.35,
              }}
              className="bg-background-brand-default flex rounded-full p-4 text-white drop-shadow-[0_6px_9px_rgb(13_13_13/0.25)]"
            >
              <IconCheck className="size-8" />
            </motion.span>
          ) : (
            <span className="flex rounded-full bg-linear-to-b from-white to-[#f2f2f2] p-4 text-[#8c8c8c] drop-shadow-[0_6px_9px_rgb(13_13_13/0.25)]">
              <Lock className="size-8" strokeWidth={1.5} />
            </span>
          )}
        </div>
      </div>
      <div className="absolute top-[268px] left-1/2 flex -translate-x-1/2 items-center">
        <span className="relative -mr-[7px] size-12">
          <img
            src={orbFx.src}
            alt=""
            className="absolute top-[-3px] left-[-15px] size-[78px] max-w-none"
          />
          <img
            src={orb.src}
            alt=""
            className="absolute top-0 left-[-0.3px] h-12 w-[49.6px] max-w-none"
          />
        </span>
        <span className="relative size-12 overflow-hidden rounded-full border-2 border-[#fafafa] bg-linear-to-b from-[#e0ecfd] to-white shadow-[2.4px_4.8px_7.2px_rgb(0_0_0/0.05)]">
          <img
            src={natalieAceves.src}
            alt=""
            className="size-full object-cover object-top"
          />
        </span>
      </div>
    </>
  );
}

export function WelcomeKitScreen({ onStart }: { onStart: () => void }) {
  return (
    <OnboardingScreen
      media={<KitMedia isUnlocked={false} />}
      title={
        <>
          Show us how you’re moving to{' '}
          <span className={gradientText}>unlock your free welcome kit</span>
        </>
      }
      body="3 simple movements to help your Physical Therapist tailor the program to you."
      actions={
        <>
          <PaginationDots />
          <Button size="large" onClick={onStart} className="w-full">
            Start now
          </Button>
        </>
      }
    />
  );
}

export function KitUnlockedScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <OnboardingScreen
      media={<KitMedia isUnlocked />}
      title={
        <>
          You unlocked your{' '}
          <span className={gradientText}>free welcome kit</span>
        </>
      }
      body="It ships in the next few days, with everything you need for your sessions."
      actions={
        <Button size="large" onClick={onContinue} className="w-full">
          Continue
        </Button>
      }
    />
  );
}

function Tag({
  icon,
  label,
  className,
}: {
  icon: ReactNode;
  label: string;
  className: string;
}) {
  return (
    <span
      className={cn(
        'text-body-large-strong text-foreground-neutral-default absolute flex items-center gap-1 rounded-2xl border border-white bg-linear-135 from-white/80 from-30% to-white/65 to-70% px-2 py-1 leading-[22px] whitespace-nowrap shadow-[0_2px_8px_rgb(13_13_13/0.1)]',
        className,
      )}
    >
      <span className="text-foreground-brand-default">{icon}</span>
      {label}
    </span>
  );
}

export function ReadyScreen({
  exit,
  onReady,
  onExit,
}: {
  exit: 'none' | 'close' | 'later';
  onReady: () => void;
  onExit: () => void;
}) {
  return (
    <OnboardingScreen
      header={
        exit === 'close' && (
          <button
            type="button"
            aria-label="Close"
            onClick={onExit}
            className="text-foreground-neutral-default flex size-10 cursor-pointer items-center justify-center rounded-full"
          >
            <X className="size-6" strokeWidth={1.5} />
          </button>
        )
      }
      media={
        <>
          <motion.img
            src={readyMember.src}
            alt=""
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease }}
            className="absolute top-2 left-1/2 h-[284px] w-[220px] -translate-x-1/2 object-cover"
          />
          <Tag
            icon={<IconTimer />}
            label="3 min"
            className="top-[42px] left-[44px]"
          />
          <Tag
            icon={<IconTimer />}
            label="No equipment"
            className="top-[144px] left-[203px]"
          />
          <Tag
            icon={<IconPinMap />}
            label="Do it anywhere"
            className="top-[209px] left-6"
          />
        </>
      }
      title="Ready when you are"
      body="Follow a few simple movements in the video. Notice how each one feels, and we’ll ask you about it at the end."
      actions={
        <>
          <Button size="large" onClick={onReady} className="w-full">
            I’m ready
          </Button>
          {exit === 'later' && (
            <Button
              size="large"
              variant="link"
              onClick={onExit}
              className="w-full"
            >
              I can’t right now
            </Button>
          )}
        </>
      }
    />
  );
}
