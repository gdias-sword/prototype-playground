import { IconBadge } from '@/app/francisca/thrive-enrollment/parts';
import gradient from '@/design/assets/gradients/thrive-mesh-gradient.webp';
import therapist from '@/design/assets/specialists/julie-scott.webp';
import {
  assetSrc,
  Container,
  SubHeader,
} from '@/design/blueprints/enrollment/shell';
import { cn } from '@/design/utils';
import type { ReactNode } from 'react';
import { PainGauge, Stages, type ResultsProps } from './parts';

// Answers and take side by side, so both are in view without scrolling. Our
// take becomes a short plan: what comes first, and what comes after.
export function SideBySide({ condition, take }: ResultsProps) {
  const { area, photo, when, isSurgery, pain, painWord, struggles } = condition;
  return (
    <Container
      className="max-w-[1088px] gap-6 pt-4 lg:gap-8 lg:pt-6"
      header={<SubHeader title="Where you are now, and how we’ll start" />}
    >
      <div className="grid gap-3 lg:grid-cols-[1.15fr_1fr]">
        <div className="grid grid-cols-2 gap-3">
          <Tile
            className={cn(
              'justify-between gap-6',
              pain === undefined && 'col-span-2',
            )}
          >
            <img
              alt=""
              src={assetSrc(photo)}
              className="size-16 rounded-2xl object-cover lg:size-20"
            />
            <div className="flex flex-col">
              <span className="text-body-medium-default text-foreground-neutral-faded">
                Focus area
              </span>
              <h2 className="font-serif text-[22px] leading-7 tracking-[-0.3px] lg:text-[24px] lg:leading-8">
                {area}
              </h2>
            </div>
          </Tile>
          {pain !== undefined && (
            <Tile className="items-center justify-center">
              <PainGauge score={pain} word={painWord} />
            </Tile>
          )}
          {when && (
            <Tile className="col-span-2">
              <Stages when={when} isSurgery={isSurgery} />
            </Tile>
          )}
          <Tile className="col-span-2 gap-4">
            <h3 className="text-body-medium-strong">Hardest right now</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {struggles.map(({ label, icon, word }) => (
                <li key={label} className="flex items-center gap-3">
                  {icon && <IconBadge icon={icon} size="small" />}
                  <span className="flex min-w-0 flex-col">
                    <span className="text-body-medium-strong">{label}</span>
                    <span className="text-body-medium-default text-foreground-neutral-faded">
                      {word}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Tile>
        </div>

        <section className="relative isolate flex flex-col gap-6 overflow-hidden rounded-3xl bg-(--color-blue-50) p-5 lg:gap-8 lg:p-8">
          <img
            alt=""
            src={gradient.src}
            className="absolute -bottom-52 -left-20 -z-10 w-[820px] max-w-none opacity-60 lg:-bottom-60 lg:-left-10 lg:w-[960px]"
          />
          <div className="flex items-center gap-3">
            <img
              alt=""
              src={therapist.src}
              className="bg-background-brand-faded size-12 shrink-0 rounded-full object-cover ring-2 ring-white"
            />
            <h2 className="text-body-medium-strong">Our take</h2>
          </div>
          <p className="font-serif text-[22px] leading-8 tracking-[-0.3px] text-pretty lg:text-[26px] lg:leading-9">
            {take.headline}
          </p>
          <ol className="mt-auto flex flex-col">
            <Step label="First">{take.first}</Step>
            <Step label="Then" isLast>
              {take.then[0].toUpperCase() + take.then.slice(1)}
            </Step>
          </ol>
        </section>
      </div>
    </Container>
  );
}

function Tile({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'bg-background-neutral-default border-border-neutral-subtle flex min-w-0 flex-col rounded-3xl border p-4 lg:p-5',
        className,
      )}
    >
      {children}
    </div>
  );
}

function Step({
  label,
  isLast = false,
  children,
}: {
  label: string;
  isLast?: boolean;
  children: ReactNode;
}) {
  return (
    <li className={cn('relative flex gap-4', !isLast && 'pb-6')}>
      {!isLast && (
        <span
          aria-hidden
          className="bg-background-brand-default/30 absolute top-5 bottom-0 left-[5px] w-0.5"
        />
      )}
      <span
        aria-hidden
        className={cn(
          'border-background-brand-default relative mt-1 size-3 shrink-0 rounded-full border-2',
          isLast
            ? 'bg-background-neutral-default'
            : 'bg-background-brand-default',
        )}
      />
      <div className="flex flex-col gap-1">
        <h3 className="text-body-medium-strong">{label}</h3>
        <p className="text-body-large-default text-foreground-neutral-subtle text-pretty">
          {children}
        </p>
      </div>
    </li>
  );
}
