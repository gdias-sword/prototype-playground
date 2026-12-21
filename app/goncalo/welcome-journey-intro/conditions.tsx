'use client';

import { cn } from '@/design/utils';
import { useState } from 'react';
import ankle from './assets/condition-ankle.webp';
import back from './assets/condition-back.webp';
import elbow from './assets/condition-elbow.webp';
import hip from './assets/condition-hip.webp';
import knee from './assets/condition-knee.webp';
import neck from './assets/condition-neck.webp';
import shoulder from './assets/condition-shoulder.webp';
import wrist from './assets/condition-wrist.webp';
import { assetSrc, Container, ProgressBar, SubHeader } from './shell';

export const CONDITIONS = [
  { label: 'Neck', image: neck },
  { label: 'Shoulder', image: shoulder },
  { label: 'Elbow', image: elbow },
  { label: 'Wrist/Hand', image: wrist },
  { label: 'Back', image: back },
  { label: 'Hip', image: hip },
  { label: 'Knee', image: knee },
  { label: 'Ankle/Foot', image: ankle },
];

export function ConditionSelection({
  condition,
  onConditionChange,
}: {
  condition: string;
  onConditionChange: (value: string) => void;
}) {
  return (
    <Container
      header={
        <>
          <ProgressBar total={5} current={0} />
          <SubHeader
            title="Choose the one body area you'd like to address right away."
            description="If you're experiencing pain in more than one area, you can start another program later to focus on a different body area."
          />
        </>
      }
    >
      <div role="radiogroup" className="grid gap-4 sm:grid-cols-2">
        {CONDITIONS.map((item) => {
          const isSelected = item.label === condition;
          return (
            <button
              key={item.label}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onConditionChange(item.label)}
              className={cn(
                'bg-background-neutral-default text-body-large-subtle flex cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition-[border-color,box-shadow]',
                isSelected
                  ? 'border-border-brand-default inset-ring-border-brand-default inset-ring'
                  : 'border-border-neutral-default hover:border-border-neutral-strong',
              )}
            >
              <img
                alt=""
                src={assetSrc(item.image)}
                className="bg-background-neutral-faded size-18 shrink-0 rounded-2xl object-cover"
              />
              {item.label}
            </button>
          );
        })}
      </div>
    </Container>
  );
}

export function ConditionFocus({
  condition,
  firstName,
}: {
  condition: string;
  firstName: string;
}) {
  return (
    <Container
      header={
        <>
          <ProgressBar total={3} current={0} />
          <SubHeader
            title={
              <span className="text-display-small-strong lg:text-display-medium-strong font-normal lg:font-normal">
                Let's focus on your{' '}
                <strong className="font-semibold">
                  {condition.toLowerCase().replace('/', ' and ')}
                </strong>
                , {firstName}.
              </span>
            }
            description="Next, we'll ask some clinical questions to focus on your needs and health goals. Your responses will be kept private."
          />
        </>
      }
    />
  );
}

export function ConditionQuestion({ condition }: { condition: string }) {
  const [answer, setAnswer] = useState('');
  return (
    <Container
      header={
        <>
          <ProgressBar total={3} current={0} />
          <SubHeader
            title={`Is your movement restricted while bending or twisting your ${condition.toLowerCase().split('/')[0]}?`}
          />
        </>
      }
    >
      <div role="radiogroup" className="flex flex-col gap-4">
        {['Yes', 'No'].map((option) => {
          const isSelected = option === answer;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setAnswer(option)}
              className={cn(
                'bg-background-neutral-default text-body-medium-subtle flex h-15.5 cursor-pointer items-center rounded-2xl border px-4 text-left transition-[border-color,box-shadow]',
                isSelected
                  ? 'border-border-brand-default inset-ring-border-brand-default inset-ring'
                  : 'border-border-neutral-default hover:border-border-neutral-strong',
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </Container>
  );
}
