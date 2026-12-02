# 054: Check domain packages against the role table

## In one minute

- **Changes:** `bun run boundaries` kennt Domain-Packages. Ein korrektes `packages/auth-core` und `apps/hub` mit `@pulk/auth-api` gehen durch; verbotene Imports und `-core`-Zyklen fallen durch. Die Doku sagt nicht mehr, Domain-Packages seien blockiert.
- **How it works:** Script liest weiter die Kernel-Matrix (ADR 0004). Zusätzlich die Role-Table unter `### Domain packages` nach der Matrix. Domain-Workspaces erkennt es an `-<core|api|ui>`; Rechte kommen aus der Role-Table (`own core` / `other core` / `*-api` / `*-ui`). Kernel-Zellen der Apps müssen in beiden Tabellen gleich sein, sonst Exit 2. `-core`-Zyklen nur über `package.json`.
- **Unchanged:** Kernel-Matrix-Format, relative-Import-Regel, keine echten Domain-Packages anlegen, kein JSON/YAML für die Matrix.
- **Please check:** Namenskonvention ohne Domänen-Allowlist; Role-Table immer Pflicht; Constitution: Host-Surfaces generisch (kalte Anthropic-Worker, gleiche Tiers); Markdown bleibt einzige Quelle.

Full behaviour contract: [`spec.md`](https://github.com/lorenzh/pulk/blob/054-domain-role-table/docs/specs/054-domain-role-table/spec.md)

## Status

Ready for review. Branch review cycle 1: **clean**. Spec approved by Lorenz Hilpert on 2026-11-30 (`1113bf3`).

## What changes

- `@pulk/check-boundaries` reads the role table, derives domain-package and app domain permissions, and rejects `-core` cycles (rule 4).
- `docs/architecture.md` Development tools and the domain-rules check table describe the script checks.
- Constitution §7: Allowed surfaces are any host with cold Anthropic workers (Claude Code Agent and Cursor Task as examples); Stable bindings are one tier-keyed table; amendment **K13**.

## Tasks

| Task                                | Result                                                    |
| ----------------------------------- | --------------------------------------------------------- |
| 01 Role table, effective map, cycle | done — 92 package tests; TDD 70 pass / 22 fail then green |
| 02 Docs + Constitution K13          | done — attempt 2 after K12 collision with origin/main     |

## Execution decisions

After Spec approval (see [`spec.md` § Execution decisions](https://github.com/lorenzh/pulk/blob/054-domain-role-table/docs/specs/054-domain-role-table/spec.md#execution-decisions)):

1. Self-dependency on a `-core` package is rule 2 only, not a one-node rule 4 cycle.
2. Rule 4 is filed on the lexicographically first workspace's `package.json`.
3. Role table is invalid (exit 2) without required kernel/domain columns and side template rows.

## Review

Cycle 1 **clean**. Comprehension: clear. Correctness: clean. Head gates held (`bun run check`, `typecheck`, `bun test` 148 pass, `boundaries` ok). Reports: `review.md`, `review-comprehension.md`, `review-correctness.md`.

## Run it

From the repository root:

```sh
bun install
bun run check
bun run typecheck
bun test
bun run boundaries
```

No app start or env files required (library/docs change only).
