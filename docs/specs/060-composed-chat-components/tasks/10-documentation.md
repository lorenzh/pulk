# Task 10: Documentation

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
**Complexity:** low — Documentation of what was built
**Implement tier:** quick (Sonnet 5.5, `sonnet`) · **Verify and task review tier:** quick (Sonnet 5.5, `sonnet`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

Documentation: the behaviour of AC12; rule 12, rule 18 of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC12; rule 12, rule 18. Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- packages/ui/README.md (all sections)
- docs/tech-stack.md (row of `radix-ui`, line 93)
- spec.md sections "New dependencies (rule 13)" and "Proposals to the project documents (rule 15)"
- the components added by Tasks 01–09 (`packages/ui/src/index.ts`)

## Files this task may change

- packages/ui/README.md
- docs/tech-stack.md
- docs/ files that the change made wrong or incomplete (not `docs/specs/`, not `docs/CONSTITUTION.md`, not `docs/design-system.md` or `docs/design/`)

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [x] The README of `packages/ui` lists every new export (with its `hx-` counterpart and section) and the new `Menu` and `Dialog` options in its Components section, keeps its frontmatter (title, description, 3–6 tags, 5–10 keywords) and names `cmdk` among the dependencies (AC12, rules 11 and 18). — diff review; `bun run check`.
- [x] `docs/tech-stack.md` names `cmdk` 1.1.1 for the command menu of `packages/ui` with the rule 13 exception D6 (a description of what was built, rule 15). — diff review.
- [x] Every other `docs/` statement that the change made wrong or incomplete is updated, or the task records with evidence (a grep) that nothing else needs an update (rule 12). — grep output in the verify log.
- [x] Gates: `bun run check` passes; branch head: `bun test`, `bun run typecheck`, `bun audit`, `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` pass.

## Verify log

Attempt 1 / 3. Implementer: requested Sonnet 5.5, effective claude-sonnet-5-5 (self-reported). Verifier and task reviewer: requested Sonnet 5.5, effective claude-sonnet-5-5 (cold, fresh context, packet and diff only).

### Settlement verdict: pass

- README: every runtime export added since `2a4dbc1` (`git diff 2a4dbc1 HEAD -- packages/ui/src/index.ts`) is in the Components table with its `hx-` counterpart and section (ApprovalCard, Chat*, CodeBlock, InlineCode, CommandMenu, Composer*, Icon, KeyboardShortcuts, Keys, MemoryEntry, MenuListbox, Need*, OptionCard, SidebarItem, ToolCall). Frontmatter unchanged and valid (5 tags, 9 keywords). `cmdk` 1.1.1 is named under Dependencies.
- Spot checks against code: Menu `foot` and `field` types `menu.tsx:73,83`; `side` option `menu.tsx:111`; `submenu` `menu.tsx:43-46`; Dialog `description`, `body`, optional `trigger` `dialog.tsx:18-29`; `cmdk` imported `command-menu.tsx:1` and pinned `packages/ui/package.json:15`; `MenuListbox` with `activeId`, `role="listbox"` `menu.tsx:555,634-644`.
- `docs/tech-stack.md` line 93 names `cmdk` 1.1.1, exception D6, last release 2025-03-14 (matches spec rule 13 facts), and says the Composer lists are hand-built (matches spec).
- Rule 12 grep over `docs/` (excluding specs, CONSTITUTION, design-system.md, design/): `grep -rniE 'cmdk|first slice|radix-ui|Composer|ChatMessage|hx-cmd|NeedCard|ApprovalCard|CodeBlock|ToolCall|command palette|MenuListbox|SidebarItem'` hits only `docs/tech-stack.md`, `docs/code-conventions.md:149-150` (lists `Composer`, `ApprovalCard` as examples; now true, not wrong) and `docs/screens/*` (design source, not changed). No other statement made wrong.
- Gates at branch head with the task edits: `bun run check` ok (376 files, boundaries ok); `bun run typecheck` ok; `bun test` 367 pass, 0 fail; `bun audit` no vulnerabilities (220 packages); `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift`: 1110 cases, 8922 parts, 0 differences, 0 errors, self-test named the injected deviation.

### Task review verdict: pass

Rules 11, 12, 15, 18 met. Surface: only `packages/ui/README.md` and `docs/tech-stack.md` changed. Finished: all four criteria met. Text is plain English. Note: the README spec said hx-menu-list and hx-menu-mention moved from Menu to MenuListbox; this matches the code.
