import ankle from '@/design/assets/conditions/ankle.webp';
import back from '@/design/assets/conditions/back.webp';
import elbow from '@/design/assets/conditions/elbow.webp';
import hip from '@/design/assets/conditions/hip.webp';
import knee from '@/design/assets/conditions/knee.webp';
import neck from '@/design/assets/conditions/neck.webp';
import shoulder from '@/design/assets/conditions/shoulder.webp';
import wrist from '@/design/assets/conditions/wrist.webp';
import neckThumb from './assets/body/neck.jpg';
import shoulderThumb from './assets/body/shoulder.jpg';
import elbowThumb from './assets/body/elbow.jpg';
import wristThumb from './assets/body/wrist.jpg';
import backThumb from './assets/body/back.jpg';
import hipThumb from './assets/body/hip.jpg';
import kneeThumb from './assets/body/knee.jpg';
import ankleThumb from './assets/body/ankle.jpg';
import genderFemale from './assets/single_leg_stance-female-caucasian-18_34.webp';
import genderMale from './assets/standing_march-male-hispanic-35_54.webp';
import { IconActivity } from '@/design/icons/activity';
import { IconAdjustments } from '@/design/icons/adjustments';
import { IconBalance } from '@/design/icons/balance';
import { IconBed } from '@/design/icons/bed';
import { IconBolt } from '@/design/icons/bolt';
import { IconBox } from '@/design/icons/box';
import { IconBriefcase } from '@/design/icons/briefcase';
import { IconCellPhone } from '@/design/icons/cell-phone';
import { IconChair } from '@/design/icons/chair';
import { IconChartUp } from '@/design/icons/chart-up';
import { IconClock } from './icons/clock';
import { IconConsultation } from '@/design/icons/consultation';
import { IconCouch } from '@/design/icons/couch';
import { IconDistance } from '@/design/icons/distance';
import { IconDumbbell } from '@/design/icons/dumbbell';
import { IconEdit } from '@/design/icons/edit';
import { IconExercise } from '@/design/icons/exercise';
import { IconExerciseSquat } from '@/design/icons/exercise-squat';
import { IconExerciseUp } from '@/design/icons/exercise-up';
import { IconFaceWorried } from '@/design/icons/face-worried';
import { IconGoal } from '@/design/icons/goal';
import { IconHandHold } from '@/design/icons/hand-hold';
import { IconHandPointing } from '@/design/icons/hand-pointing';
import { IconHeart } from '@/design/icons/heart';
import { IconKeyboard } from '@/design/icons/keyboard';
import { IconMapDirections } from '@/design/icons/map-directions';
import { IconMobility } from '@/design/icons/mobility';
import { IconMoon } from '@/design/icons/moon';
import { IconMultipleUsers } from '@/design/icons/multiple-users';
import { IconPainExtreme } from '@/design/icons/pain-extreme';
import { IconPainLow } from '@/design/icons/pain-low';
import { IconPainModerate } from '@/design/icons/pain-moderate';
import { IconPainNone } from '@/design/icons/pain-none';
import { IconPlaneTakeOff } from '@/design/icons/plane-take-off';
import { IconPrescriptionCheck } from './icons/prescription-check';
import { IconShakeHandsHeart } from '@/design/icons/shake-hands-heart';
import { IconShieldCross } from '@/design/icons/shield-cross';
import { IconSprout } from '@/design/icons/sprout';
import { IconStanding } from '@/design/icons/standing';
import { IconStep } from '@/design/icons/step';
import { IconSteps } from '@/design/icons/steps';
import { IconStrengthAlt } from '@/design/icons/strength-alt';
import { IconSun } from '@/design/icons/sun';
import { IconTimerClock } from '@/design/icons/timer-clock';
import { IconWall } from '@/design/icons/wall';
import type { IconComponent } from '@/design/icons/types';

export type Option = {
  id: string;
  label: string;
  description?: string;
  icon?: IconComponent;
};

export const SECTION_NAMES = ['Your condition', 'Your health', 'Your goals'];

/** Why each question is asked. Shown on the canvas now; later behind a hidden toggle. */
// Areas with a left and right side: we ask which one hurts more.
export const SIDED_AREAS = [
  'shoulder',
  'elbow',
  'wrist',
  'hip',
  'knee',
  'ankle',
];

export const WHY: Record<string, string> = {
  side: 'Clinical: which side to focus the plan on',
  gender: 'Clinical: needed before the pregnancy red flag (reason TBC)',
  digitalPT: 'Engagement (reason TBC)',
  reason: 'Engagement, potentially used by clinical',
  also: 'Engagement, potentially used by clinical',
  area: 'Clinical',
  where: 'Clinical',
  surgeryType: 'Clinical',
  when: 'Clinical',
  restrictions: 'Clinical',
  pain: 'Performance guarantees',
  surgeryChance: 'Performance guarantees',
  surgeryPlanned: 'Performance guarantees',
  tried: 'Engagement',
  activity: 'Clinical',
  timeOfDay: 'Engagement',
  limitations:
    'Clinical (red flags: balance and health conditions need a doctor’s clearance)',
  movements: 'Clinical (movement limitations and their cause)',
  healthFlags: 'Clinical (red flags)',
  clearance: 'Clinical (only shown if a red flag is ticked)',
  research: 'Legal / research (placement TBC)',
  wantBack: 'Engagement',
  mindset: 'Clinical',
  email: 'Lead capture (reason TBC)',
  eligibility: 'Eligibility check',
  wc: 'Client requirement',
  account: 'Account creation (phone: reason TBC)',
};

export const GENDERS = [
  { id: 'male', label: 'Male', image: genderMale },
  { id: 'female', label: 'Female', image: genderFemale },
];

export const AREAS = [
  { id: 'neck', label: 'Neck', name: 'neck', image: neck, thumb: neckThumb },
  { id: 'shoulder', label: 'Shoulder', name: 'shoulder', image: shoulder, thumb: shoulderThumb },
  { id: 'elbow', label: 'Elbow', name: 'elbow', image: elbow, thumb: elbowThumb },
  { id: 'wrist', label: 'Wrist/Hand', name: 'wrist or hand', image: wrist, thumb: wristThumb },
  { id: 'back', label: 'Back', name: 'back', image: back, thumb: backThumb },
  { id: 'hip', label: 'Hip', name: 'hip', image: hip, thumb: hipThumb },
  { id: 'knee', label: 'Knee', name: 'knee', image: knee, thumb: kneeThumb },
  { id: 'ankle', label: 'Ankle/Foot', name: 'ankle or foot', image: ankle, thumb: ankleThumb },
];

export const REASONS: Record<
  string,
  {
    label: string;
    short: string;
    icon: IconComponent;
    /** Shown on the reassurance screen: progress, not a finished task. */
    infoIcon: IconComponent;
    head: string;
    body: string;
  }
> = {
  chronic: {
    label: 'Overcome pain or stiffness',
    short: 'Overcome pain or stiffness',
    icon: IconPainModerate,
    infoIcon: IconChartUp,
    head: 'Let’s ease that pain, one session at a time',
    body: 'Your physical therapist builds a program around your pain and adjusts it as you start to feel better.',
  },
  surgery: {
    label: 'Recover from surgery',
    short: 'Recover from surgery',
    icon: IconPrescriptionCheck,
    infoIcon: IconSteps,
    head: 'We’ll guide your recovery, step by step',
    body: 'Your plan is built around the surgery you had and where you are in your recovery, following your doctor’s guidance.',
  },
  injury: {
    label: 'Recover from an injury',
    short: 'Recover from an injury',
    icon: IconConsultation,
    infoIcon: IconStrengthAlt,
    head: 'Let’s get you back to full strength',
    body: 'Your program rebuilds strength and confidence in the injured area, at a pace that’s safe for you.',
  },
};

export const WANT_BACK: Record<
  string,
  { label: string; headline: string; plan: string; icon: IconComponent }
> = {
  hiking: {
    label: 'Hiking and long walks',
    headline: 'Back to hiking',
    plan: 'get back to hiking',
    icon: IconGoal,
  },
  kids: {
    label: 'Playing with my kids or grandkids',
    headline: 'Back to playing with your kids or grandkids',
    plan: 'get back to playing with your kids or grandkids',
    icon: IconMultipleUsers,
  },
  garden: {
    label: 'Gardening and housework',
    headline: 'Back to gardening',
    plan: 'get back to gardening',
    icon: IconSprout,
  },
  travel: {
    label: 'Traveling comfortably',
    headline: 'Traveling comfortably',
    plan: 'travel comfortably again',
    icon: IconPlaneTakeOff,
  },
  sport: {
    label: 'Sport or the gym',
    headline: 'Back to sport',
    plan: 'get back to sport',
    icon: IconDumbbell,
  },
  myself: {
    label: 'Feeling like myself again',
    headline: 'Feeling like yourself again',
    plan: 'feel like yourself again',
    icon: IconPainLow,
  },
  work: {
    label: 'A full day of work without pain',
    headline: 'Full workdays without pain',
    plan: 'get through full workdays without pain',
    icon: IconBriefcase,
  },
  // They write their own goal; the headline uses what they wrote.
  other: {
    label: 'Something else',
    headline: 'Back to what matters most',
    plan: 'get back to what matters most to you',
    icon: IconEdit,
  },
};

// Warms from red to green as the feeling gets more positive.
export const MINDSET_TONES: Record<string, string> = {
  worried: 'bg-red-100 text-red-600',
  afraid: 'bg-(--color-lilac-100) text-(--color-lilac-800)',
  hopeful: 'bg-(--color-product-100) text-(--color-product-900)',
  motivated: 'bg-(--color-green-100) text-(--color-green-700)',
};

export const MINDSET_REPLY: Record<
  string,
  { icon: IconComponent; tag: string; head: string; body: string }
> = {
  hopeful: {
    icon: IconSun,
    tag: 'Hope is a great place to start',
    head: 'You don’t need to know the way yet',
    body: 'Your physical therapist sets each step for you, and the app shows your progress so you can see it working.',
  },
  afraid: {
    icon: IconShieldCross,
    tag: 'Safe, gentle, at your pace',
    head: 'It’s okay to be cautious',
    body: 'Sessions start gently, and real-time feedback shows you’re moving safely. Your physical therapist adjusts each step to how your body responds. Staying active helps you heal; resting in bed doesn’t.',
  },
  worried: {
    icon: IconShakeHandsHeart,
    tag: 'You’re not doing this alone',
    head: 'It’s okay to feel unsure',
    body: 'Many members felt the same at the start. Short, regular sessions are where progress begins, and your physical therapist is with you every step of the way.',
  },
  motivated: {
    icon: IconBolt,
    tag: 'Let’s use that energy',
    head: 'Great, you’re ready to start',
    body: 'We’ll turn that motivation into a steady routine, with a plan that grows with you.',
  },
};

export const TIME_OF_DAY: Record<string, string> = {
  morning: 'every morning',
  afternoon: 'every afternoon',
  evening: 'every evening',
  varies: 'whenever suits you',
};

const opts = (
  pairs: [string, string, (string | IconComponent)?, IconComponent?][],
): Option[] =>
  pairs.map(([id, label, third, fourth]) =>
    typeof third === 'string'
      ? { id, label, description: third, icon: fourth }
      : { id, label, icon: third },
  );

export const WHEN_PAIN = opts([
  ['lt2', 'Less than 2 weeks ago'],
  ['2to4', '2 to 4 weeks ago'],
  ['1to3', '1 to 3 months ago'],
  ['gt3', 'More than 3 months ago'],
]);

export const WHEN_SURGERY = opts([
  ['lt6w', 'Less than 6 weeks ago'],
  ['6wto3m', '6 weeks to 3 months ago'],
  ['3to12m', '3 to 12 months ago'],
  ['gt1y', 'More than a year ago'],
]);

// When a planned surgery is expected. "Not scheduled yet" covers a surgery that's planned but has no date.
export const WHEN_PLANNED = opts([
  ['lt1m', 'In the next month'],
  ['1to3m', 'In 1 to 3 months'],
  ['3to6m', 'In 3 to 6 months'],
  ['gt6m', 'More than 6 months from now'],
  ['unscheduled', 'It’s not scheduled yet'],
]);

export const WHEN_TEXT: Record<string, string> = {
  lt2: 'Less than 2 weeks',
  '2to4': '2 to 4 weeks',
  '1to3': '1 to 3 months',
  gt3: 'More than 3 months',
  lt6w: 'Less than 6 weeks',
  '6wto3m': '6 weeks to 3 months',
  '3to12m': '3 to 12 months',
  gt1y: 'More than a year',
};

// "What surgery did you have?": the surgeries for their body area, then Other and Not sure.
export function surgeryTypes(area: string | undefined): Option[] {
  return [
    ...(SURGERIES[area ?? ''] ?? SURGERIES.back),
    ...opts([
      ['other', 'Other'],
      ['unsure', 'I’m not sure'],
    ]),
  ];
}

export const YES_NO = opts([
  ['yes', 'Yes'],
  ['no', 'No'],
]);

export const QUESTION_OPTIONS: Record<string, Option[]> = {
  digitalPT: opts([
    ['yes', 'Yes'],
    ['no', 'No'],
    ['unsure', 'I don’t know'],
  ]),
  restrictions: opts([
    ['yes', 'Yes'],
    ['no', 'No'],
    ['unsure', 'I’m not sure'],
  ]),
  surgeryPlanned: YES_NO,
  tried: opts([
    ['inperson', 'Physical therapy in person'],
    ['meds', 'Pain medication'],
    ['inject', 'Injections'],
    ['chiro', 'Chiropractor or massage'],
    ['nothing', 'Nothing yet'],
  ]),
  activity: opts([
    ['none', 'Not active', 'I usually don’t exercise', IconCouch],
    [
      'light',
      'Lightly active',
      'Walking or gardening, 2–3 times a week for 30+ minutes',
      IconSteps,
    ],
    [
      'moderate',
      'Moderately to very active',
      'Running or sports, 2–3 times a week for 30+ minutes',
      IconActivity,
    ],
  ]),
  timeOfDay: opts([
    ['morning', 'Mornings', IconTimerClock],
    ['afternoon', 'Afternoons', IconSun],
    ['evening', 'Evenings', IconMoon],
    ['varies', 'It varies', IconClock],
  ]),
  // Red flag 1. 'falls' and 'condition' need a doctor's clearance.
  // These icons show on "We got you", next to how we'll adapt, not next to the label.
  limitations: opts([
    [
      'condition',
      'A medical condition that affects my energy or breathing',
      'Like a heart, lung, nerve or immune condition',
      IconHeart,
    ],
    [
      'falls',
      'Balance problems or falls',
      '2 or more unexplained falls in the last 12 months',
      IconWall,
    ],
    ['aid', 'I need help or a device to stand or walk', IconChair],
    ['prosthesis', 'I use an artificial limb or prosthesis', IconAdjustments],
    ['none', 'No, I can exercise freely'],
  ]),
  // Red flag 2: movements, then what caused it.
  movements: opts([
    ['bend', 'Bending forward'],
    ['twist', 'Twisting or turning (back or neck)'],
    ['reach', 'Reaching overhead'],
    ['grip', 'Gripping or lifting'],
    ['squat', 'Squatting or kneeling'],
    ['stairs', 'Climbing stairs'],
    ['balance', 'Balancing on one leg'],
    ['floor', 'Getting up from the floor'],
    ['other', 'Something else'],
    ['none', 'No, I can move without difficulty'],
  ]),
  movementCause: opts([
    ['injury', 'After an injury'],
    ['surgery', 'After a surgery'],
    ['time', 'Gradually, over time'],
    ['unsure', 'I’m not sure'],
  ]),
  clearance: YES_NO,
  side: opts([
    ['left', 'Left'],
    ['right', 'Right'],
    ['both', 'Both about the same'],
  ]),
  wantBack: Object.entries(WANT_BACK).map(([id, value]) => ({
    id,
    label: value.label,
    icon: value.icon,
  })),
  // From the lowest feeling to the highest, so the list reads as a scale.
  mindset: opts([
    ['worried', 'Worried it won’t get better, no matter what I do', IconFaceWorried],
    [
      'afraid',
      'Part of me wants to try, but I’m afraid of making it worse',
      IconPainExtreme,
    ],
    ['hopeful', 'Hopeful, but unsure how to get there', IconPainLow],
    ['motivated', 'Motivated. I feel ready to work on this', IconPainNone],
  ]),
  wc: YES_NO,
};

// Movements per area, reviewed by clinical (Dec 2026).
const AREA_MOVEMENTS: Record<string, [string, string][]> = {
  neck: [
    ['turn', 'Turning your head'],
    ['lookup', 'Looking up'],
    ['lookdown', 'Looking down'],
    ['tilt', 'Tilting your head to the side'],
  ],
  shoulder: [
    ['overhead', 'Reaching overhead'],
    ['sleep', 'Lying on that side'],
    ['behind', 'Reaching behind your back'],
    ['lift', 'Lifting or carrying'],
  ],
  elbow: [
    ['grip', 'Gripping or lifting'],
    ['straighten', 'Fully straightening your arm'],
    ['twist', 'Turning your forearm (like using a screwdriver)'],
    ['carry', 'Carrying bags'],
  ],
  wrist: [
    ['grip', 'Gripping or squeezing'],
    ['lift', 'Lifting objects'],
    ['type', 'Typing or using your phone'],
    ['twist', 'Turning your wrist (like opening a jar)'],
  ],
  back: [
    ['bend', 'Bending forward'],
    ['lift', 'Lifting from the floor'],
    ['sit', 'Sitting for a long time'],
    ['stand', 'Standing for a long time'],
  ],
  hip: [
    ['stairs', 'Climbing stairs'],
    ['squat', 'Squatting'],
    ['legup', 'Lifting your leg (like putting on shoes)'],
    ['sleep', 'Lying on that side'],
  ],
  knee: [
    ['stairs', 'Going up or down stairs'],
    ['squat', 'Squatting'],
    ['kneel', 'Kneeling'],
    ['jump', 'Jumping or running'],
  ],
  ankle: [
    ['jump', 'Jumping or running'],
    ['uneven', 'Walking on uneven ground'],
    ['tiptoe', 'Standing on your toes'],
    ['stairs', 'Going up or down stairs'],
  ],
};

/** The movements question for an area, always ending with "Something else" and "None". */
export function movementOptions(area: string | undefined): Option[] {
  const list = AREA_MOVEMENTS[area ?? ''];
  if (!list) return QUESTION_OPTIONS.movements;
  return [
    ...opts(list),
    ...QUESTION_OPTIONS.movements.filter(
      (option) => option.id === 'other' || option.id === 'none',
    ),
  ];
}

// Clinical: back only. Asked again during the program to track progress.
export const BACK_STRUGGLES: Option[] = opts([
  [
    'sitting',
    'Sitting',
    'Sitting through a meal, meeting, or car ride without needing to shift or stand up',
    IconCouch,
  ],
  [
    'standing',
    'Standing',
    'Standing long enough to cook, shower, or wait in line without pain building',
    IconStanding,
  ],
  [
    'walking',
    'Walking',
    'Walking a useful distance, to the car, around the block, without stopping',
    IconSteps,
  ],
  [
    'lifting',
    'Lifting',
    'Lifting everyday items like groceries or a child without fear of making it worse',
    IconBox,
  ],
  [
    'sleeping',
    'Sleeping',
    'Sleeping comfortably and waking without stiffness that locks me in place',
    IconBed,
  ],
]);

// From the Functional - 3WC sheet: what each area's members struggle with most.
// Labels read inside "How much does ___ bother you right now?".
export const STRUGGLES: Record<string, Option[]> = {
  back: BACK_STRUGGLES,
  neck: opts([
    [
      'screens',
      'Looking at screens',
      'Reading, using my phone, or looking at a screen without neck pain building up',
      IconCellPhone,
    ],
    [
      'driving',
      'Driving',
      'Driving or looking over my shoulder without stiffness or sharp pain',
      IconMapDirections,
    ],
    [
      'work',
      'Getting through work',
      'Getting through work or daily tasks without headaches or neck tension',
      IconBriefcase,
    ],
    [
      'sleeping',
      'Sleeping',
      'Sleeping comfortably through the night without waking from neck pain',
      IconBed,
    ],
    [
      'carrying',
      'Carrying things',
      'Carrying a bag, holding items, or keeping my head up without discomfort',
      IconBox,
    ],
  ]),
  shoulder: opts([
    [
      'reaching',
      'Reaching overhead',
      'Reaching overhead (a shelf, a cabinet, putting on a shirt) without sharp pain',
      IconExerciseUp,
    ],
    [
      'carrying',
      'Carrying things',
      'Carrying a bag or groceries on that side without it aching or giving out',
      IconBox,
    ],
    [
      'sleeping',
      'Sleeping',
      'Sleeping on that side or lying comfortably without being woken by pain',
      IconBed,
    ],
    [
      'hobbies',
      'Doing hobbies or sport',
      'Doing recreational activities I enjoy (sport, gardening, swimming) without holding back',
      IconActivity,
    ],
    [
      'botharms',
      'Using both arms',
      'Using both arms equally for everyday tasks without protecting the sore side',
      IconExercise,
    ],
  ]),
  elbow: opts([
    [
      'gripping',
      'Gripping',
      'Gripping a cup, opening a jar, or turning a door handle without pain flaring',
      IconHandHold,
    ],
    [
      'typing',
      'Typing or using a phone',
      'Using a keyboard, mouse, or phone for more than a few minutes at a time',
      IconKeyboard,
    ],
    [
      'lifting',
      'Lifting things',
      'Lifting or carrying objects (a bag, a pot, a child) without elbow pain limiting me',
      IconBox,
    ],
    [
      'hobbies',
      'Doing hobbies or sport',
      'Doing recreational or sports activities without avoiding that arm',
      IconActivity,
    ],
    [
      'movement',
      'Elbow movement',
      'Straightening or bending my elbow fully without stiffness or catching',
      IconStrengthAlt,
    ],
  ]),
  wrist: opts([
    [
      'gripping',
      'Gripping',
      'Gripping or pinching firmly (a pen, a key, a bottle) without weakness or pain',
      IconHandHold,
    ],
    [
      'fine',
      'Fine tasks',
      'Doing fine tasks like fastening buttons, typing, or cooking without fumbling',
      IconHandPointing,
    ],
    [
      'hobbies',
      'Doing hobbies',
      'Using my hand for recreational activities without holding back',
      IconActivity,
    ],
    [
      'carrying',
      'Carrying things',
      'Carrying or lifting with that hand without it giving way or hurting',
      IconBox,
    ],
    [
      'movement',
      'Wrist movement',
      'Moving my wrist through its full range without stiffness or sharp catching',
      IconMobility,
    ],
  ]),
  hip: opts([
    [
      'stairs',
      'Using stairs',
      'Going up and down stairs without gripping the rail or wincing',
      IconStep,
    ],
    [
      'getting',
      'Getting in and out',
      'Getting in and out of a car, low chair, or bath without a struggle',
      IconExerciseSquat,
    ],
    [
      'walking',
      'Walking longer distances',
      'Walking on uneven ground or for longer stretches without my hip stopping me',
      IconDistance,
    ],
    [
      'dressing',
      'Putting on shoes and socks',
      'Putting on shoes, socks, or trousers without needing to find a workaround',
      IconSteps,
    ],
    [
      'sitting',
      'Sitting',
      'Sitting through a full meal or meeting without my hip aching or needing to reposition',
      IconCouch,
    ],
  ]),
  knee: opts([
    [
      'stairs',
      'Using stairs',
      'Going up or down stairs without pain, giving way, or holding back',
      IconStep,
    ],
    [
      'standing',
      'Standing up',
      'Standing up from a low seat, toilet, or floor without it being a major effort',
      IconChair,
    ],
    [
      'walking',
      'Walking longer distances',
      'Walking on uneven terrain, slopes, or for longer periods without my knee stopping me',
      IconDistance,
    ],
    [
      'bending',
      'Squatting or kneeling',
      'Bending my knee fully (to squat, kneel, or get low) without sharp pain or locking',
      IconExerciseSquat,
    ],
    [
      'fast',
      'Walking fast',
      'Walking fast enough to keep up with others or cross a street safely',
      IconActivity,
    ],
  ]),
  ankle: opts([
    [
      'uneven',
      'Walking on uneven ground',
      'Walking on uneven surfaces or slopes without fear of rolling or giving way',
      IconBalance,
    ],
    [
      'standing',
      'Standing',
      'Standing for more than a few minutes (at a counter, in a queue) without pain building',
      IconStanding,
    ],
    [
      'stairs',
      'Using stairs and curbs',
      'Going up or down stairs or curbs without taking them one at a time',
      IconStep,
    ],
    [
      'fast',
      'Walking fast',
      'Walking fast enough to keep up, cross a street, or not fall behind',
      IconActivity,
    ],
    [
      'footwear',
      'Wearing normal shoes',
      'Wearing normal footwear and moving freely without my foot forcing my choices',
      IconSteps,
    ],
  ]),
};

export const ALSO: Option[] = opts([
  ['sleep', 'Improve my sleep'],
  ['mobility', 'Increase my mobility'],
  ['stronger', 'Get stronger'],
  ['surgery', 'Prevent surgery'],
  ['meds', 'Reduce the need for pain medication'],
  ['none', 'Nothing more for now'],
]);

// Red flag 3. Any pick needs a doctor's clearance.
// Some flags only apply to certain body areas or to recent pain (clinical sheet).
// The surgery path has its own time options: under 6 weeks counts as "under a
// month", 6 weeks to 3 months as "1 to 3 months".
export function healthFlags({
  gender,
  area,
  when,
}: {
  gender?: string;
  area?: string;
  when?: string;
}): Option[] {
  const underMonth = when === 'lt2' || when === '2to4' || when === 'lt6w';
  const underQuarter = underMonth || when === '1to3' || when === '6wto3m';
  const inArea = (...areas: string[]) => !!area && areas.includes(area);
  const list: (Option | false)[] = [
    gender !== 'male' && {
      id: 'pregnant',
      label: 'I’m pregnant',
    },
    underMonth && {
      id: 'fever',
      label: 'I’ve had a fever or chills, or it looks red or swollen',
      description: 'Since the pain started',
    },
    underMonth && {
      id: 'trauma',
      label: 'It started after a bad fall, an accident or a broken bone',
    },
    inArea('hip', 'neck', 'back') && {
      id: 'strength',
      label: 'My arms or legs suddenly feel weak or numb',
      description: 'In the last 2 weeks',
    },
    inArea('hip', 'back') &&
      underMonth && {
        id: 'bowel',
        label: 'I’ve suddenly had trouble controlling my bladder or bowels',
        description: 'In the last 2 weeks',
      },
    underQuarter && {
      id: 'cancer',
      label: 'I have cancer, or I’m being treated for it',
    },
    { id: 'other', label: 'Something else about my health' },
  ];
  return list.filter((item): item is Option => !!item);
}

export const TRIED_INFO: Record<string, [string, string]> = {
  inperson: [
    'The same expert care, now at home',
    'In-person physical therapy works, but fitting appointments into your week is hard. Digital physical therapy brings the same care home, without the waitlists or the commute.',
  ],
  meds: [
    'Go beyond easing the pain',
    'Pain medication is good to relieve your pain for a while. Digital physical therapy goes further: short exercises make your body stronger, so the pain is less likely to come back.',
  ],
  inject: [
    'Make the relief last',
    'Injections are good to relieve your pain temporarily. Digital physical therapy helps the relief last: short exercises build strength so you keep feeling better for longer.',
  ],
  chiro: [
    'Make the relief last',
    'Chiropractic care can ease your pain in the moment. Digital physical therapy helps the relief last: short exercises build strength so you keep feeling better for longer.',
  ],
  nothing: [
    'Physical therapy is a great place to start',
    'Not having tried anything yet is fine. Digital physical therapy is one of the most effective first steps for pain like yours, guided by a licensed physical therapist from home.',
  ],
};

// Surgeries per area, reviewed by clinical (Dec 2026).
export const SURGERIES: Record<string, Option[]> = {
  back: opts([
    ['discectomy', 'Discectomy or microdiscectomy'],
    ['laminectomy', 'Laminectomy (decompression)'],
    ['fusion', 'Spinal fusion'],
  ]),
  neck: opts([
    ['fusion', 'Neck fusion (ACDF)'],
    ['disc', 'Disc replacement'],
    ['laminectomy', 'Laminectomy or laminoplasty'],
  ]),
  shoulder: opts([
    ['rotator', 'Rotator cuff repair'],
    ['replacement', 'Shoulder replacement'],
    ['labrum', 'Labrum repair'],
    ['decompression', 'Shoulder decompression'],
  ]),
  elbow: opts([
    ['nerve', 'Ulnar nerve release'],
    ['fracture', 'Fracture repair'],
    ['tennis', 'Tennis or golfer’s elbow release'],
  ]),
  wrist: opts([
    ['carpal', 'Carpal tunnel release'],
    ['trigger', 'Trigger finger release'],
    ['fracture', 'Fracture repair'],
    ['tendon', 'Tendon repair'],
  ]),
  hip: opts([
    ['replacement', 'Hip replacement'],
    ['fracture', 'Hip fracture repair'],
    ['arthroscopy', 'Hip arthroscopy (labral repair)'],
  ]),
  knee: opts([
    ['arthroscopy', 'Knee arthroscopy'],
    ['replacement', 'Knee replacement'],
    ['meniscus', 'Meniscus repair or removal'],
    ['acl', 'ACL reconstruction'],
  ]),
  ankle: opts([
    ['bunion', 'Bunion surgery'],
    ['fracture', 'Ankle fracture repair'],
    ['achilles', 'Achilles tendon repair'],
    ['ligament', 'Ankle ligament repair'],
  ]),
};

export interface RangeScale {
  min: number;
  max: number;
  step: number;
  unit: string;
  /** Each band covers values up to and including upTo. The first and last label the ends of the scale. */
  bands: { upTo: number; label: string }[];
}

export const RANGE_SCALES = {
  bother: {
    min: 0,
    max: 10,
    step: 1,
    unit: '',
    bands: [
      { upTo: 0, label: 'Not at all' },
      { upTo: 3, label: 'A little' },
      { upTo: 6, label: 'Quite a bit' },
      { upTo: 10, label: 'Very much' },
    ],
  },
  pain: {
    min: 0,
    max: 10,
    step: 1,
    unit: '',
    bands: [
      { upTo: 0, label: 'No pain' },
      { upTo: 3, label: 'Mild' },
      { upTo: 6, label: 'Moderate' },
      { upTo: 10, label: 'Severe' },
    ],
  },
  surgeryChance: {
    min: 0,
    max: 100,
    step: 10,
    unit: '%',
    bands: [
      { upTo: 20, label: 'Unlikely' },
      { upTo: 60, label: 'Possible' },
      { upTo: 100, label: 'Likely' },
    ],
  },
} satisfies Record<string, RangeScale>;

export function endLabelsOf(scale: RangeScale) {
  return [scale.bands[0].label, scale.bands.at(-1)!.label] as const;
}

export function verdictOf(scale: RangeScale, value: number) {
  return scale.bands.find((band) => value <= band.upTo)!.label;
}
