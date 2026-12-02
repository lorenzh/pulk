# Task 03: CodeBlock, InlineCode and ToolCall

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
**Complexity:** medium — Two components with clipboard, timer and expand behaviour
**Implement tier:** standard (Opus 5.5, `opus`) · **Verify and task review tier:** standard (Opus 5.5, `opus`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

CodeBlock, InlineCode and ToolCall: the behaviour of AC1 rows `CodeBlock`, `ToolCall`; AC5 `CodeBlock`, `ToolCall`; AC6 (icons used) of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC1 rows `CodeBlock`, `ToolCall`; AC5 `CodeBlock`, `ToolCall`; AC6 (icons used). Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- docs/design-system.md sections CodeBlock (963), ToolCall (1775), Callout (code in a callout), AuthCard (code head in the card)
- docs/design/bundle.css `hx-code*`, `hx-terminal`, `t-*`, `hx-tool*` rules
- docs/screens/machines.md (code blocks of the pairing), docs/screens/chat.md "Bot chat – tool calls"

## Files this task may change

- packages/ui/src/components/{code-block,tool-call}.tsx and their tests (new)
- packages/ui/src/index.ts
- packages/ui/demo/cases/{code-block,tool-call}.tsx, demo/cases.ts, demo/reference/{code-block,tool-call}.ts, demo/reference.ts

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [x] `CodeBlock` (AC1): `div.hx-code` with an optional head (`hx-code-head`: a title text and the copy button `hx-btn--ghost hx-btn--sm`), a `pre` with lines, a command line with the prompt `<span class="t-prompt">$</span>`; variant `terminal` (`hx-code--terminal`, tokens `terminal-*`). `InlineCode` renders `code.hx-code-inline`. — tests; drift cases default, with head, command, terminal, inline.
- [x] Copy (AC5): the copy button writes the code text to `navigator.clipboard.writeText`, then shows the "Copied" text for 2 seconds and the "Copy" text again; a rejected promise keeps "Copy" and nothing throws; the timer is cleared on unmount; both texts are required props. — tests with a stubbed clipboard and fake timers.
- [x] `ToolCall` (AC1, AC5): `div.hx-tool[data-open]` > `button.hx-tool-head[aria-expanded]` (state mark `working`, `done` or `blocked`, name, argument shortened with an ellipsis, meta text, chevron) + `pre.hx-terminal` with typed lines `prompt`, `muted`, `ok` (with ✓), `err` (with ✗). Click, Enter or Space toggles `data-open` and `aria-expanded`; it starts collapsed; only the `blocked` state may start open (a prop that the type allows only with `blocked`). — tests; drift cases collapsed, open failed, running.
- [x] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [x] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [x] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [x] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [x] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

### Attempt 1/3 (2026-12-01)

Implementer: requested Opus 5.5 (standard), effective `claude-opus-5-5` (self-reported). Verifier and task reviewer: requested Opus 5.5 (standard), effective `claude-opus-5-5`, fresh context, judged from the packet and the diff only.

**Settlement verdict: pass.**

| Criterion                               | Result | Evidence                                                                                                                                                                                                                                                                                              |
| --------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CodeBlock`, `InlineCode` (AC1)         | met    | tests "shows its title, a copy button …", "without a head …", "renders its text as code"; drift `code-block/default`, `head`, `command`, `terminal`, `callout`, `inline`                                                                                                                              |
| Copy (AC5)                              | met    | tests with stubbed clipboard and fake timers: Copied for 1999 ms, Copy at 2000 ms; rejected promise and missing clipboard keep Copy; unmount while Copied leaves 0 timers; `@ts-expect-error` `rejectedHead` makes both texts required                                                                |
| `ToolCall` (AC1, AC5)                   | met    | tests: starts collapsed (`aria-expanded`/`data-open` false), click, Enter, Space toggle; blocked call with `defaultOpen` starts open, lines with `$`, ✓, ✗; `@ts-expect-error` `rejectedOpen` refuses `defaultOpen` with `done`; drift `tool-call/collapsed`, `open-failed`, `running`                |
| Doc comments, typed props, no text      | met    | doc comments name `hx-code`, `hx-code-head`, `hx-code--terminal`, `t-prompt`, `code.hx-code-inline`, `hx-tool*`, `hx-terminal`, sections CodeBlock and ToolCall; closed unions; texts and names from props (tests find the buttons by prop texts); `className` merged with `cn`; `bun run check` pass |
| Catalog, reference, failing drift first | met    | `/tmp/t03/drift-failing.txt` (exit 1, new cases missing parts); after: 0 differences; deviations recorded in the comments of `demo/reference/code-block.ts` and `tool-call.ts`                                                                                                                        |
| Tests first, rule 19                    | met    | `/tmp/t03/tests-failing.txt` (0 pass, 10 fail); after: all pass; every test serves a criterion or a realistic failure (refused or missing clipboard, unmount)                                                                                                                                         |
| No `keydown` on `document`/`window`     | met    | `grep -rn "addEventListener" packages/ui/src \| grep -E "document\|window"` → no output                                                                                                                                                                                                               |
| Gates                                   | met    | below                                                                                                                                                                                                                                                                                                 |

Commands (run by the verifier):

- `bun run typecheck` → exit 0
- `bun test packages/ui --coverage` → `129 pass, 0 fail`; `code-block.tsx` 100 % funcs, 98.89 % lines; `tool-call.tsx` 100 %; exit 0
- `bun run check` → `Checked 338 files in 2s. No fixes applied.`, exit 0
- `bun run boundaries` → `boundaries: ok (3 workspaces, 139 files)`, exit 0
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` → `816 cases, 4092 parts, 3408 parts with reduced motion, 390 focused parts, 42 focused menu rows; 0 differences, 0 errors`; `self-test named the injected deviation`; exit 0. 816 = 762 after Task 02 + 54 new (9 cases × 6 frames).

Nothing green at baseline turned red.

**Task review verdict: pass.** Rules 1, 5, 6, 7, 9, 19 and the code conventions obeyed; edits only in the task surface, `spec.md` only under `## Execution decisions` (E9, E10 added; the other rows only re-padded by Biome); work finished; diff legible.

- E9, E10 stay within the approved scope (typed props, no new behaviour beyond AC1/AC5), except the open question below.
- Open with the Spec approver (E9): Copy writes the lines without the `$` prompts, while AC5 says "the code text". Either choice is a one-line change in `code-block.tsx` (`lines.map((line) => line.text)`) plus the expected string of one test.
- Non-blocking: if the component unmounts while the clipboard promise is pending, `onCopy` arms a 2 s timer after the unmount cleanup ran. A verifier probe confirmed it: no error, no warning (React 19.3.1), the callback is a no-op `setCopied(false)` and ends by itself after 2 s. No resource stays held, so it is not a leak; a mounted-ref guard is optional hardening for the branch review.
- Carry to branch review: `Callout` renders its children inside its text block, so the screen "Machine – offline" (code block as a sibling flex item of `hx-callout`) needs the page wrapper documented in E9. Changing `callout.tsx` was outside the Task 03 surface; Task 10 or a follow-up decides.
