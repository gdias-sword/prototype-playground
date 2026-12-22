'use client';

import {
  AreaField,
  Consent,
  Intro,
  Screen,
  WorkField,
} from '@/app/goncalo/south-yorkshire-eligibility/parts';
import notEligible from '@/app/goncalo/south-yorkshire-eligibility/assets/not-eligible.svg';
import { Button } from '@/design/components/button';
import { Input } from '@/design/components/input';
import { useState } from 'react';

export type Version = 'form' | 'screening';

type Step = 'screening' | 'details' | 'work' | 'excluded' | 'next';

const STEPS: Record<Version, Step[]> = {
  form: ['details', 'work', 'next'],
  screening: ['screening', 'details', 'next'],
};

const DETAILS = [
  {
    name: 'firstName',
    label: 'First name',
    placeholder: 'Your first name',
    autoComplete: 'given-name',
  },
  {
    name: 'lastName',
    label: 'Last name',
    placeholder: 'Your last name',
    autoComplete: 'family-name',
  },
  {
    name: 'email',
    label: 'Email',
    placeholder: 'youremail@email.com',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'birthDate',
    label: 'Date of birth',
    placeholder: 'dd / mm / yyyy',
    inputMode: 'numeric',
    autoComplete: 'bday',
  },
] as const;

export function Flow({ version }: { version: Version }) {
  const steps = STEPS[version];
  const [step, setStep] = useState<Step>(steps[0]);
  const [details, setDetails] = useState<Record<string, string>>({});
  const [hasConsent, setHasConsent] = useState(false);
  const [area, setArea] = useState('');
  const [work, setWork] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const asksArea = step === steps[0];
  const asksWork = step === 'work' || step === 'screening';
  const index = steps.indexOf(step);

  function handleStep(next: Step) {
    setIsSubmitted(false);
    setStep(next);
    window.scrollTo(0, 0);
  }

  function handleContinue() {
    const isBlocked =
      (asksArea && (!area || area === 'elsewhere')) || (asksWork && !work);
    if (isBlocked) {
      setIsSubmitted(true);
      requestAnimationFrame(() =>
        document
          .querySelector('main [aria-invalid="true"]')
          ?.scrollIntoView({ block: 'center' }),
      );
      return;
    }
    handleStep(asksWork && work === 'no' ? 'excluded' : steps[index + 1]);
  }

  const areaField = (
    <AreaField value={area} isSubmitted={isSubmitted} onChange={setArea} />
  );

  if (step === 'excluded') {
    return (
      <Screen key={step}>
        <img src={notEligible.src} alt="" className="h-14.5 w-16" />
        <Intro title="Thank you for your interest in Sword.">
          Unfortunately, South Yorkshire’s Sword programme is designed for
          people whose condition affects their ability to do their job, so we’re
          not able to enrol you at this time.
        </Intro>
        <Button
          variant="ghost"
          className="self-start"
          onClick={() => handleStep(version === 'form' ? 'work' : 'screening')}
        >
          Review my answers
        </Button>
      </Screen>
    );
  }

  if (step === 'next') {
    return (
      <Screen key={step}>
        <Intro title="The standard flow continues here">
          End of this prototype. From here, people go through the same
          eligibility check as everyone else.
        </Intro>
        <Button
          variant="ghost"
          className="self-start"
          onClick={() => {
            setDetails({});
            setHasConsent(false);
            setArea('');
            setWork('');
            handleStep(steps[0]);
          }}
        >
          Start over
        </Button>
      </Screen>
    );
  }

  return (
    <Screen
      key={step}
      onPrevious={() => index > 0 && handleStep(steps[index - 1])}
      onContinue={handleContinue}
    >
      {step === 'screening' ? (
        <>
          <Intro title="Check if you can join">
            Sword is offered by South Yorkshire. Two quick questions before you
            create your account.
          </Intro>
          {areaField}
          <WorkField
            value={work}
            isSubmitted={isSubmitted}
            onChange={setWork}
          />
        </>
      ) : null}

      {step === 'details' ? (
        <>
          <Intro
            title={
              version === 'form'
                ? 'These benefits are offered by South Yorkshire.'
                : 'Good news! These benefits are offered by South Yorkshire.'
            }
          >
            Create an account to confirm your eligibility.
          </Intro>
          {DETAILS.map((field) => (
            <Input
              key={field.name}
              {...field}
              size="large"
              value={details[field.name] ?? ''}
              onChange={(event) =>
                setDetails({ ...details, [field.name]: event.target.value })
              }
            />
          ))}
          {version === 'form' ? areaField : null}
          <Consent checked={hasConsent} onChange={setHasConsent} />
        </>
      ) : null}

      {step === 'work' ? (
        <WorkField
          isPage
          value={work}
          isSubmitted={isSubmitted}
          onChange={setWork}
        />
      ) : null}
    </Screen>
  );
}
