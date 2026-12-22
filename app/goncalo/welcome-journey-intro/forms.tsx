'use client';

import { Input } from '@/design/components/input';
import { Check, ChevronDown, Eye, EyeOff, Info } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Container, ProgressBar, SubHeader } from './shell';

function Checkbox({ children }: { children: ReactNode }) {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <label className="text-body-medium-default flex cursor-pointer items-start gap-4">
      <span
        className={`flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${isChecked ? 'border-border-brand-default bg-background-brand-default' : 'border-border-neutral-default bg-background-neutral-default'}`}
      >
        {isChecked && (
          <Check
            className="text-foreground-neutral-inverse size-4"
            strokeWidth={2.5}
          />
        )}
      </span>
      <input
        type="checkbox"
        className="sr-only"
        checked={isChecked}
        onChange={(event) => setIsChecked(event.target.checked)}
      />
      <span className="pt-1.5">{children}</span>
    </label>
  );
}

export function Eligibility({
  firstName,
  onFirstNameChange,
}: {
  firstName: string;
  onFirstNameChange: (value: string) => void;
}) {
  return (
    <Container
      header={
        <SubHeader
          title="Good news! These benefits are offered by PepsiCo."
          description="Create an account to confirm your eligibility."
        />
      }
    >
      <div className="flex flex-col gap-10">
        <Input
          label="First name"
          placeholder="Your first name"
          value={firstName}
          onChange={(event) => onFirstNameChange(event.target.value)}
          size="large"
        />
        <Input label="Last name" placeholder="Your last name" size="large" />
        <Input
          label="Email"
          type="email"
          placeholder="youremail@email.com"
          size="large"
        />
        <Input
          label="Date of birth"
          placeholder="MM / DD / YYYY"
          size="large"
        />
        <Input label="ZIP code" placeholder="00000" size="large" />
      </div>
      <div className="flex flex-col gap-4">
        <Checkbox>
          I agree to the Terms of Use and acknowledge the Privacy Policy and
          Notice of Privacy Practices.
        </Checkbox>
        <Checkbox>I confirm I am 18 years or older.</Checkbox>
      </div>
    </Container>
  );
}

export function AccountSetup() {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <Container
      header={
        <SubHeader
          title="Finish your account setup"
          description="Please create your password below. Your account will be associated with your email: gdias@email.com"
        />
      }
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <Input
            label="Password"
            type={isVisible ? 'text' : 'password'}
            size="large"
            action={
              <button
                type="button"
                aria-label={isVisible ? 'Hide password' : 'Show password'}
                onClick={() => setIsVisible((value) => !value)}
                className="cursor-pointer"
              >
                {isVisible ? (
                  <EyeOff className="size-5" strokeWidth={1.5} />
                ) : (
                  <Eye className="size-5" strokeWidth={1.5} />
                )}
              </button>
            }
          />
          <p className="text-body-small-default text-foreground-neutral-faded px-2">
            Must be 8 characters long
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-body-medium-strong">Phone number</span>
          <div className="border-border-neutral-default bg-background-neutral-default text-body-large-default focus-within:ring-background-brand-default flex h-14 items-center gap-6 rounded-2xl border px-4 focus-within:ring-2">
            <span className="text-body-medium-default flex items-center gap-2">
              <span aria-hidden>🇺🇸</span>+1
            </span>
            <input
              type="tel"
              placeholder="Phone number"
              className="text-body-medium-default placeholder:text-foreground-neutral-default min-w-0 flex-1 bg-transparent outline-none"
            />
          </div>
        </div>
      </div>
      <p className="text-body-medium-default flex items-center gap-2">
        Why do we need your phone number?
        <Info className="size-5" strokeWidth={1.5} />
      </p>
      <Checkbox>
        I agree to receive SMS marketing updates from Sword. I acknowledge that
        message frequency will vary based on my program and that I can opt out
        at any time.
      </Checkbox>
    </Container>
  );
}

export function Address() {
  const [country, setCountry] = useState('');
  return (
    <Container
      header={
        <>
          <ProgressBar total={5} current={0} />
          <SubHeader
            title="Where should we send your kit?"
            description="Enter the address where you’d like to receive your welcome kit."
          />
        </>
      }
    >
      <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-4">
        <div className="sm:col-span-2">
          <Input
            label="Address line 1"
            placeholder="Street address"
            autoComplete="address-line1"
            size="large"
          />
        </div>
        <Input
          label="Apartment, suite, etc."
          placeholder="Optional"
          autoComplete="address-line2"
          size="large"
        />
        <Input
          label="City"
          placeholder="City"
          autoComplete="address-level2"
          size="large"
        />
        <label className="flex flex-col gap-3">
          <span className="text-body-medium-strong">Country</span>
          <span className="relative">
            <select
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              autoComplete="country"
              className={`text-body-medium-default border-border-neutral-default bg-background-neutral-default focus:ring-background-brand-default h-14 w-full cursor-pointer appearance-none rounded-2xl border px-3 pr-10 outline-none focus:ring-2 ${country ? 'text-foreground-neutral-default' : 'text-foreground-neutral-faded'}`}
            >
              <option value="" disabled>
                Choose
              </option>
              <option>United States</option>
              <option>Canada</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2"
              strokeWidth={1.5}
            />
          </span>
        </label>
        <Input
          label="Postal code"
          placeholder="ZIP / postal code"
          autoComplete="postal-code"
          size="large"
        />
      </div>
    </Container>
  );
}
