'use client';

import back from '@/design/assets/conditions/back.webp';
import mesh from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import {
  BotherBars,
  ForecastChart,
  Gauge,
  HealingWindow,
  MedicationDots,
  Rhythm,
  Segments,
} from './charts';
import { MEMBER, SCORE } from './insights';
import { Card, Disclaimer, Insight, ReportChrome, Take } from './report-parts';

/** F: the whole care profile at once, as a dashboard of small charts. */
export function VariantF() {
  return (
    <ReportChrome>
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-6 pt-4 pb-36">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <span className="text-body-medium-default text-foreground-neutral-faded">
              Your results
            </span>
            <h1 className="max-w-[560px] font-serif text-[28px] leading-9 tracking-[-0.4px] lg:text-[36px] lg:leading-11">
              Here’s where you are, and where you’re going
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <img
              alt=""
              src={back.src}
              className="size-14 rounded-2xl object-cover"
            />
            <div className="flex flex-col">
              <span className="text-body-large-strong">{MEMBER.area}</span>
              <span className="text-body-medium-default text-foreground-neutral-faded">
                Started {MEMBER.since}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <Card
            title="Your starting score"
            aside="Out of 100"
            className="lg:col-span-5"
          >
            <Gauge
              label="Starting score"
              value={SCORE.today}
              potential={SCORE.week8}
              max={100}
              className="max-w-[300px]"
            >
              <span className="text-display-large-strong">{SCORE.today}</span>
              <span className="text-body-medium-default text-foreground-neutral-faded">
                Could reach {SCORE.week8} by week 8
              </span>
            </Gauge>
            <ul className="flex flex-col gap-3">
              {SCORE.parts.map(({ label, value, source }) => (
                <li
                  key={label}
                  className="grid grid-cols-[72px_1fr_auto] items-center gap-3"
                >
                  <span className="text-body-medium-strong">{label}</span>
                  <Segments value={value} className="h-2" />
                  <span className="text-body-small-default text-foreground-neutral-faded w-28 text-right">
                    {source}
                  </span>
                </li>
              ))}
            </ul>
            <Insight>
              Comfort and daily life are holding you back most, and they’re what
              your plan works on first.
            </Insight>
          </Card>

          <Card
            title="Your estimated pain"
            aside="Out of 10"
            order={1}
            className="lg:col-span-7"
          >
            <ForecastChart
              className="flex-1 content-center"
              plotClassName="lg:h-60"
            />
            <Insight>
              You’re starting at {MEMBER.pain}/10. Members like you typically
              reduce their pain by 40% in 4 weeks.
            </Insight>
          </Card>

          <Card
            title="What it’s getting in the way of"
            order={2}
            className="lg:col-span-4"
          >
            <BotherBars />
            <Insight>
              Sitting bothers you more than lifting does, so we’ll start there.
            </Insight>
          </Card>

          <Card title="How long it’s been" order={3} className="lg:col-span-4">
            <HealingWindow />
            <Insight>
              Good timing. You’re starting before the 3‑month mark, when back
              pain is considered long-lasting.
            </Insight>
          </Card>

          <Card
            title="A rhythm that fits you"
            order={4}
            className="lg:col-span-4"
          >
            <Rhythm />
            <Insight>
              You’re already active 2–3 times a week. Mornings build on that
              habit.
            </Insight>
          </Card>

          <Card
            title="Relying less on pain medication"
            aside="Members with low back pain"
            order={5}
            className="lg:col-span-5"
          >
            <MedicationDots />
            <Insight>
              You’ve tried medication. Far fewer members were using it by the
              end of our study.
            </Insight>
            <p className="text-body-small-default text-foreground-neutral-faded">
              Sword low back pain study, 2022
            </p>
          </Card>

          <Card
            order={6}
            className="relative isolate justify-between gap-10 overflow-hidden lg:col-span-7"
          >
            <img
              alt=""
              src={mesh.src}
              className="absolute -top-40 -right-40 -z-10 w-[640px] max-w-none"
            />
            <div className="flex flex-col gap-1">
              <span className="text-body-medium-default">Your goal</span>
              <span className="font-serif text-[36px] leading-11 tracking-[-0.4px]">
                {MEMBER.goal}
              </span>
            </div>
            <Take className="rounded-2xl bg-white/60 p-4 backdrop-blur-xl" />
          </Card>
        </div>
        <Disclaimer />
      </div>
    </ReportChrome>
  );
}
