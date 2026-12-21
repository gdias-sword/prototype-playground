import { cn } from '@/design/utils';
import { Check } from 'lucide-react';

export function PhotoTile({
  label,
  image,
  selected,
  rewindSelected,
  checkbox,
  onClick,
}: {
  label: string;
  image: string;
  selected?: boolean;
  rewindSelected?: boolean;
  checkbox?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'shadow-small relative h-30 w-full cursor-pointer overflow-hidden rounded-2xl border-2',
        rewindSelected
          ? 'phoenix-rewind-selected border-background-brand-default/80'
          : selected
            ? 'border-background-brand-default'
            : 'border-border-overlay-default',
      )}
    >
      <img
        alt=""
        src={image}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="to-background-overlay-default/80 absolute inset-0 bg-gradient-to-b from-transparent from-50%" />
      <span className="text-title-small-strong text-foreground-neutral-inverse absolute inset-x-4 bottom-3 text-left">
        {label}
      </span>
      {checkbox || selected ? (
        <span
          aria-hidden
          className={cn(
            'absolute top-2.5 right-2.5 flex size-5 items-center justify-center rounded-[4px]',
            selected
              ? 'bg-background-brand-default'
              : 'bg-background-neutral-default',
          )}
        >
          {selected ? (
            <Check
              className="text-foreground-neutral-inverse size-3"
              strokeWidth={3}
            />
          ) : null}
        </span>
      ) : null}
    </button>
  );
}
