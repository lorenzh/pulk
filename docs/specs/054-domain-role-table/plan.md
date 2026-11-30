# Plan: Check domain packages against the role table

**Spec:** [spec.md](spec.md)
**Approved version:** `1113bf3730f5f2cfa090e61fc7cecb9c62819261` (Lorenz Hilpert, 2026-11-30)
**Execution decisions considered:** None

## In one minute

- **Approach:** Boundary-Script erweitern: Role-Table parsen, Domain-Packages und App-Domain-Zellen ableiten, `-core`-Zyklen prüfen; danach Doku und Constitution-Amendment.
- **Touches:** `packages/check-boundaries` (Parser, Check, Fixtures, Tests, README), `docs/architecture.md`, `docs/CONSTITUTION.md`.
- **Tasks:** Zwei — (01) Script-Verhalten inkl. Tests first; (02) Dokumentation und Constitution.
- **Risks:** Heutige Kernel-Matrix und bestehende Tests dürfen nicht brechen — AC5 und die bestehenden `matrix`/`declarations`/`registration`-Tests decken das ab.

## Approach

1. Extend the fixture helper so scratch repos can carry a kernel matrix **and** a role table under `### Domain packages` after the first table (matches production `docs/architecture.md` and spec B1).
2. Extend parsing: keep ADR 0004 kernel-matrix parse; add role-table parse by heading; compare app kernel cells (exit 2 on divergence); always require a valid role table.
3. Classify workspaces (domain by suffix vs kernel/tool names); build effective allow-maps (spec B2–B3); wire rule 2/3 through them; add rule 4 cycle check on `-core` `package.json` edges (B4).
4. Tests first for AC1–AC5 and the measurable fixtures below (own/other core, `*-api` deny, non-allow-list domain, `ui-core`, kernel forbid, app kernel-cell divergence, missing role table); keep exit codes 0/1/2 semantics.
5. Documentation task: architecture Development tools + domain-rules check table, `check-boundaries` README, Constitution §7 Allowed surfaces / Stable bindings / amendment `K*` (confirm next free id on `origin/main` at task start; this worktree last shows K11).

Reuse existing patterns in `matrix.ts`, `check.ts`, `fixture.ts`, and the scratch-repo tests. No new npm dependency. No JSON/YAML matrix.

## Surface touched

| Component / file                                              | What changes                                           | Existing tests covering it                     |
| ------------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------- |
| `packages/check-boundaries/src/fixture.ts`                    | Dual-table architecture fixtures                       | `matrix.test.ts`, others via `makeRepo`        |
| `packages/check-boundaries/src/matrix.ts` (and/or new module) | Parse role table; merge/validate app kernel cells      | `matrix.test.ts`                               |
| `packages/check-boundaries/src/check.ts`                      | Domain recognition, effective map, rule 4              | `declarations.test.ts`, `registration.test.ts` |
| `packages/check-boundaries/src/errors.ts`                     | `rule: 1 \| 2 \| 3 \| 4`                               | type used by all violation tests               |
| `packages/check-boundaries/src/index.ts` / README types       | Document rule 4 if exported                            | README / index                                 |
| New or extended `*.test.ts`                                   | AC1–AC5, exit 2 cases, `ui-core`, kernel→domain forbid | none yet (write first)                         |
| `docs/architecture.md`                                        | Development tools; domain-rules check table            | observation / grep                             |
| `docs/CONSTITUTION.md`                                        | Allowed surfaces, Stable bindings, K\* row             | observation                                    |
| `packages/check-boundaries/README.md`                         | Role table, domain recognition, rule 4                 | observation                                    |

## Coverage

| Contract behavior or execution decision                                     | Task · criterion that settles it                                         |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| B1 parse both tables; role table always required; exit 2 if missing/invalid | 01 · parse/require role table                                            |
| B1/B3 app kernel cells must match across tables or exit 2                   | 01 · app kernel cell divergence                                          |
| B2 domain recognition; kernel/tool name → matches no role                   | 01 · `ui-core` → rule 3                                                  |
| B2 domains table is not an allow-list                                       | 01 · `billing-core` (not in domains list) with allowed deps → exit 0     |
| B3 AC1–AC3                                                                  | 01 · AC1 auth-core; AC2 hub→auth-api; AC3 auth-ui→auth-api rule 2        |
| B3 app any-core (`own core`/`other core` both yes)                          | 01 · daemon-shaped app declaring `@pulk/auth-core` → exit 0              |
| B3 own vs other on `-core`                                                  | 01 · auth-core→bots-core exit 0; auth-core→auth-core rule 2 (not rule 4) |
| B3 `*-api` wildcard no                                                      | 01 · auth-api→bots-api → rule 2                                          |
| B3 kernel forbids domain packages                                           | 01 · kernel/tool declaring `@pulk/auth-core` → rule 2                    |
| B4 / AC4 `-core` cycle → rule 4                                             | 01 · cycle                                                               |
| B5 / AC5 today's repo still passes                                          | 01 · live `bun run boundaries` / `check`                                 |
| AC8 tests first; coverage threshold                                         | 01 · TDD evidence + `bun test`                                           |
| B6 / AC6 architecture no longer blocks domain packages; check table updated | 02 · architecture                                                        |
| B6 / AC7 Constitution generic surfaces + tier-keyed Stable bindings + K\*   | 02 · constitution                                                        |
| B6 README documents role table, recognition, rule 4                         | 02 · README                                                              |
| Execution: Cursor/generic host surfaces (constitution amendment)            | 02 · constitution (same)                                                 |

**Unmatched rows:** None (Preparation confirms bidirectional map in packets).

## Execution routing

| Task                                        | Complexity | Why                                                                                     | Implement                         | Verify and task review |
| ------------------------------------------- | ---------- | --------------------------------------------------------------------------------------- | --------------------------------- | ---------------------- |
| 01 Script: role table, effective map, cycle | medium     | New parse path and derived permissions across several modules; existing fixture pattern | standard → Opus 5.5 (Cursor Task) | standard → Opus 5.5    |
| 02 Documentation + Constitution amendment   | low        | Docs and constitution text only; no control-flow                                        | quick → Sonnet 5.5                | quick → Sonnet 5.5     |

**Branch review:** two tasks → comprehension quick (Sonnet 5.5) · correctness standard (Opus 5.5)
**Allowed fallback:** Sonnet 5.5 → Opus 5.5; Opus 5.5 → Fable 5.2; Fable 5.2 → Opus 5.5 once; then terminal failure. If Anthropic unavailable as in Specify, apply only owner-approved run-only exceptions recorded then — do not invent new cross-provider routes without asking. Grok was used for Spec challenge and Plan review only; implement/verify need a further ask if Anthropic stays unavailable.

## Plan review

**Reviewer:** requested `claude-opus-5-5-medium` (unavailable) → run-only `grok-4.7-high`; effective Grok 4.7 (self-report)
**Independent context:** Cursor Task cold worker; Anthropic unavailable; run-only exception for independent review only

| Question                                  | Finding                                               | Resolution                                                 |
| ----------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------- |
| Does the approach deliver every behavior? | Yes — steps follow B1–B6                              | —                                                          |
| Are callers and consumers covered?        | Yes — CLI/`scanRepository`/`Violation`                | —                                                          |
| Can commands settle the decomposition?    | Blocking: B3 coverage too coarse                      | Fixed: expanded Coverage rows with measurable fixtures     |
| Are the risks covered?                    | Non-blocking notes on corner cell, token compare, K\* | Added to Risks                                             |
| Does a simpler existing solution suffice? | No — wildcards need role table                        | —                                                          |
| In one minute matches plan?               | Yes                                                   | —                                                          |
| Task complexity / routing?                | Yes                                                   | Grok not authorized for implement/verify by this exception |

## Risks

| Risk                                                                        | Cover                                                                                                      |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Breaking today's kernel-only repo                                           | AC5; existing matrix/registration/declarations tests; fixture dual-table must keep default path working    |
| Role-table heading ambiguity (two `### Domain packages` in architecture.md) | Spec B1: first such heading **after** the kernel matrix under `## Dependency rules`                        |
| App rows duplicated with divergent cells                                    | Exit 2 tests in task 01                                                                                    |
| Role-table header corner is `Row imports column` (not empty)                | Do not reuse kernel `parseHeader` unchanged; fixture places role table after kernel table before next `##` |
| App kernel-cell compare must see written tokens `yes`/`no`/`—`              | Compare before collapsing `—` and `no` to the same boolean                                                 |
| K\* amendment number                                                        | Confirm next free id on `origin/main` at task 02                                                           |
| Anthropic worker quota during implement/verify                              | Fallbacks in execution agreement; escalate if none work — Grok not pre-authorized for implement/verify     |

## Technical completion

**Status:** done
**Owner:** planner (main session)
**Checked version:** plan after coverage/risks fix (this commit)
**Review disposition:** needs-changes resolved — Coverage and Risks updated per cold review; approach and routing unchanged
**Next:** Preparation (no human Plan gate)

## Human Plan approval

**Requirement:** Not required (Constitution §6).
