'use client';

import {
  AREAS,
  REASONS,
  STRUGGLES,
} from '@/app/francisca/thrive-enrollment/content';
import { ControlsSidebar } from '@/components/controls-sidebar';
import mesh from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import therapist from '@/design/assets/specialists/julie-scott.webp';
import { cn } from '@/design/utils';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import hikingImage from './assets/goal-hiking.webp';
import myselfImage from './assets/goal-myself.webp';
import sportImage from './assets/goal-sport.webp';
import { botherWord, painWord } from './insights';
import { LEVELS } from './levels';
import { DEFAULTS, OPTIONS, resultsFor, type Answers } from './member';
import { EASE } from './parts';
import { Card, ReportChrome } from './report-parts';

// Only goals with a photo of their own. The rest show their icon instead.
const GOAL_IMAGES: Record<string, { src: string }> = {
  hiking: hikingImage,
  sport: sportImage,
  myself: myselfImage,
};

function controlsFor(answers: Answers) {
  const area = AREAS.find(({ label }) => label === answers.area)!.id;
  const nameOf = (option: string) =>
    STRUGGLES[area][OPTIONS.first.indexOf(option)]?.label;
  const first = nameOf(answers.first)!;
  const second = nameOf(answers.second);
  const isOptional = answers.reason === REASONS.stronger.short;
  return {
    reason: {
      label: 'Reason',
      type: 'select',
      value: DEFAULTS.reason,
      options: OPTIONS.reason,
      group: 'Member',
    },
    area: {
      label: 'Body area',
      type: 'select',
      value: DEFAULTS.area,
      options: OPTIONS.area,
      group: 'Member',
    },
    goal: {
      label: 'Goal',
      type: 'select',
      value: DEFAULTS.goal,
      options: OPTIONS.goal,
      group: 'Member',
    },
    activityLevel: {
      label: 'Active',
      type: 'select',
      value: DEFAULTS.activityLevel,
      options: OPTIONS.activityLevel,
      group: 'Member',
    },
    hasPain: {
      label: isOptional ? 'Has pain' : 'Has pain (always)',
      type: 'boolean',
      value: DEFAULTS.hasPain,
      group: 'Pain',
    },
    pain: {
      label: 'Pain level',
      value: DEFAULTS.pain,
      min: 0,
      max: 10,
      group: 'Pain',
    },
    started: {
      label: 'Started',
      type: 'select',
      value: DEFAULTS.started,
      options: OPTIONS.started,
      group: 'Pain',
    },
    first: {
      label: first,
      type: 'select',
      value: DEFAULTS.first,
      options: OPTIONS.first,
      group: 'Struggling with',
    },
    firstScore: {
      label: 'Bothers them',
      value: DEFAULTS.firstScore,
      min: 0,
      max: 10,
      group: 'Struggling with',
    },
    second: {
      label: second ?? 'Second activity',
      type: 'select',
      value: DEFAULTS.second,
      options: OPTIONS.second,
      group: 'Struggling with',
    },
    secondScore: {
      label: 'Bothers them',
      value: DEFAULTS.secondScore,
      min: 0,
      max: 10,
      group: 'Struggling with',
    },
  } as const;
}

/** Hands the live answers back up, so the controls can name what they change. */
function AnswersSync({
  answers,
  onChange,
}: {
  answers: Answers;
  onChange: (answers: Answers) => void;
}) {
  useEffect(() => onChange(answers), [answers, onChange]);
  return null;
}

function point(degrees: number) {
  const radians = (degrees * Math.PI) / 180;
  return `${(100 - 84 * Math.cos(radians)).toFixed(2)} ${(98 - 84 * Math.sin(radians)).toFixed(2)}`;
}

function LevelGauge({ level }: { level: number }) {
  return (
    <div
      role="img"
      aria-label={`${LEVELS[level].label}: level ${level + 1} of ${LEVELS.length} towards your best self`}
      className="relative w-full max-w-[240px] shrink-0"
    >
      <svg viewBox="0 0 200 110" className="w-full" aria-hidden>
        {LEVELS.map(({ label }, index) => (
          <path
            key={label}
            d={`M${point(index * 45 + 6)} A84 84 0 0 1 ${point(index * 45 + 39)}`}
            fill="none"
            strokeWidth="13"
            strokeLinecap="round"
            className={cn(
              'transition-[stroke] duration-300 ease-out',
              index === level
                ? 'stroke-(--color-background-brand-default)'
                : 'stroke-(--color-blue-100)',
            )}
          />
        ))}
      </svg>
      <span className="text-title-small-strong absolute inset-x-0 bottom-1 text-center">
        {LEVELS[level].label}
      </span>
    </div>
  );
}

/** The original pain bar: it fills from zero, warming up as the score rises. */
function ScoreBar({
  label,
  score,
  delay = 0.6,
}: {
  label: string;
  score: number;
  delay?: number;
}) {
  const transition = { delay, duration: 1.2, ease: EASE };
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={10}
      aria-valuenow={score}
    >
      <div className="relative h-5">
        <span className="bg-background-neutral-strong/60 absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full" />
        <motion.span
          className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-linear-to-r from-(--color-blue-500) via-(--color-lilac-400) to-(--color-red-400)"
          initial={{ clipPath: 'inset(0 100% 0 0 round 99px)' }}
          animate={{
            clipPath: `inset(0 ${100 - score * 10}% 0 0 round 99px)`,
          }}
          transition={transition}
        />
        <motion.span
          className="absolute inset-0"
          initial={{ x: '0%' }}
          animate={{ x: `${score * 10}%` }}
          transition={transition}
        >
          <span
            className="bg-background-neutral-default absolute top-0 left-0 size-5 rounded-full border-3 transition-[translate] duration-300"
            style={{
              translate: `${score * -10}%`,
              borderColor:
                score < 5
                  ? `color-mix(in oklch, var(--color-blue-500), var(--color-lilac-400) ${score * 20}%)`
                  : `color-mix(in oklch, var(--color-lilac-400), var(--color-red-400) ${(score - 5) * 20}%)`,
            }}
          />
        </motion.span>
      </div>
    </div>
  );
}

/** M: the original results screen, led by the activities they struggle with. */
export function VariantM() {
  const [answers, setAnswers] = useState(DEFAULTS);

  return (
    // Arrow keys on a slider would otherwise also switch the variant.
    <div
      className="contents"
      onKeyDown={(event) =>
        event.key.startsWith('Arrow') && event.stopPropagation()
      }
    >
      <ControlsSidebar title="Member’s answers" controls={controlsFor(answers)}>
        {(values) => {
          const {
            area,
            pain,
            context,
            goal,
            activities,
            level,
            take,
            activityNote,
          } = resultsFor(values);
          const goalImage = GOAL_IMAGES[goal.id];

          return (
            <ReportChrome>
              <AnswersSync answers={values} onChange={setAnswers} />
              <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 px-6 pt-4 pb-36">
                <h1 className="font-serif text-[28px] leading-9 tracking-[-0.4px] lg:text-[36px] lg:leading-11">
                  Here’s where you are, and where you’re going
                </h1>

                <div className="grid gap-4 lg:grid-cols-[7fr_5fr]">
                  <Card className="gap-0 overflow-clip p-0">
                    <div className="relative isolate flex min-h-[380px] flex-1 flex-col justify-between gap-24 overflow-clip rounded-3xl bg-(--color-blue-100) p-4 lg:p-6">
                      <img
                        alt=""
                        src={mesh.src}
                        className="absolute -top-40 -right-40 -z-20 w-[640px] max-w-none"
                      />
                      {goalImage ? (
                        <motion.img
                          key={goal.id}
                          alt=""
                          src={goalImage.src}
                          className="absolute top-4 left-[77%] -z-10 h-[120%] w-auto max-w-none -translate-x-1/2"
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
                        />
                      ) : (
                        <motion.span
                          key={goal.id}
                          className="text-foreground-brand-default absolute top-6 right-6 -z-10 flex size-20 items-center justify-center rounded-3xl bg-white/60 backdrop-blur-xl"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
                        >
                          <goal.icon className="size-9" strokeWidth={1.5} />
                        </motion.span>
                      )}
                      <div className="flex max-w-[58%] flex-col gap-1">
                        <span className="text-body-medium-default text-foreground-neutral-subtle">
                          Your goal
                        </span>
                        <span className="font-serif text-[28px] leading-9 tracking-[-0.4px]">
                          {goal.headline}
                        </span>
                      </div>
                      <div className="flex flex-col gap-5 rounded-2xl border border-white/80 bg-white/85 p-4 backdrop-blur-xl">
                        <div className="flex items-center gap-4">
                          <img
                            alt=""
                            src={area.image.src}
                            className="size-14 shrink-0 rounded-xl object-cover"
                          />
                          <div className="flex flex-col">
                            <h2 className="text-body-large-strong">
                              {area.label}
                            </h2>
                            <span className="text-body-medium-default">
                              {context}
                            </span>
                          </div>
                        </div>
                        {pain !== undefined && (
                          <div className="flex flex-col gap-1.5">
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="text-body-medium-default">
                                Pain level
                              </span>
                              <span className="text-body-medium-strong">
                                {pain}/10 · {painWord(pain)}
                              </span>
                            </div>
                            <ScoreBar label="Pain level" score={pain} />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-5 lg:p-6">
                      <img
                        alt=""
                        src={therapist.src}
                        className="bg-background-brand-faded size-12 shrink-0 rounded-full object-cover"
                      />
                      <div className="flex flex-col gap-1">
                        <h2 className="text-body-medium-strong text-foreground-brand-default">
                          Our take
                        </h2>
                        <p className="text-body-large-default">{take}</p>
                      </div>
                    </div>
                  </Card>

                  <div className="flex min-w-0 flex-col gap-4">
                    <Card order={1} className="items-center text-center">
                      <LevelGauge level={level} />
                      <div className="flex flex-col gap-1">
                        <h2 className="text-body-medium-strong">
                          How close you are to your best self
                        </h2>
                        <p className="text-body-medium-default text-foreground-neutral-subtle">
                          {LEVELS[level].body}
                        </p>
                      </div>
                    </Card>

                    <Card order={2} className="flex-1 gap-6">
                      <h2 className="text-body-medium-strong">
                        What we’ll work on to help you {goal.plan}
                      </h2>
                      {activities.map(({ id, label, score, aim }, index) => (
                        <div key={id} className="flex flex-col gap-1.5">
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="text-body-medium-default">
                              {label}
                            </h3>
                            <span className="text-body-medium-strong">
                              {score}/10 · {botherWord(score)}
                            </span>
                          </div>
                          <ScoreBar
                            label={label}
                            score={score}
                            delay={0.8 + index * 0.2}
                          />
                          <p className="text-body-medium-default text-foreground-neutral-subtle pt-1">
                            {aim}
                          </p>
                        </div>
                      ))}
                      <p className="border-border-neutral-subtle text-body-medium-default text-foreground-neutral-subtle mt-auto border-t pt-4">
                        {activityNote}
                      </p>
                    </Card>
                  </div>
                </div>
                <p className="text-body-small-default text-foreground-neutral-faded">
                  Based on your answers. Your physical therapist will adjust
                  your plan as you go.
                </p>
              </div>
            </ReportChrome>
          );
        }}
      </ControlsSidebar>
    </div>
  );
}
