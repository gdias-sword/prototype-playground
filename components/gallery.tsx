'use client';

import { PlaygroundItem } from '@/components/playground-item';
import { Input } from '@/design/components/input';
import type { ActivePrototype } from '@/playground/activity';
import { teams } from '@/playground/teams';
import { Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';

interface GalleryProps {
  prototypes: ActivePrototype[];
  author?: string;
}

const categories = ['All', ...teams] as const;

type CategoryFilter = (typeof categories)[number];

export function Gallery({ prototypes, author }: GalleryProps) {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [query, setQuery] = useState('');

  const filteredPrototypes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return prototypes.filter((prototype) => {
      const matchesAuthor =
        !author ||
        prototype.username === author ||
        prototype.collaborators.some(({ username }) => username === author);
      const matchesCategory =
        category === 'All' || prototype.author.team === category;
      const matchesQuery =
        !normalizedQuery ||
        [
          prototype.title,
          prototype.description,
          prototype.author.name,
          prototype.username,
          ...prototype.collaborators.map(({ name }) => name),
        ]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(normalizedQuery));

      return matchesAuthor && matchesCategory && matchesQuery;
    });
  }, [author, category, prototypes, query]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="bg-background-neutral-subtle isolate flex w-fit flex-wrap gap-1 rounded-xl p-1"
          role="group"
          aria-label="Filter prototypes by team"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className="text-body-medium-strong text-foreground-neutral-faded hover:text-foreground-neutral-default aria-pressed:text-foreground-neutral-default relative h-10 rounded-lg px-3 transition-colors"
            >
              {category === item && (
                <motion.span
                  layoutId="active-team"
                  transition={{ duration: 0.4, ease: [0.4, 0.8, 0, 1] }}
                  className="bg-background-neutral-default ring-border-neutral-subtle absolute inset-0 rounded-lg ring-1"
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          ))}
        </div>
        <div className="w-full lg:max-w-sm">
          <Input
            size="small"
            icon={<Search aria-hidden />}
            aria-label="Search prototypes"
            placeholder="Search prototypes..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      {filteredPrototypes.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredPrototypes.map((prototype) => (
            <PlaygroundItem
              key={`${prototype.username}/${prototype.slug}`}
              prototype={prototype}
            />
          ))}
        </ul>
      ) : (
        <div className="border-border-neutral-faded text-body-medium-default text-foreground-neutral-faded rounded-2xl border border-dashed px-6 py-16 text-center">
          No prototypes match your filters.
        </div>
      )}
    </div>
  );
}
