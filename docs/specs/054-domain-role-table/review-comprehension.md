# Comprehension pass — 054 domain role table

**Reviewer:** Grok 4.7 (self-report). No separate weak-reader route was provided, so no weak-model distinction is available.
**Input:** `git diff 0d2ea41958cad6a55a9264030abc876141647dc8...HEAD` and the eight acceptance criteria only.
**Head:** `7d4296b29530a7de8891c5439bb55db5007aeb4f`
**Baseline:** `0d2ea41958cad6a55a9264030abc876141647dc8`
**Gates:** not run.

Spec, plan, task, baseline, interview, log, and PR files are in the diff. They were not used to interpret the behaviour.

**Verdict:** clear

The branch is readable. Several criteria are not established from this diff. That is an evidence limit of this pass, not an unclear line.

## What changed

`@pulk/check-boundaries` used to read one import matrix from `docs/architecture.md`. It now reads that kernel matrix and a required role table.

The role table is the first Markdown table under `### Domain packages`, after the kernel matrix and before the next `##` heading. A missing table, a bad cell, a missing required column or template row, or an app kernel cell that disagrees with the kernel matrix (`yes` / `no` / `—` kept distinct) is a read error (exit 2). Required columns are every kernel column plus `own core`, `other core`, `` `*-api` ``, and `` `*-ui` ``. Required rows are `` `packages/<d>-core` ``, `` `packages/<d>-api` ``, and `` `packages/<d>-ui` ``. The header corner may be `Row imports column`.

A workspace `packages/<name>` is a domain package when `<name>` is `<domain>-core`, `<domain>-api`, or `<domain>-ui` and `<domain>` is not a non-app kernel-matrix directory. Those packages need no kernel-matrix row. A name whose domain part is a kernel or tool directory (`packages/ui-core`) is rule 3: `workspace <path> matches no role`. Any other workspace without a kernel row is still rule 3: no row in the matrix.

Rule 2 uses effective cells:

- A kernel row keeps its kernel cells and forbids every concrete domain package.
- An app keeps kernel cells from the kernel matrix. Domain cells come from its role-table row. `own core` or `other core` set to `yes` allows any `@pulk/<domain>-core`. `` `*-api` `` and `` `*-ui` `` allow any domain `-api` or `-ui`.
- A domain package uses the template row for its side. `own core` allows only `@pulk/<same-domain>-core`. `—` does not allow a dependency. `other core` allows another domain's `-core`. `` `*-api` `` and `` `*-ui` `` allow any domain's `-api` or `-ui`. Kernel columns on that row come from the role table.

Rule 4 is new (`Violation.rule` is `1 | 2 | 3 | 4`). It walks `@pulk/*-core` dependencies among domain `-core` workspaces in `dependencies`, `devDependencies`, `peerDependencies`, and `optionalDependencies`. It does not read source imports. A dependency on the same package is not an edge. One cycle is one violation on the `package.json` of the lexicographically first workspace. The message is `cycle among domain -core packages: <path> → … → <path>`.

`src/fixture.ts` appends a generated role table to the test architecture document so older fixtures still parse. `src/role.test.ts` is new and drives scratch repositories through `checkBoundaries`, including cases named AC1–AC4 against the worktree's `docs/architecture.md`.

`packages/check-boundaries/README.md` documents the four rules, recognition, effective cells, and exit codes. The example line is now `boundaries: ok (2 workspaces, 38 files)`.

`docs/architecture.md` (two hunks) retargets the check table: import direction and `-ui` cross-imports to script rule 2, and the acyclic `-core` graph to script rule 4. The tooling section no longer says the script ignores the role table and that no domain package can be added until follow-up #54. It says the role table supplies derived rows and domain cells, recognition is by directory name, and rule 4 rejects a `-core` cycle. Review remains for rules the script does not cover.

`docs/CONSTITUTION.md` section 7: Allowed surfaces is any host that provides cold Anthropic workers, with this constitution's tier bindings, isolation, and fallbacks. Claude Code's native Agent tool and Cursor Task are examples. No external CLI without an amendment. Stable bindings are one table keyed by tier (`quick` Sonnet 5.5, `standard` Opus 5.5, `deep` Fable 5.2), not by surface. The amendment log adds K13 (2026-11-30, change 054) for that section.

## Criteria

| #   | Criterion                                                               | From the diff                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Scratch auth-core following the role table passes boundaries            | Not established. `role.test.ts` "AC1" builds `packages/auth-core` depending on `@pulk/protocol` and `@pulk/shared` and expects no violations, read against the worktree architecture file. The production role-table cells are not in this diff, and the test was not run. `makeRepo`'s handling of the empty workspace list is not in this diff.                                                                                                                                                                                         |
| 2   | Scratch `apps/hub` declaring `@pulk/auth-api` passes                    | Not established. "AC2" expects that overlay to return no violations. Whether the hub role-table `` `*-api` `` cell is `yes` is not in this diff. The test was not run.                                                                                                                                                                                                                                                                                                                                                                    |
| 3   | Scratch auth-ui declaring `@pulk/auth-api` fails                        | Not established as a result. "AC3" expects one rule 2 violation whose message still says the matrix forbids `@pulk/auth-api` for `packages/auth-ui`. The `<d>-ui` `` `*-api` `` cell is not in this diff. The test was not run. The denial path is visible: `allowsDomain` reads `` `*-api` `` / `` `*-ui` `` from the side template.                                                                                                                                                                                                     |
| 4   | Cycle auth-core ↔ bots-core fails                                       | Not established as a result. The walker and "AC4" are visible. The test expects only rule 4, on `packages/auth-core/package.json`, message `cycle among domain -core packages: packages/auth-core → packages/bots-core → packages/auth-core`, with the bots edge in `optionalDependencies`. That exact list also requires the role table to allow the edge (otherwise rule 2 would appear too). Those cells are not in this diff. The test was not run. A second test expects mutual source imports with no `package.json` edges to pass. |
| 5   | Today's repo `bun run check` / boundaries still exit 0                  | Not established. Gate commands were not run. The README example claims `boundaries: ok (2 workspaces, 38 files)`. That line is not a command result.                                                                                                                                                                                                                                                                                                                                                                                      |
| 6   | `architecture.md` no longer says domain packages are blocked            | Established for the passages this diff edits. The deleted sentences said the script does not know domain packages, a `<domain>-<side>` workspace has no row, every dependency on one is forbidden, and no domain package can be added until #54. The check table no longer defers those rows to a follow-up. Text outside these hunks is not in the diff, so a leftover sentence elsewhere cannot be excluded from the diff alone.                                                                                                        |
| 7   | Constitution Allowed surfaces generic, Stable bindings tier-keyed (K13) | Established. The Allowed surfaces cell, the sentence "One table, keyed by tier, for every allowed host surface", the three tier rows, and amendment K13 are in the constitution diff.                                                                                                                                                                                                                                                                                                                                                     |
| 8   | Tests first; coverage threshold met                                     | Not established. `role.test.ts` (400 lines) is in the final delta together with the implementation. Authoring order is not in the three-dot diff. No coverage figure or threshold appears in the diff, and coverage was not run.                                                                                                                                                                                                                                                                                                          |

## Notes that are not unmet criteria

Rule 2 text still says the matrix forbids the dependency. The new tests assert that wording for role-table denials (AC3 and the auth-api / kernel cases). The README calls the decision "effective cells".

`rotateCycle` rotates a gray-node back edge so the cycle text starts at the lexicographically first path. The AC4 message matches that rule for the two-node case.

## Findings

None for this pass. Nothing in the diff is too unclear to describe. Criteria 1–5 and 8 stay open until a pass that may run gates and can see the unchanged role table.

## Outcome

**Comprehension:** clear
**Unestablished from the diff alone:** 1, 2, 3, 4, 5, 8. Criterion 6 is established only for the edited passages. Criterion 7 is established.
