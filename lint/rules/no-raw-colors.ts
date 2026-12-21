import type { Rule } from '@oxlint/plugins';

import { type ClassName, isColorRoot, visitClassLists } from '../classes.ts';
import { reportClass } from '../report.ts';
import { closestColor, isPrimitive, palette } from '../theme.ts';

const LITERAL_COLOR =
  /#[\da-f]{3,8}\b|(?<![a-z])(?:rgb|hsl|oklch|oklab|lab|lch|hwb)a?\(/i;

export const noRawColors: Rule = {
  meta: { type: 'problem', fixable: 'code' },
  create(context) {
    return visitClassLists(context.sourceCode.text, ({ classes }) => {
      for (const className of classes.filter(isRaw)) {
        const role = roleOf(className.root);
        const closest = closestColor(
          className.value.replace(/^(var)?\(--color-|\)$/g, ''),
          role,
        );
        const token =
          closest && closest.distance < 0.1
            ? rewrite(className, closest.name)
            : null;
        reportClass(
          context,
          className,
          describe(closest, token),
          token && closest?.isExact ? token : undefined,
        );
      }
    });
  },
};

function describe(
  closest: ReturnType<typeof closestColor>,
  token: string | null,
) {
  if (!closest) return 'is a raw color. Use a token from design/globals.css.';
  if (!token) {
    return 'is a raw color with no close token. Pick one from design/globals.css, or ask before adding a new one.';
  }
  return `is a raw color. Use a token from design/globals.css. Closest: "${token}"${closest.isExact ? ' (exact match)' : ''}.`;
}

function isRaw({ root, value, isArbitrary }: ClassName) {
  if (!isColorRoot(root)) return false;
  if (!isArbitrary && palette.has(value)) return true;
  return (
    (isArbitrary && LITERAL_COLOR.test(value)) ||
    [...value.matchAll(/--color-[\w-]+/g)].some(([name]) => isPrimitive(name))
  );
}

function roleOf(root: string) {
  if (/^(outline|ring|inset-ring)$/.test(root)) return '';
  if (/^(border|divide)/.test(root)) return 'border-';
  if (/^(text|fill|stroke|decoration|caret|placeholder)$/.test(root)) {
    return 'foreground-';
  }
  return 'background-';
}

function rewrite(className: ClassName, token: string) {
  const { variants, important, root, modifier } = className;
  return `${variants}${root}-${token}${modifier}${important}`;
}
