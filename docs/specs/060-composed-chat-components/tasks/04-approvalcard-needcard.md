# Task 04: ApprovalCard and NeedCard

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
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

- [ ] `ApprovalCard` (AC1): `div.hx-approval[role=group]` with a required accessible label; head (`waiting` mark + heading text), one sentence (`hx-approval-text`), the command as `CodeBlock`, actions Approve (primary), Deny (`outline`), Always allow (`ghost`, `hx-approval-always`); an optional error text (`p.hx-approval-error`) below the actions; on mobile the first two share the width and Always allow stands below. — tests; drift cases default, error, mobile.
- [ ] `ApprovalCard` actions (AC5): Approve, Deny and Always allow report their action through callbacks; with an error text the buttons stay. — tests.
- [ ] `NeedCard` (AC1): `hx-need-list`; `article.hx-need` with top row (avatar 20px or team tile, who, state, time, ghost icon button "Open chat with …" with a required label) and content per kind: approval (as `ApprovalCard` parts), question (`hx-need-text`, answer chips `hx-chips` of small outline buttons, reply field `hx-need-reply` with input and Send), blocked (`hx-need-text`), team mention (`hx-need-sub` with team and quote, `hx-need-actions` with Reply and `hx-need-open`); the done line `div.hx-need-done` (dashed, mark + text, `role=status`). Touch sizes on tablet and mobile per the section. — tests; drift cases per kind and done line.
- [ ] `NeedCard` actions (AC5): chips, Send (also Enter in the reply field), Reply, Open chat and the approval buttons report their action; an error text shows below the actions and the buttons stay. — tests.
- [ ] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [ ] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [ ] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [ ] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [ ] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
