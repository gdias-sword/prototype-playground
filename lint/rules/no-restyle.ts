import type { Context, ESTree, Rule } from '@oxlint/plugins';

import { changesLook, type ClassName, readClassList } from '../classes.ts';
import { type Component, styledComponents } from '../components.ts';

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

function explain({ file, variants }: Component) {
  const props = Object.entries(variants)
    .map(([name, options]) => `${name} (${options.join(', ')})`)
    .join(' or ');
  return `${props ? `Use its ${props}.` : 'It owns its color, type, padding and shape.'} If the design needs something new, add it in ${file}.`;
}

function collectClasses(node: ESTree.Node, context: Context): ClassName[] {
  switch (node.type) {
    case 'Literal':
      return typeof node.value === 'string'
        ? readClassList(node, context.sourceCode.text).classes
        : [];
    case 'TemplateLiteral':
      return [
        ...readClassList(node, context.sourceCode.text).classes,
        ...node.expressions.flatMap((child) => collectClasses(child, context)),
      ];
    case 'JSXExpressionContainer':
      return collectClasses(node.expression, context);
    case 'CallExpression':
      return node.arguments.flatMap((child) => collectClasses(child, context));
    case 'ConditionalExpression':
      return [node.consequent, node.alternate].flatMap((child) =>
        collectClasses(child, context),
      );
    case 'LogicalExpression':
      return [node.left, node.right].flatMap((child) =>
        collectClasses(child, context),
      );
    case 'ArrayExpression':
      return node.elements.flatMap((child) =>
        child ? collectClasses(child, context) : [],
      );
    case 'ObjectExpression':
      return node.properties.flatMap((property) =>
        property.type === 'Property' && property.key.type === 'Literal'
          ? collectClasses(property.key, context)
          : [],
      );
    case 'Identifier':
      return collectConstant(node, context);
    default:
      return [];
  }
}

function collectConstant(
  node: Extract<ESTree.Node, { type: 'Identifier' }>,
  context: Context,
) {
  for (
    let scope: ReturnType<typeof context.sourceCode.getScope> | null =
      context.sourceCode.getScope(node as ESTree.Node);
    scope;
    scope = scope.upper
  ) {
    const definition = scope.set.get(node.name)?.defs[0]?.node;
    if (definition) {
      return definition.type === 'VariableDeclarator' && definition.init
        ? collectClasses(definition.init, context)
        : [];
    }
  }
  return [];
}
