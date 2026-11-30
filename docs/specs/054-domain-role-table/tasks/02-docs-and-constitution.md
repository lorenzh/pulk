# Task 02: Documentation and Constitution amendment

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 2 / 3
**Compiled against constitution ratified:** 2026-11-27 + Spec AC7
**Complexity:** low — docs only
**Implement tier:** quick · **Verify and task review tier:** quick
**Routes:** Cursor Task / Grok 4.7 (`grok-4.7-high`) run-only (owner 2026-11-30). Requested Sonnet 5.5 unavailable.
**Fallbacks and limits:** As Spec execution agreement; task attempts 3; terminal incomplete draft.

## Goal

Project docs and Constitution match the approved Spec B6 / AC6–AC7; check-boundaries README documents role table, recognition, and rule 4.

**Current state at baseline:** architecture.md still says domain packages are blocked until #54; Constitution Allowed surfaces is Claude-Code-only; README describes rules 1–3 only.

## Execution decisions

None yet.

# Context packet

## Rules in force

| §                    | Rule                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec B6 / AC6        | `docs/architecture.md` Development tools: script reads both tables, derives domain rows, rejects `-core` cycles; remove “blocked until #54”. Update domain-rules check table so C1 import direction, C5, rule 8 name the script (rules 2 and 4).                                                                                                                             |
| Spec B6 / AC7        | Constitution §7 Allowed surfaces: any host with cold Anthropic workers + tier bindings; Claude Code Agent and Cursor Task as **examples**; keep “No external CLI without an amendment.” Stable bindings: **one** tier-keyed table only (quick Sonnet 5.5, standard Opus 5.5, deep Fable 5.2). Add next `K*` amendment row (confirm free id on `origin/main` / current file). |
| Spec B6              | `packages/check-boundaries/README.md`: role-table location, domain recognition, rule 4, effective columns.                                                                                                                                                                                                                                                                   |
| Constitution rule 18 | Frontmatter on docs under `docs/` (except specs) and package READMEs — preserve/update.                                                                                                                                                                                                                                                                                      |
| Constitution rule 12 | This is the documentation task.                                                                                                                                                                                                                                                                                                                                              |

## Files to read

| Path                                                                            | Why             |
| ------------------------------------------------------------------------------- | --------------- |
| `docs/architecture.md` Development tools + domain-rules check table             | Edit targets    |
| `docs/CONSTITUTION.md` §7 Policy + Stable bindings + §8 Amendments              | Edit targets    |
| `packages/check-boundaries/README.md`                                           | Edit target     |
| `docs/specs/054-domain-role-table/spec.md` B6, AC6–7, proposed document changes | Contract        |
| Implemented `packages/check-boundaries` after task 01                           | Accurate README |

## Files this task may change

- `docs/architecture.md`
- `docs/CONSTITUTION.md`
- `packages/check-boundaries/README.md`

**Out of bounds:** Script source/tests (task 01); unrelated docs.

**Workspace:** `/home/lorenz/projects/pulk/.claude/worktrees/054-domain-role-table` · branch `054-domain-role-table`

## Acceptance criteria

- [x] AC6: architecture no longer claims domain packages blocked / script ignores role table; check table updated — grep/read evidence
- [x] AC7: Allowed surfaces generic; Stable bindings tier-only; K\* row; “No external CLI…” kept — read evidence
- [x] README documents role table, domain recognition, rule 4
- [x] `bun run check` still passes on the branch
- [x] Commit; Status done only by verifier

## Baseline commands for this surface

**Captured at:** `4542e525d6a19dbf3297f88c86fbd7874b76c3ec`

| Command              | Can this task break it? | Baseline result |
| -------------------- | ----------------------- | --------------- |
| `bun run check`      | yes — markdown biome    | pass            |
| `bun run boundaries` | no — docs only          | ok              |

**Known-red:** None

## Commit instructions

English message; do not push unless asked.

## Attempt

| #   | Criteria met                        | Baseline held | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --- | ----------------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | yes (implementer; Status left open) | yes           | Before the edit, `docs/architecture.md` said the script does not know domain packages and that none can be added until follow-up #54, and the check table deferred C1 import direction, C5 and rule 8 until that follow-up. Constitution Allowed surfaces was Claude Code only; Stable bindings was keyed by surface; §8 ended at K11 on this file and on `origin/main`, so the next id is K12. The README listed rules 1–3 and `Violation` rule `1 \| 2 \| 3`. After: architecture says the script reads both tables, derives domain rows and app domain cells, and rejects a `-core` cycle; the check table names script rules 2 and 4. Allowed surfaces is any host with cold Anthropic workers, with Claude Code's Agent tool and Cursor Task as examples, and it keeps "No external CLI without an amendment." Stable bindings is one tier table (quick Sonnet 5.5, standard Opus 5.5, deep Fable 5.2). K12 is recorded. The README documents the role table, domain recognition, effective columns and rule 4. `bun run check` exit 0; `boundaries: ok (2 workspaces, 38 files)`. Effective model: Grok 4.7 (self-reported). |
| 2   | yes (implementer; Status left open) | yes           | Verifier blocked attempt 1: the §8 row used K12, and `origin/main` already assigns K12 to change 034 (drift check, `9c383b2`). `git show origin/main:docs/CONSTITUTION.md` ends at that K12, so the next free id is K13. This branch had not merged that history, so the file held only the 054 row and there was no 034 K12 row to keep. The 054 row is now K13. `docs/CONSTITUTION.md` no longer claims K12. Allowed surfaces, the tier-only Stable bindings, and "No external CLI without an amendment." are unchanged. `bun run check` exit 0. Effective model: Grok 4.7 (self-reported).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

## Verify

**Verdict:** met (attempt 2 of 3)
**Checked head:** `ae7ce59e13a9d4f0b2b24fb37cae428b3a00e5bf` (clean tree). The K13 edit is `debd956..ae7ce59`: `docs/CONSTITUTION.md` and the Attempt 2 row. Docs content under test is that commit. Attempt 1's not-met verdict stays in the log and in `debd956`.
**Verifier:** requested Cursor Task / Grok 4.7 (`grok-4.7-high`); effective Grok 4.7 (self-reported). Cold check of the packet and the diff.
**Baseline comparison:** Held for the gate this task can break. Baseline at `4542e52` was `bun run check` pass. This run at `ae7ce59`: exit 0.

| Command         | Result                                                                              |
| --------------- | ----------------------------------------------------------------------------------- |
| `bun run check` | exit 0. Biome: 194 files, no fixes. Then `boundaries: ok (2 workspaces, 38 files)`. |

**Criteria evidence:**

| Criterion                            | Result | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC6                                  | pass   | `docs/architecture.md` Development tools says the script reads both tables under "Dependency rules", the role table supplies the derived `<domain>-<side>` row and the apps' domain cells, and the script rejects a `-core` cycle. The first table stays the ADR 0004 kernel matrix. No claim that domain packages wait on follow-up #54 or that the script ignores the role table. The check table names script rule 2 for C1 import direction and for C5, and script rule 4 for rule 8. The daemon sentence "it has no domain packages" is the product cut, not that claim. |
| AC7                                  | pass   | Allowed surfaces is any host with cold Anthropic workers; Claude Code's native Agent tool and Cursor Task are examples, not an exclusive list; "No external CLI without an amendment." remains. Stable bindings is one tier table: quick Sonnet 5.5, standard Opus 5.5, deep Fable 5.2. The §8 row is K13. `origin/main` (`1c6ac1a`) ends at K12 for change 034 (`9c383b2`, drift check) and has no K13. This file has K13 and does not claim K12.                                                                                                                            |
| README                               | pass   | `packages/check-boundaries/README.md` locates the role table (first table under `### Domain packages` after the kernel matrix), states domain recognition (`<domain>-core\|api\|ui`, kernel/tool names excluded), states rule 4 (`package.json` edges, cycle message), and states the effective columns. Frontmatter description and keywords name the role table. Unchanged since the attempt 1 pass.                                                                                                                                                                        |
| `bun run check`                      | pass   | exit 0 at the worktree root, as in the command table.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Commit; Status done only by verifier | pass   | `dd9498e` and `ae7ce59` leave Status open. This record sets Status done.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

## Task review

**Copied rules:** yes
**Surface:** yes
**Completion:** yes
**Legibility:** yes
**Verdict:** clean
**Notes:** info, none carried

| Question                                              | Answer | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Were copied rules obeyed?                             | yes    | Spec B6 / AC7: the new row is K13, the next free id. `origin/main` assigns K12 to change 034; this file does not use K12. Allowed surfaces, the single tier table, and the kept CLI sentence match the proposed wording. AC6 architecture text and the check table name script rules 2 and 4. The README states location, recognition, effective columns, and rule 4. Frontmatter is present on `docs/architecture.md`, `docs/CONSTITUTION.md`, and the package README (rule 18). |
| Did edits stay within the task surface?               | yes    | `git diff --name-status 364bf1e..ae7ce59`: `docs/architecture.md`, `docs/CONSTITUTION.md`, `packages/check-boundaries/README.md`, this task file, and `log.md` (the attempt 1 not-met row). `ae7ce59` itself changes only `docs/CONSTITUTION.md` and this task file. No script or test path.                                                                                                                                                                                      |
| Is the work finished?                                 | yes    | AC6, AC7, the README, and `bun run check` pass. The amendment id is K13.                                                                                                                                                                                                                                                                                                                                                                                                          |
| Is the diff legible without its author's explanation? | yes    | Development tools names both tables, the derived rows, and rule 4. The check table names script rules 2 and 4. Allowed surfaces and Stable bindings state the host rule and the three tiers. The §8 row is labelled K13 and names change 054. The README states location, recognition, effective columns, and rule 4.                                                                                                                                                             |

Info:

- `origin/main` at `1c6ac1a` still ends its amendment table at K12 (change 034, `9c383b2`). Merge base `0d2ea41` has neither row. K12 and the section 4 and 6 drift wording stay on `origin/main` until the histories join; `ae7ce59` does not delete them.
- Remaining "blocked" hits in `docs/architecture.md` are C4 multi-tenancy and the bot state `blocked`, not the #54 follow-up.
