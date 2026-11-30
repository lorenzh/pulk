# Task 02: Documentation and Constitution amendment

**Origin:** plan
**Path:** normal
**Status:** open
**Verify attempts:** 0 / 3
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

- [ ] AC6: architecture no longer claims domain packages blocked / script ignores role table; check table updated — grep/read evidence
- [ ] AC7: Allowed surfaces generic; Stable bindings tier-only; K\* row; “No external CLI…” kept — read evidence
- [ ] README documents role table, domain recognition, rule 4
- [ ] `bun run check` still passes on the branch
- [ ] Commit; Status done only by verifier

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

## Verify

**Verdict:** pending

## Task review

**Copied rules:** pending
**Surface:** pending
**Completion:** pending
**Legibility:** pending
**Notes:** pending
