import { describe, it } from 'node:test';

import { RuleTester } from 'oxlint/plugins-dev';

import plugin from './plugin.ts';

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({
  languageOptions: { parserOptions: { lang: 'tsx' } },
});

function test(
  name: keyof typeof plugin.rules,
  tests: Parameters<RuleTester['run']>[2],
) {
  tester.run(name, plugin.rules[name], tests);
}

test('no-raw-colors', {
  valid: [
    '<p className="text-foreground-neutral-default bg-transparent" />',
    '<p className="text-center text-[14px] border-2" />',
    '<p className="shadow-[0_0_0_2px_var(--color-border-neutral-default)]" />',
    'const copy = "The white paper is #1";',
    'const particle = { color: "#9ec3f7" };',
    '<path fill="#4a89e8" />',
  ],
  invalid: [
    {
      code: '<p className="hover:bg-white/80" />',
      output: '<p className="hover:bg-background-neutral-default/80" />',
      errors: [{ message: /exact match/ }],
    },
    {
      code: '<p className="text-[#0d0d0d]" />',
      errors: [{ message: /Closest: "text-foreground-neutral-/ }],
    },
    { code: '<p className="bg-pink-500" />', errors: 1 },
    {
      code: '<p className="from-(--color-teal-200) to-blue-500" />',
      output: null,
      errors: 2,
    },
    { code: '<p className="bg-[#ffffff80]" />', output: null, errors: 1 },
    {
      code: '<p className="bg-white! hover:bg-[var(--color-white)]" />',
      output:
        '<p className="bg-background-neutral-default! hover:bg-background-neutral-default" />',
      errors: 2,
    },
    {
      code: '<p className="bg-[rgb(255,255,255)]" />',
      errors: [{ message: /is a raw color\. Use a token/ }],
    },
    {
      code: '<p className="bg-[#ff7e7e]" />',
      errors: [{ message: /no close token/ }],
    },
    { code: '<p className="bg-(--color-gray-200)" />', errors: 1 },
    { code: 'const card = "border-[#c2c2c2] p-4";', errors: 1 },
    { code: '<p className={cn(open && "text-white")} />', errors: 1 },
    { code: '<p className={`text-white ${size}`} />', errors: 1 },
    {
      code: '<p className="shadow-[0_1px_2px_rgba(0,0,0,0.1)]" />',
      errors: 1,
    },
  ],
});

test('no-unknown-tokens', {
  valid: [
    '<p className="border-border-neutral-default text-body-medium-strong" />',
    '<p className="lg:p-4 group/card rounded-2xl" />',
    'const copy = "Choose from text-only plans";',
    'const event = "text-message";',
  ],
  invalid: [
    {
      code: '<p className="border-border-neutral-missing" />',
      errors: [{ message: /Available: border-neutral-default/ }],
    },
    { code: '<p className="text-lg" />', errors: 1 },
    { code: '<p className="rounded-huge" />', errors: 1 },
    { code: '<p className="2xl:p-4" />', errors: [{ message: /variant/ }] },
    { code: 'const line = "border-border-negative-missing";', errors: 1 },
  ],
});

test('no-arbitrary-values', {
  valid: [
    '<p className="w-45 rounded-2xl text-body-medium-default" />',
    '<p className="w-[62%] h-[calc(100dvh-4rem)] text-[3.3333cqw]" />',
    '<p className="duration-[450ms] rounded-[inherit] rounded-[4em] mb-[0.2em]" />',
    '<p className="text-[#0d0d0d]" />',
  ],
  invalid: [
    {
      code: '<p className="lg:w-[180px]" />',
      output: '<p className="lg:w-45" />',
      errors: 1,
    },
    {
      code: '<p className="w-[97px] top-[-3px] -left-[2px] gap-[1rem]" />',
      output: '<p className="w-24.25 -top-0.75 -left-0.5 gap-4" />',
      errors: 4,
    },
    {
      code: '<p className="w-[12px]! !h-[8px]" />',
      output: '<p className="w-3! h-2!" />',
      errors: 2,
    },
    {
      code: '<p className="rounded-t-[24px]" />',
      output: '<p className="rounded-t-3xl" />',
      errors: 1,
    },
    {
      code: '<p className="rounded-[20px]" />',
      errors: [{ message: /Closest/ }],
    },
    { code: '<p className="top-[1.89px]" />', errors: 1 },
    {
      code: '<p className="text-[14px]" />',
      errors: [{ message: /text-body-medium-default/ }],
    },
    {
      code: '<p className="text-[13px]" />',
      errors: [{ message: /no 13px style/ }],
    },
    { code: '<p className="leading-[22px] tracking-[0.2px]" />', errors: 2 },
  ],
});

test('no-inline-styles', {
  valid: [
    '<p style={{ width: `${progress}%`, opacity }} />',
    '<p style={{ "--size": "4px", transformOrigin: "center" }} />',
    '<p style={style} />',
  ],
  invalid: [
    { code: '<p style={{ padding: 16, margin: -4 }} />', errors: 2 },
    { code: '<p style={{ color: "red", opacity }} />', errors: 1 },
    {
      code: '<p style={{ padding: 16 } as React.CSSProperties} />',
      errors: 1,
    },
  ],
});

const button = "import { Button } from '@/design/components/button';";
const input = "import { Input } from '@/design/components/input';";
const drawer =
  "import { DrawerTrigger, DrawerTitle } from '@/design/components/drawer';";

test('no-restyle', {
  valid: [
    `${button} <Button className="mt-4 w-full lg:hidden" />`,
    `${button} <Button size="large" className={cn(open && "flex-1")} />`,
    `${input} <Input className="text-center" />`,
    `${button} <Button className="min-h-10 max-h-24" />`,
    `${drawer} <DrawerTrigger className="rounded-full p-4" />`,
    'import { Button } from "./button"; <Button className="p-4" />',
    '<Button className="p-4" />',
  ],
  invalid: [
    {
      code: `${button} <Button className="h-12 w-full hover:rounded-full" />`,
      errors: [
        { message: /"h-12", "hover:rounded-full".*small, medium, large/ },
      ],
    },
    {
      code: `${button} <Button className={cn("w-full", open ? "p-4" : "p-2")} />`,
      errors: 1,
    },
    {
      code: `${button} <Button className={cn({ "p-4": open }, ["rounded-full"])} />`,
      errors: [{ message: /"p-4", "rounded-full"/ }],
    },
    {
      code: `${input} const FIELD = "px-3"; <Input className={FIELD} />`,
      errors: 1,
    },
    {
      code: 'import { Button as Action } from \'@/design/components/button\'; <Action className="p-4" />',
      errors: 1,
    },
    { code: `${drawer} <DrawerTitle className="font-serif" />`, errors: 1 },
  ],
});

test('no-rebuilt-primitives', {
  valid: [
    '<button className="flex size-6 items-center justify-center" />',
    '<button className="bg-background-neutral-subtle size-8 rounded-full" />',
    '<button className="text-body-medium-strong flex gap-2">Log in</button>',
    '<button className="text-body-medium-strong hover:bg-background-neutral-subtle px-4" />',
    '<button className="text-body-medium-strong rounded-2xl border p-4 text-left" />',
    '<button className="text-body-medium-default rounded-2xl border p-4" />',
    '<button className={cn("text-body-medium-strong px-4", isSelected ? "bg-background-brand-default" : "border")} />',
    '<button aria-pressed={isSelected} className="text-body-medium-strong rounded-xl border" />',
    '<input type="checkbox" className="rounded border" />',
    '<input className="bg-transparent outline-none" />',
    '<input {...props} />',
    `${button} <Button size="large">Continue</Button>`,
  ],
  invalid: [
    {
      code: '<button className="bg-background-brand-default text-body-medium-strong h-12 rounded-2xl px-8" />',
      errors: [
        {
          message:
            /rebuilds <Button>.*design\/components\/button.*variant \(solid, outline.*size \(small, medium/,
        },
      ],
    },
    {
      code: '<button className={cn("text-body-medium-strong border px-6", isWide && "w-full")} />',
      errors: 1,
    },
    {
      code: '<button className="bg-background-neutral-subtle size-12 rounded-full" />',
      errors: [{ message: /rebuilds <Button>/ }],
    },
    {
      code: 'const FIELD = "h-16 rounded-2xl border px-4"; <input type="tel" className={cn(FIELD, "flex-1")} />',
      errors: [{ message: /rebuilds <Input>/ }],
    },
    {
      code: '<input type={type} className="rounded-2xl border px-4" />',
      errors: 1,
    },
    {
      code: '<textarea className="bg-background-neutral-subtle p-4" />',
      errors: [{ message: /rebuilds <Textarea>/ }],
    },
  ],
});
