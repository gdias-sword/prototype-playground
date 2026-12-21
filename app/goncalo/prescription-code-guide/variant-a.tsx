'use client';

import { useRef, useState } from 'react';
import { codes, type CodeId } from './codes';
import { GuiaFigure } from './guia';
import {
  Actions,
  CodeInput,
  emptyValues,
  EnrollmentScreen,
  ExampleNote,
  Progress,
  ScreenTitle,
  type Values,
} from './parts';

export function VariantA() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [active, setActive] = useState<CodeId>('requisicao');
  const inputs = useRef<Partial<Record<CodeId, HTMLInputElement | null>>>({});

  function focus(id: CodeId) {
    setActive(id);
    inputs.current[id]?.focus();
  }

  return (
    <EnrollmentScreen>
      <main className="mx-auto flex w-full max-w-280 flex-1 flex-col gap-8 px-6 pt-6 pb-48 md:px-10 md:pt-8">
        <Progress />
        <div className="flex flex-col gap-4">
          <ScreenTitle>Introduza os dados da sua prescrição</ScreenTitle>
          <ExampleNote />
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-10">
          <div className="order-2 flex flex-col gap-10 lg:order-1">
            {codes.map((code) => (
              <div key={code.id} className="flex flex-col gap-2">
                <CodeInput
                  code={code}
                  value={values[code.id]}
                  active={active === code.id}
                  onActivate={() => setActive(code.id)}
                  onValue={(value) =>
                    setValues((current) => ({ ...current, [code.id]: value }))
                  }
                  inputRef={(node) => {
                    inputs.current[code.id] = node;
                  }}
                />
                <p
                  id={`${code.id}-cue`}
                  className={
                    active === code.id
                      ? 'text-body-medium-default text-foreground-neutral-strong'
                      : 'text-body-medium-default text-foreground-neutral-faded'
                  }
                >
                  {code.cue}
                </p>
              </div>
            ))}
          </div>
          <div className="order-1 lg:sticky lg:top-6 lg:order-2">
            <GuiaFigure active={active} mode="marks" onSelect={focus} />
          </div>
        </div>
      </main>
      <Actions />
    </EnrollmentScreen>
  );
}
