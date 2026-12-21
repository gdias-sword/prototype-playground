## Fine-tune with controls

When the user asks to fine-tune, adjust, tweak or dial in values on a prototype and wants to try them by hand, follow the `tune` skill in `.agents/skills/tune`: expose those values in the controls sidebar (`@/components/controls-sidebar`), the right-hand counterpart to the variant sidebar.

## Scootch

When the user says "sc", read `.notes/notes.json` and act on every note whose `status` is `"open"`. Each note has `page`, `path`, `components`, `comment` or `text`, and sometimes `breakpoint` and `width` — make the change for that size. Then mark each one resolved in the same file: set `status` to `"resolved"` and `reply` to one line saying what you did. Write the file back. Do this in every session, for any agent.
