---
name: tune
description: Fine-tune values on a prototype live with the controls sidebar. Use when the user asks to fine-tune, adjust, tweak, dial in, nudge, or play with values (sizes, spacing, crop, timing, easing, colors, copy length) and wants to try them by hand rather than describe them.
---

# Tune

Expose the values the user wants to fine-tune as live controls in the playground's right-hand sidebar, so they can dial them in themselves and hand the result back.

## When to use this

- "Let me fine-tune the crop", "I want to adjust the spacing myself", "give me controls for the animation"
- Any request where the right value is a matter of feel and the user wants to try it rather than describe it

If the user names exact values, just set them. Use this skill when they want to find the values.

## 1. Pick the controls

Expose only the values the user named, plus the ones that directly shape the same thing (a crop is focus X, focus Y and zoom). Start each control at the value currently in code, so the first render matches what shipped. Give each control a range wide enough to explore but narrow enough that the slider stays precise.

## 2. Wire the controls sidebar

Import `ControlsSidebar` from `@/components/controls-sidebar`. Do not build a local panel, sliders, or keyboard shortcut. The platform component handles all of it: `C` toggles the sidebar, values persist per page across reloads, **Reset** goes back to the defaults in code, and **Copy values** puts the current values on the clipboard as JSON.

Wire it at the route level, inside the `VariantSidebar` if the prototype has one, and pass the values down as props. Declare the schema as a constant next to the page. Control types:

- **Number** (default): `value`, `min`, `max`, optional `step` and `unit`. A DialKit-style slider row: drag anywhere on it, use the arrow keys (Shift for 10 steps), or click the value to type one.
- **Boolean**: `type: 'boolean'`, `value`. An Off/On segmented control.
- **Select**: `type: 'select'`, `value`, `options`. Segmented for up to three options, a dropdown beyond that.

Add `group` to a control to put it under a collapsible heading. `title` names the sidebar after what is being tuned.

```tsx
import { ControlsSidebar } from '@/components/controls-sidebar';

const card = {
  height: { label: 'Height', value: 400, min: 240, max: 560, unit: 'px' },
  radius: { label: 'Radius', value: 24, min: 0, max: 40, unit: 'px', group: 'Shape' },
  hasShadow: { label: 'Shadow', type: 'boolean', value: true, group: 'Shape' },
  easing: { label: 'Easing', type: 'select', value: 'out', options: ['in', 'out', 'spring'] },
} as const;

export default function Page() {
  return (
    <ControlsSidebar title="Card" controls={card}>
      {(values) => <Prototype {...values} />}
    </ControlsSidebar>
  );
}
```

Values arrive typed: numbers, booleans, and strings. Apply number values through `style` (or CSS variables), not interpolated Tailwind classes, which don't exist at build time.

The sidebar sets `--controls-inset` on the root element to clear the panel and its reveal button. Any of the prototype's own fixed UI on the right (demo buttons, toasts) should offset by it, for example `right-[calc(var(--controls-inset,0px)+1rem)]`.

## 3. Share and hand off

Share as usual. Tell the user which controls you added and to send back the result of **Copy values**.

## 4. Bake the values in

When the user sends values back, update each control's `value` in the schema. Keep the sidebar while they are still tuning. When they say they are done, inline the final values in the prototype and remove the `ControlsSidebar`.

## Anti-patterns

- **Reimplementing the panel locally.** Always import `ControlsSidebar`. Do not copy its sliders, storage, or `C` shortcut into the prototype.
- **Controls for everything.** A dozen sliders bury the one the user asked for. Expose what they named.
- **Defaults that differ from the code.** The sidebar's first state must match what shipped before tuning started.
