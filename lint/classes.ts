import type { ESTree, Visitor } from '@oxlint/plugins';

import { isKnown } from './theme.ts';

export interface ClassName {
  text: string;
  start: number;
  variants: string;
  important: string;
  negative: boolean;
  root: string;
  value: string;
  isArbitrary: boolean;
  modifier: string;
}

export interface ClassList {
  classes: ClassName[];
  isClassList: boolean;
}

const COLOR_ROOTS =
  /^(bg|text|border(-[trblxyse])?|outline|ring|ring-offset|inset-ring|shadow|inset-shadow|drop-shadow|text-shadow|divide|fill|stroke|from|via|to|accent|caret|decoration|placeholder)$/;

const TEXT_BEHAVIOR =
  /^(left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/;

const CLASS_FUNCTIONS = new Set(['cn', 'cva', 'clsx', 'twMerge']);

const ROOTS = [
  'border-t',
  'border-r',
  'border-b',
  'border-l',
  'border-x',
  'border-y',
  'border-s',
  'border-e',
  'ring-offset',
  'inset-ring',
  'inset-shadow',
  'drop-shadow',
  'text-shadow',
  'rounded-tl',
  'rounded-tr',
  'rounded-bl',
  'rounded-br',
  'rounded-ss',
  'rounded-se',
  'rounded-es',
  'rounded-ee',
  'rounded-t',
  'rounded-r',
  'rounded-b',
  'rounded-l',
  'rounded-s',
  'rounded-e',
];

export function isColorRoot(root: string) {
  return COLOR_ROOTS.test(root);
}

export function changesLook({ root, value }: ClassName) {
  if (root === 'text') return !TEXT_BEHAVIOR.test(value);
  return (
    isColorRoot(root) || isTypeOrShapeRoot(root) || /^p[xytrblse]?$/.test(root)
  );
}

export function isTypeOrShapeRoot(root: string) {
  return /^(rounded(-[a-z]{1,2})?|font|leading|tracking)$/.test(root);
}

export function visitClassLists(
  text: string,
  visit: (list: ClassList) => void,
): Visitor {
  return {
    Literal(node) {
      if (typeof node.value === 'string' && !isModulePath(node)) {
        visit(readClassList(node, text));
      }
    },
    TemplateLiteral(node) {
      visit(readClassList(node, text));
    },
  };
}

export function readClassList(node: ESTree.Node, text: string): ClassList {
  const classes = parseClasses(text.slice(node.start, node.end), node.start);
  return {
    classes,
    isClassList:
      isClassPosition(node) ||
      classes.some(({ text }) => text.includes('-') && isKnown(text)),
  };
}

export function parseClasses(source: string, offset: number) {
  const blanked = source
    .slice(1, -1)
    .replace(/\S*\$\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}\S*/g, (match) =>
      ' '.repeat(match.length),
    );
  return [...blanked.matchAll(/\S+/g)].map((match) =>
    parseClass(match[0], offset + 1 + match.index),
  );
}

function parseClass(text: string, start: number): ClassName {
  const split = lastOutsideBrackets(text, ':') + 1;
  const utility = text.slice(split);
  const important = /^!|!$/.test(utility) ? '!' : '';
  const signed = utility.replace(/^!|!$/, '');
  const negative = signed.startsWith('-');
  const unsigned = negative ? signed.slice(1) : signed;
  const slash = lastOutsideBrackets(unsigned, '/');
  const body = slash === -1 ? unsigned : unsigned.slice(0, slash);
  const root =
    body.match(/^([a-z][a-z-]*?)-[[(]/)?.[1] ??
    ROOTS.find((name) => body === name || body.startsWith(`${name}-`)) ??
    body.split('-')[0];
  const value = body.slice(root.length + 1);
  return {
    text,
    start,
    variants: text.slice(0, split),
    important,
    negative,
    root,
    value: value.startsWith('[') ? value.slice(1, -1) : value,
    isArbitrary: value.startsWith('['),
    modifier: slash === -1 ? '' : unsigned.slice(slash),
  };
}

function lastOutsideBrackets(text: string, separator: string) {
  let depth = 0;
  let last = -1;
  for (let index = 0; index < text.length; index++) {
    if ('[('.includes(text[index])) depth += 1;
    else if ('])'.includes(text[index])) depth -= 1;
    else if (text[index] === separator && depth === 0) last = index;
  }
  return last;
}

function isModulePath({ parent }: ESTree.Node) {
  return (
    parent?.type === 'ImportDeclaration' ||
    parent?.type === 'ExportNamedDeclaration' ||
    parent?.type === 'ExportAllDeclaration'
  );
}

function isClassPosition(node: ESTree.Node) {
  for (
    let current: ESTree.Node | null = node.parent;
    current;
    current = current.parent
  ) {
    if (current.type === 'JSXAttribute') {
      return /^(class|className)$/.test(String(current.name.name));
    }
    if (current.type === 'CallExpression') {
      return (
        current.callee.type === 'Identifier' &&
        CLASS_FUNCTIONS.has(current.callee.name)
      );
    }
    if (/Function|Statement|BinaryExpression/.test(current.type)) return false;
  }
  return false;
}
