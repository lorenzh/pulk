# Branch review: 060-composed-chat-components

## Cycle 1

### One Minute

**approve with suggestions (clean).** AC1–AC12 are met and every branch-head gate is green. Neither review has a blocking finding, so nothing is routed as fix, gap or respec. One follow-up issue collects the can-fix findings.

- Reviewed head: `13b3a60d04ac545d4b888a9d3585d1951474e2ed` · base (merge-base with `main`): `20f7a641864502bd341c1a0b07bcad7b367c8e4c`
- Diff: 74 files, +11377/−90 (`git diff 20f7a64 13b3a60 -- . ':!docs/specs'`)
- Findings: 0 needs fix · 0 should fix · 5 can fix (correctness 1, comprehension 4), plus carry notes collected for the follow-up issue
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md`, `docs/code-conventions.md`, spec (AC1–AC12, D1–D9, E1–E21), plan, baseline, task Verify logs, screens `chat`, `needs`, `shell`, `bots`, `machines`
- Security: no trust boundary touched (spec rule 20 statement); not reviewed further

### CI result

The head has no GitHub run: `gh run list --commit 13b3a60d04ac545d4b888a9d3585d1951474e2ed` returns `[]`. Draft PR #66 points at an older head, `2c7e1c4`, and draft pull requests are not tested. Source: a local run at the head in a scratch worktree.

| Gate (local, at 13b3a60)                                         | Result                                                                                                                                                            | Baseline (f2f7f35)   |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `bun run check`                                                  | pass (376 files; boundaries ok)                                                                                                                                   | pass (306 files)     |
| `bun run typecheck`                                              | pass                                                                                                                                                              | pass                 |
| `bun test`                                                       | pass, 367 pass / 0 fail, 52 files, coverage threshold met                                                                                                         | pass, 243 / 36 files |
| `bun run boundaries`                                             | pass (3 workspaces, 177 files)                                                                                                                                    | pass                 |
| `bun audit`                                                      | pass, no vulnerabilities (220 packages)                                                                                                                           | pass (219)           |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` | pass: 1110 cases, 8922 parts, 7050 reduced-motion parts, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors; self-test named the injected deviation | pass (564 cases)     |

Nothing green at baseline turned red.

### Criteria

| AC   | Result | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC1  | [OK]   | the `src/index.ts` diff exports Icon, Keys, SidebarItem, MenuListbox, CodeBlock/InlineCode, ToolCall, ApprovalCard, Chat* (13), Composer* (14), Need* (9), MemoryEntry, OptionCard, CommandMenu, KeyboardShortcuts; AC1, E11, E14 and E17 allow the split; each doc comment names its `hx-` class and section                                                                                                                                |
| AC2  | [OK]   | closed unions (`ComposerSendVariant`, `IconSize`, `MenuSide`, …); `className` through `cn`; Biome green. The hex values in `teamColors` repeat a record that already existed in `bot-avatar.tsx`                                                                                                                                                                                                                                             |
| AC3  | [OK]   | a grep of the new non-test components for JSX text and for literal `aria-label`, `title`, `placeholder` and `alt` finds nothing; literals appear only in comments                                                                                                                                                                                                                                                                            |
| AC4  | [OK]   | the `menu.test.tsx` diff removes only the import line (rewritten); `demo/reference/menu.ts` only gains lines; `side` is additive with default `bottom`                                                                                                                                                                                                                                                                                       |
| AC5  | [OK]   | the test names cover every bullet (composer 23 tests, command menu, menu submenu with focus on the checked row for `{Enter}`/` `/`{ArrowRight}`, tool call, memory entry, option card, code block 2 s and refusal, approval and need cards, shortcuts, chat buttons, sidebar roles). A grep for `addEventListener`, `document.` and `window.` in `src/components/*.tsx` finds them only in doc comments, so no global shortcut is registered |
| AC6  | [OK]   | `icon.test.tsx` parses the design-system table: 28 rows; viewBox, paths, 1.5 stroke, round ends, no fill, `aria-hidden`; sizes 16/14/12/10                                                                                                                                                                                                                                                                                                   |
| AC7  | [OK]   | `@custom-variant rail` in `styles.css`; `rail:`/`not-rail:` only with `place="nav"` (`sidebar-item.tsx` 176–196, 257, 274); drift `sidebar-item/nav-rail-*` passes                                                                                                                                                                                                                                                                           |
| AC8  | [OK]   | 15 case files, 1110 cases with `data-case`, all read by drift                                                                                                                                                                                                                                                                                                                                                                                |
| AC9  | [OK]   | drift has 0 differences over the old and the new cases                                                                                                                                                                                                                                                                                                                                                                                       |
| AC10 | [OK]   | `packages/ui/package.json` adds only `"cmdk": "1.1.1"` (exact); D6 is recorded in the spec and in `docs/tech-stack.md`; audit passes                                                                                                                                                                                                                                                                                                         |
| AC11 | [OK]   | the CI table above                                                                                                                                                                                                                                                                                                                                                                                                                           |
| AC12 | [OK]   | the README lists the new components and Menu parts and keeps its frontmatter; `docs/tech-stack.md` is updated                                                                                                                                                                                                                                                                                                                                |

Decisions: D2–D7 and D9 are met in code; D8 is a delivery step that code cannot show. E1, E9, E12, E15 and E21 are built as the Spec approver answered. The agent decisions (E2–E8, E10, E11, E13, E14, E16–E20) stay inside the AC1 rows or are recorded surface extensions (Menu `side`, the optional Dialog `description`, the `matrix.ts` overlays). The cross-task paths are covered by green tests: Composer with MenuListbox and Menu `side="top"`, CommandMenu with SidebarItem, KeyboardShortcuts with Dialog `body="shortcuts"`, NeedApproval with ApprovalBody and CodeBlock. The In-one-minute still matches the build; it does not mention that `Dialog.description` became optional, which is additive and recorded in E19.

### Findings: correctness

#### 1. NeedQuestion sends on the Enter that commits an IME composition in Safari · `packages/ui/src/components/need-card.tsx:299` — can fix

- Effect: the reply field checks only `event.nativeEvent.isComposing`. WebKit delivers the Enter that commits a composition with `isComposing=false` and `keyCode` 229, so a half-typed reply is reported. `ComposerField` checks both, as E18 defines an IME composition, and the doc comment at line 287 promises "not during an IME composition".
- Proof (scratch test, deleted afterwards): `fireEvent.keyDown(field, { key: "Enter", keyCode: 229 })` on `NeedQuestion` gives `onSend calls: [["かな"]]`.
- Control: the same event on `ComposerField` gives `onSend calls: []`.
- Fix: use the composer's check (`isComposing || keyCode === 229`) and add one test. Not blocking: AC5 does not mention IME for NeedCard.

Discarded: 1 (CommandMenu keeping a stale selection after the page filters; disproved, see carry T09).

### Findings: comprehension

Reviewer: Sonnet 5.5. The file and line references are from its report; the correctness reviewer checked two of them (count and line below).

#### 1. Doc comments cite spec identifiers a reader of the code cannot resolve — can fix

`composer.tsx:230` ("(D2)"), `:295` ("execution decision E18"), `:308` ("(D9)"), `:377` ("the plain slot of task 07"; checked: `// Without \`onSend\` the field is the plain slot of task 07: Enter breaks the line.`), `:540`(E16);`composer-query.ts:1, :17`(D9, E1);`composer-parts.tsx:143`(E16);`chat-message-parts.tsx:157`(E15);`demo/reference/{composer,chat-message,need-card,approval-card,code-block,command-menu,keyboard-shortcuts}.ts`. Fix: state the reason in a phrase and drop the label.

#### 2. `biome-ignore … : see above` reasons — can fix

The reason "see above" is opaque in lint output. Count: `grep -rn "biome-ignore.*see above" packages/ui/src | wc -l` gives 12. Sites include `chat-message.tsx:145`, `need-card.tsx:309/369`, `menu.tsx:501/587`, `composer.tsx:657`, `tool-call.tsx:146`, `keys.tsx:33`, `memory-entry.tsx:140`, `code-block.tsx:145`. Fix: put the short reason in the ignore text itself.

#### 3. `ComposerField` holds about 160 lines of inline state — can fix

`composer.tsx` ~296–455: text, caret, `closedAt`, `active`, `reported`, `caretAfter` and the `SendSlot` context. Nothing explains why `update()` takes a `closed` argument (a list closed by Escape stays closed until its sign moves). Fix: add a short comment.

#### 4. `NeedCardMedia` has two `{ type: "avatar" }` arms — can fix

`need-card.tsx:33–36`: the figure and photo arms differ only in their other props, so a reader sees an ambiguous discriminant.

### Carry notes from the task verifiers

| Carry                                                                        | Disposition                                                                                                                                                                                               |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| T01 avatar colours duplicated (`sidebar-item.tsx:124` = `bot-avatar.tsx:83`) | can fix: two identical literal records; one shared record would do. No behaviour defect                                                                                                                   |
| T02 E6 untyped spread to SubContent                                          | note: the installed `@radix-ui/react-menu` is 2.2.1, as E6 says; tests prove focus on the checked row and drift `menu/account-language` passes                                                            |
| T02 MenuListbox catalog repeats option ids per frame                         | note: catalog only; product code uses `useId`                                                                                                                                                             |
| T02 `side()` styles SidebarItem's sub slot                                   | note: recorded in E8                                                                                                                                                                                      |
| T03 Callout cannot host a CodeBlock                                          | note: recorded in E9; the page composes                                                                                                                                                                   |
| T03 copy timer after unmount                                                 | note: unmount clears the timer (tested). A pending clipboard promise can only cause a `setState` on an unmounted component, which React ignores                                                           |
| T05 Radix RadioGroup listeners on `document`                                 | acceptable: library keyboard handling, not a shortcut                                                                                                                                                     |
| T07 ComposerChip repeats the `hx-attachment` classes                         | can fix: duplication, no behaviour defect                                                                                                                                                                 |
| T08 `defaultValue` with a sign does not report `onQuery` at mount            | can fix: AC5 covers typed signs only; no AC violated                                                                                                                                                      |
| T08 seven own props on `ComposerField`                                       | note: recorded in E18                                                                                                                                                                                     |
| T08 consumer `onKeyDown` `preventDefault` does not stop the field's action   | note: no AC covers it                                                                                                                                                                                     |
| T08 Escape propagates with a list open                                       | acceptable: the field calls `preventDefault`, and Radix does not dismiss on a prevented Escape                                                                                                            |
| T09 first hit selected only once                                             | not a defect. Scratch tests with a filtering page, at once and after 30 ms: "git" runs `mcp-github`; "bu" selects Builder; ArrowDown then "git" selects github; "zz" plus two Backspaces selects Reviewer |
| T09 groups and rows keyed by label text                                      | can fix: duplicate labels would give duplicate React keys                                                                                                                                                 |

### Not checked

- A visual comparison with the screens by eye (drift was relied on).
- Real Safari or IME behaviour beyond the event shape.
- Screen readers.
- The edit of #61 (D8).
- The German copy.
- Security (no trust boundary is touched).
- Comprehension: the demo, drift and test files, `menu.tsx` internals, and code-block, tool-call, option-card, sidebar-item and icon.

### Models

| Role                 | Requested                | Effective                                 | Verdict                  |
| -------------------- | ------------------------ | ----------------------------------------- | ------------------------ |
| Correctness reviewer | Opus 5.5 (standard tier) | Opus 5.5 (`claude-opus-5-5`, self-report) | approve with suggestions |
| Comprehension        | Sonnet 5.5 (quick tier)  | Sonnet 5.5 (per its report)               | approve with suggestions |

Cross-family rule NOT MET: both reviewers are Anthropic models, the same family as the authors. The Constitution records cross-provider review as not available; fresh contexts on different models were used.

### Follow-up issue (can-fix)

1. Correctness Finding 1: the IME check of `NeedQuestion` (`need-card.tsx:299`).
2. T01: one shared avatar colour record for `sidebar-item.tsx` and `bot-avatar.tsx`.
3. T07: `ComposerChip` and `ChatAttachment` share the `hx-attachment` classes.
4. T08: `ComposerField` reports the query of a `defaultValue` with a sign at mount.
5. T09: `CommandMenu` group and hint keys do not rely on unique label text (key by index or document the contract).
6. Comprehension 1: replace spec identifiers in doc comments with the reasons.
7. Comprehension 2: give each `biome-ignore` its own reason.
8. Comprehension 3: comment the `closed` argument of `ComposerField`'s `update()`.
9. Comprehension 4: a clear discriminant for the avatar arms of `NeedCardMedia`.

### Verdict

No blocking finding; all gates green; AC1–AC12 met. Cycle 1 of 3 is clean.

approve with suggestions
