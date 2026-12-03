'use client';

import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import {
  Bell,
  CalendarPlus,
  Check,
  ChevronRight,
  Play,
  Shirt,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import assessmentMember from './assets/assessment-member.webp';
import ptIntro from './assets/pt-intro.webp';
import { LockedTab } from './locked-tabs';
import {
  member,
  StatusBar,
  TabBar,
  therapist,
  useDiscovery,
  type Tab,
} from './parts';
import { WaitingPreviews } from './variant-a';

const days = ['Today', 'Tomorrow', 'Sat 5 Dec', 'Sun 6 Dec', 'Mon 7 Dec'];
const hours = Array.from({ length: 12 }, (_, index) => String(index + 1));
const minutes = Array.from({ length: 12 }, (_, index) =>
  String(index * 5).padStart(2, '0'),
);
const periods = ['AM', 'PM'];

interface Reminder {
  day: string;
  hour: string;
  minute: string;
  period: string;
}

function formatDay(day: string) {
  return day === 'Today' || day === 'Tomorrow' ? day.toLowerCase() : day;
}

export function VariantF() {
  const { startAssessment, openIntro, hasWatchedIntro } = useDiscovery();
  const [tab, setTab] = useState<Tab>('home');
  const [reminder, setReminder] = useState<Reminder>({
    day: 'Tomorrow',
    hour: '9',
    minute: '00',
    period: 'AM',
  });
  const [isPicking, setIsPicking] = useState(false);
  const [prepared, setPrepared] = useState<string[]>([]);
  const time = `${reminder.hour}:${reminder.minute} ${reminder.period}`;

  function handleTogglePrep(id: string) {
    setPrepared((items) =>
      items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
    );
  }

  return (
    <div className="from-background-brand-faded/60 via-background-neutral-default to-background-neutral-faded flex h-full flex-col bg-linear-to-b">
      <StatusBar />
      {tab === 'home' ? (
        <main className="flex min-h-0 flex-1 flex-col gap-10 overflow-y-auto px-5 pt-4 pb-6">
          <section className="flex flex-col gap-4">
            <p className="text-title-large-strong">Hi, {member.name}!</p>
            <div className="relative isolate flex min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl p-5 text-white">
              <img
                src={assessmentMember.src}
                alt=""
                className="absolute inset-0 -z-1 size-full object-cover object-[50%_8%]"
              />
              <div className="absolute inset-0 -z-1 bg-linear-to-t from-black/85 via-black/30 to-black/10" />
              <button
                type="button"
                onClick={() => setIsPicking(true)}
                className="text-body-small-strong mb-auto flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-white/20 py-1 pr-2 pl-2.5 backdrop-blur"
              >
                <Bell className="size-3" strokeWidth={3} />
                Reminder · {reminder.day}, {time}
                <ChevronRight className="size-3" strokeWidth={3} />
              </button>
              <p className="text-title-medium-strong">
                Your movement check is set for {formatDay(reminder.day)}
              </p>
              <p className="text-body-medium-default opacity-90">
                We’ll nudge you at {time}. Have 3 minutes now? Get your kit
                sooner.
              </p>
              <div className="mt-4 flex gap-2">
                <Button
                  size="large"
                  onClick={startAssessment}
                  className="flex-1"
                >
                  Do it now
                </Button>
                <Button
                  size="large"
                  variant="ghost"
                  onClick={() => setIsPicking(true)}
                  className="bg-white/20 text-white backdrop-blur hover:bg-white/30"
                >
                  Change time
                </Button>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <div className="flex flex-col gap-0.5">
              <p className="text-title-small-strong">
                Get ready for {formatDay(reminder.day)}
              </p>
              <p className="text-body-medium-default text-foreground-neutral-faded">
                So it takes just 3 minutes when the time comes
              </p>
            </div>
            <div className="bg-background-neutral-default flex flex-col rounded-3xl p-2 shadow-[0_2px_12px_rgb(0_0_0/0.05)]">
              <button
                type="button"
                onClick={openIntro}
                className="flex cursor-pointer items-center gap-3 rounded-2xl p-2 text-left"
              >
                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-[#dfe7f3]">
                  <img
                    src={ptIntro.src}
                    alt=""
                    className="size-full object-cover"
                  />
                  <Play
                    className="absolute inset-0 m-auto size-4 text-white drop-shadow"
                    fill="currentColor"
                  />
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="text-body-medium-strong">
                    Watch what to expect
                  </span>
                  <span className="text-body-small-default text-foreground-neutral-faded">
                    {therapist.name} walks you through it · 2 min
                  </span>
                </span>
                <PrepCheck isDone={hasWatchedIntro} />
              </button>
              {[
                {
                  id: 'space',
                  icon: Smartphone,
                  title: 'Find a spot to prop your phone',
                  detail: 'About 2 meters of space in front of it',
                },
                {
                  id: 'clothes',
                  icon: Shirt,
                  title: 'Wear something comfy',
                  detail: 'So the camera can see how you move',
                },
                {
                  id: 'calendar',
                  icon: CalendarPlus,
                  title: 'Add it to your calendar',
                  detail: `${reminder.day}, ${time}`,
                },
              ].map(({ id, icon: Icon, title, detail }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleTogglePrep(id)}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl p-2 text-left"
                >
                  <span className="bg-background-neutral-subtle text-foreground-neutral-faded flex size-12 shrink-0 items-center justify-center rounded-xl">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className="text-body-medium-strong">{title}</span>
                    <span className="text-body-small-default text-foreground-neutral-faded">
                      {detail}
                    </span>
                  </span>
                  <PrepCheck isDone={prepared.includes(id)} />
                </button>
              ))}
            </div>
          </section>

          <WaitingPreviews />
        </main>
      ) : (
        <LockedTab
          tab={tab}
          note={
            <button
              type="button"
              onClick={() => setIsPicking(true)}
              className="text-body-medium-strong text-foreground-neutral-subtle flex h-10 cursor-pointer items-center justify-center gap-1.5"
            >
              <Bell className="size-3.5" /> Reminder set · {reminder.day},{' '}
              {time}
            </button>
          }
        />
      )}
      <TabBar active={tab} onSelect={setTab} />

      <AnimatePresence>
        {isPicking && (
          <ReminderSheet
            reminder={reminder}
            onClose={() => setIsPicking(false)}
            onSave={(value) => {
              setReminder(value);
              setIsPicking(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function PrepCheck({ isDone }: { isDone: boolean }) {
  return (
    <span
      className={cn(
        'flex size-6 shrink-0 items-center justify-center rounded-full transition-colors',
        isDone
          ? 'bg-background-brand-default text-foreground-neutral-inverse'
          : 'border-border-neutral-default border',
      )}
    >
      {isDone && <Check className="size-3.5" strokeWidth={3} />}
    </span>
  );
}

function ReminderSheet({
  reminder,
  onClose,
  onSave,
}: {
  reminder: Reminder;
  onClose: () => void;
  onSave: (reminder: Reminder) => void;
}) {
  const [draft, setDraft] = useState(reminder);

  return (
    <>
      <motion.button
        type="button"
        aria-label="Close"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 z-30 cursor-pointer bg-black/40"
      />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="bg-background-neutral-default absolute inset-x-0 bottom-0 z-40 flex flex-col gap-6 rounded-t-[28px] px-5 pt-3 pb-10"
      >
        <span className="bg-background-neutral-strong mx-auto h-1 w-9 rounded-full" />
        <div className="flex flex-col gap-1">
          <p className="text-title-large-strong">When should we remind you?</p>
          <p className="text-body-large-default text-foreground-neutral-faded">
            It only takes 3 minutes. Pick a day and time that suit you.
          </p>
        </div>
        <div className="relative flex">
          <span className="bg-background-neutral-subtle absolute inset-x-0 top-[72px] h-9 rounded-xl" />
          <Wheel
            items={days}
            value={draft.day}
            onChange={(day) => setDraft((current) => ({ ...current, day }))}
            className="flex-[2.2] text-right"
          />
          <Wheel
            items={hours}
            value={draft.hour}
            onChange={(hour) => setDraft((current) => ({ ...current, hour }))}
            className="flex-1 text-center"
          />
          <Wheel
            items={minutes}
            value={draft.minute}
            onChange={(minute) =>
              setDraft((current) => ({ ...current, minute }))
            }
            className="flex-1 text-center"
          />
          <Wheel
            items={periods}
            value={draft.period}
            onChange={(period) =>
              setDraft((current) => ({ ...current, period }))
            }
            className="flex-1 text-center"
          />
        </div>
        <Button size="large" onClick={() => onSave(draft)} className="w-full">
          Set reminder
        </Button>
      </motion.div>
    </>
  );
}

const rowHeight = 36;

function Wheel({
  items,
  value,
  onChange,
  className,
}: {
  items: string[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const initial = useRef(items.indexOf(value));

  useEffect(() => {
    ref.current!.scrollTop = initial.current * rowHeight;
  }, []);

  return (
    <div
      ref={ref}
      onScroll={(event) => {
        const item =
          items[
            Math.min(
              Math.max(
                Math.round(event.currentTarget.scrollTop / rowHeight),
                0,
              ),
              items.length - 1,
            )
          ];
        if (item !== value) onChange(item);
      }}
      className={cn(
        'relative h-[180px] snap-y snap-mandatory [scrollbar-width:none] overflow-y-auto mask-[linear-gradient(to_bottom,transparent,black_35%,black_65%,transparent)] px-3 py-[72px]',
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item}
          className={cn(
            'justify-[inherit] flex h-9 snap-center items-center text-[20px] leading-none tabular-nums transition-colors',
            item === value
              ? 'text-foreground-neutral-default font-semibold'
              : 'text-foreground-neutral-faded/60',
          )}
        >
          <span className="w-full">{item}</span>
        </div>
      ))}
    </div>
  );
}
