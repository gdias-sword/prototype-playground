'use client';

import { CelebrationMark } from './summary/celebration';
import { ResultsFigma, type DisclaimerVariant } from './results';
import { VariantSidebar } from '@/components/variant-sidebar';
import { ADAPT, GotYouAnswers, type GotYouItem } from './got-you';
import { IconChevronRight } from '@/design/icons/chevron-right';
import { IconWorld } from '@/design/icons/world';
import { IconAccessibility } from '@/design/icons/accessibility';
import { IconChevronDownSmall } from '@/design/icons/chevron-down-small';
import backPhoto from '@/design/assets/conditions/back.webp';
import neckPhoto from '@/design/assets/conditions/neck.webp';
import kneeRaiseHomePhoto from './assets/knee-raise-home.webp';
import lowerBackPhoto from './assets/back-lower.png';
import upperBackPhoto from './assets/back-upper.png';
import repFeedbackPhoto from './assets/rep-feedback.webp';
import socialProofMan from './assets/social-proof-man.png';
import socialProofWoman from './assets/social-proof-woman.jpg';
import digitalPtLunge from './assets/digital-pt-lunge.jpg';
import forbesLogo from './assets/press/forbes.svg';
import incLogo from './assets/press/inc.svg';
import fastCompanyLogo from './assets/press/fast-company.svg';
import pepsicoLogo from './assets/pepsico.svg';
import donniePhoto from './assets/members/donnie.webp';
import kellyPhoto from './assets/members/kelly.webp';
import marceloPhoto from './assets/members/marcelo.webp';
import kitPhoto from '@/design/assets/kits/sword-welcome-kit-box.webp';
import alexPhoto from '@/design/assets/specialists/alex-bevacqua.webp';
import elizabethPhoto from '@/design/assets/specialists/elizabeth-harris.webp';
import havenPhoto from '@/design/assets/specialists/haven-lineberry.webp';
import juliePhoto from '@/design/assets/specialists/julie-scott.webp';
import mayaPhoto from '@/design/assets/specialists/maya-deon.webp';
import { TextField } from '@/design/blueprints/enrollment/fields';
import {
  assetSrc,
  Container,
  SubHeader,
} from '@/design/blueprints/enrollment/shell';
import { SwordLogo } from '@/design/assets/logos/sword';
import { IconCheck } from '@/design/icons/check';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/design/components/drawer';
import { cn } from '@/design/utils';
import {
  Activity,
  Ban,
  Check,
  SlidersHorizontal,
  type LucideIcon,
  CalendarDays,
  Mail,
  Video,
  House,
  Menu,
  MessageCircle,
  Package,
  QrCode,
  Smartphone,
  Stethoscope,
  Flame,
  ShieldCheck,
  CircleCheck,
  Footprints,
  HeartHandshake,
} from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Fragment, useEffect, useState, type ReactNode } from 'react';
import {
  ALSO,
  STRUGGLES,
  AREAS,
  GENDERS,
  healthFlags,
  MINDSET_REPLY,
  MINDSET_TONES,
  QUESTION_OPTIONS,
  REASONS,
  SECTION_NAMES,
  SIDED_AREAS,
  surgeryTypes,
  TRIED_INFO,
  WANT_BACK,
  movementOptions,
  WHEN_PAIN,
  WHEN_PLANNED,
  WHEN_SURGERY,
  TIME_OF_DAY,
  WHEN_TEXT,
  type Option,
} from './content';
import {
  AreaCard,
  BackButton,
  Card,
  ChoiceCard,
  ChoiceFeedback,
  Chip,
  Consent,
  Eyebrow,
  FeatureList,
  FollowUp,
  Footer,
  GenderCard,
  GradientBackground,
  Hero,
  IconBadge,
  Insight,
  Scale,
  SectionProgress,
  AnalyzingScreen,
  ClinicianNote,
  Milestones,
  DateField,
  EndScreen,
  GoalTile,
  ListCard,
  StateSelect,
  TimeTile,
  PhoneField,
  TodayToGoal,
  QuoteCarousel,
  type MemberQuote,
  Tile,
} from './parts';

type Answers = Record<string, string | string[] | undefined>;

const EASE = [0.4, 0.8, 0.2, 1] as const;

// Same entrance as the design system's Container.
function rise(delay: number) {
  return {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  };
}
/** Screens shown without the progress bar (info, loaders, results). */
const NO_BAR = new Set([
  'callBooked',
  'gender',
  'socialProof',
  'digitalPT',
  'digitalInfo',
  'reasonInfo',
  'areaInfo',
  'triedInfo',
  'ptInfo',
  'consistencyInfo',
  'gotYou',
  'loader1',
  'summary',
  'projection',
  'okay',
  'loader2',
  'email',
  'eligibility',
  'covered',
  'account',
  'end',
  'stop',
]);

function flagInput(a: Answers) {
  return {
    gender: a.gender as string | undefined,
    area: a.area as string | undefined,
    when: a.when as string | undefined,
  };
}

function isRedFlagged(a: Answers, flags: string[]) {
  const limits = (a.limitations as string[] | undefined) ?? [];
  // Only flags still on the list count (area or duration may have changed).
  const shown = healthFlags(flagInput(a)).map((item) => item.id);
  return (
    flags.some((id) => shown.includes(id)) ||
    limits.includes('falls') ||
    limits.includes('condition')
  );
}

function buildFlow(
  a: Answers,
  pain: number,
  surgeryChance: number,
  flags: string[],
) {
  const reason = a.reason as string | undefined;
  const limits = (a.limitations as string[] | undefined) ?? [];
  const isFlagged = isRedFlagged(a, flags);
  const moves = ((a.movements as string[] | undefined) ?? []).filter(
    (m) => m !== 'none',
  );
  // Goals: what they struggle with most (clinical, back only), then what they want back.
  const goalsStart = STRUGGLES[a.area as string]
    ? [
        'struggles',
        ...(((a.struggles as string[] | undefined) ?? []).length
          ? ['bother']
          : []),
      ]
    : [];
  // Covers three use cases: pain, surgery and injury.
  const sections: string[][] = [
    [
      'reason',
      'reasonInfo',
      'also',
      'area',
      ...(SIDED_AREAS.includes(a.area as string) ? ['side'] : []),
      ...(a.area === 'back' ? ['where'] : []),
      ...(reason === 'surgery' ? ['surgeryType'] : []),
      'when',
      ...(reason === 'surgery' || reason === 'injury' ? ['restrictions'] : []),
      'pain',
      'surgeryChance',
      // Only ask about a planned surgery when they think it's more likely than not.
      ...(surgeryChance > 50 ? ['surgeryPlanned'] : []),
      // A planned surgery: ask which one and when.
      ...(surgeryChance > 50 && a.surgeryPlanned === 'yes'
        ? ['plannedSurgery', 'plannedWhen']
        : []),
      'tried',
      // Nothing tried yet: no reassurance screen needed.
      ...(((a.tried as string[] | undefined) ?? []).some(
        (id) => id !== 'nothing',
      )
        ? ['triedInfo']
        : []),
    ],
    [
      'activity',
      'timeOfDay',
      'consistencyInfo',
      'movements',
      // Skip the cause when they already told us (recovering from surgery or an injury).
      ...(moves.length && reason !== 'surgery' && reason !== 'injury'
        ? ['movementCause']
        : []),
      ...(moves.length && a.movementCause === 'surgery'
        ? ['surgeryDetails', 'surgeryWhen']
        : []),
      'limitations',
      'healthFlags',
      ...(isFlagged || moves.length || limits.some((l) => l !== 'none')
        ? ['gotYou']
        : []),
      ...(isFlagged ? ['clearance'] : []),
    ],
    [...goalsStart, 'wantBack', 'mindset'],
  ];
  void pain;
  const flow = [
    'gender',
    'socialProof',
    'digitalPT',
    'digitalInfo',
    ...sections[0],
    ...sections[1],
    // Goals come before the results, so the results can show where they want to be.
    ...goalsStart,
    'wantBack',
    // Mindset sits with the goals; its reassurance shows on the same screen.
    'mindset',
    'loader1',
    'summary',
    'projection',
    'email',
    'eligibility',
    'covered',
    'account',
    'end',
  ];
  return { flow, sections };
}

// Prototype-only: the menu lists every screen so reviewers can jump straight to it.
const JUMP_GROUPS: [string, [string, string][]][] = [
  [
    'Intro',
    [
      ['gender', 'Landing'],
      ['socialProof', 'Social proof'],
      ['digitalPT', 'Tried digital PT?'],
      ['digitalInfo', 'Info: digital PT'],
      ['reason', 'What brought you here?'],
      ['reasonInfo', 'Reason reassurance'],
      ['also', 'What else to achieve?'],
    ],
  ],
  [
    'Your condition',
    [
      ['area', 'Where do you feel pain?'],
      ['side', 'Which side?'],
      ['where', 'Where does your back hurt most?'],
      ['surgeryType', 'Type of surgery'],
      ['when', 'When did your pain start?'],
      ['restrictions', 'Restrictions'],
      ['pain', 'Pain intensity'],
      ['surgeryChance', 'Chance of surgery'],
      ['surgeryPlanned', 'Surgery planned?'],
      ['plannedSurgery', 'Which surgery (planned)'],
      ['plannedWhen', 'When is the surgery (planned)'],
      ['tried', 'What have you tried?'],
      ['triedInfo', 'What you tried: reassurance'],
    ],
  ],
  [
    'Your health',
    [
      ['activity', 'How active are you?'],
      ['timeOfDay', 'Best time for sessions'],
      ['consistencyInfo', 'Consistency info'],
      ['movements', 'Movements to avoid'],
      ['movementCause', 'How the limitation started'],
      ['surgeryDetails', 'Which surgery (limitation)'],
      ['surgeryWhen', 'When was the surgery (limitation)'],
      ['limitations', 'Limits to exercise'],
      ['healthFlags', 'Health flags'],
      ['gotYou', 'We got you'],
      ['clearance', 'Doctor clearance'],
    ],
  ],
  [
    'Your goals',
    [
      ['struggles', 'Struggling with most'],
      ['bother', 'How much it bothers you'],
      ['wantBack', 'What you want back'],
      ['mindset', 'Mindset'],
    ],
  ],
  [
    'Results',
    [
      ['loader1', 'Analyzing your answers'],
      ['summary', 'Your results'],
      ['projection', 'Your plan'],
    ],
  ],
  [
    'Sign up',
    [
      ['email', 'Email'],
      ['eligibility', 'Eligibility'],
      ['covered', 'You’re covered'],
      ['account', 'Create account'],
      ['end', 'End'],
      ['callBooked', 'End: call booked'],
      ['stop', 'Stop: workers’ comp'],
    ],
  ],
];
// Prototype-only: where each screen stands with the team.
type ScreenStatus = 'dev' | 'specs' | 'cms' | 'out';
const STATUS_TAGS: Record<ScreenStatus, [string, string]> = {
  dev: ['Ready for dev', 'bg-green-100 text-green-900'],
  specs: ['Specs not closed', 'bg-amber-100 text-amber-800'],
  cms: ['CMS', 'bg-background-brand-faded text-foreground-brand-default'],
  out: [
    'Out of scope',
    'bg-background-neutral-subtle text-foreground-neutral-faded',
  ],
};
const SCREEN_STATUS: Record<string, ScreenStatus> = {
  ...Object.fromEntries(
    [
      'gender',
      'socialProof',
      'digitalPT',
      'digitalInfo',
      'loader1',
      'email',
      'eligibility',
      'covered',
      'account',
    ].map((id) => [id, 'dev' as const]),
  ),
  ...Object.fromEntries(
    ['reason', 'reasonInfo', 'summary', 'projection'].map((id) => [
      id,
      'specs' as const,
    ]),
  ),
  ...Object.fromEntries(
    ['end', 'callBooked', 'stop'].map((id) => [id, 'out' as const]),
  ),
};
const JUMP_ORDER = JUMP_GROUPS.flatMap(([, items]) => items.map(([id]) => id));
// The member's employer in this prototype. Coverage copy uses this name.
const CLIENT = 'PepsiCo';
// Member stories from the engagement flow in Figma.
const MEMBER_QUOTES: MemberQuote[] = [
  {
    name: 'Marcelo',
    condition: 'Back pain',
    quote:
      'Sword helped me stay away from obesity… and it helped me find my path as a father so my kids have a good role model. Being able to move is a blessing.',
    photo: marceloPhoto,
  },
  {
    name: 'Kelly',
    condition: 'Foot pain',
    quote:
      'You have the power to get out of pain. It’s a very isolating feeling, and this journey has let me be so much more present. I’m excited I get to do this with my kids.',
    photo: kellyPhoto,
  },
  {
    name: 'Donnie',
    condition: 'Shoulder pain',
    quote:
      'I battled a shoulder injury for years and even had surgery in 2017 but I was still in pain. With Sword, I am pain free with a full range of movement that I didn’t have before!',
    photo: donniePhoto,
  },
  {
    name: 'Lee',
    condition: 'Thrive member',
    quote:
      'Being able to do the sessions anytime with my physical therapist’s support gave me better and faster results than conventional physical therapy. I am so grateful for my physical therapist and to Sword!',
  },
  {
    name: 'Adrienne',
    condition: 'Thrive member',
    quote:
      'I’ve done a lot of conventional physical therapy, but I love doing it with Sword. The exercises challenge me, and I can feel the evolution.',
  },
];
// Everything from "What else to achieve?" to "Mindset" comes from the CMS.
const CMS_RANGE = [JUMP_ORDER.indexOf('also'), JUMP_ORDER.indexOf('mindset')];
function screenStatus(id: string): ScreenStatus | undefined {
  const index = JUMP_ORDER.indexOf(id);
  if (index >= CMS_RANGE[0] && index <= CMS_RANGE[1]) return 'cms';
  return SCREEN_STATUS[id];
}

export default function ThriveEnrollment() {
  return (
    <VariantSidebar
      title="Thrive Enrollment"
      author="Francisca"
      groups={[
        {
          param: 'disclaimer',
          title: 'Results: disclaimer',
          options: [
            {
              id: 'review',
              label: 'Next step',
              hint: 'Sword first, then the therapist',
            },
            {
              id: 'tray',
              label: 'Tray',
              hint: 'Its own card, closing the results',
            },
            {
              id: 'footnote',
              label: 'Footnote',
              hint: 'Last line of the take',
            },
            {
              id: 'upfront',
              label: 'Up front',
              hint: 'Read before the take',
            },
          ],
        },
        {
          param: 'referral',
          title: 'Member’s state',
          options: [
            {
              id: 'needed',
              label: 'Needs a referral',
              hint: 'Adds the Wheel or OpenLoop checkbox to the care card',
            },
            { id: 'none', label: 'No referral needed' },
          ],
        },
      ]}
    >
      {({ referral, disclaimer }) => (
        <Enrollment
          referral={referral as 'needed' | 'none'}
          disclaimer={disclaimer as DisclaimerVariant}
        />
      )}
    </VariantSidebar>
  );
}

function Enrollment({
  referral,
  disclaimer,
}: {
  referral: 'needed' | 'none';
  disclaimer: DisclaimerVariant;
}) {
  const [current, setCurrent] = useState('gender');
  const [history, setHistory] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [pain, setPain] = useState(0);
  const [surgeryChance, setSurgeryChance] = useState(0);
  // Sliders: 'moving' while dragging, 'set' once released. Missing = untouched.
  // True while a tap auto-advances, so Continue doesn't flash on a first answer.
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Clicking the dimmed area beside the page list closes it.
  useEffect(() => {
    if (!isMenuOpen) return;
    const close = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (target.dataset.slot === 'drawer-viewport') setIsMenuOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [isMenuOpen]);
  const [sliders, setSliders] = useState<Record<string, 'moving' | 'set'>>({});
  const [flags, setFlags] = useState<string[]>([]);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [conditionName, setConditionName] = useState('');
  // What members type under "Something else"; Continue waits for it.
  const [writeIns, setWriteIns] = useState<Record<string, string>>({});
  const writeIn = (key: string) => ({
    value: writeIns[key] ?? '',
    onChange: (event: { target: { value: string } }) =>
      setWriteIns((all) => ({ ...all, [key]: event.target.value })),
  });
  const isBlank = (key: string) => !(writeIns[key] ?? '').trim();
  const [consents, setConsents] = useState<Record<string, boolean>>({});
  const [load, setLoad] = useState(0);
  const [slot, setSlot] = useState('');
  const [callDay, setCallDay] = useState(0);
  const [bother, setBother] = useState<Record<string, number>>({});

  const { flow, sections } = buildFlow(answers, pain, surgeryChance, flags);
  // The jump menu assumes the back (v1), like jumpTo does.
  const menuFlow = buildFlow(
    { area: 'back', ...answers },
    pain,
    surgeryChance,
    flags,
  ).flow;
  const isFlagged = isRedFlagged(answers, flags);
  const reason = (answers.reason as string) ?? 'chronic';
  const areaItem = AREAS.find((item) => item.id === answers.area) ?? AREAS[4];
  const side =
    SIDED_AREAS.includes(areaItem.id) &&
    (answers.side === 'left' || answers.side === 'right')
      ? `${answers.side} `
      : '';
  const areaName =
    areaItem.id === 'back' && answers.where
      ? answers.where === 'upper'
        ? 'upper back'
        : 'lower back'
      : `${side}${areaItem.name}`;

  // Progress bar: only question screens count; info screens hide the bar.
  const barSections = sections.map((list) =>
    list.filter((id) => !NO_BAR.has(id)),
  );
  const section = barSections.findIndex((list) => list.includes(current));
  const step = section >= 0 ? barSections[section].indexOf(current) : 0;
  const hasProgress = section >= 0;
  const canGoBack =
    history.length > 0 &&
    !['loader1', 'loader2', 'end', 'callBooked'].includes(current);

  function goTo(id: string) {
    setHistory((value) => [...value, current]);
    setCurrent(id);
  }

  // Fetch the second screen's photo on load so it shows instantly.
  useEffect(() => {
    const photo = new Image();
    photo.src = assetSrc(repFeedbackPhoto);
  }, []);

  function jumpTo(id: string) {
    // v1 is back pain only: make sure jumped-to screens talk about the back.
    if (!answers.area) setAnswers((value) => ({ ...value, area: 'back' }));
    // "We got you" plays back answers: fill a sample if none were given.
    if (id === 'gotYou' && !answers.movements && !answers.limitations)
      setAnswers((value) => ({
        ...value,
        movements: ['bend', 'lift'],
        limitations: ['aid', 'prosthesis'],
      }));
    // The planned surgery screens only show after "Yes" to a planned surgery.
    if (id === 'plannedSurgery' || id === 'plannedWhen') {
      setAnswers((value) => ({ ...value, surgeryPlanned: 'yes' }));
      setSurgeryChance((value) => Math.max(value, 60));
    }
    // The limitation's surgery screens only show after "After a surgery".
    if (id === 'surgeryDetails' || id === 'surgeryWhen')
      setAnswers((value) => ({
        ...value,
        movements: (value.movements as string[] | undefined)?.length
          ? value.movements
          : ['bend'],
        movementCause: 'surgery',
      }));
    setIsMenuOpen(false);
    goTo(id);
  }

  function next(
    nextAnswers = answers,
    nextChance = surgeryChance,
    nextFlags = flags,
  ) {
    const nextFlow = buildFlow(nextAnswers, pain, nextChance, nextFlags).flow;
    const index = nextFlow.indexOf(current);
    if (index > -1 && index < nextFlow.length - 1) goTo(nextFlow[index + 1]);
    else if (index === -1) {
      // Reached by jumping to a screen this path skips: carry on in menu order.
      const after = JUMP_ORDER.slice(JUMP_ORDER.indexOf(current) + 1);
      const target = after.find((id) => nextFlow.includes(id));
      if (target) goTo(target);
    }
  }

  function back() {
    if (!history.length) return;
    setCurrent(history[history.length - 1]);
    setHistory((value) => value.slice(0, -1));
  }

  // Single choice: tap and move on, like BetterMe.
  function answer(id: string, value: string) {
    // "Something else" stays on screen so they can write it in.
    if (
      ((id === 'surgeryType' ||
        id === 'surgeryName' ||
        id === 'plannedSurgery') &&
        value === 'other') ||
      (id === 'restrictions' && value === 'yes') ||
      (id === 'wantBack' && value === 'other')
    ) {
      setAnswers({ ...answers, [id]: value });
      return;
    }
    setIsAdvancing(true);
    const nextAnswers = { ...answers, [id]: value };
    // A new body area has its own struggles list and sides: clear the old picks.
    if (id === 'area' && value !== answers.area) {
      delete nextAnswers.struggles;
      delete nextAnswers.side;
      delete nextAnswers.movements;
    }
    setAnswers(nextAnswers);
    let nextFlags = flags;
    if (id === 'gender' && value === 'male') {
      nextFlags = flags.filter((item) => item !== 'pregnant');
      setFlags(nextFlags);
    }
    setTimeout(() => {
      if (id === 'wc' && value === 'yes') goTo('stop');
      else next(nextAnswers, surgeryChance, nextFlags);
      setIsAdvancing(false);
    }, 250);
  }

  function toggle(id: string, value: string, exclusive?: string) {
    const list = (answers[id] as string[] | undefined) ?? [];
    let nextList: string[];
    if (list.includes(value)) nextList = list.filter((item) => item !== value);
    else if (exclusive && value === exclusive) nextList = [value];
    else nextList = [...list.filter((item) => item !== exclusive), value];
    setAnswers({ ...answers, [id]: nextList });
  }

  useEffect(() => {
    if (current !== 'loader1' && current !== 'loader2') return;
    // Smooth, frame-by-frame progress over 3.5 seconds.
    setLoad(0);
    // Starts once the opening animation has settled.
    const duration = 3000;
    let start: number | null = null;
    let frame = requestAnimationFrame(function tick(time) {
      start ??= time + 900;
      const value = Math.max(
        0,
        Math.min(100, ((time - start) / duration) * 100),
      );
      setLoad(value);
      if (value < 100) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [current]);

  useEffect(() => {
    if ((current === 'loader1' || current === 'loader2') && load === 100) {
      const timer = setTimeout(() => next(), 700);
      return () => clearTimeout(timer);
    }
  });

  const writtenGoal = (writeIns.wantBack ?? '').trim();
  const goal =
    answers.wantBack === 'other' && writtenGoal
      ? {
          ...WANT_BACK.other,
          headline: writtenGoal[0].toUpperCase() + writtenGoal.slice(1),
        }
      : WANT_BACK[(answers.wantBack as string) ?? 'hiking'];

  let eyebrow: string | undefined;
  let title: ReactNode = '';
  let description: ReactNode;
  let hero: ReactNode = null;
  // Photo info screens: on desktop the photo sits left of the text.
  const timeText = TIME_OF_DAY[(answers.timeOfDay as string) ?? 'varies'];
  const isSideHero = [
    'digitalInfo',
    'areaInfo',
    'triedInfo',
    'consistencyInfo',
  ].includes(current);
  // Short reassurance screens: content sits in the middle of the page.
  const isCentered =
    current === 'reasonInfo' || current === 'gotYou' || current === 'stop';
  let content: ReactNode = null;
  let footer: ReactNode = <Footer onContinue={() => next()} />;
  // A screen with its own full layout (skips the standard header and container).
  let screen: ReactNode = null;

  function singleChoice(id: string, options: Option[], tiles = false) {
    const Choice = tiles ? Tile : ChoiceCard;
    // Coming back to an answered question: show Continue so it's clear how to move on.
    footer =
      answers[id] && !isAdvancing ? <Footer onContinue={() => next()} /> : null;
    return (
      <div
        role="radiogroup"
        className={cn(
          'grid gap-3',
          tiles && 'grid-cols-2',
          tiles && options.length > 4 && 'md:grid-cols-3',
        )}
      >
        {options.map((option) => (
          <Choice
            key={option.id}
            label={option.label}
            description={option.description}
            // Only the activity question keeps its icons.
            icon={id === 'activity' ? option.icon : undefined}
            isSelected={answers[id] === option.id}
            onSelect={() => answer(id, option.id)}
          />
        ))}
      </div>
    );
  }

  // Single choice that stays on screen: picking shows a short reply, then Continue.
  function choiceWithFeedback(
    id: string,
    options: Option[],
    reply: (value: string) => { head?: string; body: string } | null,
  ) {
    const picked = answers[id] as string | undefined;
    const feedback = picked ? reply(picked) : null;
    footer = <Footer missing={!picked && 'Choose an option to continue'} onContinue={() => next()} />;
    return (
      <div role="radiogroup" className="grid gap-3">
        {options.map((option) => (
          <div key={option.id}>
            <ChoiceCard
              label={option.label}
              description={option.description}
              isSelected={picked === option.id}
              onSelect={() => setAnswers({ ...answers, [id]: option.id })}
            />
            <ChoiceFeedback isOpen={picked === option.id && !!feedback}>
              {feedback && (
                <Insight head={feedback.head} body={feedback.body} />
              )}
            </ChoiceFeedback>
          </div>
        ))}
      </div>
    );
  }

  function multiChoice(
    id: string,
    options: Option[],
    exclusive?: string,
    isCompact = false,
    // Shown right under an option once it's picked (e.g. a text box).
    extra: Record<string, ReactNode> = {},
    // True while a picked option still needs its text filled in.
    isIncomplete = false,
  ) {
    const selected = (answers[id] as string[] | undefined) ?? [];
    // The "none" option is a secondary button under Continue, not a card.
    const noneOption = options.find((option) => option.id === exclusive);
    const choices = options.filter((option) => option.id !== exclusive);
    const picked = selected.filter((value) => value !== exclusive);
    footer = (
      <Footer
        missing={
          !picked.length
            ? 'Choose at least one option to continue'
            : isIncomplete && 'Fill in the text box to continue'
        }
        onContinue={() => next()}
        secondary={
          noneOption && {
            label: noneOption.label,
            onClick: () => {
              const nextAnswers = { ...answers, [id]: [noneOption.id] };
              setAnswers(nextAnswers);
              next(nextAnswers);
            },
          }
        }
      />
    );
    return (
      <div role="group" className={cn('grid', isCompact ? 'gap-2' : 'gap-3')}>
        {choices.map((option) => (
          <ChoiceCard
            key={option.id}
            label={option.label}
            description={option.description}
            isMulti
            isSelected={picked.includes(option.id)}
            onSelect={() => toggle(id, option.id, exclusive)}
          >
            {extra[option.id]}
          </ChoiceCard>
        ))}
      </div>
    );
  }

  // A slider card: empty until touched; the verdict shows once they let go.
  function sliderCard({
    id,
    value,
    format = (n: number) => String(n),
    verdict,
    min,
    max,
    step,
    label,
    lowLabel,
    highLabel,
    onChange,
  }: {
    id: string;
    value: number;
    format?: (n: number) => string;
    verdict: (n: number) => string;
    min: number;
    max: number;
    step?: number;
    label: string;
    lowLabel: string;
    highLabel: string;
    onChange: (n: number) => void;
  }) {
    const state = sliders[id];
    footer = <Footer missing={state !== 'set' && 'Move the slider to continue'} onContinue={() => next()} />;
    return (
      <Card className="gap-6 py-8">
        <div className="flex min-h-[88px] flex-col items-center justify-center gap-1">
          {state ? (
            <span className="text-display-large-strong text-foreground-brand-default">
              {format(value)}
            </span>
          ) : (
            <span className="text-display-large-strong text-foreground-neutral-faded">
              –
            </span>
          )}
          <span
            className={cn(
              'transition-opacity',
              state === 'set'
                ? 'text-body-large-strong'
                : !state
                  ? 'text-body-medium-default text-foreground-neutral-faded'
                  : 'opacity-0',
            )}
          >
            {state === 'set'
              ? verdict(value)
              : !state
                ? 'Slide or tap to choose'
                : '\u00a0'}
          </span>
        </div>
        <Scale
          value={value}
          min={min}
          max={max}
          step={step}
          label={label}
          lowLabel={lowLabel}
          highLabel={highLabel}
          isEmpty={!state}
          onChange={(n) => {
            onChange(n);
            setSliders((all) => ({ ...all, [id]: 'moving' }));
          }}
          onRelease={(n) => {
            onChange(n);
            setSliders((all) => ({ ...all, [id]: 'set' }));
          }}
        />
      </Card>
    );
  }

  const whenOptions = reason === 'surgery' ? WHEN_SURGERY : WHEN_PAIN;

  // Shared by the results and plan screens.
  const painWord =
    pain === 0
      ? 'No pain'
      : pain <= 3
        ? 'Mild'
        : pain <= 6
          ? 'Moderate'
          : 'Severe';
  const struggleIds = (answers.struggles as string[] | undefined) ?? [];
  const struggleLabels = (STRUGGLES[areaItem.id] ?? [])
    .filter((item) => struggleIds.includes(item.id))
    .map((item) => item.label);

  // One screen with a slider for each struggle they picked.
  if (current === 'bother') {
    const list = STRUGGLES[areaItem.id] ?? STRUGGLES.back;
    const pickedIds = (answers.struggles as string[] | undefined) ?? [];
    const items = list.filter((option) => pickedIds.includes(option.id));
    const shown = items.length ? items : list.slice(0, 1);
    const verdict = (n: number) =>
      n === 0
        ? 'Not at all'
        : n <= 3
          ? 'A little'
          : n <= 6
            ? 'Quite a bit'
            : 'Severely';
    {
      title =
        shown.length === 1
          ? 'How much does this bother you right now?'
          : 'How much do these bother you right now?';
      const allSet = shown.every(
        (item) => sliders[`bother:${item.id}`] === 'set',
      );
      footer = <Footer missing={!allSet && 'Move every slider to continue'} onContinue={() => next()} />;
      const setValue = (id: string, n: number, state: 'moving' | 'set') => {
        setBother((all) => ({ ...all, [id]: n }));
        setSliders((all) => ({ ...all, [id]: state }));
      };
      content = (
        <div className="flex flex-col gap-4">
          {shown.map((item) => {
            const id = `bother:${item.id}`;
            const state = sliders[id];
            const value = bother[id] ?? 0;
            // The full sentence, with the activity in bold.
            const words = (item.description ?? item.label).split(' ');
            return (
              <Card key={id} className="gap-5 p-5">
                {/* The score sits on the right, level with the sentence. Its
                    column keeps one width, so the sentence never reflows. */}
                <div className="flex items-start justify-between gap-3">
                  <p className="text-body-large-default">
                    <strong className="font-semibold">{words[0]}</strong>{' '}
                    {words.slice(1).join(' ')}
                  </p>
                  <div className="flex w-20 shrink-0 flex-col items-center">
                    <span
                      className={cn(
                        'text-title-large-strong',
                        state
                          ? 'text-foreground-brand-default'
                          : 'text-foreground-neutral-faded',
                      )}
                    >
                      {state ? value : '–'}
                    </span>
                    <span className="text-body-small-strong text-foreground-neutral-faded whitespace-nowrap">
                      {state === 'set' ? verdict(value) : ' '}
                    </span>
                  </div>
                </div>
                <Scale
                  value={value}
                  min={0}
                  max={10}
                  label={`How bothersome ${item.label.toLowerCase()} is, from 0 to 10`}
                  lowLabel="0 · Not at all"
                  highLabel="10 · Completely"
                  isEmpty={!state}
                  onChange={(n) => setValue(id, n, 'moving')}
                  onRelease={(n) => setValue(id, n, 'set')}
                />
              </Card>
            );
          })}
        </div>
      );
    }
  }

  switch (current) {
    case 'struggles': {
      const picked = (answers.struggles as string[] | undefined) ?? [];
      title = 'What are you struggling with most right now?';
      description =
        'Choose up to 2. Your plan will focus on getting you back to doing them with ease.';
      content = (
        <div role="group" className="grid gap-2">
          {(STRUGGLES[areaItem.id] ?? []).map((option) => {
            const isSelected = picked.includes(option.id);
            const isFull = picked.length >= 2 && !isSelected;
            return (
              <div key={option.id} className={cn(isFull && 'opacity-50')}>
                <ChoiceCard
                  label={option.label}
                  description={option.description}
                  isMulti
                  isSelected={isSelected}
                  onSelect={() => {
                    if (isFull) return;
                    setAnswers({
                      ...answers,
                      struggles: isSelected
                        ? picked.filter((value) => value !== option.id)
                        : [...picked, option.id],
                    });
                  }}
                />
              </div>
            );
          })}
        </div>
      );
      footer = <Footer missing={!picked.length && 'Choose at least one option to continue'} onContinue={() => next()} />;
      break;
    }
    case 'gender': {
      // Figma "Intro": centered title, two photo cards, a text link and legal copy.
      screen = (
        <div className="mx-auto flex w-full max-w-(--breakpoint-md) flex-col items-center gap-10 px-6 pt-6 pb-28 lg:px-0 lg:py-8">
          <motion.div
            {...rise(0)}
            className="text-foreground-neutral-default flex flex-col items-center gap-4 text-center"
          >
            <h1 className="font-serif text-[28px] leading-9 tracking-[-0.4px] lg:text-[42px] lg:leading-[50px]">
              Physical therapy from home
            </h1>
            <p className="text-body-large-default max-w-[320px] tracking-[0.2px] lg:max-w-none">
              Choose your gender to start building your personalized plan
            </p>
          </motion.div>
          <motion.div
            {...rise(0.15)}
            role="radiogroup"
            className="flex w-full gap-4"
          >
            {GENDERS.map((item) => (
              <GenderCard
                key={item.id}
                label={item.label}
                image={item.image}
                imageClassName={
                  item.id === 'female'
                    ? 'origin-[49%_5%] scale-[1.35]'
                    : 'origin-[42%_0%] scale-[1.35]'
                }
                onSelect={() => answer('gender', item.id)}
              />
            ))}
          </motion.div>
          <motion.div
            {...rise(0.3)}
            className="-mt-4 flex flex-col items-center gap-6"
          >
            <button
              type="button"
              onClick={() => answer('gender', 'other')}
              className="text-body-medium-strong text-foreground-neutral-default group flex h-12 cursor-pointer items-center justify-center gap-2 px-4 tracking-[0.2px]"
            >
              Other or prefer not to say
              <IconChevronRight className="size-5 transition-transform group-hover:translate-x-0.5" />
            </button>
            <p className="text-body-small-default text-foreground-neutral-faded max-w-[400px] text-center leading-[18px]">
              By continuing, you agree to our{' '}
              <a
                href="https://legal.swordhealth.com/members/terms-and-conditions"
                target="_blank"
                rel="noreferrer"
                className="text-foreground-neutral-default font-semibold underline underline-offset-2"
              >
                Terms and Conditions
              </a>{' '}
              and to the processing of your health data as described in our{' '}
              <a
                href="https://legal.swordhealth.com/members/privacy-statement"
                target="_blank"
                rel="noreferrer"
                className="text-foreground-neutral-default font-semibold underline underline-offset-2"
              >
                Privacy Statement
              </a>
              .
            </p>
          </motion.div>
        </div>
      );
      // Mobile only: on desktop the header has the Log in button.
      footer = (
        <div className="absolute inset-x-0 bottom-0 px-6 py-6 lg:hidden">
          <p className="text-body-medium-default text-foreground-neutral-default text-center tracking-[0.2px]">
            Already have an account?{' '}
            <a
              href="#login"
              className="text-foreground-brand-default text-body-medium-strong"
            >
              Log in
            </a>
          </p>
        </div>
      );
      break;
    }
    case 'socialProof': {
      // Matches the gender they picked: men, women, or everyone.
      // Figma has one version per gender: number, who, and photo.
      const proof =
        answers.gender === 'male'
          ? { count: '150,000+', who: 'men', photo: socialProofMan }
          : answers.gender === 'female'
            ? { count: '100,000+', who: 'women', photo: socialProofWoman }
            : { count: '250,000+', who: 'people', photo: socialProofWoman };
      screen = (
        <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-center gap-10 px-6 pt-4 pb-32 lg:flex-row lg:items-center lg:gap-20 lg:px-0 lg:pt-8 lg:pb-28">
          <motion.img
            {...rise(0.1)}
            alt=""
            src={assetSrc(proof.photo)}
            fetchPriority="high"
            decoding="async"
            className="bg-background-neutral-faded aspect-[327/327] w-full rounded-3xl object-cover object-top lg:w-0 lg:min-w-0 lg:flex-1"
          />
          <div className="flex w-full flex-col items-center gap-10 text-center lg:w-0 lg:min-w-0 lg:flex-1 lg:items-start lg:text-left">
            <motion.div
              {...rise(0.3)}
              className="text-foreground-neutral-default flex flex-col items-center gap-2 lg:items-start"
            >
              <p className="font-serif text-[56px] leading-[64px] tracking-[-0.6px] lg:text-[80px] lg:leading-[88px]">
                {proof.count}
              </p>
              <h1 className="font-serif text-[20px] leading-7 tracking-[-0.2px] lg:text-[28px] lg:leading-9 lg:tracking-[-0.4px]">
                {proof.who} are feeling better and getting back to the things
                they love with Sword.
              </h1>
            </motion.div>
            <motion.div
              {...rise(0.5)}
              className="flex flex-col items-center gap-6 lg:items-start"
            >
              <p className="text-body-large-default text-foreground-neutral-faded">
                Featured in
              </p>
              <div className="flex items-center justify-center gap-10 opacity-80">
                <img
                  alt="Forbes"
                  src={assetSrc(forbesLogo)}
                  className="h-4 w-16 lg:h-5 lg:w-20"
                />
                <img
                  alt="Inc."
                  src={assetSrc(incLogo)}
                  className="h-4 w-[46px] lg:h-5 lg:w-[58px]"
                />
                <img
                  alt="Fast Company"
                  src={assetSrc(fastCompanyLogo)}
                  className="h-4 w-28 lg:h-5 lg:w-[140px]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      );
      break;
    }
    case 'digitalPT':
      title = 'Have you tried digital physical therapy before?';
      content = singleChoice('digitalPT', QUESTION_OPTIONS.digitalPT);
      break;
    case 'digitalInfo':
      // Figma: square photo of a member lunging while the app counts reps.
      hero = (
        <div className="bg-background-neutral-faded relative aspect-square w-full overflow-hidden rounded-3xl">
          <img
            alt="A member doing a side lunge at home while her phone tracks her movement and counts reps."
            src={assetSrc(digitalPtLunge)}
            fetchPriority="high"
            decoding="async"
            className="absolute top-[-21.3%] left-[-78.06%] h-[154.74%] w-[235.08%] max-w-none object-cover"
          />
        </div>
      );
      {
        const hasTried =
          answers.digitalPT === 'yes' ||
          ((answers.tried as string[] | undefined) ?? []).includes('digital');
        title = hasTried
          ? 'Sword takes digital physical therapy further'
          : 'Think of it as physical therapy, at home';
        description = hasTried ? (
          <>
            A{' '}
            <strong className="font-semibold">
              licensed physical therapist
            </strong>{' '}
            builds every session around your goals, and you get real-time
            feedback on every exercise.
          </>
        ) : (
          <>
            Your physical therapist plans your sessions.{' '}
            <strong className="font-bold">
              Your phone walks you through each exercise
            </strong>{' '}
            and lets you know if you need to adjust.
          </>
        );
      }
      break;
    case 'reason': {
      title = 'What brought you here?';
      const picked = answers.reason as string | undefined;
      content = (
        <div className="flex flex-col gap-4">
          <div role="radiogroup" className="grid gap-3">
            {Object.entries(REASONS).map(([id, item]) => (
              <ChoiceCard
                key={id}
                label={item.label}
                icon={item.icon}
                isSelected={picked === id}
                onSelect={() => answer('reason', id)}
              />
            ))}
          </div>
        </div>
      );
      footer =
        picked && !isAdvancing ? <Footer onContinue={() => next()} /> : null;
      break;
    }
    case 'reasonInfo': {
      const item = REASONS[reason];
      hero = <IconBadge icon={item.infoIcon} size="small" />;
      title = item.head;
      description = item.body;
      break;
    }
    case 'also':
      // Builds on the goal they just picked.
      title = `Beyond ${
        reason === 'surgery'
          ? 'recovering from surgery'
          : reason === 'injury'
            ? 'recovering from your injury'
            : 'overcoming pain'
      }, is there anything else you would like to achieve with Sword?`;
      description = 'Choose all that apply.';
      content = multiChoice(
        'also',
        [...ALSO]
          // After surgery, "Prevent surgery" goes last, just before "Nothing more".
          .sort((x, y) => {
            if (reason !== 'surgery') return 0;
            const rank = (id: string) =>
              id === 'none' ? 2 : id === 'surgery' ? 1 : 0;
            return rank(x.id) - rank(y.id);
          }),
        'none',
      );
      break;
    case 'area':
      title =
        reason === 'surgery'
          ? 'Where did you have surgery?'
          : reason === 'injury'
            ? 'Where was your injury?'
            : 'Where do you feel pain or stiffness?';
      if (reason === 'chronic')
        description = 'Pick the one that bothers you most.';
      // Coming back to an answered question: show Continue so it's clear how to move on.
      footer =
        answers['area'] && !isAdvancing ? (
          <Footer onContinue={() => next()} />
        ) : null;
      content = (
        // Figma condition selection: photo cards, two per row from tablet up.
        <div role="radiogroup" className="grid gap-4 md:grid-cols-2">
          {AREAS.map((item) => (
            <ListCard
              key={item.id}
              label={item.label}
              image={item.thumb}
              isSelected={answers.area === item.id}
              onSelect={() => answer('area', item.id)}
            />
          ))}
        </div>
      );
      break;
    case 'areaInfo':
      hero = (
        <img
          alt=""
          src={assetSrc(areaItem.image)}
          className="bg-background-neutral-faded aspect-4/3 w-full rounded-3xl object-cover"
        />
      );
      title = `${areaItem.label} pain is one of the most common things we help with`;
      description = `Your physical therapist will build your plan around your ${areaName} and adjust it as you start to feel better.`;
      break;
    case 'side':
      title =
        reason === 'surgery'
          ? `Which ${areaItem.name} did you have surgery on?`
          : reason === 'injury'
            ? `Which ${areaItem.name} did you injure?`
            : `Which ${areaItem.name} hurts more?`;
      content = singleChoice(
        'side',
        // "About the same" only makes sense when comparing pain.
        reason && reason !== 'chronic'
          ? QUESTION_OPTIONS.side.map((option) =>
              option.id === 'both' ? { ...option, label: 'Both' } : option,
            )
          : QUESTION_OPTIONS.side,
      );
      break;
    case 'where':
      title =
        reason === 'injury'
          ? 'Where in your back is your injury?'
          : reason === 'surgery'
            ? 'Where in your back did you have surgery?'
            : 'Where does your back hurt the most?';
      // Coming back to an answered question: show Continue so it's clear how to move on.
      footer =
        answers['where'] && !isAdvancing ? (
          <Footer onContinue={() => next()} />
        ) : null;
      content = (
        <div role="radiogroup" className="grid gap-3">
          {[
            { id: 'upper', label: 'Upper or middle back' },
            { id: 'lower', label: 'Lower back' },
          ].map((item) => (
            <ChoiceCard
              key={item.id}
              label={item.label}
              isSelected={answers.where === item.id}
              onSelect={() => answer('where', item.id)}
            />
          ))}
        </div>
      );
      break;
    case 'surgeryType':
      title = 'What surgery did you have?';
      content = (
        <div role="radiogroup" className="grid gap-3">
          {surgeryTypes(areaItem.id).map((option) => (
            <ChoiceCard
              key={option.id}
              label={option.id === 'other' ? 'Something else' : option.label}
              isSelected={answers.surgeryType === option.id}
              onSelect={() => answer('surgeryType', option.id)}
            >
              {option.id === 'other' && (
                <TextField
                  aria-label="What surgery did you have?"
                  autoFocus
                  placeholder="Type the name of your surgery"
                  {...writeIn('surgeryType')}
                />
              )}
            </ChoiceCard>
          ))}
        </div>
      );
      footer =
        answers.surgeryType && !isAdvancing ? (
          <Footer
            missing={
              answers.surgeryType === 'other' &&
              isBlank('surgeryType') &&
              'Type the name of your surgery to continue'
            }
            onContinue={() => next()}
          />
        ) : null;
      break;
    case 'when':
      title =
        reason === 'surgery'
          ? 'When was your surgery?'
          : reason === 'injury'
            ? 'When did your injury happen?'
            : 'When did your pain start?';
      content = singleChoice(
        'when',
        whenOptions.map(({ id, label }) => ({ id, label })),
      );
      break;
    case 'restrictions':
      // After surgery there's always a surgeon; after an injury there may be no one.
      if (reason === 'surgery') {
        title = 'Has your surgeon given you any exercise restrictions?';
      } else {
        title =
          'Has a doctor or another health professional told you to avoid any movements?';
      }
      content = (
        <div role="radiogroup" className="grid gap-3">
          {[
            ...QUESTION_OPTIONS.restrictions,
            ...(reason === 'surgery'
              ? []
              : [{ id: 'noone', label: 'I haven’t seen anyone about it' }]),
          ].map((option) => (
            <ChoiceCard
              key={option.id}
              label={option.label}
              isSelected={answers.restrictions === option.id}
              onSelect={() => answer('restrictions', option.id)}
            >
              {option.id === 'yes' && (
                <TextField
                  aria-label="What were you told to avoid?"
                  autoFocus
                  placeholder="What were you told to avoid?"
                  {...writeIn('restrictions')}
                />
              )}
            </ChoiceCard>
          ))}
        </div>
      );
      footer =
        answers.restrictions === 'yes' && !isAdvancing ? (
          <Footer
            missing={
              isBlank('restrictions') &&
              'Tell us what to avoid to continue'
            }
            onContinue={() => next()}
          />
        ) : null;
      break;
    case 'pain':
      title = `How intense has your ${areaItem.name} pain been in the last 7 days?`;
      content = (
        <div className="flex flex-col gap-4">
          {sliderCard({
            id: 'pain',
            value: pain,
            verdict: (n) =>
              n === 0
                ? 'No pain'
                : n <= 3
                  ? 'Mild'
                  : n <= 6
                    ? 'Moderate'
                    : 'Severe',
            min: 0,
            max: 10,
            label: 'Pain from 0 to 10',
            lowLabel: '0 · No pain',
            highLabel: '10 · Worst imaginable',
            onChange: setPain,
          })}
          {sliders.pain === 'set' && pain >= 7 && (
            <motion.div {...rise(0)}>
              <Insight
                head="That sounds like a lot to manage"
                body="Your physical therapist will keep a close eye on this as your program gets going."
              />
            </motion.div>
          )}
        </div>
      );
      break;
    case 'surgeryChance': {
      title =
        reason === 'surgery'
          ? `How likely do you think it is that you’ll need another ${areaItem.name} surgery in the next year?`
          : `How likely do you think it is that you’ll need ${areaItem.name} surgery in the next year?`;
      description = 'An estimate is all we need.';
      content = (
        <div className="flex flex-col gap-4">
          {sliderCard({
            id: 'surgeryChance',
            value: surgeryChance,
            format: (n) => `${n}%`,
            verdict: (n) =>
              n < 30 ? 'Unlikely' : n < 70 ? 'Possible' : 'Likely',
            min: 0,
            max: 100,
            step: 10,
            label: 'Chance of needing surgery, from 0 to 100 percent',
            lowLabel: '0% · No chance',
            highLabel: '100% · Certain',
            onChange: setSurgeryChance,
          })}
        </div>
      );
      break;
    }
    case 'surgeryPlanned':
      title =
        reason === 'surgery'
          ? 'Do you have another surgery planned?'
          : 'Do you have a surgery planned?';
      content = singleChoice('surgeryPlanned', QUESTION_OPTIONS.surgeryPlanned);
      break;
    case 'plannedSurgery':
      title = 'What surgery do you have planned?';
      content = (
        <div role="radiogroup" className="grid gap-3">
          {surgeryTypes(areaItem.id).map((option) => (
            <ChoiceCard
              key={option.id}
              label={option.id === 'other' ? 'Something else' : option.label}
              isSelected={answers.plannedSurgery === option.id}
              onSelect={() => answer('plannedSurgery', option.id)}
            >
              {option.id === 'other' && (
                <TextField
                  aria-label="What surgery is planned?"
                  autoFocus
                  placeholder="Type the name of your surgery"
                  {...writeIn('plannedSurgery')}
                />
              )}
            </ChoiceCard>
          ))}
        </div>
      );
      footer =
        answers.plannedSurgery && !isAdvancing ? (
          <Footer
            missing={
              answers.plannedSurgery === 'other' &&
              isBlank('plannedSurgery') &&
              'Type the name of your surgery to continue'
            }
            onContinue={() => next()}
          />
        ) : null;
      break;
    case 'plannedWhen':
      title = 'When is your surgery planned?';
      content = singleChoice(
        'plannedWhen',
        WHEN_PLANNED.map(({ id, label }) => ({ id, label })),
      );
      break;
    case 'tried':
      title = 'What have you tried so far to relieve your pain?';
      description = 'Choose all that apply.';
      content = multiChoice('tried', QUESTION_OPTIONS.tried, 'nothing');
      break;
    case 'triedInfo': {
      const tried = (answers.tried as string[] | undefined) ?? [];
      const key =
        ['inperson', 'meds', 'inject', 'chiro'].find((id) =>
          tried.includes(id),
        ) ?? 'nothing';
      const [head, body] = TRIED_INFO[key];
      hero = (
        <img
          alt="A woman doing a knee raise in her living room while the app counts her reps"
          src={assetSrc(kneeRaiseHomePhoto)}
          className="bg-background-neutral-faded aspect-video w-full rounded-3xl object-cover lg:aspect-4/3"
        />
      );
      title = head;
      description = body;
      break;
    }
    case 'ptInfo': {
      const around: [string, string][] = [
        ['top-[14%] left-[16%]', 'size-12'],
        ['top-[10%] right-[14%]', 'size-14'],
        ['bottom-[10%] left-[12%]', 'size-20'],
        ['bottom-[18%] right-[10%]', 'size-16'],
      ];
      hero = (
        <Hero className="min-h-64 lg:min-h-80">
          <img
            alt=""
            src={assetSrc(mayaPhoto)}
            className="border-background-neutral-default size-32 rounded-full border-4 object-cover lg:size-40"
          />
          {[juliePhoto, alexPhoto, elizabethPhoto, havenPhoto].map(
            (photo, index) => (
              <img
                key={index}
                alt=""
                src={assetSrc(photo)}
                className={cn(
                  'border-background-neutral-default absolute rounded-full border-2 object-cover',
                  around[index][0],
                  around[index][1],
                )}
              />
            ),
          )}
        </Hero>
      );
      title = 'A physical therapist will build your plan';
      description =
        'They’ll review your answers and adjust your plan as you get better.';
      break;
    }
    case 'activity':
      title = 'How active have you been lately?';
      content = singleChoice('activity', QUESTION_OPTIONS.activity);
      break;
    case 'timeOfDay':
      title = 'When is it most convenient for you to do your sessions?';
      footer =
        answers.timeOfDay && !isAdvancing ? (
          <Footer onContinue={() => next()} />
        ) : null;
      content = (
        <div role="radiogroup" className="grid gap-4 md:grid-cols-2">
          {QUESTION_OPTIONS.timeOfDay.map((option) => (
            <TimeTile
              key={option.id}
              id={option.id}
              label={option.label}
              icon={option.icon}
              isSelected={answers.timeOfDay === option.id}
              onSelect={() => answer('timeOfDay', option.id)}
            />
          ))}
        </div>
      );
      break;
    case 'consistencyInfo': {
      const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
      const minutes = [12, 10, 15, 12, 11, 14, 12];
      hero = (
        <Hero className="aspect-4/3 min-h-0 w-full">
          <div className="relative w-full max-w-sm lg:max-w-md">
            <div className="bg-background-neutral-default flex flex-col gap-6 rounded-3xl p-5 shadow-[0_12px_40px_rgb(0_0_0/0.08)] lg:p-6">
              <div className="flex items-center justify-between">
                <span className="text-body-medium-strong flex items-center gap-2">
                  <Flame className="text-foreground-brand-default size-5 fill-current" />
                  7-day streak
                </span>
                <span className="text-body-small-default text-foreground-neutral-faded">
                  This week
                </span>
              </div>
              <div className="flex justify-between">
                {days.map((day, index) => (
                  <span
                    key={index}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <motion.span
                      initial={{ scale: 0.3, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        delay: 0.5 + index * 0.12,
                        type: 'spring',
                        stiffness: 400,
                        damping: 20,
                      }}
                      className="bg-background-brand-default text-foreground-neutral-inverse flex size-8 items-center justify-center rounded-full lg:size-9"
                    >
                      <IconCheck className="size-4" />
                    </motion.span>
                    <span className="text-body-small-strong">{day}</span>
                    <span className="text-body-small-default text-foreground-neutral-faded">
                      {minutes[index]}m
                    </span>
                  </span>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.4 }}
              className="bg-background-neutral-default text-body-small-strong absolute right-3 -bottom-5 flex items-center gap-2 rounded-full py-2 pr-4 pl-2 shadow-[0_8px_24px_rgb(0_0_0/0.1)] lg:-right-4"
            >
              <span className="bg-background-brand-default/10 text-foreground-brand-default flex size-6 items-center justify-center rounded-full">
                <IconCheck className="size-3.5" />
              </span>
              Session done · 12 min
            </motion.div>
          </div>
        </Hero>
      );
      title = `A short session ${timeText}`;
      description = (
        <>
          Sessions take 10 to 15 minutes and you can do them anywhere.
          Consistency is what makes physical therapy work, and daily sessions
          get you results faster.
        </>
      );
      break;
    }
    case 'limitations':
      title = 'Does anything make exercise harder for you?';
      description = 'Choose all that apply.';
      content = multiChoice(
        'limitations',
        QUESTION_OPTIONS.limitations,
        'none',
        true,
        {
          condition: (
            <TextField
              aria-label="Your medical condition"
              autoFocus
              placeholder="Which condition? For example, asthma or heart failure"
              value={conditionName}
              onChange={(event) => setConditionName(event.target.value)}
            />
          ),
        },
        ((answers.limitations as string[] | undefined) ?? []).includes(
          'condition',
        ) && !conditionName.trim(),
      );
      break;
    case 'movements':
      title = 'Are there any movements you can’t do or need to avoid?';
      description =
        'Your physical therapist will use this to tailor your plan.';
      content = multiChoice(
        'movements',
        movementOptions(answers.area as string | undefined),
        'none',
        true,
        {
          other: (
            <TextField
              aria-label="Which other movement?"
              autoFocus
              placeholder="Which movement?"
              {...writeIn('movement')}
            />
          ),
        },
        ((answers.movements as string[] | undefined) ?? []).includes('other') &&
          isBlank('movement'),
      );
      break;
    case 'movementCause':
      title = 'How did that limitation start?';
      content = singleChoice('movementCause', QUESTION_OPTIONS.movementCause);
      break;
    // Same two screens as the surgery path: which surgery, then when.
    case 'surgeryDetails':
      title = 'What surgery did you have?';
      content = (
        <div role="radiogroup" className="grid gap-3">
          {surgeryTypes(areaItem.id).map((option) => (
            <ChoiceCard
              key={option.id}
              label={option.id === 'other' ? 'Something else' : option.label}
              isSelected={answers.surgeryName === option.id}
              onSelect={() => answer('surgeryName', option.id)}
            >
              {option.id === 'other' && (
                <TextField
                  aria-label="What surgery did you have?"
                  autoFocus
                  placeholder="Type the name of your surgery"
                  {...writeIn('surgeryName')}
                />
              )}
            </ChoiceCard>
          ))}
        </div>
      );
      footer =
        answers.surgeryName && !isAdvancing ? (
          <Footer
            missing={
              answers.surgeryName === 'other' &&
              isBlank('surgeryName') &&
              'Type the name of your surgery to continue'
            }
            onContinue={() => next()}
          />
        ) : null;
      break;
    case 'surgeryWhen':
      title = 'When was your surgery?';
      content = singleChoice(
        'surgeryWhen',
        WHEN_SURGERY.map(({ id, label }) => ({ id, label })),
      );
      break;
    case 'healthFlags': {
      const list = healthFlags(flagInput(answers));
      const ids = list.map((item) => item.id);
      title = 'Has any of this happened to you?';
      description =
        'Tap any that sound like you. It helps your physical therapist keep you safe.';
      content = (
        <div role="group" className="grid gap-2">
          {list.map((item) => (
            <ChoiceCard
              key={item.id}
              label={item.label}
              description={item.description}
              isMulti
              isSelected={flags.includes(item.id)}
              onSelect={() =>
                setFlags((all) =>
                  all.includes(item.id)
                    ? all.filter((value) => value !== item.id)
                    : [...all, item.id],
                )
              }
            >
              {item.id === 'other' && (
                <TextField
                  aria-label="What else should we know?"
                  autoFocus
                  placeholder="Tell us in your own words"
                  {...writeIn('health')}
                  onFocus={(event) =>
                    event.currentTarget.scrollIntoView({
                      behavior: 'smooth',
                      block: 'center',
                    })
                  }
                />
              )}
            </ChoiceCard>
          ))}
        </div>
      );
      footer = (
        <Footer
          missing={
            !flags.some((value) => ids.includes(value))
              ? 'Choose at least one option to continue'
              : flags.includes('other') &&
                isBlank('health') &&
                'Fill in the text box to continue'
          }
          onContinue={() => next()}
          secondary={{
            label: 'No, none of these',
            onClick: () => {
              const nextFlags = flags.filter((value) => !ids.includes(value));
              setFlags(nextFlags);
              next(answers, surgeryChance, nextFlags);
            },
          }}
        />
      );
      break;
    }
    case 'gotYou': {
      // Play back what they told us, so "we got you" is concrete.
      const moveIds = (
        (answers.movements as string[] | undefined) ?? []
      ).filter((id) => id !== 'none');
      const limitIds = (
        (answers.limitations as string[] | undefined) ?? []
      ).filter((id) => id !== 'none');
      // Each answer is paired with what we'll do about it.
      const items: GotYouItem[] = [
        ...movementOptions(answers.area as string | undefined)
          .filter((item) => moveIds.includes(item.id))
          .map((item) => ({
            // "Something else" shows what they wrote.
            label:
              item.id === 'other' && !isBlank('movement')
                ? (writeIns.movement ?? '').trim()
                : item.label,
            adapt: ADAPT.movement,
            icon: Activity,
          })),
        ...QUESTION_OPTIONS.limitations
          .filter((item) => limitIds.includes(item.id))
          .map((item) => ({
            label:
              item.id === 'condition' && conditionName.trim()
                ? conditionName.trim()[0].toUpperCase() +
                  conditionName.trim().slice(1)
                : item.label,
            adapt: ADAPT[item.id] ?? 'Your sessions will be adjusted for this',
            icon: item.icon ?? SlidersHorizontal,
          })),
      ];
      hero = <IconBadge icon={Check} size="small" />;
      title = 'We got you!';
      description =
        'Your physical therapist will adapt your sessions to what you told us.';
      content = items.length > 0 && <GotYouAnswers items={items} />;
      break;
    }
    case 'clearance':
      title =
        'Has a doctor cleared you for a light to moderate exercise program?';
      content = choiceWithFeedback(
        'clearance',
        QUESTION_OPTIONS.clearance,
        (value) =>
          value === 'yes'
            ? {
                body: 'Great, you’re ready to go!',
              }
            : value === 'no'
              ? {
                  head: 'No problem',
                  body: 'A member of your care team will go over this with you on your onboarding call and decide the best next steps for your care.',
                }
              : null,
      );
      break;
    case 'loader1': {
      screen = (
        <AnalyzingScreen
          title="Analyzing your answers"
          load={load}
          items={[
            `Reviewing your ${areaName} pain and goals`,
            'Checking your health answers',
            'Building your care profile',
          ]}
        />
      );
      footer = null;
      break;
    }
    case 'summary': {
      const Area = areaName[0].toUpperCase() + areaName.slice(1);
      eyebrow = 'Your results';
      title = 'Here’s where you are, and where you’re going';
      footer = <Footer label="See my plan" onContinue={() => next()} />;
      {
        // Jumped here without answering: show sample answers.
        const isSample = !struggleIds.length;
        const struggleList = STRUGGLES[areaItem.id] ?? [];
        const shownPain = isSample ? 7 : pain;
        const shown = isSample
          ? struggleList.slice(0, 2).map((item, index) => ({
              ...item,
              value: [6, 3][index],
            }))
          : struggleList
              .filter((item) => struggleIds.includes(item.id))
              .map((item) => ({
                ...item,
                value: bother[`bother:${item.id}`] ?? 0,
              }));
        const first = shown[0]?.label.toLowerCase();
        const areaLabel =
          answers.where === 'upper'
            ? 'Upper back'
            : answers.where === 'lower'
              ? 'Lower back'
              : Area;
        // Our take: what the answers mean, then how we'll start. Copy to be reviewed by clinical.
        const headline =
          reason === 'surgery'
            ? `Recovering from ${areaName} surgery takes time, and the right exercise helps you get your strength back.`
            : reason === 'injury'
              ? `${areaLabel} injuries like yours usually heal well with the right exercise.`
              : `${areaLabel} pain like yours usually responds well to the right exercise.`;
        const easier = first ? ` that make ${first} easier` : '';
        const start =
          reason === 'surgery' && shownPain < 7
            ? `We’ll start gently, following your surgeon’s guidance, with movements${easier}.`
            : shownPain >= 7
              ? `Because your pain is high right now, we’ll start gently, with movements${easier}.`
              : shownPain >= 4
                ? `We’ll start with gentle mobility, with movements${easier}.`
                : `Since your pain is mild, we can focus on strength early${first ? `, so ${first} gets easier` : ''}.`;
        title = 'Here’s where you are today';
        content = (
          <ResultsFigma
            areaLabel={areaLabel}
            areaThumb={
              answers.where === 'upper'
                ? upperBackPhoto
                : answers.where === 'lower'
                  ? lowerBackPhoto
                  : areaItem.thumb
            }
            pain={shownPain}
            when={
              (answers.when as string | undefined) ??
              (isSample ? '2to4' : undefined)
            }
            struggles={shown.map((item) => ({
              label: item.label,
              value: item.value,
              icon: item.icon,
            }))}
            take={{
              headline,
              body: `${start} Then we’ll build the strength you need to ${goal.plan}.`,
            }}
            takePhoto={juliePhoto}
            disclaimer={disclaimer}
          />
        );
        break;
      }
    }
    case 'wantBack':
      title = 'What would you love to do again?';
      description =
        'Pick the one that matters most. Your plan will build toward it.';
      footer =
        answers.wantBack && !isAdvancing ? (
          <Footer
            missing={
              answers.wantBack === 'other' &&
              isBlank('wantBack') &&
              'Fill in the text box to continue'
            }
            onContinue={() => next()}
          />
        ) : null;
      content = (
        <div className="flex flex-col gap-4">
          <div role="radiogroup" className="grid gap-4 md:grid-cols-2">
            {QUESTION_OPTIONS.wantBack.map((option) => (
              <GoalTile
                key={option.id}
                id={option.id}
                label={option.label}
                icon={option.icon}
                isSelected={answers.wantBack === option.id}
                onSelect={() => answer('wantBack', option.id)}
              />
            ))}
          </div>
          {answers.wantBack === 'other' && (
            <FollowUp label="What would you love to get back to?">
              <TextField
                aria-label="What would you love to get back to?"
                autoFocus
                placeholder="Tell us in your own words"
                {...writeIn('wantBack')}
              />
            </FollowUp>
          )}
        </div>
      );
      break;
    case 'projection': {
      const hardest = struggleLabels[0];
      title = `Your plan to ${goal.plan}`;
      content = (
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <Milestones
              steps={[
                {
                  when: 'Week 1',
                  head: 'Start today, from home',
                  body: 'Your first sessions are built around everything you told us.',
                },
                {
                  when: 'Weeks 2 to 4',
                  head: hardest
                    ? `${hardest} starts to feel easier`
                    : 'Moving starts to feel easier',
                  body: 'Short daily sessions ease pain and stiffness.',
                },
                {
                  when: 'Weeks 6 to 8',
                  head: goal.headline,
                  body: 'Stronger and more confident, one step at a time.',
                  icon: goal.icon,
                },
              ]}
            />
            <p className="text-body-small-default text-foreground-neutral-faded">
              Everyone progresses differently. Your timeline depends on your
              condition and how your body responds.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-title-medium-strong">What’s included</h2>
              <p className="text-body-large-default text-foreground-neutral-faded flex items-center gap-2">
                Free for you, covered by
                <img
                  alt={CLIENT}
                  src={assetSrc(pepsicoLogo)}
                  width={92}
                  height={28}
                />
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {[
                'Your own licensed physical therapist',
                'Unlimited sessions, anytime, from home',
              ].map((item) => (
                <li key={item} className="text-body-large-default flex gap-3">
                  <IconCheck className="text-foreground-brand-default mt-1 size-4 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div
              className="flex items-center gap-4 overflow-hidden rounded-3xl py-2 pr-5 pl-3"
              style={{
                backgroundImage:
                  'linear-gradient(157deg, color-mix(in srgb, #ff7e7e 16%, transparent), color-mix(in srgb, #be95e5 16%, transparent) 50%, color-mix(in srgb, #4a89e8 16%, transparent))',
              }}
            >
              <img
                alt="Sword welcome kit"
                src={assetSrc(kitPhoto)}
                className="size-28 shrink-0 object-contain"
              />
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-body-large-strong">Free welcome kit</p>
                <p className="text-body-medium-default text-foreground-neutral-faded">
                  Shipped once you start, with accessories for your sessions.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-title-medium-strong">What members say</h2>
            <QuoteCarousel quotes={MEMBER_QUOTES} />
          </div>
        </div>
      );
      footer = (
        <Footer label="Get my personalized plan" onContinue={() => next()} />
      );
      break;
    }
    case 'mindset':
      title = 'When you think about your recovery, how does it feel?';
      description =
        'There’s no right answer. Pick what feels most honest right now.';
      footer = (
        <Footer missing={!answers.mindset && 'Choose an option to continue'} onContinue={() => next()} />
      );
      content = (
        <div role="radiogroup" className="grid gap-3">
          {QUESTION_OPTIONS.mindset.map((option) => (
            <div key={option.id}>
              <ChoiceCard
                label={option.label}
                icon={option.icon}
                iconTone={MINDSET_TONES[option.id]}
                isSelected={answers.mindset === option.id}
                onSelect={() => setAnswers({ ...answers, mindset: option.id })}
              />
              <ChoiceFeedback isOpen={answers.mindset === option.id}>
                <Insight
                  head={MINDSET_REPLY[option.id].tag}
                  body={MINDSET_REPLY[option.id].body}
                />
              </ChoiceFeedback>
            </div>
          ))}
        </div>
      );
      break;
    case 'okay': {
      const reply = MINDSET_REPLY[(answers.mindset as string) ?? 'hopeful'];
      hero = (
        <Hero>
          <div className="flex flex-col items-center gap-4 text-center">
            <IconBadge icon={reply.icon} size="large" />
            <span className="text-title-large-strong">{reply.tag}</span>
          </div>
        </Hero>
      );
      title = reply.head;
      content = (
        <div className="flex flex-col gap-4">
          <p className="text-body-large-default">{reply.body}</p>
          {answers.mindset === 'afraid' && (
            <Insight
              head="Movement helps you heal"
              body="Staying active speeds up recovery. Resting in bed doesn’t."
            />
          )}
        </div>
      );
      break;
    }
    case 'loader2': {
      title = 'Getting everything ready';
      const steps = [
        'Analyzing your answers',
        'Matching you with your physical therapist',
        'Preparing your first session',
      ];
      const stepNow = steps[Math.min(steps.length - 1, Math.floor(load / 34))];
      const quotes = [
        [
          '“I can play with my grandkids again without thinking about my back.”',
          'Marcus, lower back pain',
        ],
        [
          '“Ten minutes a day, and I finally sleep through the night.”',
          'Jenna, neck pain',
        ],
      ];
      const quote = quotes[load < 50 ? 0 : 1];
      const radius = 54;
      const circumference = 2 * Math.PI * radius;
      content = (
        <div className="flex flex-col items-center gap-8">
          <div className="relative size-40">
            <svg
              viewBox="0 0 120 120"
              className="size-40 -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                strokeWidth="8"
                className="stroke-background-neutral-subtle"
              />
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                strokeWidth="8"
                strokeLinecap="round"
                className="stroke-background-brand-default"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - load / 100)}
              />
            </svg>
            <span className="text-display-small-strong absolute inset-0 flex items-center justify-center">
              {Math.round(load)}%
            </span>
          </div>
          <p className="text-body-large-strong text-center" aria-live="polite">
            {stepNow}…
          </p>
          <div className="flex w-full flex-col gap-4">
            <p className="text-body-medium-strong text-center">
              800,000+ people have signed up to get their lives back with Sword
            </p>
            <Card>
              <p className="text-body-large-default">{quote[0]}</p>
              <span className="text-body-small-default text-foreground-neutral-faded">
                {quote[1]}
              </span>
            </Card>
          </div>
        </div>
      );
      footer = null;
      break;
    }
    case 'email':
      title = 'What’s your email?';
      description =
        'You’ll use it to log in to the Sword app, where you’ll do your sessions.';
      // Terms and Conditions are agreed on the first screen, with the privacy consent.
      content = (
        <TextField
          label="Email"
          type="email"
          placeholder="youremail@email.com"
          value={email}
          onChange={(event) => setEmail(event.target.value.trim())}
        />
      );
      footer = <Footer onContinue={() => next()} />;
      break;
    case 'eligibility': {
      eyebrow = 'Your coverage';
      title = `Sword is fully covered by ${CLIENT}`;
      description =
        'Enter your details as they appear on your ID or insurance card, and we’ll confirm your coverage in seconds.';
      content = (
        <div className="flex flex-col gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField
              label="First name"
              placeholder="Your first name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />
            <TextField label="Last name" placeholder="Your last name" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <DateField label="Date of birth" />
            <StateSelect label="State" />
          </div>
        </div>
      );
      footer = <Footer label="Confirm my coverage" onContinue={() => next()} />;
      break;
    }
    case 'covered': {
      // Some states need a medical referral first: that adds a checkbox to the care card.
      const needsReferral = referral === 'needed';
      const consentCards: {
        head: string;
        tag: 'Required' | 'Optional';
        body?: string;
        items: [string, ReactNode][];
      }[] = [
        {
          head: 'Getting care online',
          tag: 'Required',
          items: [
            [
              'hipaa',
              <>
                I agree to the{' '}
                <LegalLink href="https://legal.swordhealth.com/members/us-can-telehealth-consent">
                  Consent to Telehealth Services
                </LegalLink>{' '}
                and acknowledge the{' '}
                <LegalLink href="https://legal.swordhealth.com/members/hipaa-privacy-notice">
                  HIPAA Notice of Privacy Practices
                </LegalLink>
                .
              </>,
            ],
            ...(needsReferral
              ? ([
                  [
                    'referral',
                    <>
                      I agree to share my answers with Wheel or OpenLoop to get
                      the medical referral my state requires.
                    </>,
                  ],
                ] as [string, ReactNode][])
              : []),
          ],
        },
        {
          head: 'Help improve care',
          tag: 'Optional',
          body: 'Allow Sword to use your anonymous answers and progress in research studies.',
          items: [
            [
              'research',
              <>
                I agree to the{' '}
                <a href="#research" className="underline underline-offset-2">
                  Informed Consent for Research
                </a>
                .
              </>,
            ],
          ],
        },
      ];
      hero = (
        <span className="bg-background-positive-default/10 text-foreground-positive-default text-body-medium-strong inline-flex items-center gap-2 self-start rounded-full py-1.5 pr-4 pl-1.5">
          <span className="bg-background-positive-default text-foreground-neutral-inverse flex size-6 items-center justify-center rounded-full">
            <IconCheck className="size-3.5" />
          </span>
          Your coverage is confirmed
        </span>
      );
      title = 'Just a few more details before you start';
      content = (
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="text-body-large-strong">
                Is your {areaName} pain part of an open workers’ compensation
                case?
              </h2>
              <p className="text-body-small-default text-foreground-neutral-faded">
                This is a claim for an injury or illness caused by your job.
              </p>
            </div>
            <div role="radiogroup" className="grid grid-cols-2 gap-3">
              {QUESTION_OPTIONS.wc.map((option) => (
                <ChoiceCard
                  key={option.id}
                  label={option.label}
                  isSelected={answers.wc === option.id}
                  onSelect={() => setAnswers({ ...answers, wc: option.id })}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-body-large-strong">Your consent</h2>
            {consentCards.map((card) => {
              const isDone = card.items.every(([id]) => consents[id]);
              const isSingle = card.items.length === 1;
              return (
                <div
                  key={card.head}
                  // A one-checkbox card ticks from anywhere on it (the checkbox and links handle their own taps).
                  onClick={(event) => {
                    if (!isSingle) return;
                    if ((event.target as HTMLElement).closest('label, a'))
                      return;
                    const [id] = card.items[0];
                    setConsents((all) => ({ ...all, [id]: !all[id] }));
                  }}
                  className={cn(
                    'flex flex-col gap-3 rounded-2xl border p-4 transition-colors',
                    isSingle && 'cursor-pointer',
                    isDone
                      ? 'border-background-brand-default bg-background-brand-faded/40'
                      : 'border-border-neutral-subtle hover:border-border-neutral-strong',
                  )}
                >
                  <div className="flex flex-col gap-1">
                    <span className="flex items-center gap-2">
                      <span className="text-body-medium-strong">
                        {card.head}
                      </span>
                      <span
                        className={cn(
                          'text-body-small-strong rounded-full px-2 py-0.5',
                          card.tag === 'Required'
                            ? 'bg-background-brand-default/10 text-foreground-brand-default'
                            : 'bg-background-neutral-faded text-foreground-neutral-faded',
                        )}
                      >
                        {card.tag}
                      </span>
                    </span>
                    {card.body && (
                      <span className="text-body-small-default text-foreground-neutral-faded">
                        {card.body}
                      </span>
                    )}
                  </div>
                  {card.items.map(([id, label]) => (
                    <Consent
                      key={id}
                      isCompact
                      isChecked={!!consents[id]}
                      onToggle={() =>
                        setConsents((all) => ({ ...all, [id]: !all[id] }))
                      }
                    >
                      {label}
                    </Consent>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      );
      footer = (
        <Footer
          missing={
            !answers.wc
              ? 'Answer the workers’ compensation question to continue'
              : !consents.hipaa
                ? 'Agree to the telehealth and HIPAA statement to continue'
                : needsReferral &&
                  !consents.referral &&
                  'Agree to the referral to continue'
          }
          onContinue={() => (answers.wc === 'yes' ? goTo('stop') : next())}
        />
      );
      break;
    }
    case 'account':
      eyebrow = 'Last step';
      title = `Finish creating your account${firstName.trim() ? `, ${firstName.trim()}` : ''}`;
      description = 'You’ll use these to log in to the Sword app.';
      content = (
        <div className="flex flex-col gap-6">
          {/* The email they gave earlier, so they know which one to log in with. */}
          <div className="flex flex-col gap-3">
            <span className="text-body-medium-strong">Email</span>
            <div className="bg-background-neutral-faded flex h-[52px] items-center gap-3 rounded-2xl px-4">
              <Mail className="text-foreground-neutral-faded size-5 shrink-0" />
              <span className="text-body-medium-default min-w-0 flex-1 truncate">
                {email || 'alex.morgan@email.com'}
              </span>
            </div>
          </div>
          <TextField
            label="Password"
            type="password"
            placeholder="Create a password"
          />
          <PhoneField />
          <Consent
            isChecked={!!consents.sms}
            onToggle={() => setConsents((all) => ({ ...all, sms: !all.sms }))}
          >
            I agree to be contacted about Sword’s products and offers, and I
            know I can opt out anytime.{' '}
            <span className="text-foreground-neutral-faded">(Optional)</span>
          </Consent>
        </div>
      );
      footer = <Footer label="Create account" onContinue={() => next()} />;
      break;
    case 'end':
      if (isFlagged && answers.clearance !== 'yes') {
        eyebrow = 'You’re in';
        title = `Let’s talk first${firstName.trim() ? `, ${firstName.trim()}` : ''}`;
        description =
          'Based on your answers, a Sword Physical Therapist will check in with you before you start exercising. It’s a short 15-minute video call.';
        // Next 7 weekdays from today, each with its own open times.
        const days: Date[] = [];
        for (let d = new Date(); days.length < 7;) {
          d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
          if (d.getDay() !== 0 && d.getDay() !== 6) days.push(d);
        }
        const allTimes = [
          '8:00 AM',
          '9:30 AM',
          '11:00 AM',
          '12:30 PM',
          '2:00 PM',
          '3:30 PM',
          '5:00 PM',
          '6:30 PM',
        ];
        // A fixed pattern so some times look taken on each day.
        const times = allTimes.filter((_, i) => (i + callDay) % 3 !== 1);
        const day = days[callDay];
        const dayText = day.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        });
        content = (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <p className="text-body-large-strong">Pick a day</p>
              <div className="-mx-6 flex [scrollbar-width:none] gap-2 overflow-x-auto px-6 pb-1 lg:mx-0 lg:grid lg:grid-cols-7 lg:px-0">
                {days.map((d, i) => {
                  const isSelected = i === callDay;
                  return (
                    <button
                      key={d.toISOString()}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setCallDay(i);
                        setSlot('');
                      }}
                      className={cn(
                        'flex min-w-16 shrink-0 cursor-pointer flex-col items-center gap-0.5 rounded-2xl border py-3 transition-colors',
                        isSelected
                          ? 'border-background-brand-default bg-background-brand-default text-foreground-neutral-inverse'
                          : 'border-border-neutral-default hover:border-border-neutral-strong',
                      )}
                    >
                      <span
                        className={cn(
                          'text-body-small-default',
                          !isSelected && 'text-foreground-neutral-faded',
                        )}
                      >
                        {d.toLocaleDateString('en-US', { weekday: 'short' })}
                      </span>
                      <span className="text-title-medium-strong">
                        {d.getDate()}
                      </span>
                      <span
                        className={cn(
                          'text-body-small-default',
                          !isSelected && 'text-foreground-neutral-faded',
                        )}
                      >
                        {d.toLocaleDateString('en-US', { month: 'short' })}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-body-large-strong">Pick a time</p>
              <p className="text-body-small-default text-foreground-neutral-faded -mt-2">
                {dayText} · Your time zone
              </p>
              <div className="grid grid-cols-3 gap-2 lg:grid-cols-4">
                {times.map((time) => {
                  const value = `${dayText}, ${time}`;
                  const isSelected = slot === value;
                  return (
                    <button
                      key={time}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSlot(value)}
                      className={cn(
                        'text-body-medium-strong h-12 cursor-pointer rounded-xl border transition-colors',
                        isSelected
                          ? 'border-background-brand-default bg-background-brand-default text-foreground-neutral-inverse'
                          : 'border-border-neutral-default hover:border-border-neutral-strong',
                      )}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
        footer = (
          <Footer
            label="Book my call"
            missing={!slot && 'Pick a time to continue'}
            onContinue={() => goTo('callBooked')}
          />
        );
        break;
      }
      screen = <EndScreen name={firstName.trim()} area={areaName} />;
      // On phones the app buttons sit in the page; this is a big tap target too.
      footer = (
        <div className="lg:hidden">
          <Footer label="Continue in the Sword app" onContinue={() => {}} />
        </div>
      );
      break;
    case 'callBooked':
      // Same check mark as the final screen.
      hero = <CelebrationMark celebration="confetti" />;
      title = `You’re all set${firstName.trim() ? `, ${firstName.trim()}` : ''}`;
      description = 'Your call with a Sword Physical Therapist is booked.';
      {
        // slot reads like "Friday, December 11, 12:30 PM".
        const tomorrow = new Date(Date.now() + 864e5);
        const [weekday, monthDay, time] = slot
          ? slot.split(', ')
          : [
              tomorrow.toLocaleDateString('en-US', { weekday: 'long' }),
              tomorrow.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
              }),
              '9:30 AM',
            ];
        const [month, day] = monthDay.split(' ');
        content = (
          <div className="flex flex-col gap-8">
            {/* The call itself */}
            <div className="bg-background-brand-default/5 border-background-brand-default/20 flex items-center gap-5 rounded-3xl border p-5 lg:p-6">
              <div className="bg-background-neutral-default flex w-16 shrink-0 flex-col items-center overflow-hidden rounded-2xl shadow-sm">
                <span className="bg-background-brand-default text-foreground-neutral-inverse text-body-small-strong w-full py-1 text-center">
                  {month.slice(0, 3)}
                </span>
                <span className="text-title-large-strong py-2">{day}</span>
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-title-medium-strong">
                  {weekday}, {time}
                </span>
                <span className="text-body-medium-default text-foreground-neutral-faded flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="flex items-center gap-1.5">
                    <Video className="size-4" />
                    15-minute video call
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Stethoscope className="size-4" />
                    With a Sword Physical Therapist
                  </span>
                </span>
              </div>
            </div>
            {/* Notes */}
            <div className="flex flex-col gap-3">
              <span className="text-body-medium-strong">Good to know</span>
              <ul className="flex flex-col gap-3">
                {(
                  [
                    [MessageCircle, 'They’ll go over your answers with you.'],
                    [
                      Mail,
                      'We’ll send the link to your email and phone, and remind you before the call.',
                    ],
                    [
                      Smartphone,
                      'In the meantime, download the Sword app and log in. Your plan will be ready there after the call.',
                    ],
                  ] as const
                ).map(([Icon, text]) => (
                  <li
                    key={text}
                    className="text-body-medium-default text-foreground-neutral-faded flex items-start gap-3"
                  >
                    <Icon className="text-foreground-brand-default mt-0.5 size-5 shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      }
      footer = (
        <Footer
          label="Add to calendar"
          onContinue={() => {}}
          secondary={{ label: 'Get the app', onClick: () => {} }}
        />
      );
      break;
    case 'stop':
      hero = <IconBadge icon={HeartHandshake} size="small" />;
      title = 'Thank you for your interest in Sword';
      description = (
        <>
          Because this is part of an open workers’ compensation case, we can’t
          enroll you for it right now. Once the case is closed, you can come
          back and join anytime.
        </>
      );
      footer = <Footer label="Change my answer" onContinue={back} />;
      break;
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Phones: no double-tap zoom, and 16px fields so iOS doesn't zoom in on focus. */}
      <div className="bg-background-neutral-default text-foreground-neutral-default relative isolate flex h-dvh touch-manipulation flex-col overflow-hidden max-md:[&_input]:text-[16px] max-md:[&_select]:text-[16px] max-md:[&_textarea]:text-[16px]">
        <GradientBackground />
        {/* Figma web-header: back + logo left, progress centered, actions right. */}
        {/* Desktop: clicking the navbar (outside its buttons) opens the page list. */}
        <header
          onClick={(event) => {
            if ((event.target as HTMLElement).closest('button, a')) return;
            if (window.matchMedia('(min-width: 960px)').matches)
              setIsMenuOpen(true);
          }}
          className="relative z-20 flex w-full shrink-0 items-center justify-between gap-4 px-6 py-3 lg:cursor-pointer lg:px-16 lg:py-5"
        >
          <div className="flex items-center gap-2">
            {canGoBack && <BackButton onClick={back} />}
            <SwordLogo
              className={cn('h-6 w-[97px]', canGoBack && 'max-lg:hidden')}
            />
          </div>
          {(hasProgress || canGoBack) && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              {hasProgress ? (
                <SectionProgress
                  names={SECTION_NAMES}
                  sections={barSections.map((list) => list.length)}
                  section={section}
                  step={step}
                />
              ) : (
                <SwordLogo className="h-6 w-[97px] lg:hidden" />
              )}
            </div>
          )}
          <div className="text-foreground-neutral-default flex items-center gap-4 lg:gap-6">
            <button
              type="button"
              className={cn(
                'text-body-medium-strong flex cursor-pointer items-center gap-2 tracking-[0.2px]',
                canGoBack && 'max-lg:hidden',
              )}
            >
              <IconWorld className="size-6" />
              <span className="flex items-center gap-1">
                <span>
                  US <span className="font-normal">(EN)</span>
                </span>
                <IconChevronDownSmall className="size-4" />
              </span>
            </button>
            <button
              type="button"
              aria-label="Accessibility"
              className={cn(
                'flex size-6 cursor-pointer items-center justify-center',
                canGoBack && 'max-lg:hidden',
              )}
            >
              <IconAccessibility className="size-6" />
            </button>
            <a
              href="#login"
              className="text-body-medium-strong border-foreground-neutral-default flex h-10 items-center rounded-xl border px-6 tracking-[0.2px] max-lg:hidden"
            >
              Log in
            </a>
            <Drawer open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <DrawerTrigger
                aria-label="Jump to a screen"
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full lg:hidden"
              >
                <Menu className="size-5" strokeWidth={1.5} />
              </DrawerTrigger>
              {/* As wide as the list, so clicking beside it closes the menu. */}
              <DrawerContent className="sm:mx-auto sm:max-w-(--breakpoint-sm)">
                <div className="mx-auto flex min-h-0 w-full max-w-(--breakpoint-sm) flex-col">
                  <DrawerHeader>
                    <DrawerTitle>Jump to a screen</DrawerTitle>
                    <DrawerDescription>
                      Prototype only. Your answers so far are kept.
                    </DrawerDescription>
                  </DrawerHeader>
                  <nav className="flex min-h-0 flex-col gap-5 overflow-y-auto px-5 pt-4 pb-6">
                    {JUMP_GROUPS.map(([group, items]) => (
                      <div key={group} className="flex flex-col gap-1">
                        <span className="text-body-small-strong text-foreground-neutral-faded px-3 pb-1">
                          {group}
                        </span>
                        {items.map(([id, label]) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => jumpTo(id)}
                            className={cn(
                              'text-body-medium-default flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left',
                              id === current
                                ? 'bg-background-brand-default/10 text-foreground-brand-default'
                                : 'hover:bg-background-neutral-faded',
                            )}
                          >
                            <span className="flex flex-col">
                              {label}
                              {!menuFlow.includes(id) && (
                                <span className="text-body-small-default text-foreground-neutral-faded">
                                  Not on this path
                                </span>
                              )}
                            </span>
                            {(() => {
                              const status = screenStatus(id);
                              if (!status) return null;
                              const [tag, colors] = STATUS_TAGS[status];
                              return (
                                <span
                                  className={cn(
                                    'text-body-small-strong shrink-0 rounded-full px-2.5 py-0.5',
                                    colors,
                                  )}
                                >
                                  {tag}
                                </span>
                              );
                            })()}
                          </button>
                        ))}
                      </div>
                    ))}
                  </nav>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </header>
        <AnimatePresence mode="wait">
          <motion.main
            key={`${current}-${history.length}`}
            className="flex min-h-0 flex-1 flex-col overflow-y-auto"
            initial={false}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {screen ? (
              screen
            ) : isSideHero ? (
              <div
                className={cn(
                  'mx-auto grid w-full gap-8 px-6 pt-6 pb-40 lg:my-auto lg:items-center lg:pt-6 lg:pb-32',
                  // Figma DPT info: two equal columns, 960 wide, bigger title.
                  current === 'digitalInfo'
                    ? 'max-w-[960px] lg:grid-cols-2 lg:gap-20 lg:px-0 lg:[&_h1]:text-[42px] lg:[&_h1]:leading-[50px]'
                    : 'max-w-(--breakpoint-xl) lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:px-10',
                )}
              >
                <motion.div
                  {...rise(0.2)}
                  className="lg:[&_img]:max-h-[calc(100svh-15rem)]"
                >
                  {hero}
                </motion.div>
                <motion.div {...rise(0.4)} className="flex flex-col gap-8">
                  <div className="flex flex-col gap-3">
                    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                    <SubHeader title={title} description={description} />
                  </div>
                  {content}
                </motion.div>
              </div>
            ) : (
              <Container
                className={cn(
                  // A little tighter between the subtitle and the first option.
                  'gap-6 pt-6 lg:gap-8 lg:pt-8',
                  isCentered && 'my-auto',
                )}
                header={
                  <div
                    className={cn(
                      'flex flex-col gap-3',
                      current === 'gender' && 'items-center text-center',
                    )}
                  >
                    {hero && <div className="mb-3">{hero}</div>}
                    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                    <SubHeader title={title} description={description} />
                  </div>
                }
              >
                {content}
              </Container>
            )}
          </motion.main>
        </AnimatePresence>
        <Fragment key={current}>{footer}</Fragment>
      </div>
    </MotionConfig>
  );
}

/** A link to one of Sword's legal pages, opened in a new tab. */
function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-semibold underline underline-offset-2"
    >
      {children}
    </a>
  );
}
