'use client';

import { Dialog } from '@base-ui/react/dialog';
import { X } from 'lucide-react';
import { useState } from 'react';
import { codes, type CodeId } from './codes';
import { GuiaFigure } from './guia';
import {
  Actions,
  CodeInput,
  emptyValues,
  EnrollmentScreen,
  Progress,
  ScreenTitle,
  type Values,
} from './parts';

export function VariantD() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [active, setActive] = useState<CodeId | null>(null);
  const [pinned, setPinned] = useState<CodeId>('requisicao');

  return (
    <EnrollmentScreen>
      <main className="mx-auto flex w-full max-w-140 flex-1 flex-col gap-10 px-6 pt-6 pb-44 md:px-0 md:pt-8">
        <Progress />
        <div className="flex flex-col gap-4">
          <ScreenTitle>Introduza os dados da sua prescrição</ScreenTitle>
          <Dialog.Root>
            <Dialog.Trigger className="text-body-medium-strong text-foreground-brand-default focus-visible:outline-foreground-neutral-default w-fit cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
              Ver um exemplo da guia
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="bg-background-neutral-inverse/40 fixed inset-0 z-50 backdrop-blur-[2px]" />
              <Dialog.Viewport className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6">
                <Dialog.Popup className="bg-background-neutral-default flex max-h-[min(880px,calc(100dvh-6rem))] w-full max-w-3xl flex-col gap-5 overflow-y-auto rounded-3xl p-5 shadow-lg sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <Dialog.Title className="text-title-xlarge-strong text-foreground-neutral-default font-serif font-normal">
                        Onde estão os códigos
                      </Dialog.Title>
                      <Dialog.Description className="text-body-medium-default text-foreground-neutral-faded">
                        Exemplo de uma guia SNS. Procure as mesmas etiquetas na
                        sua — não copie estes números.
                      </Dialog.Description>
                    </div>
                    <Dialog.Close
                      aria-label="Fechar"
                      className="bg-background-neutral-subtle focus-visible:outline-foreground-neutral-default grid size-10 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <X className="size-5" aria-hidden />
                    </Dialog.Close>
                  </div>
                  <GuiaFigure
                    active={pinned}
                    mode="marks"
                    onSelect={setPinned}
                  />
                  <ul className="flex flex-col gap-3">
                    {codes.map((code) => (
                      <li key={code.id}>
                        <button
                          type="button"
                          onClick={() => setPinned(code.id)}
                          className={
                            pinned === code.id
                              ? 'border-border-brand-default focus-visible:outline-foreground-neutral-default w-full cursor-pointer rounded-2xl border px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2'
                              : 'border-border-neutral-subtle focus-visible:outline-foreground-neutral-default w-full cursor-pointer rounded-2xl border px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2'
                          }
                        >
                          <span className="text-body-medium-strong text-foreground-neutral-default block">
                            {code.label}
                          </span>
                          <span className="text-body-medium-default text-foreground-neutral-faded mt-1 block">
                            {code.cue}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </Dialog.Popup>
              </Dialog.Viewport>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
        <div className="flex flex-col gap-10">
          {codes.map((code) => (
            <CodeInput
              key={code.id}
              code={code}
              value={values[code.id]}
              active={active === code.id}
              onActivate={() => setActive(code.id)}
              onValue={(value) =>
                setValues((current) => ({ ...current, [code.id]: value }))
              }
            />
          ))}
        </div>
      </main>
      <Actions />
    </EnrollmentScreen>
  );
}
