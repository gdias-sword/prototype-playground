import type { ESTree, Rule } from '@oxlint/plugins';

import { changesLook, type ClassName } from '../classes.ts';
import { collectClasses } from '../collect.ts';
import {
  type Component,
  describeVariants,
  styledComponents,
} from '../components.ts';

export const noRestyle: Rule = {
  meta: { type: 'problem' },
  create(context) {
    const imported = new Map<string, string>();
    return {
      ImportDeclaration(node) {
        if (!node.source.value.startsWith('@/design/components/')) return;
        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportSpecifier') {
            imported.set(
              specifier.local.name,
              context.sourceCode.getText(specifier.imported),
            );
          }
        }
      },
      JSXAttribute(node) {
        if (node.name.name !== 'className' || !node.value) return;
        const tag = (node.parent as ESTree.JSXOpeningElement).name;
        if (tag.type !== 'JSXIdentifier') return;
        const name = imported.get(tag.name);
        const component = name && styledComponents.get(name);
        if (!component) return;
        const restyles = collectClasses(node.value, context).filter(
          (className) =>
            changesLook(className) ||
            ('size' in component.variants && setsHeight(className)),
        );
        if (restyles.length === 0) return;
        context.report({
          node,
          message: `${restyles.map(({ text }) => `"${text}"`).join(', ')} ${restyles.length > 1 ? 'restyle' : 'restyles'} <${name}>. ${explain(component)}`,
        });
      },
    };
  },
};

function setsHeight({ root }: ClassName) {
  return /^(h|size)$/.test(root);
}

function explain(component: Component) {
  const props = describeVariants(component);
  return `${props ? `Use its ${props}.` : 'It owns its color, type, padding and shape.'} If the design needs something new, add it in ${component.file}.`;
}
