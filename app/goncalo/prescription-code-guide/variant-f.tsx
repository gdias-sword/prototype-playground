'use client';

import { Dialog } from '@base-ui/react/dialog';
import { Info } from 'lucide-react';
import { useState } from 'react';
import { codeById, codes, type CodeId, type PrescriptionCode } from './codes';
import { GuiaSheetZoom } from './guia';
import {
  Actions,
  CodeInput,
  emptyValues,
  EnrollmentScreen,
  Progress,
  ScreenTitle,
  type Values,
} from './parts';

export function VariantF() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [active, setActive] = useState<CodeId | null>(null);
  const [sheet, setSheet] = useState<CodeId>('requisicao');
  const [openCount, setOpenCount] = useState(0);
  const code = codeById(sheet);

  function field(item: PrescriptionCode) {
    return (
      <div key={item.id} className="flex min-w-0 flex-col">
        <CodeInput
          code={item}
          value={values[item.id]}
          active={active === item.id}
          onActivate={() => setActive(item.id)}
          onValue={(value) =>
            setValues((current) => ({ ...current, [item.id]: value }))
          }
          labelAction={
            <Dialog.Trigger
              type="button"
              aria-label={`Como encontrar ${item.label}`}
              onClick={() => setSheet(item.id)}
              className="text-foreground-neutral-faded focus-visible:outline-foreground-neutral-default grid size-5 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Info className="size-4" strokeWidth={2} aria-hidden />
            </Dialog.Trigger>
          }
        />
        <p id={`${item.id}-cue`} className="sr-only">
          {item.cue}
        </p>
      </div>
    );
  }

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (open) setOpenCount((count) => count + 1);
      }}
    >
      <EnrollmentScreen>
        <main className="mx-auto flex w-full max-w-140 flex-1 flex-col gap-10 px-6 pt-6 pb-44 md:px-0 md:pt-8">
          <Progress />
          <ScreenTitle>Introduza os dados da sua prescrição</ScreenTitle>
          <div className="flex flex-col gap-10">
            {field(codes[0])}
            <div className="grid [grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-4 gap-y-10">
              {codes.slice(1).map(field)}
            </div>
          </div>
        </main>
        <Actions />
      </EnrollmentScreen>
      <Dialog.Portal>
        <Dialog.Backdrop className="bg-background-overlay-default/40 fixed inset-0 z-50 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6">
          <Dialog.Popup className="bg-background-neutral-default flex max-h-[min(640px,100dvh)] w-full flex-col gap-8 overflow-y-auto rounded-t-3xl px-6 py-8 transition duration-200 ease-out data-ending-style:translate-y-full data-starting-style:translate-y-full md:max-h-[min(640px,calc(100dvh-3rem))] md:w-128 md:max-w-180 md:rounded-2xl md:pt-12 md:pb-8 md:data-ending-style:translate-y-0 md:data-ending-style:scale-95 md:data-ending-style:opacity-0 md:data-starting-style:translate-y-0 md:data-starting-style:scale-95 md:data-starting-style:opacity-0">
            <div className="text-foreground-neutral-default flex flex-col gap-4 md:text-center">
              <Dialog.Title className="text-title-large-strong font-serif font-normal">
                {code.label}
              </Dialog.Title>
              <Dialog.Description className="text-body-large-default">
                {code.sheet}
              </Dialog.Description>
            </div>
            <GuiaSheetZoom key={`${code.id}-${openCount}`} id={code.id} />
            <Dialog.Close className="bg-background-brand-default text-body-medium-strong text-foreground-neutral-inverse focus-visible:outline-foreground-neutral-default inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-2xl px-8 focus-visible:outline-2 focus-visible:outline-offset-2">
              Fechar
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
