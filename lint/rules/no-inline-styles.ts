import type { ESTree, Rule } from '@oxlint/plugins';

const IGNORED = /^['"]?(--|Webkit|transform|origin|animation|transition)/;

export const noInlineStyles: Rule = {
  meta: { type: 'problem' },
  create(context) {
    return {
      JSXAttribute(node) {
        if (
          node.name.name !== 'style' ||
          node.value?.type !== 'JSXExpressionContainer'
        ) {
          return;
        }
        const style = withoutCast(node.value.expression);
        if (style.type !== 'ObjectExpression') return;
        for (const property of style.properties) {
          if (property.type !== 'Property' || !isFixed(property.value)) {
            continue;
          }
          const name = context.sourceCode.getText(property.key);
          if (IGNORED.test(name)) continue;
          context.report({
            node: property,
            message: `"${name}" has a fixed value. Use a Tailwind class, and keep style for values calculated at runtime.`,
          });
        }
      },
    };
  },
};

function withoutCast(node: ESTree.Node): ESTree.Node {
  return node.type === 'TSAsExpression' || node.type === 'TSSatisfiesExpression'
    ? withoutCast(node.expression)
    : node;
}

function isFixed(node: ESTree.Node): boolean {
  if (node.type === 'UnaryExpression') return isFixed(node.argument);
  if (node.type === 'TemplateLiteral') return node.expressions.length === 0;
  return node.type === 'Literal';
}
