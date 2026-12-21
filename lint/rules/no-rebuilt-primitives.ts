import type { ESTree, Rule } from '@oxlint/plugins';

import type { ClassName } from '../classes.ts';
import { collectClasses } from '../collect.ts';
import { describeVariants, styledComponents } from '../components.ts';

const PRIMITIVES = new Map([
  ['button', { name: 'Button', isRebuilt: looksLikeButton }],
  ['input', { name: 'Input', isRebuilt: hasSurface }],
  ['textarea', { name: 'Textarea', isRebuilt: hasSurface }],
]);

const OTHER_INPUTS =
  /^(button|checkbox|color|file|hidden|image|radio|range|reset|submit)$/;

export const noRebuiltPrimitives: Rule = {
  meta: { type: 'problem' },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name.type !== 'JSXIdentifier') return;
        const primitive = PRIMITIVES.get(node.name.name);
        const className = findAttribute(node, 'className');
        if (!primitive || !className?.value || isToggle(node)) return;
        const type = findAttribute(node, 'type')?.value;
        if (
          node.name.name === 'input' &&
          type?.type === 'Literal' &&
          OTHER_INPUTS.test(String(type.value))
        ) {
          return;
        }
        const classes = collectClasses(className.value, context, true).filter(
          ({ variants }) => !variants,
        );
        if (!primitive.isRebuilt(classes)) return;
        const component = styledComponents.get(primitive.name)!;
        context.report({
          node,
          message: `<${node.name.name}> rebuilds <${primitive.name}>. Use it from ${component.file}, with its ${describeVariants(component)}. If the design needs something new, add it there.`,
        });
      },
    };
  },
};

function findAttribute(node: ESTree.JSXOpeningElement, name: string) {
  return node.attributes.find(
    (attribute): attribute is ESTree.JSXAttribute =>
      attribute.type === 'JSXAttribute' && attribute.name.name === name,
  );
}

function isToggle(node: ESTree.JSXOpeningElement) {
  return ['aria-pressed', 'aria-checked', 'aria-selected'].some((name) =>
    findAttribute(node, name),
  );
}

function looksLikeButton(classes: ClassName[]) {
  if (!hasSurface(classes)) return false;
  const names = new Set(classes.map(({ text }) => text));
  if (classes.some(({ root }) => root === 'size')) {
    return names.has('size-12') && names.has('rounded-full');
  }
  return !names.has('text-left') && classes.some(isStrongText);
}

function hasSurface(classes: ClassName[]) {
  return classes.some(
    ({ root, value }) =>
      (root === 'bg' && value !== 'transparent') ||
      (root === 'border' && value === ''),
  );
}

function isStrongText({ root, value }: ClassName) {
  return (
    (root === 'text' &&
      value.endsWith('-strong') &&
      /^(body|title)-/.test(value)) ||
    (root === 'font' && /^(medium|semibold|bold)$/.test(value))
  );
}
