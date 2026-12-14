<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Iteration

After every prototype iteration (a new prototype, or a change the user asked for to an existing one), run the `share` skill in `.agents/skills/share` as the last step, without being asked. Each iteration gets its own commit on `main` and a deployment link, so versions can be revisited and compared.

- Do it before wrapping up, and hand back the deployment link.
- If the checkout is on a feature branch or has unrelated uncommitted changes, snapshot the prototype folder to the scratchpad, `git stash push -u`, switch to `main`, share, then switch back and `git stash pop`. Never commit unrelated changes with the prototype.
- If the share fails (for example `POST /api/versions` returns 500), report it. Don't retry with a new commit.

## Controls

When the user asks to fine-tune, adjust, tweak or dial in values on a prototype and wants to try them by hand, follow the `tune` skill in `.agents/skills/tune`: expose those values in the controls sidebar (`@/components/controls-sidebar`), the right-hand counterpart to the variant sidebar.

## Collaboration

Everyone works in this single repo and pushes to `main` or to a branch of it. Never work from or push to a fork.

- `app/<username>/` is the namespace of whoever started a prototype, and its owner. Only the owner and the usernames in `collaborators` in the prototype's `meta.json` may iterate on it. Before touching someone else's prototype, check `collaborators`. If the current `USERNAME` isn't listed, refuse and tell the user to ask the owner to add them from the Share popover in the prototype toolbar. Never edit `collaborators` by hand to get around it.
- When the user names a prototype they collaborate on (for example "update goncalo/thrive-summary"), iterate on it as usual.
- Before editing, `git pull --rebase origin main` so you build on the latest version. Touch only that prototype's folder, and keep shared code (`design/`, `components/`, `playground/`) out of it.
- Share it with the `share` skill as usual. It commits under the person iterating, and the prototype's owner stays in `meta.json` and the URL.

## Scootch

When the user says "sc", read `.notes/notes.json` and act on every note whose `status` is `"open"`. Each note has `page`, `path`, `components`, `comment` or `text`, and sometimes `breakpoint` and `width` — make the change for that size. Then mark each one resolved in the same file: set `status` to `"resolved"` and `reply` to one line saying what you did. Write the file back. Do this in every session, for any agent.
