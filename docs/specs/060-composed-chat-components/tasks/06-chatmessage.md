# Task 06: ChatMessage

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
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

- [x] Parts (AC1, D3): history `hx-chat-list` (and `--empty` with an `EmptyState` holding the avatar, name, one sentence and two or three outline suggestions) > `hx-chat-col`; day separator `hx-day[role=separator]`; bot message `article.hx-msg` (avatar 28px without mark, `hx-msg-body` with `hx-msg-meta` name and `<time>`, children); own message `article.hx-msg--me` with `hx-bubble` and `<time>`, `hx-msg--me-cont` for a following own message; quote `button.hx-quote` (name in `<b>`, one line); steps `ul.hx-steps` with `li` lines (done with the `check-small` icon, running with the `working` mark) and `hx-step` for a completed approval; attachment `button.hx-attachment` (file icon, name, size); thumbnail `button.hx-thumb` (image 132×96); mention `span.hx-mention`; note `hx-note`. Exported as subcomponents under the `ChatMessage` row; the task records their names. — tests; drift cases bot message with steps and attachments, own message with quote, team message with mention, day separator, empty chat.
- [x] Actions (AC5): quote, attachment and thumbnail are buttons with accessible names that report their action. — tests.
- [x] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [x] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [x] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [x] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [x] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

### Attempt 1/3 (2026-12-01)

Implementer: requested Opus 5.5 (standard), effective `claude-opus-5-5` (self-reported). Verifier and task reviewer: requested Opus 5.5 (standard), effective `claude-opus-5-5`, fresh context, judged from the packet and the diff only.

**Settlement verdict: pass.**

| Criterion                           | Result | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Parts (AC1, D3)                     | met    | Exports (E14): `ChatList`, `ChatEmpty`, `ChatDay`, `ChatMessage`, `ChatOwnMessage`, `ChatQuote`, `ChatSteps`, `ChatStep`, `ChatAttachments`, `ChatAttachment`, `ChatThumb`, `ChatMention`, `ChatNote` (`chat-message.tsx`, `chat-message-parts.tsx`). Tests in `chat-message.test.tsx` and `chat-message-parts.test.tsx`; drift `chat-message/day`, `list`, `bot`, `bot-attachment`, `mine-quote`, `mine-attachments`, `team-mine`, `team-bot`, `approval`, `tool-calls`, `step`, `note`, `empty`. Reference values match `docs/screens/chat.md` ("Bot chat – working", "– needs approval", "– tool calls", "– new bot", "Team chat") apart from the E15 cases (check icon 1.5px, attachments in `div.hx-row` with 8px gap, `hx-step` per section ToolCall) |
| Actions (AC5)                       | met    | tests: quote named by name and line (page's `title`) reports its click; attachment named by name and size reports its click; thumbnail named by its `aria-label` reports Enter                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Doc comments, typed props, no text  | met    | every component's doc comment names its `hx-` counterpart and section ChatMessage (and EmptyState, ToolCall); closed unions (`ChatStepLine.state`, `BotState`); every text and name comes from props (tests use German prop texts); `className` merged with `cn`; `bun run check` pass                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Catalog, reference, failing drift   | met    | `/tmp/t06/drift-failing.txt` (exit 1, chat-message parts missing); after: 0 differences; 13 cases × 6 frames; deviations recorded in the comment of `demo/reference/chat-message.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Tests first, rule 19                | met    | `/tmp/t06/tests-failing.txt` (0 pass, 11 fail); after: all pass; each test serves a criterion                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| No `keydown` on `document`/`window` | met    | `grep -rn "addEventListener" packages/ui/src` → no output                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Gates                               | met    | below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

Commands (run by the verifier):

- `bun run typecheck` → exit 0
- `bun test packages/ui --coverage` → `160 pass, 0 fail`; `chat-message.tsx` and `chat-message-parts.tsx` 100 % funcs, 100 % lines; exit 0
- `bun run check` → `Checked 360 files in 3s. No fixes applied.`, `boundaries: ok (3 workspaces, 161 files)`, exit 0
- `bun run boundaries` → `boundaries: ok (3 workspaces, 161 files)`, exit 0
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` → `1014 cases, 6774 parts, 6090 parts with reduced motion, 756 focused parts, 42 focused menu rows; 0 differences, 0 errors`; `self-test named the injected deviation`; exit 0. 1014 = 936 after Task 05 + 78 new (13 cases × 6 frames).

Nothing green at baseline turned red.

**Task review verdict: pass.** Rules 1, 5, 6, 7, 9, 13, 19 and the code conventions obeyed; edits only in the task surface, `spec.md` only under `## Execution decisions` (E14 by the implementer, E15 the Spec approver's rule); work finished; diff legible. `BotAvatar`, `Button`, `EmptyState`, `Icon` and the state mark helpers (`markClassName`, `markMotion`) are imported, not copied; the catalog composes `InlineCode`, `CodeBlock`, `ToolCall` and `ApprovalCard`. No new dependency.

- Info: two `biome-ignore` comments with reasons (`ChatDay` `role="separator"` on a `div`, as the section names it; index keys of the fixed step order).
- Info: `ChatQuote` and `ChatAttachment` take their accessible name from their content (as the screens' markup); the action description of the quote is the page's optional `title`.
