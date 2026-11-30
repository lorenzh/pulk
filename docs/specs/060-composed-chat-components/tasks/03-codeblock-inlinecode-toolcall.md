# Task 03: CodeBlock, InlineCode and ToolCall

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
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

- [ ] `CodeBlock` (AC1): `div.hx-code` with an optional head (`hx-code-head`: a title text and the copy button `hx-btn--ghost hx-btn--sm`), a `pre` with lines, a command line with the prompt `<span class="t-prompt">$</span>`; variant `terminal` (`hx-code--terminal`, tokens `terminal-*`). `InlineCode` renders `code.hx-code-inline`. — tests; drift cases default, with head, command, terminal, inline.
- [ ] Copy (AC5): the copy button writes the code text to `navigator.clipboard.writeText`, then shows the "Copied" text for 2 seconds and the "Copy" text again; a rejected promise keeps "Copy" and nothing throws; the timer is cleared on unmount; both texts are required props. — tests with a stubbed clipboard and fake timers.
- [ ] `ToolCall` (AC1, AC5): `div.hx-tool[data-open]` > `button.hx-tool-head[aria-expanded]` (state mark `working`, `done` or `blocked`, name, argument shortened with an ellipsis, meta text, chevron) + `pre.hx-terminal` with typed lines `prompt`, `muted`, `ok` (with ✓), `err` (with ✗). Click, Enter or Space toggles `data-open` and `aria-expanded`; it starts collapsed; only the `blocked` state may start open (a prop that the type allows only with `blocked`). — tests; drift cases collapsed, open failed, running.
- [ ] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [ ] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [ ] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [ ] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [ ] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
