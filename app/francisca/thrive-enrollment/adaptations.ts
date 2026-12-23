// DRAFT: every line in this file needs clinical validation before launch.

interface Swap {
  /** Reads inside "Your first sessions won’t ask you to ___". */
  avoid: string;
  /** What the first sessions do instead. */
  instead: string;
}

const swaps = (entries: Record<string, [string, string]>) =>
  Object.fromEntries(
    Object.entries(entries).map(([id, [avoid, instead]]) => [
      id,
      { avoid, instead },
    ]),
  ) as Record<string, Swap>;

/** By body area, because the right replacement depends on what hurts. */
export const MOVEMENT_SWAPS: Record<string, Record<string, Swap>> = {
  neck: swaps({
    turn: ['turn your head', 'Shoulder and upper back work, looking straight ahead'],
    lookup: ['look up', 'Neck strengthening with your gaze level'],
    lookdown: ['look down', 'Posture work with your screen at eye level'],
    tilt: ['tilt your head', 'Gentle neck holds with your head centered'],
  }),
  shoulder: swaps({
    overhead: ['reach overhead', 'Arm raises that stay below shoulder height'],
    sleep: ['lie on that side', 'Exercises you do upright or on your back'],
    behind: ['reach behind your back', 'Shoulder blade work with your arms in front of you'],
    lift: ['lift weight', 'Strength work with nothing to hold'],
  }),
  elbow: swaps({
    grip: ['grip', 'Arm work with open, relaxed hands'],
    straighten: ['fully straighten your arm', 'Elbow movement that stops where it’s comfortable'],
    twist: ['turn your forearm', 'Elbow work with your palm facing one way'],
    carry: ['carry weight', 'Strength work with nothing to hold'],
  }),
  wrist: swaps({
    grip: ['grip', 'Finger and hand work with nothing to squeeze'],
    lift: ['lift objects', 'Hand work with your forearm supported'],
    type: ['hold your phone', 'Sessions with your phone on a stand'],
    twist: ['turn your wrist', 'Wrist work with your hand in line with your arm'],
  }),
  back: swaps({
    bend: ['bend forward', 'Core work that keeps your back straight'],
    lift: ['lift from the floor', 'Strength work using only your body weight'],
    sit: ['sit for long', 'Short exercises that keep you changing position'],
    stand: ['stand for long', 'Exercises with time to sit down in between'],
  }),
  hip: swaps({
    stairs: ['climb steps', 'Hip strengthening on level ground'],
    squat: ['squat', 'Hip work that doesn’t take you low'],
    legup: ['lift your leg high', 'Small leg movements, close to the floor'],
    sleep: ['lie on that side', 'Exercises you do upright or on your back'],
  }),
  knee: swaps({
    stairs: ['climb steps', 'Leg strengthening on level ground'],
    squat: ['squat', 'Thigh strengthening without a deep knee bend'],
    kneel: ['kneel', 'Exercises that keep pressure off your knees'],
    jump: ['jump', 'Slow, controlled strength work'],
  }),
  ankle: swaps({
    jump: ['jump', 'Slow, controlled strength work'],
    uneven: ['walk on uneven ground', 'Ankle work on a flat, steady surface'],
    tiptoe: ['stand on your toes', 'Ankle work with your feet flat'],
    stairs: ['climb steps', 'Ankle strengthening on level ground'],
  }),
};

interface Support {
  label: string;
  response: string;
  /** The screen title when this is the only thing they told us. */
  title?: string;
}

interface LimitationSupport extends Support {
  title: string;
  /** A few words, for tags over a photo. */
  short: string;
  /** A tag on each exercise it changes. */
  tag: string;
  /** Reads inside "You ___, so ___." */
  said: string;
  so: string;
}

export const LIMITATION_SUPPORT: Record<string, LimitationSupport> = {
  aid: {
    label: 'Help or a device to stand or walk',
    response: 'Standing exercises become seated or supported',
    title: 'Your first sessions will work seated or with support',
    short: 'Help to stand or walk',
    tag: 'Seated or supported',
    said: 'need help or a device to stand or walk',
    so: 'standing exercises will be seated or supported',
  },
  prosthesis: {
    label: 'Artificial limb or prosthesis',
    response: 'Exercises chosen to work with your prosthesis',
    title: 'Your first sessions will work with your prosthesis',
    short: 'Prosthesis',
    tag: 'Works with your prosthesis',
    said: 'use an artificial limb or prosthesis',
    so: 'we’ll choose exercises that work with it',
  },
};

/** Answers that need a doctor’s clearance before exercising. */
export const CLEARANCE_SUPPORT: Record<string, Support> = {
  pregnant: {
    label: 'Pregnancy',
    response: 'Positions and exercises that suit your stage of pregnancy',
    title: 'Thanks for telling us you’re pregnant',
  },
  cancer: {
    label: 'Cancer or cancer treatment',
    response: 'A plan that fits around your treatment and energy',
    title: 'Thank you for telling us about your cancer',
  },
  condition: {
    label: 'Medical condition',
    response: 'A light start, with breaks whenever you need them',
    title: 'Thanks for telling us about your condition',
  },
  falls: {
    label: 'Balance problems or falls',
    response: 'Exercises next to a wall or sturdy chair',
    title: 'Thanks for telling us about your balance',
  },
  trauma: {
    label: 'A recent fall, accident or broken bone',
    response: 'We’ll confirm it’s safe to exercise the area first',
    title: 'Thanks for telling us how your pain started',
  },
  strength: {
    label: 'Sudden weakness or numbness',
    response: 'Your care team will ask what your doctor found',
  },
  bowel: {
    label: 'Bladder or bowel trouble',
    response: 'Your care team will ask what your doctor found',
  },
  fever: {
    label: 'Fever, chills, redness or swelling',
    response: 'Your care team will ask what your doctor found',
  },
};

interface UrgentNotice {
  id: string;
  title: string;
  body: string;
  action: string;
}

/** Reads inside "You told us about ___." */
export const HEALTH_MENTION: Record<string, string> = {
  pregnant: 'your pregnancy',
  cancer: 'your cancer',
  condition: 'your medical condition',
  falls: 'your balance',
  trauma: 'how your pain started',
  strength: 'the weakness or numbness you’ve felt',
  bowel: 'your bladder or bowel symptoms',
  fever: 'the fever, redness or swelling you’ve had',
};

/** Most urgent first: the first match sets the screen. */
const URGENT_NOTICES: UrgentNotice[] = [
  {
    id: 'bowel',
    title: 'Please get medical care now',
    body: 'Sudden trouble controlling your bladder or bowels can be a sign of a serious problem with the nerves in your back. It needs to be checked right away. Call 911 or go to the nearest emergency room.',
    action: 'Call 911',
  },
  {
    id: 'strength',
    title: 'Please get medical care now',
    body: 'Sudden weakness or numbness in your arms or legs can be a sign of something serious. It needs to be checked right away. Call 911 or go to the nearest emergency room.',
    action: 'Call 911',
  },
  {
    id: 'fever',
    title: 'Please see a doctor today',
    body: 'A fever, chills, redness or swelling along with new pain can be a sign of an infection. Call your doctor or go to urgent care today, before you start exercising.',
    action: 'Call my doctor',
  },
];

export function urgentNotice(flags: string[]) {
  return URGENT_NOTICES.find(({ id }) => flags.includes(id));
}
