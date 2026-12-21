import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { __unstable__loadDesignSystem } from '@tailwindcss/node';

const directory = join(import.meta.dirname, '../design');
const css = readFileSync(join(directory, 'globals.css'), 'utf8');
const tailwind = await __unstable__loadDesignSystem(css, { base: directory });

export interface TextStyle {
  name: string;
  size: number;
  lineHeight: number;
  weight: number;
}

type Lab = [number, number, number];

const theme = css.slice(css.indexOf('@theme'));

const declarations = [...css.matchAll(/(--[\w-]+):\s*([^;{}]+);/g)].map(
  ([, name, value]) => ({ name, value: value.replace(/\s+/g, ' ').trim() }),
);

export const colors = [...theme.matchAll(/--color-([\w-]+):/g)].map(
  ([, name]) => name,
);

export const palette = new Set(
  [...tailwind.theme.namespace('--color').keys()].filter(
    (name): name is string => name !== null && !colors.includes(name),
  ),
);

const primitives = new Map(
  declarations
    .filter(({ value }) => value.startsWith('oklch('))
    .map(({ name, value }) => [name, value]),
);

export const textStyles: TextStyle[] = [
  ...theme.matchAll(/--text-([a-z-]+[a-z]): (\d+)px;/g),
]
  .filter(([, name]) => !name.includes('--'))
  .map(([, name, size]) => ({
    name,
    size: Number(size),
    lineHeight: readNumber(`--text-${name}--line-height`),
    weight: readNumber(`--text-${name}--font-weight`),
  }));

export const radii = [...tailwind.theme.namespace('--radius')]
  .filter((entry): entry is [string, string] => entry[0] !== null)
  .map(([name, value]) => ({ name, size: parseFloat(value) * 16 }));

const known = new Map<string, boolean>();

export function isKnown(candidate: string) {
  if (!known.has(candidate)) {
    known.set(candidate, tailwind.candidatesToCss([candidate])[0] !== null);
  }
  return known.get(candidate)!;
}

export function isPrimitive(name: string) {
  return primitives.has(name);
}

export function closestColor(value: string, role: string) {
  const target = readColor(value);
  if (!target) return null;
  const isOpaque = !/^#(.{4}|.{8})$/.test(value);
  return colors
    .filter(
      (name) =>
        name !== 'transparent' &&
        name.startsWith(role) &&
        !name.includes('-gradient-'),
    )
    .flatMap((name) => {
      const distances = resolveToken(`--color-${name}`).map((color) =>
        measure(color, target),
      );
      return distances.map((distance) => ({
        name,
        distance,
        isExact: isOpaque && distances.every((other) => other < 0.001),
      }));
    })
    .sort((a, b) => a.distance - b.distance)[0];
}

function measure([l1, a1, b1]: Lab, [l2, a2, b2]: Lab) {
  return Math.hypot(l1 - l2, 2 * (a1 - a2), 2 * (b1 - b2));
}

function readNumber(name: string) {
  return parseFloat(
    declarations.find((declaration) => declaration.name === name)!.value,
  );
}

function resolveToken(name: string): Lab[] {
  const values = new Set(
    declarations
      .filter((declaration) => declaration.name === name)
      .map(({ value }) => value),
  );
  return [...values].flatMap((value) => {
    const reference = value.match(/^var\( ?(--[\w-]+) ?\)$/)?.[1];
    if (reference === name) return [];
    if (reference) return resolveToken(reference);
    const color = readColor(value);
    return color ? [color] : [];
  });
}

function readColor(value: string): Lab | null {
  const named =
    primitives.get(`--color-${value}`) ??
    tailwind.theme.namespace('--color').get(value);
  if (named) return readColor(named);
  const oklch = value.match(/^oklch\(([\d.]+)(%?) ([\d.]+) ([\d.]+)/);
  if (oklch) {
    const lightness = Number(oklch[1]) / (oklch[2] ? 100 : 1);
    const hue = (Number(oklch[4]) * Math.PI) / 180;
    return [
      lightness,
      Number(oklch[3]) * Math.cos(hue),
      Number(oklch[3]) * Math.sin(hue),
    ];
  }
  const hex = value.match(/^#([\da-f]{3,8})$/i)?.[1];
  if (!hex) return null;
  const digits = hex.length < 6 ? [...hex].map((d) => d + d).join('') : hex;
  const [r, g, b] = [0, 2, 4].map((start) => {
    const channel = parseInt(digits.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
