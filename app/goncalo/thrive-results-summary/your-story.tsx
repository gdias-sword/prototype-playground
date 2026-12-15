import therapist from '@/design/assets/specialists/julie-scott.webp';
import {
  assetSrc,
  Container,
  EASE,
} from '@/design/blueprints/enrollment/shell';
import { CalendarDays, type LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import {
  stepColor,
  type Condition,
  type ResultsProps,
  type StoryPart,
} from './parts';

// No cards and no charts: we read their answers back the way a therapist
// would, then reply. Each fact carries a small visual so it can be scanned.
export function YourStory({ condition, story, take }: ResultsProps) {
  return (
    <Container
      className="gap-10 pt-6 lg:gap-10 lg:pt-8"
      header={
        <div className="flex flex-col gap-5">
          <p className="text-body-medium-subtle text-foreground-neutral-faded">
            Here’s what we heard
          </p>
          <h1 className="flex flex-col gap-4 font-serif text-[26px] leading-[38px] tracking-[-0.4px] lg:gap-5 lg:text-[34px] lg:leading-[50px] lg:tracking-[-0.6px]">
            {story.map((sentence, index) => (
              <motion.span
                key={index}
                className="block text-(--color-gray-500)"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.4 + index * 0.35,
                  duration: 0.8,
                  ease: EASE,
                }}
              >
                {sentence.map((part, position) => (
                  <Part key={position} {...part} condition={condition} />
                ))}
              </motion.span>
            ))}
          </h1>
        </div>
      }
    >
      <section className="border-border-neutral-default flex flex-col gap-4 border-t pt-8 lg:flex-row lg:gap-6 lg:pt-10">
        <img
          alt=""
          src={therapist.src}
          className="bg-background-brand-faded size-14 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col gap-2">
          <h2 className="text-body-medium-subtle text-foreground-neutral-faded">
            And here’s our take
          </h2>
          <p className="text-title-small-strong text-pretty">{take.headline}</p>
          <p className="text-body-large-default text-foreground-neutral-subtle text-pretty">
            {take.first} Then {take.then}
          </p>
        </div>
      </section>
    </Container>
  );
}

function Part({
  text,
  fact,
  icon,
  condition,
}: StoryPart & { condition: Condition }) {
  if (!fact) return <>{text} </>;
  // The visual stays on the same line as the fact's first word.
  const [firstWord, ...rest] = text.split(' ');
  return (
    <span className="text-foreground-neutral-default">
      <span className="whitespace-nowrap">
        {fact === 'area' && (
          <img
            alt=""
            src={assetSrc(condition.photo)}
            className="mr-2 inline-block size-[1.2em] rounded-[0.35em] object-cover align-[-0.25em]"
          />
        )}
        {fact === 'time' && <InlineIcon icon={CalendarDays} />}
        {fact === 'activity' && icon && <InlineIcon icon={icon} />}
        {fact === 'pain' && <PainRing score={condition.pain ?? 0} />}
        {firstWord}
      </span>{' '}
      {rest.join(' ')}{' '}
    </span>
  );
}

function InlineIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden
      className="relative mr-2 inline-block size-[1.2em] rounded-[0.35em] bg-(--color-product-100) align-[-0.25em] text-(--color-product-900)"
    >
      <Icon
        className="absolute inset-[0.25em] size-[0.7em]"
        strokeWidth={1.75}
      />
    </span>
  );
}

function PainRing({ score }: { score: number }) {
  const color = stepColor(Math.max(score - 1, 0));
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={4}
      className="mr-2 inline-block size-[1.1em] -rotate-90 align-[-0.2em]"
    >
      <circle cx={12} cy={12} r={9} stroke="var(--color-gray-200)" />
      {score > 0 && (
        <motion.circle
          cx={12}
          cy={12}
          r={9}
          stroke={color}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: score / 10 }}
          transition={{ delay: 1, duration: 1, ease: EASE }}
        />
      )}
    </svg>
  );
}
