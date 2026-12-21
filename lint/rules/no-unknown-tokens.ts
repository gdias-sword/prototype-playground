import type { Rule } from '@oxlint/plugins';

import {
  type ClassName,
  isColorRoot,
  isTypeOrShapeRoot,
  visitClassLists,
} from '../classes.ts';
import { reportClass } from '../report.ts';
import { colors, isKnown, textStyles } from '../theme.ts';

const TOKEN = /^(background|foreground|border|body|title|display)-/;

export const noUnknownTokens: Rule = {
  meta: { type: 'problem' },
  create(context) {
    return visitClassLists(
      context.sourceCode.text,
      ({ classes, isClassList }) => {
        for (const className of classes) {
          const { text, variants, root, value } = className;
          if (!value) continue;
          if (!isColorRoot(root) && !readsTheme(root) && !variants) continue;
          if (!isClassList && !TOKEN.test(value)) continue;
          if (isKnown(text)) continue;
          if (variants && isKnown(text.slice(variants.length))) {
            reportClass(
              context,
              className,
              'does nothing, because its variant does not exist. Breakpoints are sm, md, lg and xl.',
            );
          } else if (isColorRoot(root) || readsTheme(root)) {
            reportClass(
              context,
              className,
              `does nothing, because the token does not exist.${suggest(className)}`,
            );
          }
        }
      },
    );
  },
};

function readsTheme(root: string) {
  return isTypeOrShapeRoot(root) || root === 'ease';
}

function suggest({ root, value }: ClassName) {
  const role = value.match(TOKEN)?.[1];
  const options = [...colors, ...textStyles.map(({ name }) => name)].filter(
    (name) => role && name.startsWith(`${role}-`),
  );
  if (options.length > 0) return ` Available: ${options.join(', ')}.`;
  return root === 'text'
    ? ' Use a text style, such as text-body-medium-default, or a foreground color.'
    : ' See design/globals.css for the available tokens.';
}
