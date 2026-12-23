'use client';

import {
  createPrototype,
  type CreatePrototypeState,
} from '@/playground/create';
import { Button, buttonVariants } from '@/design/components/button';
import { Input } from '@/design/components/input';
import { RadioGroup, RadioGroupItem } from '@/design/components/radio-group';
import { Textarea } from '@/design/components/textarea';
import { cn } from '@/design/utils';
import { labels, products } from '@/playground/products';
import { Dialog } from '@base-ui/react/dialog';
import { Field } from '@base-ui/react/field';
import { Fieldset } from '@base-ui/react/fieldset';
import { Plus, X } from 'lucide-react';
import { useActionState, useState } from 'react';

const initialFormState: CreatePrototypeState = {};

interface CreatePrototypeDialogProps {
  playgroundUsername: string | null;
}

function CreatePrototypeForm({
  playgroundUsername,
}: CreatePrototypeDialogProps) {
  if (!playgroundUsername) {
    return null;
  }

  const [state, formAction, isPending] = useActionState(
    createPrototype,
    initialFormState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <Input
        size="small"
        label="Title"
        id="title"
        name="title"
        type="text"
        required
        autoComplete="off"
        placeholder="Chat input exploration"
      />
      <Textarea
        label={
          <>
            Description <span className="font-normal">(optional)</span>
          </>
        }
        id="description"
        name="description"
        rows={3}
        placeholder="One line about what you are exploring"
      />
      <Field.Root name="product" className="flex flex-col gap-3">
        <Fieldset.Root className="flex flex-col gap-3">
          <Fieldset.Legend className="text-body-medium-strong text-foreground-neutral-default">
            Product
          </Fieldset.Legend>
          <RadioGroup defaultValue="thrive" className="grid grid-cols-3 gap-2">
            {products.map((product) => (
              <label
                key={product}
                className="group/field-label border-border-neutral-default has-data-checked:border-background-brand-default has-data-checked:bg-background-brand-default/5 hover:bg-background-neutral-faded has-[:focus-visible]:border-background-brand-default has-[:focus-visible]:ring-background-brand-default flex h-12 w-full cursor-pointer rounded-xl border has-[:focus-visible]:ring-2"
              >
                <span
                  data-slot="field"
                  className="flex w-full items-center gap-2 pr-3 pl-4"
                >
                  <span className="text-body-medium-strong text-foreground-neutral-default flex-1">
                    {labels[product]}
                  </span>
                  <RadioGroupItem value={product} />
                </span>
              </label>
            ))}
          </RadioGroup>
        </Fieldset.Root>
      </Field.Root>
      {state.error ? (
        <p
          className="text-body-small-default text-foreground-brand-strong"
          role="alert"
        >
          {state.error}
        </p>
      ) : null}
      <Button
        type="submit"
        variant="solid"
        size="medium"
        disabled={isPending}
        className="w-full"
      >
        {isPending ? 'Creating…' : 'Create prototype'}
      </Button>
    </form>
  );
}

export function CreatePrototypeDialog(props: CreatePrototypeDialogProps) {
  const [formKey, setFormKey] = useState(0);

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (open) {
          setFormKey((key) => key + 1);
        }
      }}
    >
      <Dialog.Trigger
        type="button"
        className={cn(
          buttonVariants({ variant: 'solid', size: 'medium' }),
          'hidden sm:inline-flex',
        )}
      >
        Create prototype
      </Dialog.Trigger>
      <Dialog.Trigger
        type="button"
        aria-label="Create prototype"
        className={cn(
          buttonVariants({ variant: 'solid' }),
          'fixed right-5 bottom-5 size-14 rounded-full p-0 shadow-lg sm:hidden',
        )}
      >
        <Plus className="size-6" aria-hidden />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop
          className={cn(
            'bg-background-neutral-inverse/40 fixed inset-0 z-50 backdrop-blur-[2px] transition-opacity duration-160 data-ending-style:opacity-0 data-starting-style:opacity-0',
          )}
        />
        <Dialog.Popup
          className={cn(
            'border-border-neutral-faded bg-background-neutral-default text-foreground-neutral-default fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border p-6 shadow-lg transition-[scale,opacity] duration-160 ease-out outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0',
          )}
        >
          <Dialog.Title className="text-title-small-strong text-foreground-neutral-default pr-10">
            New prototype
          </Dialog.Title>
          <Dialog.Close
            aria-label="Close"
            className="text-foreground-neutral-faded hover:bg-background-neutral-faded hover:text-foreground-neutral-default absolute top-4 right-4 flex size-8 items-center justify-center rounded-lg"
          >
            <X className="size-4" />
          </Dialog.Close>
          <div className="mt-6">
            <CreatePrototypeForm
              key={formKey}
              playgroundUsername={props.playgroundUsername}
            />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
