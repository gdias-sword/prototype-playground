import type { Context, ESTree } from '@oxlint/plugins';

import { type ClassName, readClassList } from './classes.ts';

const CONDITIONAL = new Set([
  'ConditionalExpression',
  'LogicalExpression',
  'ObjectExpression',
]);

export function collectClasses(
  node: ESTree.Node,
  context: Context,
  isAlwaysApplied = false,
): ClassName[] {
  if (isAlwaysApplied && CONDITIONAL.has(node.type)) return [];
  switch (node.type) {
    case 'Literal':
      return typeof node.value === 'string'
        ? readClassList(node, context.sourceCode.text).classes
        : [];
    case 'TemplateLiteral':
      return [
        ...readClassList(node, context.sourceCode.text).classes,
        ...node.expressions.flatMap((child) =>
          collectClasses(child, context, isAlwaysApplied),
        ),
      ];
    case 'JSXExpressionContainer':
      return collectClasses(node.expression, context, isAlwaysApplied);
    case 'CallExpression':
      return node.arguments.flatMap((child) =>
        collectClasses(child, context, isAlwaysApplied),
      );
    case 'ConditionalExpression':
      return [node.consequent, node.alternate].flatMap((child) =>
        collectClasses(child, context, isAlwaysApplied),
      );
    case 'LogicalExpression':
      return [node.left, node.right].flatMap((child) =>
        collectClasses(child, context, isAlwaysApplied),
      );
    case 'ArrayExpression':
      return node.elements.flatMap((child) =>
        child ? collectClasses(child, context, isAlwaysApplied) : [],
      );
    case 'ObjectExpression':
      return node.properties.flatMap((property) =>
        property.type === 'Property' && property.key.type === 'Literal'
          ? collectClasses(property.key, context, isAlwaysApplied)
          : [],
      );
    case 'Identifier':
      return collectConstant(node, context, isAlwaysApplied);
    default:
      return [];
  }
}

function collectConstant(
  node: Extract<ESTree.Node, { type: 'Identifier' }>,
  context: Context,
  isAlwaysApplied: boolean,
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
        ? collectClasses(definition.init, context, isAlwaysApplied)
        : [];
    }
  }
  return [];
}
