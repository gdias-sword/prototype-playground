import { PersonAvatar } from '@/components/person-avatar';
import type { ActivePrototype } from '@/playground/activity';
import Link from 'next/link';

interface PlaygroundItemProps {
  prototype: ActivePrototype;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date));
}

export function PlaygroundItem({ prototype }: PlaygroundItemProps) {
  const people = [prototype.author, ...prototype.collaborators];

  return (
    <li>
      <Link
        href={`/${prototype.username}/${prototype.slug}`}
        className="border-border-neutral-subtle bg-background-neutral-default group flex min-h-56 flex-col gap-5 rounded-2xl border p-5 transition-all"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex shrink-0 -space-x-2">
              {people.map(({ name }) => (
                <PersonAvatar
                  key={name}
                  name={name}
                  className="ring-background-neutral-default ring-2"
                />
              ))}
            </div>
            <span className="text-body-medium-subtle text-foreground-neutral-faded truncate">
              {people.map(({ name }) => name.split(' ')[0]).join(', ')}
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <h2 className="text-title-small-strong text-foreground-neutral-default">
            {prototype.title}
          </h2>
          <p className="text-body-medium-default text-foreground-neutral-faded line-clamp-3">
            {prototype.description || 'No description added yet.'}
          </p>
        </div>
        <div className="text-body-small-default text-foreground-neutral-faded">
          {prototype.updated ? 'Updated' : 'Created'}{' '}
          <span className="text-body-small-subtle text-foreground-neutral-strong">
            {formatDate(prototype.updated ?? prototype.created)}
          </span>
        </div>
      </Link>
    </li>
  );
}
