import type { Rule } from '@oxlint/plugins';

import { type ClassName, visitClassLists } from '../classes.ts';
import { reportClass } from '../report.ts';
import { radii, textStyles } from '../theme.ts';

const FIXED = /^(-?[\d.]+)(px|rem|em)?$/;

const SPACING =
  /^(p[xytrblse]?|m[xytrblse]?|gap(-[xy])?|space-[xy]|inset(-[xy])?|top|right|bottom|left|start|end|w|h|size|(min|max)-[wh]|basis|scroll-[mp][xytrblse]?)$/;

export const noArbitraryValues: Rule = {
  meta: { type: 'problem', fixable: 'code' },
  create(context) {
    return visitClassLists(context.sourceCode.text, ({ classes }) => {
      for (const className of classes) {
        const fixed = className.isArbitrary && className.value.match(FIXED);
        if (!fixed) continue;
        const size = Number(fixed[1]) * (fixed[2] === 'rem' ? 16 : 1);
        const finding = check(className, size);
        if (finding) {
          reportClass(context, className, finding.message, finding.replacement);
        }
      }
    });
  },
};

function check(
  className: ClassName,
  size: number,
): { message: string; replacement?: string } | null {
  const { root } = className;
  if (root === 'text') {
    return {
      message: `is not a text style. ${describeTextStyles(size)} They also set line height, weight and tracking.`,
    };
  }
  if (root === 'leading' || root === 'tracking') {
    return {
      message: `overrides the text style's ${root === 'leading' ? 'line height' : 'letter spacing'}. Remove it and use a text style.`,
    };
  }
  if (/[\d.]em$/.test(className.value)) return null;
  if (root.startsWith('rounded')) return checkRadius(className, size);
  if (!SPACING.test(root)) return null;
  const step = size / 4;
  if (!Number.isInteger(step * 4)) {
    return {
      message: 'is not a whole pixel. Use a step from the spacing scale.',
    };
  }
  const replacement = rewrite(
    className,
    `${root}-${Math.abs(step)}`,
    step < 0 !== className.negative,
  );
  return {
    message: `is off the spacing scale. Use "${replacement}".`,
    replacement,
  };
}

function checkRadius(className: ClassName, size: number) {
  const full = size >= 100;
  const closest = [...radii].sort(
    (a, b) => Math.abs(a.size - size) - Math.abs(b.size - size),
  )[0];
  const replacement = rewrite(
    className,
    `${className.root}-${full ? 'full' : closest.name}`,
    false,
  );
  const isExact = !full && closest.size === size;
  return {
    message: `is not a radius from the scale. ${isExact || full ? 'Use' : 'Closest:'} "${replacement}"${full ? '' : ` (${closest.size}px)`}.`,
    replacement: isExact ? replacement : undefined,
  };
}

function describeTextStyles(size: number) {
  const distance = Math.min(
    ...textStyles.map((style) => Math.abs(style.size - size)),
  );
  const names = textStyles
    .filter((style) => Math.abs(style.size - size) === distance)
    .map(({ name, size, weight }) => `text-${name} (${size}px, ${weight})`)
    .join(', ');
  return distance === 0
    ? `Use one of: ${names}.`
    : `There is no ${size}px style. Closest: ${names}.`;
}

function rewrite(className: ClassName, utility: string, isNegative: boolean) {
  const { variants, important } = className;
  return `${variants}${isNegative ? '-' : ''}${utility}${important}`;
}
