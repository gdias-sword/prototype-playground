import { estimate, MEMBER, WEEKS } from './insights';

const [sitting, lifting] = MEMBER.struggles;

// PLACEHOLDER: what each answer means for the goal, written for hiking. Every
// goal in enrollment needs its own set, and the claims need clinical review.
export const LINKS = [
  {
    id: 'calm',
    weeks: 'Weeks 1–2',
    answer: 'Pain',
    score: MEMBER.pain,
    phase: 'Calm the pain',
    action: 'Start with short, gentle movements that settle your lower back.',
    need: 'Enjoy the walk',
    outcome: 'Think about the view, not your back.',
  },
  {
    id: 'move',
    weeks: 'Weeks 3–5',
    answer: sitting.label,
    score: sitting.score,
    phase: 'Move more freely',
    action: 'Loosen your lower back so sitting stops building up pain.',
    need: 'Drive to the trailhead',
    outcome: 'Get out of the car ready to walk.',
  },
  {
    id: 'strength',
    weeks: 'Weeks 6–8',
    answer: lifting.label,
    score: lifting.score,
    phase: 'Build strength',
    action: 'Train your back and legs to take more load.',
    need: 'Carry your pack',
    outcome: 'Handle a backpack and the climbs.',
  },
].map((link) => ({ ...link, week8: estimate(link.score, WEEKS) }));
