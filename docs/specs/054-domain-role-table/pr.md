# 054: Check domain packages against the role table

## In one minute

- **Changes:** `bun run boundaries` kennt Domain-Packages. Ein korrektes `packages/auth-core` und `apps/hub` mit `@pulk/auth-api` gehen durch; verbotene Imports und `-core`-Zyklen fallen durch. Die Doku sagt nicht mehr, Domain-Packages seien blockiert.
- **How it works:** Script liest weiter die Kernel-Matrix (ADR 0004). Zusätzlich die Role-Table unter `### Domain packages` nach der Matrix. Domain-Workspaces erkennt es an `-<core|api|ui>`; Rechte kommen aus der Role-Table (`own core` / `other core` / `*-api` / `*-ui`). Kernel-Zellen der Apps müssen in beiden Tabellen gleich sein, sonst Exit 2. `-core`-Zyklen nur über `package.json`.
- **Unchanged:** Kernel-Matrix-Format, relative-Import-Regel, keine echten Domain-Packages anlegen, kein JSON/YAML für die Matrix.
- **Please check:** Namenskonvention ohne Domänen-Allowlist; Role-Table immer Pflicht; Constitution: Host-Surfaces generisch (kalte Anthropic-Worker, gleiche Tiers); Markdown bleibt einzige Quelle.

Full behaviour contract: [`spec.md`](https://github.com/lorenzh/pulk/blob/054-domain-role-table/docs/specs/054-domain-role-table/spec.md)

## Status

**Pending Spec approval.** Reviewable artifacts on this branch:

- [`spec.md`](https://github.com/lorenzh/pulk/blob/054-domain-role-table/docs/specs/054-domain-role-table/spec.md)
- [`interview.md`](https://github.com/lorenzh/pulk/blob/054-domain-role-table/docs/specs/054-domain-role-table/interview.md)

Presented version: see the Spec publication log row (commit SHA of this presentation).

## What changes

Extends `@pulk/check-boundaries` so it reads ADR 0005's role table, derives domain-package permissions and the apps' domain cells, rejects `-core` cycles (rule 4), and updates architecture/README/constitution as specified. No real domain packages are created in this change.

Also proposes a permanent constitution amendment: Allowed surfaces become any host that provides cold Anthropic workers with the same tier bindings (Claude Code Agent and Cursor Task as examples, not an exclusive list).

## Tasks

Not started (awaiting Spec approval).

## Execution decisions

None yet (pre-approval).

## Review

Cold Spec challenge: **ready** (no blocking findings).

Requested deep Anthropic (Fable 5.2) unavailable; Opus 5.5 and Sonnet 5.5 also unavailable (weekly usage). Owner-approved run-only fallback: Grok 4.7. Six non-blocking notes recorded in `spec.md` § Cold spec challenge.

## Run it

Pending technical work after Spec approval.
