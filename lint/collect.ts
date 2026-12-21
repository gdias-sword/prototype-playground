import type { Context, ESTree } from '@oxlint/plugins';

import { type ClassName, readClassList } from './classes.ts';

export function collectClasses(
  node: ESTree.Node,
  context: Context,
): ClassName[] {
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
