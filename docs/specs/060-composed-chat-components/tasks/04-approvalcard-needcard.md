# Task 04: ApprovalCard and NeedCard

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
**Complexity:** medium — Two components with several kinds and actions
**Implement tier:** standard (Opus 5.5, `opus`) · **Verify and task review tier:** standard (Opus 5.5, `opus`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

ApprovalCard and NeedCard: the behaviour of AC1 rows `ApprovalCard`, `NeedCard`; AC5 `ApprovalCard` and `NeedCard` of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC1 rows `ApprovalCard`, `NeedCard`; AC5 `ApprovalCard` and `NeedCard`. Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- docs/design-system.md sections ApprovalCard (645), NeedCard (1461), Badge (state words), Button
- docs/design/bundle.css `hx-approval*`, `hx-need*`, `hx-chips` rules
- docs/screens/needs.md (all states), docs/screens/chat.md "Bot chat – needs approval"
- packages/ui/src/components/sidebar-item.tsx (team tile export), code-block.tsx (Task 03)

## Files this task may change

- packages/ui/src/components/{approval-card,need-card}.tsx and their tests (new)
- packages/ui/src/index.ts
- packages/ui/demo/cases/{approval-card,need-card}.tsx, demo/cases.ts, demo/reference/{approval-card,need-card}.ts, demo/reference.ts

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [x] `ApprovalCard` (AC1): `div.hx-approval[role=group]` with a required accessible label; head (`waiting` mark + heading text), one sentence (`hx-approval-text`), the command as `CodeBlock`, actions Approve (primary), Deny (`outline`), Always allow (`ghost`, `hx-approval-always`); an optional error text (`p.hx-approval-error`) below the actions; on mobile the first two share the width and Always allow stands below. — tests; drift cases default, error, mobile.
- [x] `ApprovalCard` actions (AC5): Approve, Deny and Always allow report their action through callbacks; with an error text the buttons stay. — tests.
- [x] `NeedCard` (AC1): `hx-need-list`; `article.hx-need` with top row (avatar 20px or team tile, who, state, time, ghost icon button "Open chat with …" with a required label) and content per kind: approval (as `ApprovalCard` parts), question (`hx-need-text`, answer chips `hx-chips` of small outline buttons, reply field `hx-need-reply` with input and Send), blocked (`hx-need-text`), team mention (`hx-need-sub` with team and quote, `hx-need-actions` with Reply and `hx-need-open`); the done line `div.hx-need-done` (dashed, mark + text, `role=status`). Touch sizes on tablet and mobile per the section. — tests; drift cases per kind and done line.
- [x] `NeedCard` actions (AC5): chips, Send (also Enter in the reply field), Reply, Open chat and the approval buttons report their action; an error text shows below the actions and the buttons stay. — tests.
- [x] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [x] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [x] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [x] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [x] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

### Attempt 1/3 (2026-12-01)

Implementer: requested Opus 5.5 (standard), effective `claude-opus-5-5` (self-reported). Verifier and task reviewer: requested Opus 5.5 (standard), effective `claude-opus-5-5`, fresh context, judged from the packet and the diff only.

**Settlement verdict: pass.**

| Criterion                               | Result | Evidence                                                                                                                                                                                                                                                                                                  |
| --------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ApprovalCard` (AC1)                    | met    | test "is a group named by its props …" (group name, `waiting` mark, sentence, `$ git push …` in `pre`, three buttons in order); drift `approval-card/default`, `error`, `mobile`; error `p` below the actions as E12                                                                                      |
| `ApprovalCard` actions (AC5)            | met    | tests "Approve, Deny and Always allow report their decision" (`onDecide` calls approve, deny, always), "an error text shows below the actions and the buttons stay" (alert follows the actions, 3 buttons)                                                                                                |
| `NeedCard` (AC1)                        | met    | tests for top row (article name, who, state word with `data-state`, `time`, Open chat), team tile, approval, question, team mention, done line; drift `need-card/blocked`, `approval`, `approval-error`, `question`, `question-answering`, `team-paused`, `team-mention`, `done`, `list` on three devices |
| `NeedCard` actions (AC5)                | met    | tests: chip reports and fills the field; Send and Enter report the typed text; approval decisions and error below; Reply and Open team chat report, error below; buttons stay                                                                                                                             |
| E12 (Spec approver)                     | met    | error of an approval below the actions (`approval-card.tsx` `ApprovalBody`); done line with `done` mark and `InlineCode` (`demo/cases/need-card.tsx` `done`); team mention as `NeedSub` + outline "Reply" + ghost "Open team chat" as `hx-need-open`                                                      |
| Doc comments, typed props, no text      | met    | `ApprovalCard`, `NeedList`, `NeedCard`, `NeedDone` name `hx-` counterpart and section; the sub-parts name their `hx-` classes (see info); closed unions; tests find elements by German prop names; `className` merged with `cn`; `bun run check` pass                                                     |
| Catalog, reference, failing drift first | met    | `/tmp/t04/drift-failing-first.txt` (exit 1, 2220 differences, new cases missing parts); after: 0 differences; deviations recorded in the comments of `demo/reference/approval-card.ts` and `need-card.ts`                                                                                                 |
| Tests first, rule 19                    | met    | `/tmp/t04/tests-failing-first.txt` (0 pass, 11 fail, against stubs: elements not found); after: all pass; every test serves a criterion                                                                                                                                                                   |
| No `keydown` on `document`/`window`     | met    | `grep -rn "addEventListener" packages/ui/src` → no output                                                                                                                                                                                                                                                 |
| Gates                                   | met    | below                                                                                                                                                                                                                                                                                                     |

Commands (run by the verifier):

- `bun run typecheck` → exit 0
- `bun test packages/ui` (coverage) → `140 pass, 0 fail`; `approval-card.tsx` 100 % funcs, 100 % lines; `need-card.tsx` 93.75 % funcs, 96.97 % lines (uncovered 144–149: `NeedList`); exit 0
- `bun run check` → `Checked 346 files in 2s. No fixes applied.`, exit 0
- `bun run boundaries` → `boundaries: ok (3 workspaces, 147 files)`, exit 0
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` → `888 cases, 5100 parts, 4416 parts with reduced motion, 594 focused parts, 42 focused menu rows; 0 differences, 0 errors`; `self-test named the injected deviation`; exit 0. 888 = 816 after Task 03 + 72 new (12 cases × 6 frames).

Nothing green at baseline turned red.

**Task review verdict: pass.** Rules 1, 5, 6, 7, 9, 19 and the code conventions obeyed; edits only in the task surface, `spec.md` only under `## Execution decisions` (E11, E12 added; the other rows only re-padded); work finished; diff legible. `TeamTile` (`sidebar-item.tsx`) and `CodeBlock` (`code-block.tsx`) are imported, not copied; `InlineCode` comes in as children of `NeedDone`.

- Coverage of `NeedList` (lines 144–149): a styled `div` with no decision, wiring under rule 19; its look is checked by drift `need-card/list`. File stays above the threshold; no test needed.
- E11 "NeedQuestion keeps the reply text on Send": technical. The screen says Send removes the card, so the kept text is observable only after a failed send, where AC5 asks that the controls stay; keeping the typed answer is that case.
- Info: `ApprovalCard` takes seven props (E11 groups the labels; near the limit of about five). The doc comments of `NeedApproval`, `NeedQuestion`, `NeedText`, `NeedSub` and `NeedActions` name their `hx-` classes but not section NeedCard; `NeedCard` in the same file names it. The reference comments cite E11 for the reported conflicts; E12 holds the answer. Candidates for the README and docs task.
- The IME check in the Enter handler (`isComposing`) is a defensive branch, untested under rule 19.
