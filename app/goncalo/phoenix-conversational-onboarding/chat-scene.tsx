'use client';

import { Mic, Plus, Settings } from 'lucide-react';
import { useEffect, useRef } from 'react';
import sessionCard from './assets/session-card.webp';
import { HomeIndicatorSpace } from './device-frame';
import { PairSlot } from './care-team-scenes';
import { LaurenPortrait } from './lauren-portrait';
import { PhoenixOrb } from './phoenix-orb';
import {
  CARE_TEAM_CHAT,
  PT,
  currentArea,
  type Answers,
  type CareTeamMessage,
  type DoorId,
  type StackTurn,
  chatIntro,
  enrollmentChatHistory,
} from './script';

function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

function messagesFor(
  door: DoorId,
  answers: Answers,
  afterReward: boolean,
): CareTeamMessage[] {
  if (afterReward) return CARE_TEAM_CHAT;

  return chatIntro(door, answers).map((message) => ({
    from: message.from,
    text: message.text,
    time: '8:34 AM',
  }));
}

function SenderMark({ from }: { from: CareTeamMessage['from'] }) {
  if (from === 'Lauren') {
    return (
      <div className="size-6 shrink-0 overflow-hidden rounded-full">
        <LaurenPortrait decorative />
      </div>
    );
  }

  return (
    <div className="size-6 shrink-0">
      <PhoenixOrb mood="breath" className="size-full" />
    </div>
  );
}

function CareBubble({
  message,
  animate = false,
  area = 'Shoulder',
}: {
  message: CareTeamMessage;
  animate?: boolean;
  area?: string;
}) {
  if (message.from === 'member') {
    return (
      <div className="flex justify-end">
        <div className="bg-background-brand-faded text-foreground-neutral-strong max-w-[78%] rounded-2xl px-3.5 py-2">
          <p className="text-body-large-default">{message.text}</p>
          <p className="text-body-small-default text-foreground-neutral-faded mt-1 text-right">
            {message.time} ✓
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        animate
          ? 'chat-intro-enter flex items-end gap-2'
          : 'flex items-end gap-2'
      }
    >
      <SenderMark from={message.from} />
      <div className="bg-background-neutral-default text-foreground-neutral-strong shadow-medium max-w-[82%] rounded-2xl px-3.5 py-2.5">
        <p className="text-body-medium-strong">{message.from}</p>
        <p className="text-body-large-default mt-0.5">{message.text}</p>
        {message.card ? (
          <div className="relative mt-2 h-33 overflow-hidden rounded-xl">
            <img
              alt=""
              src={assetSrc(sessionCard)}
              className="size-full object-cover"
            />
            <div className="from-background-overlay-default/70 via-background-overlay-default/10 absolute inset-0 bg-gradient-to-t to-transparent" />
            <div className="text-body-small-default text-foreground-neutral-inverse absolute inset-x-3 top-2 flex items-center justify-between">
              <span>{area}</span>
              <span>Day 1</span>
            </div>
            <p className="text-body-large-subtle text-foreground-neutral-inverse absolute inset-x-3 bottom-2">
              Your discovery score →
            </p>
          </div>
        ) : null}
        <p className="text-body-small-default text-foreground-neutral-faded mt-1 text-right">
          {message.time}
        </p>
      </div>
    </div>
  );
}

export function ChatScene({
  door,
  answers,
  history,
  avatarSlot = false,
  visibleCount,
  afterReward = false,
  sharedPair = false,
}: {
  door: DoorId;
  answers: Answers;
  history: StackTurn[];
  avatarSlot?: boolean;
  visibleCount: number;
  afterReward?: boolean;
  sharedPair?: boolean;
}) {
  const messages = messagesFor(door, answers, afterReward);
  const shown = messages.slice(0, visibleCount);
  const settled = afterReward ? enrollmentChatHistory(answers) : [];
  const area = currentArea(answers);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [shown.length]);

  return (
    <div className="bg-background-neutral-subtle flex h-full flex-col">
      <div className="flex h-26 items-end justify-between px-4 pb-3">
        <div className="flex min-w-0 items-center gap-3">
          {sharedPair ? (
            <PairSlot pose="header" size={32} />
          ) : (
            <div className="flex items-center">
              <div className="relative z-10 size-8">
                {avatarSlot ? null : (
                  <PhoenixOrb mood="breath" className="size-full" />
                )}
              </div>
              <div className="ring-background-neutral-subtle relative -ml-2 size-8 overflow-hidden rounded-full ring-2">
                <LaurenPortrait decorative />
              </div>
            </div>
          )}
          <div className="min-w-0">
            <p className="text-body-large-strong text-foreground-neutral-strong">
              Your Care Team
            </p>
            <p className="text-body-medium-default text-foreground-neutral-faded">
              {PT}, Phoenix, You
            </p>
          </div>
        </div>
        <Settings
          className="text-foreground-neutral-faded size-5"
          aria-hidden
        />
      </div>
      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto px-4 pb-2"
      >
        <p className="text-body-medium-default text-foreground-neutral-faded text-center">
          — Today —
        </p>
        {afterReward
          ? settled.map((message, index) => (
              <CareBubble
                key={`enrollment-${message.from}-${index}`}
                message={message}
                area={area}
              />
            ))
          : history
              .filter((turn) => turn.role === 'member')
              .slice(-2)
              .map((turn) => (
                <CareBubble
                  key={turn.id}
                  message={{
                    from: 'member',
                    text: turn.text,
                    time: '8:34 AM',
                  }}
                  area={area}
                />
              ))}
        {shown.map((message, index) => (
          <CareBubble
            key={`${message.from}-${index}`}
            message={message}
            animate={afterReward}
            area={area}
          />
        ))}
      </div>
      <div className="px-3 pt-2 pb-1">
        <div className="bg-background-neutral-default shadow-medium flex h-12 items-center gap-2 rounded-full px-3">
          <Plus className="text-foreground-neutral-strong size-5" aria-hidden />
          <span className="text-body-large-default text-foreground-neutral-faded flex-1">
            Talk with Phoenix
          </span>
          <Mic className="text-foreground-neutral-strong size-5" aria-hidden />
          <span className="bg-background-neutral-subtle text-foreground-neutral-strong flex size-8 items-center justify-center rounded-full">
            ↑
          </span>
        </div>
      </div>
      <HomeIndicatorSpace />
    </div>
  );
}
