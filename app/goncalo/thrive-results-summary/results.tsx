'use client';

import { IconBadge } from '@/app/francisca/thrive-enrollment/parts';
import gradient from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import therapist from '@/design/assets/specialists/julie-scott.webp';
import {
  assetSrc,
  Container,
  EASE,
  SubHeader,
} from '@/design/blueprints/enrollment/shell';
import { motion } from 'motion/react';
import {
  PainLevel,
  Stages,
  type Condition,
  type ResultsProps,
  type Take,
} from './parts';

// Their answers sit on a plain card so they're easy to read. The gradient
// belongs to our take, which holds the card, so the two read as one thought.
export function Results({ condition, take }: ResultsProps) {
  return (
    <Container
      className="gap-6 pt-4 lg:gap-8 lg:pt-6"
      header={
        <div className="flex flex-col gap-2">
          <p className="text-body-medium-subtle text-foreground-neutral-faded">
            Your results
          </p>
          <SubHeader title="Here’s where you are today" />
        </div>
      }
    >
      <div className="bg-background-neutral-subtle relative isolate overflow-hidden rounded-3xl p-1.5">
        <img
          alt=""
          src={gradient.src}
          className="absolute -bottom-52 -left-20 -z-10 w-205 max-w-none opacity-60 lg:-bottom-64 lg:left-16 lg:w-250"
        />
        <ConditionCard {...condition} />
        <OurTake {...take} />
      </div>
    </Container>
  );
}

function OurTake({ headline, first, then }: Take) {
  return (
    <motion.section
      className="flex flex-col gap-4 px-4 pt-6 pb-5 lg:px-6 lg:pt-7 lg:pb-7"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.8, ease: EASE }}
    >
      <div className="flex items-center gap-3">
        <img
          alt=""
          src={therapist.src}
          className="bg-background-brand-faded ring-background-neutral-default size-10 shrink-0 rounded-full object-cover ring-2"
        />
        <h2 className="text-body-medium-strong">Our take</h2>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-title-medium-strong lg:text-title-large-strong font-serif font-normal text-pretty lg:font-normal">
          {headline}
        </p>
        <p className="text-body-large-default text-foreground-neutral-subtle text-pretty">
          {first} Then {then}
        </p>
      </div>
    </motion.section>
  );
}

function ConditionCard({
  area,
  photo,
  when,
  duration,
  durationLabel,
  isSurgery,
  pain,
  painWord,
  struggles,
}: Condition) {
  return (
    <section className="bg-background-neutral-default flex flex-col gap-6 rounded-3xl p-4 shadow-[0_1px_2px_color-mix(in_oklab,var(--color-background-overlay-default)_4%,transparent),0_8px_24px_color-mix(in_oklab,var(--color-background-overlay-default)_4%,transparent)] lg:gap-7 lg:p-6">
      <div className="flex items-center gap-4">
        <img
          alt=""
          src={assetSrc(photo)}
          className="bg-background-neutral-faded size-16 shrink-0 rounded-2xl object-cover"
        />
        <div className="flex min-w-0 flex-col">
          <span className="text-body-medium-default text-foreground-neutral-faded">
            Your condition
          </span>
          <h2 className="text-title-large-strong font-serif font-normal">
            {area}
          </h2>
        </div>
      </div>
      {when && duration && (
        <Stages
          when={when}
          label={durationLabel}
          duration={duration}
          isSurgery={isSurgery}
        />
      )}
      {pain !== undefined && <PainLevel score={pain} word={painWord} />}
      <div className="border-border-neutral-subtle flex flex-col gap-4 border-t pt-5 lg:pt-6">
        <h3 className="text-body-medium-strong">What bothers you right now</h3>
        <ul className="grid gap-4 lg:grid-cols-2">
          {struggles.map(({ label, icon, score, word }) => (
            <li key={label} className="flex items-center gap-3">
              {icon && <IconBadge icon={icon} size="small" />}
              <span className="flex min-w-0 flex-col">
                <span className="text-body-medium-strong">{label}</span>
                <span className="text-body-medium-default text-foreground-neutral-faded tabular-nums">
                  {word} · {score}/10
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
