<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Fine-tune with controls

When the user asks to fine-tune, adjust, tweak or dial in values on a prototype and wants to try them by hand, follow the `tune` skill in `.agents/skills/tune`: expose those values in the controls sidebar (`@/components/controls-sidebar`), the right-hand counterpart to the variant sidebar.
