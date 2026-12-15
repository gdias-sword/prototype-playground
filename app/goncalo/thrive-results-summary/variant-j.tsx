'use client';

import mesh from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import { cn } from '@/design/utils';
import type { ReactNode } from 'react';
import { ForecastChart, Segments } from './charts';
import { estimate, MEMBER, WEEKS } from './insights';
import { Card, Disclaimer, Insight, ReportChrome } from './report-parts';

const [sitting, lifting] = MEMBER.struggles;

function Fact({
  label,
  value,
  unit,
  children,
}: {
  label: string;
  value: string | number;
  unit: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-body-large-strong">{label}</h2>
        <span className="text-title-medium-strong">
          {value}
          <span className="text-body-small-default text-foreground-neutral-faded">
            {unit}
          </span>
        </span>
      </div>
      {children}
    </div>
  );
}

/** J: the dashboard cut to one route, with three answers that explain it. */
export function VariantJ() {
  return (
    <ReportChrome>
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 px-6 pt-4 pb-36">
        <h1 className="max-w-[600px] font-serif text-[28px] leading-9 tracking-[-0.4px] lg:text-[36px] lg:leading-11">
          Here’s where you are, and how you get {MEMBER.goal.toLowerCase()}
        </h1>

        <Card className="gap-0 overflow-hidden p-0 lg:grid lg:grid-cols-[1fr_320px]">
          <div className="flex min-w-0 flex-col gap-6 p-5 lg:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-body-medium-strong">
                Your estimated {MEMBER.area.toLowerCase()} pain
              </h2>
              <span className="text-body-small-default text-foreground-neutral-faded">
                Out of 10
              </span>
            </div>
            <ForecastChart />
          </div>
          <div className="relative isolate flex flex-col justify-between gap-8 overflow-hidden bg-(--color-blue-100) p-5 lg:p-6">
            <img
              alt=""
              src={mesh.src}
              className="absolute -top-24 -right-40 -z-10 w-[560px] max-w-none"
            />
            <div className="flex flex-col gap-1">
              <span className="text-body-medium-default">Your goal</span>
              <span className="font-serif text-[36px] leading-11 tracking-[-0.4px]">
                {MEMBER.goal}
              </span>
            </div>
            <p className="text-body-medium-default rounded-2xl bg-white/70 p-4 backdrop-blur-xl">
              Going from {MEMBER.pain} to about{' '}
              {Math.round(estimate(MEMBER.pain, WEEKS))} is what makes a first,
              easy trail feel realistic again.
            </p>
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <h2 className="text-title-small-strong">
            What your answers mean for hiking
          </h2>
          <div className="grid gap-4 lg:grid-cols-3">
            <Card order={1}>
              <Fact label={sitting.label} value={sitting.score} unit="/10">
                <Segments value={sitting.score} className="h-2.5" />
              </Fact>
              <Insight>
                <strong className="font-semibold">
                  The drive to the trailhead.
                </strong>{' '}
                We ease sitting first, so you arrive ready to walk.
              </Insight>
            </Card>
            <Card order={2}>
              <Fact label={lifting.label} value={lifting.score} unit="/10">
                <Segments value={lifting.score} className="h-2.5" />
              </Fact>
              <Insight>
                <strong className="font-semibold">Carrying your pack.</strong>{' '}
                We build the back and leg strength a loaded bag asks for.
              </Insight>
            </Card>
            <Card order={3}>
              <Fact label="Active days" value="2–3" unit=" a week">
                <span aria-hidden className="flex h-2.5 gap-1">
                  {Array.from({ length: 7 }, (_, day) => (
                    <span
                      key={day}
                      className={cn(
                        'flex-1 rounded-[4px] bg-(--color-blue-100)',
                        day < 2 && 'bg-background-brand-default',
                        day === 2 && 'bg-(--color-blue-300)',
                      )}
                    />
                  ))}
                </span>
              </Fact>
              <Insight>
                <strong className="font-semibold">Your head start.</strong> You
                already move most weeks. We build up to trails from there.
              </Insight>
            </Card>
          </div>
        </div>
        <Disclaimer />
      </div>
    </ReportChrome>
  );
}
