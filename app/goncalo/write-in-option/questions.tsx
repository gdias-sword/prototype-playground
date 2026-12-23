'use client';

import {
  Container,
  Footer,
  Header,
  ProgressBar,
  SubHeader,
} from '@/design/blueprints/enrollment/shell';
import { MotionConfig } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { Option, WriteInOption } from './options';

const SURGERIES = [
  'Discectomy or microdiscectomy',
  'Laminectomy (decompression)',
  'Spinal fusion',
];
const SURGERY_UNSURE = 'I’m not sure';

const SURGERY_DATES = [
  'Less than 6 weeks ago',
  '6 weeks to 3 months ago',
  '3 to 12 months ago',
  'More than a year ago',
];

const MOVEMENTS = [
  'Bending forward',
  'Twisting or turning (back or neck)',
  'Reaching overhead',
  'Squatting or kneeling',
  'Climbing stairs',
];
const MOVEMENTS_NONE = 'No, I can move without difficulty';

const CAUSES = [
  'After an injury',
  'After a surgery',
  'Gradually, over time',
  'I’m not sure',
];

interface ScreenProps {
  step: number;
  title: string;
  description?: string;
  footer?: ReactNode;
  children: ReactNode;
}

function Screen({ step, title, description, footer, children }: ScreenProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-background-neutral-default text-foreground-neutral-default relative flex h-dvh flex-col overflow-hidden">
        <Header />
        <main key={step} className="min-h-0 flex-1 overflow-y-auto">
          <Container
            header={
              <>
                <ProgressBar sections={[3, 4, 3]} section={1} step={step} />
                <SubHeader title={title} description={description} />
              </>
            }
          >
            {children}
          </Container>
        </main>
        {footer}
      </div>
    </MotionConfig>
  );
}

function Reminder({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="text-body-medium-subtle text-foreground-negative-default text-center empty:hidden"
    >
      {children}
    </p>
  );
}

interface FollowUpProps {
  title: string;
  options: string[];
  onPrevious: () => void;
}

function FollowUp({ title, options, onPrevious }: FollowUpProps) {
  const [value, setValue] = useState('');
  return (
    <Screen
      step={2}
      title={title}
      footer={
        <Footer delay={0.6} onPrevious={onPrevious} onContinue={() => {}} />
      }
    >
      <div role="radiogroup" aria-label={title} className="grid gap-4">
        {options.map((option) => (
          <Option
            key={option}
            label={option}
            isSelected={option === value}
            onSelect={() => setValue(option)}
          />
        ))}
      </div>
    </Screen>
  );
}

export function SurgeryQuestion({ submit }: { submit: 'footer' | 'field' }) {
  const [isDone, setIsDone] = useState(false);
  const [isReminding, setIsReminding] = useState(false);
  const [preset, setPreset] = useState('');
  const [text, setText] = useState('');
  const [isWritten, setIsWritten] = useState(false);
  const title = 'What surgery did you have?';
  const answer = isWritten ? text.trim() : preset;

  function handleContinue() {
    if (answer) setIsDone(true);
    setIsReminding(!answer);
  }

  function handlePreset(option: string) {
    setPreset(option);
    setIsWritten(false);
    if (submit === 'field') setTimeout(() => setIsDone(true), 250);
  }

  if (isDone) {
    return (
      <FollowUp
        title="When was your surgery?"
        options={SURGERY_DATES}
        onPrevious={() => setIsDone(false)}
      />
    );
  }

  const renderPreset = (option: string) => (
    <Option
      key={option}
      label={option}
      isSelected={!isWritten && option === preset}
      onSelect={() => handlePreset(option)}
    />
  );

  return (
    <Screen
      step={1}
      title={title}
      footer={
        submit === 'footer' && (
          <Footer
            delay={0.6}
            note={
              <Reminder>
                {isReminding &&
                  !answer &&
                  (isWritten
                    ? 'Type the name of your surgery to continue'
                    : 'Choose an option to continue')}
              </Reminder>
            }
            onContinue={handleContinue}
          />
        )
      }
    >
      <div role="radiogroup" aria-label={title} className="grid gap-4">
        {SURGERIES.map(renderPreset)}
        <WriteInOption
          label="Something else"
          prompt="Type the name of your surgery"
          text={text}
          isSelected={isWritten}
          action={submit === 'field' ? 'send' : undefined}
          onTextChange={setText}
          onSelectedChange={setIsWritten}
          onSubmit={handleContinue}
        />
        {renderPreset(SURGERY_UNSURE)}
      </div>
    </Screen>
  );
}

export function MovementsQuestion() {
  const [isDone, setIsDone] = useState(false);
  const [isReminding, setIsReminding] = useState(false);
  const [presets, setPresets] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [isWritten, setIsWritten] = useState(false);
  const title = 'Are there any movements you can’t do or need to avoid?';
  const hasAnswer = presets.length > 0 || (isWritten && text.trim() !== '');

  function handleToggle(option: string) {
    setPresets((all) =>
      all.includes(option)
        ? all.filter((item) => item !== option)
        : [...all.filter((item) => item !== MOVEMENTS_NONE), option],
    );
  }

  function handleNone() {
    setPresets((all) => (all.includes(MOVEMENTS_NONE) ? [] : [MOVEMENTS_NONE]));
    setIsWritten(false);
  }

  function handleTextChange(value: string) {
    setText(value);
    setIsWritten(true);
    if (value.trim()) {
      setPresets((all) => all.filter((item) => item !== MOVEMENTS_NONE));
    }
  }

  function handleWrittenChange(isSelected: boolean) {
    setIsWritten(isSelected);
    if (isSelected && text.trim()) {
      setPresets((all) => all.filter((item) => item !== MOVEMENTS_NONE));
    }
  }

  function handleContinue() {
    if (hasAnswer) setIsDone(true);
    setIsReminding(!hasAnswer);
  }

  if (isDone) {
    return (
      <FollowUp
        title="How did that limitation start?"
        options={CAUSES}
        onPrevious={() => setIsDone(false)}
      />
    );
  }

  return (
    <Screen
      step={1}
      title={title}
      description="Your physical therapist will use this to tailor your plan."
      footer={
        <Footer
          delay={0.6}
          note={
            <Reminder>
              {isReminding &&
                !hasAnswer &&
                'Choose at least one option to continue'}
            </Reminder>
          }
          onContinue={handleContinue}
        />
      }
    >
      <div role="group" aria-label={title} className="grid gap-4">
        {MOVEMENTS.map((option) => (
          <Option
            key={option}
            label={option}
            isMulti
            isSelected={presets.includes(option)}
            onSelect={() => handleToggle(option)}
          />
        ))}
        <WriteInOption
          label="Something else"
          prompt="Which movement?"
          text={text}
          isSelected={isWritten}
          action="check"
          onTextChange={handleTextChange}
          onSelectedChange={handleWrittenChange}
        />
        <Option
          label={MOVEMENTS_NONE}
          isMulti
          isSelected={presets.includes(MOVEMENTS_NONE)}
          onSelect={handleNone}
        />
      </div>
    </Screen>
  );
}
