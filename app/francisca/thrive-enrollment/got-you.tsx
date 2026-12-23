'use client';

import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import {
  CLEARANCE_SUPPORT,
  HEALTH_MENTION,
  LIMITATION_SUPPORT,
  MOVEMENT_SWAPS,
} from './adaptations';
import { movementOptions } from './content';

interface Adaptation {
  label: string;
  response: string;
  /** Crossed out: this movement is left out of the first sessions. */
  isLeftOut?: boolean;
}

interface HealthAnswers {
  area: string;
  areaName: string;
  movements: string[];
  limitations: string[];
  /** Only the flags that apply to this member. */
  flags: string[];
  /** What they typed under "Something else" and for their condition. */
  written: { movement: string; condition: string; health: string };
}

const MAX_SWAPS = 3;

const quote = (text: string) => `“${text.trim()}”`;
const sentence = (text: string) => text[0].toUpperCase() + text.slice(1);

function movementAdaptations({ area, movements, written }: HealthAnswers) {
  const swaps = movementOptions(area)
    .filter(({ id }) => movements.includes(id) && MOVEMENT_SWAPS[area][id])
    .map(({ id, label }) => ({
      id,
      ...MOVEMENT_SWAPS[area][id],
      // Examples in brackets help when choosing, not when reading back.
      label: label.replace(/ \(.*\)/, ''),
    }));
  const isCapped = swaps.length > MAX_SWAPS;
  const shown = isCapped ? swaps.slice(0, MAX_SWAPS - 1) : swaps;
  const rest = swaps.slice(shown.length);
  const items: Adaptation[] = shown.map(({ label, instead }) => ({
    label,
    response: instead,
    isLeftOut: true,
  }));
  if (rest.length)
    items.push({
      label: rest.map(({ label }) => label).join(', '),
      response: 'Also left out for now',
      isLeftOut: true,
    });
  if (movements.includes('other'))
    items.push({
      label: written.movement.trim() ? quote(written.movement) : 'Something else',
      response: 'Your physical therapist will read this and plan around it',
    });
  return { swaps, items };
}

function limitationAdaptations(limitations: string[]): Adaptation[] {
  return limitations.flatMap((id) => LIMITATION_SUPPORT[id] ?? []);
}

/** The first sessions, changed around movements and limitations. */
export function sessionChanges(answers: HealthAnswers) {
  const { swaps, items } = movementAdaptations(answers);
  const limits = answers.limitations.filter((id) => LIMITATION_SUPPORT[id]);
  let title = 'Your first sessions will fit the way you move';
  if (swaps.length > 2)
    title = `Your first sessions leave out the ${swaps.length} movements you avoid`;
  else if (swaps.length)
    title = `Your first sessions won’t ask you to ${swaps.map(({ avoid }) => avoid).join(' or ')}`;
  else if (!items.length && limits.length === 1)
    title = LIMITATION_SUPPORT[limits[0]].title;
  return {
    title,
    description: swaps.length
      ? `We’ll start with what your ${answers.areaName} can do today. Your physical therapist will decide with you when to bring these movements back.`
      : 'We’ll start with what you can do today, and your physical therapist will adjust as you go.',
    items: [...items, ...limitationAdaptations(limits)],
  };
}

/** What we do with answers that need a doctor’s clearance. */
export function careChanges(answers: HealthAnswers) {
  const { flags, limitations, written } = answers;
  const ids = [...flags, ...limitations].filter((id) => CLEARANCE_SUPPORT[id]);
  const hasOther = flags.includes('other');
  const { swaps, items } = movementAdaptations(answers);
  return {
    title:
      (ids.length === 1 && !hasOther && CLEARANCE_SUPPORT[ids[0]].title) ||
      'Thanks for telling us about your health',
    items: [
      ...ids.map((id) => ({
        ...CLEARANCE_SUPPORT[id],
        ...(id === 'condition' &&
          written.condition.trim() && {
            label: sentence(written.condition.trim()),
          }),
      })),
      ...(hasOther
        ? [
            {
              label: written.health.trim()
                ? quote(written.health)
                : 'Something else about your health',
              response: 'Your physical therapist will read this before planning',
            },
          ]
        : []),
      // The movements in one line: the health answers lead on this screen.
      ...(swaps.length
        ? [
            {
              label: swaps.map(({ label }) => label).join(', '),
              response: 'Left out of your first sessions',
              isLeftOut: true,
            },
          ]
        : []),
      ...items.filter(({ isLeftOut }) => !isLeftOut),
      ...limitationAdaptations(limitations),
    ] as Adaptation[],
  };
}

export function AdaptationList({
  heading,
  items,
}: {
  heading: string;
  items: Adaptation[];
}) {
  return (
    <section className="bg-background-neutral-default border-border-neutral-subtle flex flex-col rounded-3xl border px-5 py-2 lg:px-6">
      <h2 className="text-body-medium-strong border-border-neutral-subtle border-b py-4">
        {heading}
      </h2>
      <ul className="divide-border-neutral-subtle flex flex-col divide-y">
        {items.map((item, index) => {
          const delay = 0.6 + index * 0.3;
          return (
            <li key={item.label} className="flex flex-col gap-1 py-5">
              <span className="text-body-medium-default text-foreground-neutral-faded">
                {item.isLeftOut && <span className="sr-only">Left out: </span>}
                {/* An inline background, so the line also crosses text that wraps. */}
                <motion.span
                  className={cn(
                    item.isLeftOut &&
                      'bg-[linear-gradient(currentColor,currentColor)] bg-[position:0_55%] bg-no-repeat',
                  )}
                  initial={{ backgroundSize: '0% 1px' }}
                  animate={{ backgroundSize: '100% 1px' }}
                  transition={{ delay, duration: 0.4, ease: 'easeOut' }}
                >
                  {item.label}
                </motion.span>
              </span>
              <motion.span
                className="text-title-medium-strong font-serif font-normal"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: delay + 0.2, duration: 0.4, ease: 'easeOut' }}
              >
                {item.response}
              </motion.span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The same answers, unformatted, for each direction to lay out its own way. */
export function readAnswers(answers: HealthAnswers) {
  return {
    areaName: answers.areaName,
    swaps: movementAdaptations(answers).swaps,
    wrote: answers.movements.includes('other')
      ? answers.written.movement.trim()
      : '',
    supports: answers.limitations.flatMap(
      (id) => LIMITATION_SUPPORT[id] ?? [],
    ),
  };
}

export type ReadAnswers = ReturnType<typeof readAnswers>;

const list = new Intl.ListFormat('en-US', { type: 'conjunction' });
const lowerFirst = (text: string) => text[0].toLowerCase() + text.slice(1);

/** What they told us and nothing more: there is no plan yet to describe. */
export function hearAnswers(answers: HealthAnswers) {
  const { swaps, supports, wrote } = readAnswers(answers);
  const { flags, limitations, written } = answers;
  const mentions = [...flags, ...limitations].flatMap(
    (id) => HEALTH_MENTION[id] ?? [],
  );
  const quotes = [
    wrote,
    flags.includes('other') ? written.health.trim() : '',
  ].filter(Boolean);
  const sentences = [
    mentions.length > 0 && `You told us about ${list.format(mentions)}.`,
    swaps.length > 0 &&
      `You ${mentions.length ? 'also ' : ''}told us that ${list.format(swaps.map(({ label }) => lowerFirst(label)))} ${swaps.length > 1 ? 'are' : 'is'} hard for you right now.`,
    supports.length > 0 &&
      `You ${list.format(supports.map(({ said }) => said))}.`,
    quotes.length > 0 && `You also wrote ${list.format(quotes.map(quote))}.`,
  ];
  return {
    area: answers.area,
    movements: answers.movements,
    limitations,
    summary: sentences.filter(Boolean).join(' '),
    // Health conditions stay in the text: they don't belong on a photo.
    tags: [
      ...swaps.map(({ label }) => label),
      ...supports.map(({ short }) => short),
      ...(wrote ? [quote(wrote)] : []),
    ],
  };
}

export type HeardAnswers = ReturnType<typeof hearAnswers>;
