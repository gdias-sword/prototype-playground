import { definePlugin } from '@oxlint/plugins';

import { noArbitraryValues } from './rules/no-arbitrary-values.ts';
import { noInlineStyles } from './rules/no-inline-styles.ts';
import { noRawColors } from './rules/no-raw-colors.ts';
import { noRebuiltPrimitives } from './rules/no-rebuilt-primitives.ts';
import { noRestyle } from './rules/no-restyle.ts';
import { noUnknownTokens } from './rules/no-unknown-tokens.ts';

export default definePlugin({
  meta: { name: 'sword' },
  rules: {
    'no-arbitrary-values': noArbitraryValues,
    'no-inline-styles': noInlineStyles,
    'no-raw-colors': noRawColors,
    'no-rebuilt-primitives': noRebuiltPrimitives,
    'no-restyle': noRestyle,
    'no-unknown-tokens': noUnknownTokens,
  },
});
