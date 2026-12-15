import therapist from '@/design/assets/specialists/julie-scott.webp';
import { assetSrc, Container } from '@/design/blueprints/enrollment/shell';
import type { ReactNode } from 'react';
import {
  PainSteps,
  ScoreSteps,
  stageFor,
  StageSteps,
  type ResultsProps,
} from './parts';

// The conclusion comes first, as the title. The answers follow in a quieter
// row, as the reasons behind it.
export function TakeFirst({ condition, take }: ResultsProps) {
  const { area, photo, when, started, isSurgery, pain, painWord, struggles } =
    condition;
  const [hardest, next] = struggles;
  return (
    <Container
      className="max-w-[800px] gap-10 pt-6 lg:gap-14 lg:pt-12"
      header={
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex">
            <img
              alt=""
              src={assetSrc(photo)}
              className="size-16 rounded-full object-cover ring-4 ring-white lg:size-20"
            />
            <img
              alt=""
              src={therapist.src}
              className="bg-background-brand-faded -ml-4 size-16 rounded-full object-cover ring-4 ring-white lg:size-20"
            />
          </div>
          <div className="flex flex-col items-center gap-4">
            <p className="text-body-medium-strong text-foreground-brand-default">
              Our take on your {area.toLowerCase()}
            </p>
            <h1 className="max-w-[680px] font-serif text-[30px] leading-10 tracking-[-0.5px] text-balance lg:text-[40px] lg:leading-[52px] lg:tracking-[-0.8px]">
              {take.headline}
            </h1>
            <p className="text-body-large-default text-foreground-neutral-subtle max-w-[560px] text-balance">
              {take.first} Then {take.then}
            </p>
          </div>
        </div>
      }
    >
      <section className="flex flex-col gap-4">
        <h2 className="text-body-medium-default text-foreground-neutral-faded text-center">
          Based on what you told us
        </h2>
        <dl className="bg-background-neutral-default divide-border-neutral-subtle flex rounded-3xl shadow-[0_1px_2px_rgba(31,34,44,0.06),0_12px_32px_rgba(31,34,44,0.06)] max-lg:flex-col max-lg:divide-y max-lg:px-5 lg:divide-x lg:py-6">
          {when && (
            <Reason
              label={isSurgery ? 'Your surgery' : 'It started'}
              value={started}
              note={`${stageFor(when, isSurgery)} stage`}
            >
              <StageSteps when={when} />
            </Reason>
          )}
          {pain !== undefined && (
            <Reason
              label="Pain level"
              value={`${pain} out of 10`}
              note={painWord}
            >
              <PainSteps score={pain} />
            </Reason>
          )}
          <Reason
            label="Hardest right now"
            value={hardest.label}
            note={
              next
                ? `${hardest.word}, ${next.score === hardest.score ? 'as much as' : 'more than'} ${next.label.toLowerCase()}`
                : hardest.word
            }
          >
            <ScoreSteps score={hardest.score} />
          </Reason>
        </dl>
      </section>
    </Container>
  );
}

function Reason({
  label,
  value,
  note,
  children,
}: {
  label: string;
  value: ReactNode;
  note: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col gap-1 py-5 lg:px-6 lg:py-0">
      <dt className="text-body-medium-default text-foreground-neutral-faded">
        {label}
      </dt>
      <dd className="flex flex-1 flex-col gap-1">
        <span className="font-serif text-[20px] leading-7 tracking-[-0.2px] first-letter:uppercase">
          {value}
        </span>
        <span className="text-body-medium-default text-foreground-neutral-faded">
          {note}
        </span>
        {children && <span className="mt-auto pt-4">{children}</span>}
      </dd>
    </div>
  );
}
