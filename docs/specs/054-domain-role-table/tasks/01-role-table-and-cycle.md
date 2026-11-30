# Task 01: Role table, effective permissions, and `-core` cycles

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27 (origin/main at change base) + Spec amendment pending in task 02
**Complexity:** medium — new parse path and derived permissions
**Implement tier:** standard · **Verify and task review tier:** standard
**Routes:** Cursor Task / Grok 4.7 (`grok-4.7-high`) for implement and verify — **run-only** (owner 2026-11-30; Anthropic unavailable). Requested Anthropic Opus 5.5 unavailable.
**Fallbacks and limits:** Anthropic fallbacks preferred when available; this run uses Grok by owner approval. One packet repair + one unusable-output retry before fallback. Task attempts 3. Terminal: incomplete draft PR.

## Goal

`bun run boundaries` reads the role table, derives domain-package and app domain permissions, rejects `-core` cycles (rule 4), and keeps today's repository green.

**Current state at `4542e525d6a19dbf3297f88c86fbd7874b76c3ec`:** Script reads only the first matrix under `## Dependency rules`. No role table, no rule 4. 70 check-boundaries tests pass. Production `docs/architecture.md` already contains a role table under `### Domain packages` after the kernel matrix.

## Execution decisions

- **Self-dependency is not a rule 4 edge** (agent, after approval). A domain `-core` workspace that declares its own `@pulk/<same>-core` package is rule 2 when `own core` is not `yes`, and is not a rule 4 edge. Rule 4 names a cycle of two or more distinct `-core` workspaces. Reason: plan coverage says auth-core declaring itself is rule 2, not rule 4; spec B4 would otherwise treat that `package.json` entry as a one-node cycle. Impact: AC-own-other. Checked by `role.test.ts` ("auth-core declaring itself is rule 2 and not rule 4").
- **Cycle report shape** (agent, after approval). The rule 4 violation file is `<first>/package.json`, where `<first>` is the lexicographically smallest workspace on the cycle, and the message lists the cycle from that workspace back to itself. Reason: `Violation` requires a file, and the spec only says the violation names the cycle. Impact: AC4 message text.
- **Not copied to `spec.md` in this task.** The packet says to copy new decisions there. This task's file surface and the dispatch both exclude docs outside the package, except this attempt record. `spec.md` is unchanged.

# Context packet

## Rules in force

| §                   | Rule, verbatim                                                                                                                                                                                                                                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec B1             | Parse kernel matrix (first table under `## Dependency rules`) unchanged in ADR 0004 format. Also parse the first Markdown table under `### Domain packages` that appears **after** that kernel matrix. Missing/invalid role table → exit 2 even with zero domain workspaces.                                              |
| Spec B1/B3          | For each app row present in both tables, kernel column cells must be identical as written tokens `yes`/`no`/`—`; divergence → exit 2. Domain columns come only from the role table.                                                                                                                                       |
| Spec B2             | Domain package iff `packages/<domain>-(core\|api\|ui)` and `<domain>` is not a kernel/tool directory name from non-app kernel-matrix row labels. Domains documentation table is not an allow-list. Suffix match with forbidden domain name → rule 3 (matches no role).                                                    |
| Spec B3             | Build effective allow-map: kernel/tool rows forbid every concrete domain package; apps take kernel cells from kernel matrix + domain cells from role table (`own core`/`other core` both mean any `-core` for apps); domain packages use side template row with own/other/`*-api`/`*-ui` resolution. Rule 2 uses the map. |
| Spec B4             | Rule 4: cycle among domain `-core` workspaces via `@pulk/*-core` in package.json dependency fields only.                                                                                                                                                                                                                  |
| Spec B5             | AC fixtures: auth-core pass; hub+auth-api pass; auth-ui+auth-api fail rule 2; auth-core↔bots-core cycle fail rule 4; today's repo exit 0.                                                                                                                                                                                 |
| Plan risks          | Role-table corner cell may be `Row imports column` (not empty)—do not reuse kernel `parseHeader` unchanged. Compare app kernel cells as tokens before boolean collapse. Fixture: append role table after kernel table before next `##`.                                                                                   |
| Constitution rule 9 | Failing `bun:test` first for each acceptance criterion, then make it pass.                                                                                                                                                                                                                                                |
| Constitution rule 3 | Bun only.                                                                                                                                                                                                                                                                                                                 |
| Constitution rule 5 | `bun run check` / Biome on changed files.                                                                                                                                                                                                                                                                                 |

## Files to read

| Path                                                                         | Why                                                                          |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `packages/check-boundaries/src/matrix.ts`                                    | Kernel parse pattern                                                         |
| `packages/check-boundaries/src/check.ts`                                     | Rules 1–3 scan                                                               |
| `packages/check-boundaries/src/fixture.ts`                                   | Scratch repos — must gain dual-table support without breaking existing tests |
| `packages/check-boundaries/src/errors.ts`                                    | Extend `rule` to `1\|2\|3\|4`                                                |
| `packages/check-boundaries/src/*.test.ts`                                    | Patterns                                                                     |
| `docs/architecture.md` (Dependency rules + Domain packages role table)       | Live tables the parser must accept                                           |
| `docs/specs/054-domain-role-table/spec.md` §§ Behaviour B1–B5, Failure cases | Contract                                                                     |
| `docs/specs/054-domain-role-table/plan.md` Coverage rows for task 01         | Measurable criteria                                                          |

## Files this task may change

- `packages/check-boundaries/src/**` (implementation + tests)
- `packages/check-boundaries/package.json` only if required (prefer no change)

**Out of bounds:** `docs/architecture.md`, `docs/CONSTITUTION.md`, README (task 02); other packages; creating real domain packages under `packages/` in the repo (scratch fixtures only).

**Workspace:** `.claude/worktrees/054-domain-role-table` · branch `054-domain-role-table` · use `bun` from that directory.

## Acceptance criteria

- [x] **AC-parse:** Missing role table → `BoundaryError` / CLI exit 2 — `bun test` fixture
- [x] **AC-diverge:** App kernel cell token differs between tables → exit 2 — `bun test`
- [x] **AC1:** `packages/auth-core` with allowed deps → boundaries exit 0 — `bun test`
- [x] **AC2:** `apps/hub` declaring `@pulk/auth-api` → exit 0 — `bun test`
- [x] **AC3:** `packages/auth-ui` declaring `@pulk/auth-api` → rule 2 — `bun test`
- [x] **AC-billing:** `packages/billing-core` (not in domains list) allowed deps → exit 0 — `bun test`
- [x] **AC-ui-core:** `packages/ui-core` → rule 3 — `bun test`
- [x] **AC-daemon-core:** daemon-shaped app (`own core`/`other core` yes) + `@pulk/auth-core` → exit 0 — `bun test`
- [x] **AC-own-other:** auth-core→bots-core exit 0; auth-core declaring `@pulk/auth-core` → rule 2 — `bun test`
- [x] **AC-api-api:** auth-api→bots-api → rule 2 — `bun test`
- [x] **AC-kernel-forbid:** kernel/tool declaring `@pulk/auth-core` → rule 2 — `bun test`
- [x] **AC4:** auth-core↔bots-core cycle → rule 4 — `bun test`
- [x] **AC5:** On worktree root, `bun run boundaries` and `bun run check` exit 0
- [x] **AC8:** Tests written failing-first (record evidence in task Attempt); `bun test packages/check-boundaries` passes coverage threshold; existing 70 tests still pass (updated fixtures OK)
- [x] Commit successful work with both verify verdicts pending verifier

## Baseline commands for this surface

**Captured at:** `4542e525d6a19dbf3297f88c86fbd7874b76c3ec`

| Command                              | Can this task break it?  | Baseline result             |
| ------------------------------------ | ------------------------ | --------------------------- |
| `bun test packages/check-boundaries` | yes — fixtures/API       | 70 pass                     |
| `bun run boundaries`                 | yes — parser/check       | ok (2 workspaces, 37 files) |
| `bun run check`                      | yes — biome + boundaries | pass                        |
| `bun run typecheck`                  | yes — new types          | pass                        |

**Known-red:** None

## Commit instructions

- English commit message; mention issue #54 / 054-domain-role-table.
- Do not push unless asked; verifier may push with log.
- Do not edit docs outside the package src/tests.
- Append Attempt row before yielding; do not mark Status done (verifier does).

## Attempt

| #   | Criteria met                        | Baseline held | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --- | ----------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | yes (implementer; Status left open) | yes           | Red first, before implementation: `bun test packages/check-boundaries` → 70 pass, 22 fail. New tests saw no role table (fixture index −1; missing table returned `[]`, not `BoundaryError`); `packages/auth-core` was rule 3; `apps/hub` → `@pulk/auth-api` was rule 2; the auth-core↔bots-core pair was rule 3, not rule 4. Green after: 92 pass, 0 fail (70 existing + 22 new); lines 99.72%, functions 100% (threshold 80%). `bun run typecheck` exit 0. `bun run check` exit 0. `bun run boundaries` exit 0: `boundaries: ok (2 workspaces, 38 files)` (37 at baseline; the extra file is `role.test.ts`). Effective model: Grok 4.7. |

## Verify

**Verdict:** met (attempt 1 of 3)
**Checked head:** `f4ec5a037ef0e6ba2cb0904d7f680d0eeaf6c0d1` (clean tree). Package diff `edc8a5f..2a9a0f7` is the same `packages/check-boundaries` tree as `edc8a5f..HEAD`.
**Verifier:** requested Cursor Task / Grok 4.7 (`grok-4.7-high`); effective Grok 4.7 (self-reported). Cold check of the packet and the diff.
**Baseline comparison:** Held, with the expected larger suite. Baseline at `4542e52` was 70 pass, boundaries `ok (2 workspaces, 37 files)`, `bun run check` pass, `bun run typecheck` pass. This run: 92 pass, 0 fail; boundaries `ok (2 workspaces, 38 files)`; check pass; typecheck pass. The extra scanned file is `role.test.ts`.

| Command                              | Result                                                                                                            |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `bun test packages/check-boundaries` | exit 0. 92 pass, 0 fail, 159 expect() calls, 6 files. Lines 99.72%, functions 100% (`bunfig.toml` threshold 80%). |
| `bun run typecheck`                  | exit 0 (`tsc --noEmit`).                                                                                          |
| `bun run check`                      | exit 0. Biome: 194 files, no fixes. Then `boundaries: ok (2 workspaces, 38 files)`.                               |
| `bun run boundaries`                 | exit 0. `boundaries: ok (2 workspaces, 38 files)`.                                                                |

**Criteria evidence:** Every named test below passed inside that one `bun test` run. Existing test files are unchanged in `edc8a5f..HEAD`; `role.test.ts` adds 22 tests, and 92 − 22 = 70.

| Criterion               | Result | Evidence                                                                                                                                                                                                                                                                          |
| ----------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-parse                | pass   | `role.test.ts`: "a missing role table is exit 2 with zero workspaces" expects `BoundaryError` matching `no role table under "### Domain packages"` and `main` code 2. Also pass: table after the next `##`, bad cell, missing `` `*-ui` `` column, missing `packages/<d>-ui` row. |
| AC-diverge              | pass   | "a written token — versus no is exit 2": message names both tokens; `main` code 2.                                                                                                                                                                                                |
| AC1                     | pass   | "AC1: auth-core with allowed dependencies passes" expects `[]`.                                                                                                                                                                                                                   |
| AC2                     | pass   | "AC2: apps/hub may declare @pulk/auth-api" expects `[]`.                                                                                                                                                                                                                          |
| AC3                     | pass   | "AC3: auth-ui declaring @pulk/auth-api is rule 2" expects rule 2 on `packages/auth-ui/package.json`.                                                                                                                                                                              |
| AC-billing              | pass   | "AC-billing: billing-core is allowed without a domains-list row" expects `[]`.                                                                                                                                                                                                    |
| AC-ui-core              | pass   | "AC-ui-core: a kernel name used as a domain matches no role" expects rule 3, `workspace packages/ui-core matches no role`.                                                                                                                                                        |
| AC-daemon-core          | pass   | "AC-daemon-core: daemon may declare any domain -core" expects `[]`. The production role row for `apps/daemon` has `own core` and `other core` `yes`.                                                                                                                              |
| AC-own-other            | pass   | "auth-core may declare @pulk/bots-core" expects `[]`. "auth-core declaring itself is rule 2 and not rule 4" expects only rule 2.                                                                                                                                                  |
| AC-api-api              | pass   | "AC-api-api: auth-api declaring @pulk/bots-api is rule 2" expects rule 2.                                                                                                                                                                                                         |
| AC-kernel-forbid        | pass   | "a kernel library or tool declaring @pulk/auth-core is rule 2" expects rule 2 for `packages/protocol` and `packages/design-export`.                                                                                                                                               |
| AC4                     | pass   | "auth-core and bots-core depending on each other is rule 4": rule 4, file `packages/auth-core/package.json`, message lists `packages/auth-core → packages/bots-core → packages/auth-core`. "source imports are not cycle edges" expects `[]`.                                     |
| AC5                     | pass   | `bun run boundaries` exit 0 and `bun run check` exit 0, both at the worktree root.                                                                                                                                                                                                |
| AC8                     | pass   | Attempt 1 records the red run: 70 pass, 22 fail, then green. This run: 92 pass, 0 fail, coverage above 80%. The other five test files are outside the diff, so those 70 tests still pass on the updated fixture.                                                                  |
| Commit pending verifier | pass   | `2a9a0f7` commits the package and this Attempt row. Status stayed open and Verify stayed pending in that commit.                                                                                                                                                                  |

## Task review

**Copied rules:** yes
**Surface:** yes
**Completion:** yes
**Legibility:** yes
**Verdict:** clean
**Notes:** info, none carried

| Question                                              | Answer | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Were copied rules obeyed?                             | yes    | B1: `parseHeader` still requires an empty kernel corner; `parseRoleHeader` accepts `Row imports column`; `findRoleHeading` starts after the kernel table and stops at the next `##`. A missing table throws `BoundaryError`, and `main` returns exit 2. B1/B3: `assertOneApp` compares the written tokens (`—` versus `no` in the test). B2: `ui-core` is rule 3 and `billing-core` passes. B3: `allowsKernel` refuses a domain package; `allowsApp` treats either core column as any `-core`; `allowsDomain` uses the `packages/<d>-*` row. B4: `coreTargets` reads the four dependency fields and skips the workspace's own package; the import fixture expects an empty violation list. B5 and AC5: boundaries and check exit 0. Plan risk: the role header is a separate parser, and tokens are compared before `booleans()`. Rule 9: Attempt 1 records the failing run. Rule 3: the suite and gates use Bun. Rule 5: `bun run check` exit 0. |
| Did edits stay within the task surface?               | yes    | `git diff --stat edc8a5f..HEAD -- packages/check-boundaries`: `src/check.ts`, `errors.ts`, `fixture.ts`, `index.ts`, `matrix.ts`, `role.test.ts` only. `package.json` is unchanged. `2a9a0f7` also updates this Attempt row, which the packet requires.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Is the work finished?                                 | yes    | Each criterion above passed. `scanRepository` calls `checkCoreCycles`. A missing role table throws, so the check reads the table.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Is the diff legible without its author's explanation? | yes    | `parseRoleHeader`, `allowsApp`, `allowsDomain`, and `checkCoreCycles` name the rules. The comment on `parseRoleHeader` states the corner cell. The comment in `coreTargets` states that a self-dependency is rule 2. The rule 4 test states the file and the cycle text.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

Info:

- `f4ec5a0` writes the execution decisions into `spec.md`. The sentence in this file's Execution decisions matches `2a9a0f7`. At `f4ec5a0`, `spec.md` holds the decision table, including the required role-table columns.
- `roleTableFor` gives every side template the same cells, so the existing kernel fixtures stay valid. The acceptance tests load `docs/architecture.md`.
- The boundaries count moved from 37 files to 38 because `role.test.ts` is scanned. The exit code stayed 0.
- Uncovered lines remain in `scanner.ts` (68-69, 163, 191). Line coverage stays 99.72%, the baseline figure.
