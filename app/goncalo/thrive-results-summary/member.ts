import {
  AREAS,
  REASONS,
  STRUGGLES,
  WANT_BACK,
  WHEN_PAIN,
  WHEN_SURGERY,
} from '@/app/francisca/thrive-enrollment/content';
import { HikingBoot } from './hiking-boot';

// Every answer that changes the results screen, with the options enrollment
// offers, so the controls can reach any screen a member could see.
const WRITTEN_GOALS: Record<string, string> = {
  'Something else (short)': 'Dancing again',
  'Something else (long)':
    'Getting through a whole afternoon with my grandchildren without having to stop and sit down',
};

export const OPTIONS = {
  reason: Object.values(REASONS).map(({ short }) => short),
  area: AREAS.map(({ label }) => label),
  goal: [
    ...Object.entries(WANT_BACK)
      .filter(([id]) => id !== 'other')
      .map(([, { label }]) => label),
    ...Object.keys(WRITTEN_GOALS),
  ],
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
  const written = WRITTEN_GOALS[answers.goal];
  const goalId = written
    ? 'other'
    : Object.keys(WANT_BACK).find(
        (id) => WANT_BACK[id].label === answers.goal,
      )!;
  const goal = WANT_BACK[goalId];

  // Only members here to get stronger are asked whether they have pain at all.
  const pain =
    reason === 'stronger' && !answers.hasPain ? undefined : answers.pain;

  const struggles = [
    { option: answers.first, score: answers.firstScore },
    ...(answers.second === 'None' || answers.second === answers.first
      ? []
      : [{ option: answers.second, score: answers.secondScore }]),
  ]
    .map(({ option, score }) => ({
      label: activityAt(area.id, option).label,
      score,
      word: botherWord(score),
    }))
    .sort((a, b) => b.score - a.score);

  return {
    condition: {
      area: upper(areaName),
      photo: area.image,
      when:
        pain === undefined
          ? undefined
          : (reason === 'surgery' ? WHEN_SURGERY : WHEN_PAIN)[
              OPTIONS.started.indexOf(answers.started)
            ].id,
      isSurgery: reason === 'surgery',
      pain,
      painWord: painWord(answers.pain),
      struggles,
    },
    goal: written ?? goal.headline,
    goalIcon: goalId === 'hiking' ? HikingBoot : goal.icon,
    take: [
      opening(reason, areaName),
      start(reason, lower(struggles[0].label), pain),
      `Then we’ll build the strength you need to ${goal.plan}.`,
    ].join(' '),
  };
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
