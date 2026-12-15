// PLACEHOLDER: how answers roll up into a level. A level describes today only,
// never a predicted result. The cut-offs need a clinical definition.
export const LEVELS = [
  {
    label: 'Starting out',
    body: 'A lot feels hard right now. We’ll take it one step at a time.',
  },
  {
    label: 'Partway there',
    body: 'Some everyday things are still hard. That’s where we’ll focus.',
  },
  {
    label: 'Well on your way',
    body: 'You manage a lot already. A few things still get in the way.',
  },
  {
    label: 'Nearly there',
    body: 'You’re close. We’ll focus on what’s still holding you back.',
  },
];

export function levelOf(pain: number | undefined, activities: number[]) {
  const impact =
    activities.reduce((sum, score) => sum + score, 0) / activities.length;
  const burden = pain === undefined ? impact : (pain + impact) / 2;
  if (burden >= 7.5) return 0;
  if (burden >= 5) return 1;
  if (burden >= 2.5) return 2;
  return 3;
}

export function bandOf(score: number) {
  if (score >= 7) return 'high';
  if (score >= 4) return 'medium';
  return 'low';
}
