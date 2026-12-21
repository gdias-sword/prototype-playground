import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { changesLook, parseClasses } from './classes.ts';

export interface Component {
  file: string;
  variants: Record<string, string[]>;
}

const directory = join(import.meta.dirname, '../design/components');

export const styledComponents = new Map<string, Component>(
  readdirSync(directory).flatMap((name) => {
    const source = readFileSync(join(directory, name), 'utf8');
    const component = {
      file: `design/components/${name}`,
      variants: readVariants(source),
    };
    return source
      .split(/^(?=(?:export )?function )/m)
      .filter(hasLook)
      .map((body): [string, Component] => [
        body.match(/function (\w+)/)?.[1] ?? '',
        component,
      ]);
  }),
);

export function describeVariants({ variants }: Component) {
  return Object.entries(variants)
    .map(([name, options]) => `${name} (${options.join(', ')})`)
    .join(' or ');
}

function hasLook(body: string) {
  return (
    body.includes('className') &&
    (body.includes('Variants(') ||
      [...body.matchAll(/(["'])([^"'\n]+)\1/g)].some(([literal]) =>
        parseClasses(literal, 0).some(changesLook),
      ))
  );
}

function readVariants(source: string): Record<string, string[]> {
  const block = source.match(/ {4}variants: \{\n([\s\S]*?)\n {4}\}/)?.[1] ?? '';
  return Object.fromEntries(
    [...block.matchAll(/^ {6}(\w+): \{\n([\s\S]*?)\n {6}\}/gm)].map(
      ([, name, body]) => [
        name,
        [...body.matchAll(/^ {8}(\w+):/gm)].map(([, option]) => option),
      ],
    ),
  );
}
