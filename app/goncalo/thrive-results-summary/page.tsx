'use client';

import {
  Container,
  Footer,
  Header,
  SubHeader,
} from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';

const PAIN = { level: 7, label: 'Severe' };

const ANSWERS = [
  { label: 'Where it hurts', value: 'Lower back' },
  { label: 'Started', value: '1 to 3 months ago' },
];

// Same segmented track as the enrollment ProgressBar, so the scale reads as part of the flow.
function PainScale({ level }: { level: number }) {
  return (
    <div
      role="meter"
      aria-label="Pain level"
      aria-valuemin={0}
      aria-valuemax={10}
      aria-valuenow={level}
      className="flex gap-1"
    >
      {Array.from({ length: 10 }, (_, index) => (
        <span
          key={index}
          className={cn(
            'h-1 flex-1 rounded-full',
            index < level ? 'bg-[#4a89e8]' : 'bg-[#e8e8e8]',
          )}
        />
      ))}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-body-medium-default text-foreground-neutral-faded tracking-[0.2px]">
        {label}
      </dt>
      <dd className="text-body-medium-strong tracking-[0.2px]">{value}</dd>
    </div>
  );
}

export default function ThriveResultsSummary() {
  return (
    <div className="bg-background-neutral-default relative isolate flex h-dvh flex-col overflow-hidden text-[#0d0d0d]">
      <Header />
      <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <Container
          header={
            <SubHeader
              title="Let’s get you back to hiking"
              description="Lower back pain usually responds well to exercise. We’ll start gently to ease the pain, then build the strength to get you back on the trail."
            />
          }
        >
          <dl className="divide-border-neutral-subtle border-border-neutral-subtle flex flex-col divide-y rounded-2xl border px-4">
            <div className="flex flex-col gap-3 py-4">
              <Row
                label="Pain last week"
                value={`${PAIN.level}/10 · ${PAIN.label}`}
              />
              <PainScale level={PAIN.level} />
            </div>
            {ANSWERS.map((answer) => (
              <div key={answer.label} className="py-4">
                <Row {...answer} />
              </div>
            ))}
          </dl>
        </Container>
        <Footer
          label="See my plan"
          onPrevious={() => {}}
          onContinue={() => {}}
        />
      </main>
    </div>
  );
}
