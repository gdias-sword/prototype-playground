// The answers this screen is built from. Every chart reads from here, so the
// report only ever shows what the enrollment questions actually ask.
export const MEMBER = {
  area: 'Lower back',
  since: '1 to 3 months ago',
  sinceMonths: [1, 3] as const,
  pain: 7,
  // Members pick up to two activities, then rate how much each one bothers them.
  struggles: [
    {
      id: 'sitting',
      label: 'Sitting',
      score: 8,
      detail: 'Through a meal, a meeting or a car ride',
    },
    {
      id: 'lifting',
      label: 'Lifting',
      score: 6,
      detail: 'Groceries, or anything off the floor',
    },
  ],
  activity: 'Lightly active',
  activityDetail: 'Walking or gardening, 2–3 times a week',
  tried: 'Pain medication',
  timeOfDay: 'Mornings',
  mindset: 'Hopeful, but unsure how to get there',
  goal: 'Back to hiking',
};

export const WEEKS = 8;

// PLACEHOLDER: share of today's score left at each week. Week 4 follows the
// "reduce pain by 40% in 4 weeks" line on the existing care profile screen; the
// other weeks are interpolated. Needs clinical outcomes data before it ships.
const REMAINING = [1, 0.94, 0.84, 0.71, 0.6, 0.52, 0.46, 0.42, 0.4];

export function estimate(start: number, week: number) {
  return start * REMAINING[week];
}

export function estimateRange(start: number, week: number) {
  const spread = week * 0.16;
  return [
    Math.max(0, estimate(start, week) - spread),
    Math.min(10, estimate(start, week) + spread),
  ] as const;
}

export function painWord(score: number) {
  if (score < 0.5) return 'No pain';
  if (score < 3.5) return 'Mild';
  if (score < 6.5) return 'Moderate';
  return 'Severe';
}

export function botherWord(score: number) {
  if (score < 0.5) return 'Not at all';
  if (score < 3.5) return 'A little';
  if (score < 6.5) return 'Quite a bit';
  return 'Severely';
}

// PLACEHOLDER: a starting score made only of answers, 0 to 100. The weights are
// a design assumption and need a clinical definition.
function startingScore(pain: number, bother: number, activity: number) {
  return Math.round((10 - pain) * 4 + (10 - bother) * 4 + activity * 2);
}

const averageBother =
  MEMBER.struggles.reduce((sum, { score }) => sum + score, 0) /
  MEMBER.struggles.length;

export const SCORE = {
  today: startingScore(MEMBER.pain, averageBother, 5),
  week8: startingScore(
    estimate(MEMBER.pain, WEEKS),
    estimate(averageBother, WEEKS),
    7,
  ),
  parts: [
    { label: 'Comfort', value: 10 - MEMBER.pain, source: 'Pain 7/10' },
    {
      label: 'Daily life',
      value: 10 - averageBother,
      source: 'Sitting 8, lifting 6',
    },
    { label: 'Activity', value: 5, source: 'Lightly active' },
  ],
};

// Sword low back pain study, 04/2022 (docs/solutions/thrive.md).
export const MEDICATION = { start: 35.7, end: 10.8 };

export const TAKE =
  'Lower back pain like yours usually responds well to the right exercise. Because your pain is high right now, we’ll start gently, with movements that make sitting easier. Then we’ll build the strength you need to lift with confidence and get back on the trail.';

export const PHASES = [
  {
    id: 'calm',
    weeks: 'Weeks 1–2',
    from: 0,
    to: 2,
    label: 'Calm the pain',
    body: 'Short, gentle movements, because you’re starting at 7/10.',
  },
  {
    id: 'move',
    weeks: 'Weeks 3–5',
    from: 2,
    to: 5,
    label: 'Move more freely',
    body: 'Loosen your lower back so sitting stops building up pain.',
  },
  {
    id: 'strength',
    weeks: 'Weeks 6–8',
    from: 5,
    to: 8,
    label: 'Build strength',
    body: 'Train your back and legs to lift, and to handle a trail.',
  },
];
