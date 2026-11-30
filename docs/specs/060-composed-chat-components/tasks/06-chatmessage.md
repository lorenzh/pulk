# Task 06: ChatMessage

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
**Complexity:** medium — Many parts and subcomponents over the existing pattern
**Implement tier:** standard (Opus 5.5, `opus`) · **Verify and task review tier:** standard (Opus 5.5, `opus`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

ChatMessage: the behaviour of AC1 row `ChatMessage`; AC5 `ChatMessage` of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC1 row `ChatMessage`; AC5 `ChatMessage`. Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- docs/design-system.md section ChatMessage (893), BotAvatar, EmptyState
- docs/design/bundle.css `hx-chat-list`, `hx-chat-col`, `hx-day`, `hx-msg*`, `hx-bubble`, `hx-quote`, `hx-steps`, `hx-step`, `hx-attachment`, `hx-thumb`, `hx-mention`, `hx-note` rules
- docs/screens/chat.md (bot chat working, reply with attachments, team chat, new bot = empty chat)
- packages/ui/src/components/{approval-card,code-block,tool-call}.tsx (they stand in a message body)

## Files this task may change

- packages/ui/src/components/chat-message.tsx (split into more files under the same name prefix if the complexity limit or size requires it) and tests (new)
- packages/ui/src/index.ts
- packages/ui/demo/cases/chat-message.tsx, demo/cases.ts, demo/reference/chat-message.ts, demo/reference.ts

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [ ] Parts (AC1, D3): history `hx-chat-list` (and `--empty` with an `EmptyState` holding the avatar, name, one sentence and two or three outline suggestions) > `hx-chat-col`; day separator `hx-day[role=separator]`; bot message `article.hx-msg` (avatar 28px without mark, `hx-msg-body` with `hx-msg-meta` name and `<time>`, children); own message `article.hx-msg--me` with `hx-bubble` and `<time>`, `hx-msg--me-cont` for a following own message; quote `button.hx-quote` (name in `<b>`, one line); steps `ul.hx-steps` with `li` lines (done with the `check-small` icon, running with the `working` mark) and `hx-step` for a completed approval; attachment `button.hx-attachment` (file icon, name, size); thumbnail `button.hx-thumb` (image 132×96); mention `span.hx-mention`; note `hx-note`. Exported as subcomponents under the `ChatMessage` row; the task records their names. — tests; drift cases bot message with steps and attachments, own message with quote, team message with mention, day separator, empty chat.
- [ ] Actions (AC5): quote, attachment and thumbnail are buttons with accessible names that report their action. — tests.
- [ ] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [ ] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [ ] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [ ] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [ ] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
