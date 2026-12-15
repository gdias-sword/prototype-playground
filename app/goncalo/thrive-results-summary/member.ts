import {
  AREAS,
  REASONS,
  STRUGGLES,
  WANT_BACK,
  WHEN_PAIN,
  WHEN_SURGERY,
} from '@/app/francisca/thrive-enrollment/content';
import { bandOf, levelOf } from './levels';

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
  activityLevel: ['Not', 'Lightly', 'Very'],
  // Surgery has its own time ranges, so this picks a position in either list.
  started: ['Most recent', 'Recent', 'A while ago', 'Longest ago'],
  first: ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5'],
  second: ['None', 'Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5'],
};

export interface Answers {
  reason: string;
  area: string;
  goal: string;
  activityLevel: string;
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
  activityLevel: 'Lightly',
  started: 'A while ago',
  hasPain: true,
  pain: 4,
  first: 'Option 1',
  firstScore: 6,
  second: 'Option 4',
  secondScore: 3,
};

function lower(text: string) {
  return text[0].toLowerCase() + text.slice(1);
}

function upper(text: string) {
  return text[0].toUpperCase() + text.slice(1);
}

// The activity descriptions are written as the member; the screen speaks to them.
function toSecondPerson(text: string) {
  return lower(text)
    .replace(/\bmy\b/g, 'your')
    .replace(/\b(me|I)\b/g, 'you');
}

function activityAt(area: string, option: string) {
  return STRUGGLES[area][OPTIONS.first.indexOf(option)];
}

const ACTIVITY_NOTES: Record<string, string> = {
  Not: 'You’re not very active right now. We’ll build up from where you are.',
  Lightly:
    'You’re lightly active. We’ll fit your plan around what you already do.',
  Very: 'You’re already active. We’ll fit your plan around what you already do.',
};

/** Turns the answers into everything the results screen shows. */
export function resultsFor(answers: Answers) {
  const reason = Object.keys(REASONS).find(
    (id) => REASONS[id].short === answers.reason,
  )!;
  const area = AREAS.find(({ label }) => label === answers.area)!;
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

  const activities = [
    { ...activityAt(area.id, answers.first), score: answers.firstScore },
    ...(answers.second === 'None' || answers.second === answers.first
      ? []
      : [
          {
            ...activityAt(area.id, answers.second),
            score: answers.secondScore,
          },
        ]),
  ].map(({ id, label, description, score }) => ({
    id,
    label,
    score,
    aim: `${bandOf(score) === 'low' ? 'We’ll help you keep' : 'We’ll work toward'} ${toSecondPerson(description!)}.`,
  }));

  const hardest = activities.reduce((most, activity) =>
    activity.score > most.score ? activity : most,
  );
  const struggle =
    bandOf(hardest.score) === 'low' ? undefined : lower(hardest.label);

  const when = (reason === 'surgery' ? WHEN_SURGERY : WHEN_PAIN)[
    OPTIONS.started.indexOf(answers.started)
  ];
  const event = { surgery: 'Surgery', injury: 'Injured' }[reason] ?? 'Started';

  return {
    area: { label: area.label, image: area.image },
    pain,
    // Without pain there is no start date either.
    context:
      pain === undefined
        ? 'Here to get stronger'
        : `${event} ${lower(when.label)}`,
    goal: {
      id: goalId,
      headline: written ?? goal.headline,
      plan: goal.plan,
      icon: goal.icon,
    },
    activities,
    level: levelOf(
      pain,
      activities.map(({ score }) => score),
    ),
    take: [
      opening(reason, area.name, struggle),
      start(reason, pain),
      `From there, we work toward helping you ${goal.plan}.`,
    ].join(' '),
    activityNote: ACTIVITY_NOTES[answers.activityLevel],
  };
}

// "Our take" follows the enrollment note. Copy to be reviewed by clinical.
function opening(reason: string, area: string, struggle?: string) {
  if (reason === 'surgery')
    return `Recovering from ${area} surgery takes time, and the right exercise is one of the best ways to get your strength back${struggle ? ` and make ${struggle} easier` : ''}.`;
  if (reason === 'injury')
    return `${upper(area)} injuries${struggle ? ` that make ${struggle} hard` : ''} usually heal well with the right exercise.`;
  if (reason === 'stronger')
    return `The right exercise builds strength in your ${area}${struggle ? ` and can make ${struggle} easier` : ''}.`;
  return `${upper(area)} pain${struggle ? ` that makes ${struggle} hard` : ''} is very common, and it usually responds well to the right exercise.`;
}

function start(reason: string, pain?: number) {
  if (pain === undefined)
    return 'We’ll start at a level that feels comfortable, then build strength step by step.';
  if (reason === 'surgery' && pain < 7)
    return 'We’ll start gently, following your surgeon’s guidance, then build strength step by step.';
  if (pain === 0)
    return 'Since you’re not in pain right now, we can focus on strength early.';
  return {
    high: 'Because your pain is high right now, we’ll start gently, with movements that calm it down before building strength.',
    medium:
      'We’ll start with gentle mobility, then build strength step by step so everyday moves feel easier.',
    low: 'Since your pain is mild, we can focus on strength early.',
  }[bandOf(pain)];
}
