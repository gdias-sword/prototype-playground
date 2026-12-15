import {
  AREAS,
  REASONS,
  STRUGGLES,
  WANT_BACK,
  WHEN_PAIN,
  WHEN_SURGERY,
} from '@/app/francisca/thrive-enrollment/content';
import type { LucideIcon } from 'lucide-react';
import type { StoryPart } from './parts';

// Every answer that changes the results screen, with the options enrollment
// offers, so the controls can reach any screen a member could see.
export const OPTIONS = {
  reason: Object.values(REASONS).map(({ short }) => short),
  area: AREAS.map(({ label }) => label),
  goal: Object.values(WANT_BACK).map(({ label }) => label),
  // Surgery has its own time ranges, so this picks a position in either list.
  started: ['Most recent', 'Recent', 'A while ago', 'Longest ago'],
  first: ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5'],
  second: ['None', 'Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5'],
};

export interface Answers {
  reason: string;
  area: string;
  goal: string;
  started: string;
  hasPain: boolean;
  pain: number;
  first: string;
  firstScore: number;
  second: string;
  secondScore: number;
}

export const DEFAULTS: Answers = {
  reason: REASONS.chronic.short,
  area: 'Back',
  goal: WANT_BACK.hiking.label,
  started: 'A while ago',
  hasPain: true,
  pain: 7,
  first: 'Option 1',
  firstScore: 6,
  second: 'Option 2',
  secondScore: 3,
};

function lower(text: string) {
  return text[0].toLowerCase() + text.slice(1);
}

function upper(text: string) {
  return text[0].toUpperCase() + text.slice(1);
}

function activityAt(area: string, option: string) {
  return STRUGGLES[area][OPTIONS.first.indexOf(option)];
}

function painWord(score: number) {
  if (score === 0) return 'No pain';
  if (score <= 3) return 'Mild';
  if (score <= 6) return 'Moderate';
  return 'Severe';
}

function botherWord(score: number) {
  if (score === 0) return 'Not at all';
  if (score <= 3) return 'A little';
  if (score <= 6) return 'Quite a bit';
  return 'Severely';
}

/** Turns the answers into everything the results screen shows. */
export function resultsFor(answers: Answers) {
  const reason = Object.keys(REASONS).find(
    (id) => REASONS[id].short === answers.reason,
  )!;
  const area = AREAS.find(({ label }) => label === answers.area)!;
  // Enrollment also asks which part of the back; this screen assumes the lower.
  const areaName = area.id === 'back' ? 'lower back' : area.name;
  const goal = Object.values(WANT_BACK).find(
    ({ label }) => label === answers.goal,
  )!;

  // Only members here to get stronger are asked whether they have pain at all.
  const pain =
    reason === 'stronger' && !answers.hasPain ? undefined : answers.pain;

  const struggles = [
    { option: answers.first, score: answers.firstScore },
    ...(answers.second === 'None' || answers.second === answers.first
      ? []
      : [{ option: answers.second, score: answers.secondScore }]),
  ]
    .map(({ option, score }) => {
      const { label, icon } = activityAt(area.id, option);
      return { label, icon, score, word: botherWord(score) };
    })
    .sort((a, b) => b.score - a.score);

  const started =
    pain === undefined
      ? undefined
      : (reason === 'surgery' ? WHEN_SURGERY : WHEN_PAIN)[
          OPTIONS.started.indexOf(answers.started)
        ];

  return {
    condition: {
      area: upper(areaName),
      photo: area.image,
      when: started?.id,
      started: started && lower(started.label),
      isSurgery: reason === 'surgery',
      pain,
      painWord: painWord(answers.pain),
      struggles,
    },
    story: story(reason, areaName, started?.label, pain, struggles),
    take: {
      headline: opening(reason, areaName),
      first: start(reason, lower(struggles[0].label), pain),
      then: `we’ll build the strength you need to ${goal.plan}.`,
    },
  };
}

/** Their answers read back as sentences, with the facts marked. */
function story(
  reason: string,
  area: string,
  started: string | undefined,
  pain: number | undefined,
  struggles: { label: string; icon?: LucideIcon; score: number }[],
): StoryPart[][] {
  const time: StoryPart = { text: started ? lower(started) : '', fact: 'time' };
  const sentences: StoryPart[][] = [];

  if (pain === undefined)
    sentences.push([
      { text: 'You want to build strength in your' },
      { text: `${area},`, fact: 'area' },
      { text: 'and you’re not in pain.' },
    ]);
  else if (reason === 'surgery')
    sentences.push([
      { text: 'You had surgery on your' },
      { text: area, fact: 'area' },
      { ...time, text: `${time.text}.` },
    ]);
  else
    sentences.push([
      { text: 'Your' },
      { text: area, fact: 'area' },
      { text: 'started hurting' },
      { ...time, text: `${time.text}.` },
    ]);

  if (pain === 0)
    sentences.push([
      { text: 'Right now you have' },
      { text: 'no pain.', fact: 'pain' },
    ]);
  else if (pain !== undefined)
    sentences.push([
      { text: 'Right now the pain is' },
      {
        text: `${lower(painWord(pain))}, ${pain}\u00a0out\u00a0of\u00a010.`,
        fact: 'pain',
      },
    ]);

  const [hardest, next] = struggles.filter(({ score }) => score > 0);
  if (hardest)
    sentences.push([
      { text: 'What bothers you most is' },
      {
        text: `${lower(hardest.label)}${next ? ',' : '.'}`,
        fact: 'activity',
        icon: hardest.icon,
      },
      ...(next
        ? ([
            {
              text: next.score === hardest.score ? 'along with' : 'and then',
            },
            {
              text: `${lower(next.label)}.`,
              fact: 'activity',
              icon: next.icon,
            },
          ] as StoryPart[])
        : []),
    ]);
  return sentences;
}

// "Our take" copy to be reviewed by clinical.
function opening(reason: string, area: string) {
  if (reason === 'surgery')
    return `Recovering from ${area} surgery takes time, and the right exercise is one of the best ways to get your strength back.`;
  if (reason === 'injury')
    return `${upper(area)} injuries like yours usually heal well with the right exercise.`;
  if (reason === 'stronger')
    return `The right exercise builds strength in your ${area}.`;
  return `${upper(area)} pain like yours usually responds well to the right exercise.`;
}

function start(reason: string, hardest: string, pain?: number) {
  if (pain === undefined)
    return `We’ll start at a level that feels comfortable, with movements that make ${hardest} easier.`;
  if (reason === 'surgery' && pain < 7)
    return `We’ll start gently, following your surgeon’s guidance, with movements that make ${hardest} easier.`;
  if (pain >= 7)
    return `Because your pain is high right now, we’ll start gently, with movements that make ${hardest} easier.`;
  if (pain >= 4)
    return `We’ll start with gentle mobility to make ${hardest} easier.`;
  if (pain === 0)
    return 'Since you’re not in pain right now, we can focus on strength early.';
  return 'Since your pain is mild, we can focus on strength early, to help keep it from coming back.';
}
