import type { Context } from '@oxlint/plugins';

import type { ClassName } from './classes.ts';

export function reportClass(
  context: Context,
  { text, start }: ClassName,
  message: string,
  replacement?: string,
) {
  const end = start + text.length;
  context.report({
    message: `"${text}" ${message}`,
    loc: {
      start: context.sourceCode.getLocFromIndex(start),
      end: context.sourceCode.getLocFromIndex(end),
    },
    fix: replacement
      ? (fixer) => fixer.replaceTextRange([start, end], replacement)
      : undefined,
  });
}
