'use client';

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/design/components/drawer';
import { useEffect, useRef, useState, type FocusEvent } from 'react';
import { codes, type CodeId } from './codes';
import { GuiaSheetPreview, GuiaZoom } from './guia';
import {
  Actions,
  CodeInput,
  emptyValues,
  EnrollmentScreen,
  Progress,
  ScreenTitle,
  type Values,
} from './parts';

export function VariantE() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [active, setActive] = useState<CodeId | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [sheetCode, setSheetCode] = useState<CodeId | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const inputs = useRef<Partial<Record<CodeId, HTMLInputElement | null>>>({});

  useEffect(() => {
    const width =
      getComputedStyle(document.documentElement)
        .getPropertyValue('--breakpoint-lg')
        .trim() || '960px';
    const desktop = window.matchMedia(`(min-width: ${width})`);
    const closeSheet = () => {
      if (desktop.matches) setSheetOpen(false);
    };
    closeSheet();
    desktop.addEventListener('change', closeSheet);
    return () => desktop.removeEventListener('change', closeSheet);
  }, []);

  function focusField(id: CodeId) {
    setActive(id);
    setZoomed(true);
    inputs.current[id]?.focus();
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    const next = event.relatedTarget;
    if (next instanceof HTMLElement) {
      if (codes.some((item) => next.id === `${item.id}-input`)) return;
      if (next.dataset.code) return;
    }
    setActive(null);
    setZoomed(false);
  }

  return (
    <EnrollmentScreen>
      <main className="mx-auto flex w-full max-w-280 flex-1 flex-col gap-8 px-6 pt-6 pb-28 lg:px-10 lg:pt-8">
        <Progress />
        <div className="flex flex-col gap-4">
          <ScreenTitle>Introduza os dados da sua prescrição</ScreenTitle>
          <Drawer
            open={sheetOpen}
            onOpenChange={(open) => {
              setSheetOpen(open);
              if (open) setSheetCode(null);
            }}
          >
            <p className="text-body-large-default text-foreground-neutral-default lg:text-body-medium-default lg:text-foreground-neutral-faded">
              <span className="lg:hidden">
                Pode consultar onde se encontram os códigos{' '}
                <DrawerTrigger className="text-foreground-brand-default focus-visible:outline-foreground-neutral-default cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-offset-2">
                  no exemplo de prescrição
                </DrawerTrigger>
                .
              </span>
              <span className="hidden lg:inline">
                Pode consultar onde se encontram os códigos no exemplo de
                prescrição.
              </span>
            </p>
            <DrawerContent className="[--drawer-content-max-height:min(760px,calc(100dvh-4.5rem))]">
              <DrawerHeader className="px-4 pt-4">
                <DrawerTitle className="text-title-large-strong font-serif font-normal">
                  Encontre os códigos da sua prescrição
                </DrawerTitle>
                <DrawerDescription className="sr-only">
                  Escolha um código para ver onde aparece no exemplo de guia. Os
                  números são ilustrativos.
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-4 pt-6">
                <GuiaSheetPreview active={sheetCode} />
                <div
                  role="radiogroup"
                  aria-label="Códigos da prescrição"
                  className="flex flex-col gap-4"
                >
                  {codes.map((item) => {
                    const selected = sheetCode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSheetCode(item.id)}
                        className={
                          selected
                            ? 'border-border-brand-default bg-background-neutral-subtle focus-visible:outline-foreground-neutral-default rounded-2xl border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2'
                            : 'border-border-neutral-default bg-background-neutral-default focus-visible:outline-foreground-neutral-default rounded-2xl border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2'
                        }
                      >
                        <span className="text-body-large-subtle text-foreground-neutral-default block">
                          {item.label}
                        </span>
                        <span className="text-body-small-default text-foreground-neutral-default mt-1 block">
                          {item.sheet}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <DrawerFooter className="px-4">
                <DrawerClose className="bg-background-brand-default text-body-medium-strong text-foreground-neutral-inverse focus-visible:outline-foreground-neutral-default inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-2xl px-8 focus-visible:outline-2 focus-visible:outline-offset-2">
                  Compreendi
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-stretch lg:gap-10">
          <div className="order-2 flex flex-col gap-10 lg:order-1">
            {codes.map((item) => (
              <CodeInput
                key={item.id}
                code={item}
                value={values[item.id]}
                active={active === item.id}
                describedByCue={false}
                onActivate={() => {
                  setActive(item.id);
                  setZoomed(true);
                }}
                onBlur={handleBlur}
                onValue={(value) =>
                  setValues((next) => ({ ...next, [item.id]: value }))
                }
                inputRef={(node) => {
                  inputs.current[item.id] = node;
                }}
              />
            ))}
          </div>
          <div className="relative order-1 hidden h-75 lg:order-2 lg:block lg:h-full lg:min-h-80">
            <div className="h-full lg:absolute lg:inset-0">
              <GuiaZoom active={active} zoomed={zoomed} onSelect={focusField} />
            </div>
          </div>
        </div>
      </main>
      <Actions />
    </EnrollmentScreen>
  );
}
