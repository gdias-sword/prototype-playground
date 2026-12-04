// Copy for the next session prompt. Layouts take one `PromptCopy` and render it.

export interface PromptCopy {
  title: string;
  // Substring of `title` to tint in the brand colour
  highlight?: string;
  body: string;
  primaryAction: string;
  secondaryAction: string;
}

export interface CopyAngle extends PromptCopy {
  id: string;
  label: string;
}

export const copyAngles: CopyAngle[] = [
  {
    id: 'original',
    label: 'Original',
    title: 'Want to keep going, Mary?',
    highlight: 'keep going',
    body: 'Your next session is ready. Do it now while you’re warmed up, or save it for tomorrow.',
    primaryAction: 'Start session',
    secondaryAction: 'Not now',
  },
  // Momentum: they just moved, so the next session is a continuation, not a new task
  {
    id: 'momentum',
    label: 'Momentum',
    title: 'You’re already moving, Mary',
    highlight: 'already moving',
    body: 'Session 2 picks up right where your movement check left off.',
    primaryAction: 'Start session',
    secondaryAction: 'Not now',
  },
  // Rewards progress: carry the Fitbit goal from the screen they just saw
  {
    id: 'fitbit-progress',
    label: 'Fitbit progress',
    title: 'One step closer to your Fitbit',
    highlight: 'your Fitbit',
    body: 'Finish session 2 and you’ll be 3 sessions away. It’s ready whenever you are.',
    primaryAction: 'Start session',
    secondaryAction: 'Maybe later',
  },
  // Low effort: make the ask feel small, and say plainly that skipping loses nothing
  {
    id: 'short-time',
    label: 'Short time',
    title: 'Got 15 minutes, Mary?',
    highlight: '15 minutes',
    body: 'That’s all your next session takes. If now isn’t a good time, it’ll be waiting on Home.',
    primaryAction: 'Start session',
    secondaryAction: 'Not now',
  },
  // Personal plan: the session is shaped by how they moved today
  {
    id: 'built-for-you',
    label: 'Built for you',
    title: 'Session 2 is ready for you',
    highlight: 'ready for you',
    body: 'It builds on how you moved today, so each session fits where you are.',
    primaryAction: 'Start session',
    secondaryAction: 'Not now',
  },
  // Care team: a real person follows along and adjusts the plan
  {
    id: 'care-team',
    label: 'Care team',
    title: 'Ready for session 2, Mary?',
    highlight: 'session 2',
    body: 'Your physical therapist will see how it goes and adjust your plan as you progress.',
    primaryAction: 'Start session',
    secondaryAction: 'Not now',
  },
];
