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
4. Tests first for AC1–AC5 and the failure cases named in the spec; keep exit codes 0/1/2 semantics.
5. Documentation task: architecture Development tools + domain-rules check table, `check-boundaries` README, Constitution §7 Allowed surfaces / Stable bindings / amendment `K12` (next after K11).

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

| Contract behavior or execution decision                                     | Task · criterion that settles it         |
| --------------------------------------------------------------------------- | ---------------------------------------- |
| B1 parse both tables; role table always required; exit 2 if missing/invalid | 01 · parse/require role table            |
| B1/B3 app kernel cells must match across tables or exit 2                   | 01 · app kernel cell divergence          |
| B2 domain recognition; kernel/tool name → matches no role                   | 01 · recognition / `ui-core`             |
| B3 effective permissions (apps, domain sides, kernel forbids domain pkgs)   | 01 · AC1–AC3 + kernel forbid             |
| B4 / AC4 `-core` cycle → rule 4                                             | 01 · cycle                               |
| B5 / AC5 today's repo still passes                                          | 01 · live `bun run boundaries` / `check` |
| AC8 tests first; coverage threshold                                         | 01 · TDD evidence + `bun test`           |
| B6 / AC6 architecture no longer blocks domain packages; check table updated | 02 · architecture                        |
| B6 / AC7 Constitution generic surfaces + tier-keyed Stable bindings + K\*   | 02 · constitution                        |
| B6 README documents role table, recognition, rule 4                         | 02 · README                              |
| Execution: Cursor/generic host surfaces (constitution amendment)            | 02 · constitution (same)                 |

**Unmatched rows:** None (Preparation confirms bidirectional map in packets).

## Execution routing

| Task                                        | Complexity | Why                                                                                     | Implement                         | Verify and task review |
| ------------------------------------------- | ---------- | --------------------------------------------------------------------------------------- | --------------------------------- | ---------------------- |
| 01 Script: role table, effective map, cycle | medium     | New parse path and derived permissions across several modules; existing fixture pattern | standard → Opus 5.5 (Cursor Task) | standard → Opus 5.5    |
| 02 Documentation + Constitution amendment   | low        | Docs and constitution text only; no control-flow                                        | quick → Sonnet 5.5                | quick → Sonnet 5.5     |

**Branch review:** two tasks → comprehension quick (Sonnet 5.5) · correctness standard (Opus 5.5)
**Allowed fallback:** Sonnet 5.5 → Opus 5.5; Opus 5.5 → Fable 5.2; Fable 5.2 → Opus 5.5 once; then terminal failure. If Anthropic unavailable as in Specify, apply only owner-approved run-only exceptions recorded then — do not invent new cross-provider routes without asking.

## Plan review

**Reviewer:** pending
**Independent context:** pending

| Question                                  | Finding | Resolution |
| ----------------------------------------- | ------- | ---------- |
| Does the approach deliver every behavior? |         |            |
| Are callers and consumers covered?        |         |            |
| Can commands settle the decomposition?    |         |            |
| Are the risks covered?                    |         |            |
| Does a simpler existing solution suffice? |         |            |

## Risks

| Risk                                                                        | Cover                                                                                                   |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Breaking today's kernel-only repo                                           | AC5; existing matrix/registration/declarations tests; fixture dual-table must keep default path working |
| Role-table heading ambiguity (two `### Domain packages` in architecture.md) | Spec B1: first such heading **after** the kernel matrix under `## Dependency rules`                     |
| App rows duplicated with divergent cells                                    | Exit 2 tests in task 01                                                                                 |
| Anthropic worker quota during implement/verify                              | Fallbacks in execution agreement; escalate if none work                                                 |

## Technical completion

**Status:** incomplete
**Owner:** planner (main session)
**Checked version:** pending plan review
**Review disposition:** pending
**Next:** cold plan review, then Preparation (no human Plan gate)

## Human Plan approval

**Requirement:** Not required (Constitution §6).
