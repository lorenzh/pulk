# Spec: Check domain packages against the role table

**Change request:** issue #54, "Check domain packages against the role table": extend `bun run boundaries` so it reads ADR 0005's role table, derives domain-package rows and the apps' domain cells, rejects `-core` cycles, and unblocks the first domain package. https://github.com/lorenzh/pulk/issues/54
**Lane:** full. The change extends the shared, machine-checked dependency contract (ADR 0004 / ADR 0005 decision 7): every later domain workspace and every app's domain imports will be accepted or rejected by this script. Cross-component impact on hub, web and daemon package graphs.

## In one minute

- **Changes:** `bun run boundaries` kennt Domain-Packages. Ein korrektes `packages/auth-core` und `apps/hub` mit `@pulk/auth-api` gehen durch; verbotene Imports und `-core`-Zyklen fallen durch. Die Doku sagt nicht mehr, Domain-Packages seien blockiert.
- **How it works:** Script liest weiter die Kernel-Matrix (ADR 0004). Zusätzlich die Role-Table unter `### Domain packages` nach der Matrix. Domain-Workspaces erkennt es an `-<core|api|ui>`; Rechte kommen aus der Role-Table (`own core` / `other core` / `*-api` / `*-ui`). Kernel-Zellen der Apps müssen in beiden Tabellen gleich sein, sonst Exit 2. `-core`-Zyklen nur über `package.json`.
- **Unchanged:** Kernel-Matrix-Format, relative-Import-Regel, keine echten Domain-Packages anlegen, kein JSON/YAML für die Matrix.
- **Please check:** Namenskonvention ohne Domänen-Allowlist; Role-Table immer Pflicht; Constitution: Host-Surfaces generisch (kalte Anthropic-Worker, gleiche Tiers); Markdown bleibt einzige Quelle.

## Problem

ADR 0005 cut libraries by domain and added a role table under the import matrix. The boundary script of change 010 still reads only the first table under `## Dependency rules`. A `<domain>-<side>` workspace has no row (rule 3), and every `@pulk/<domain>-<side>` dependency lacks a `yes` column (rule 2). No domain package can be added; C1 import direction, C5, and rule 8 (acyclic `-core`) are review-only.

## Current behaviour

**Read at:** `0d2ea41958cad6a55a9264030abc876141647dc8` (`origin/main` at worktree creation)

- Workspaces on disk: `packages/design-export`, `packages/check-boundaries`. No `apps/*`, no domain packages.
- `packages/check-boundaries/src/matrix.ts`: `parseMatrix` finds `## Dependency rules`, then the **first** Markdown table; row labels `` `apps/<name>` `` / `` `packages/<name>` ``; cells `yes` / `no` / `—`.
- `packages/check-boundaries/src/check.ts`: rule 1 relative escapes; rule 2 `@pulk/` declarations against the row; rule 3 missing row or wrong package name. No role table, no cycle check.
- `docs/architecture.md` "Development tools": the script does not know domain packages; none can be added until #54; review checks domain rules until then.
- ADR 0005 decision 7: this follow-up reads the role table, derives domain rows and apps' domain cells, rejects `-core` cycles, keeps ADR 0004 format for the other rows.
- Observed at this commit: `bun run boundaries` → `boundaries: ok (2 workspaces, 37 files)`; `bun test packages/check-boundaries` → 70 pass.

Inference (not re-run here; reproduced in change 048): a scratch `packages/auth-core` fails rule 3; `apps/hub` declaring `@pulk/auth-api` fails rule 2.

## Behaviour after the change

### B1 · Parse both tables

`parseMatrix` (or a successor used by the scan) still reads the first table under `## Dependency rules` as the kernel matrix (ADR 0004 format unchanged).

It also reads the **first** Markdown table under the heading `### Domain packages` that appears **after** that kernel matrix (still under `## Dependency rules`). That table is the role table. Its row labels are the template paths `` `apps/hub` ``, `` `apps/web` ``, `` `apps/daemon` ``, `` `packages/<d>-core` ``, `` `packages/<d>-api` ``, `` `packages/<d>-ui` `` (exact labels as in today's `docs/architecture.md`). Its columns include the kernel library names plus `own core`, `other core`, `` `*-api` ``, `` `*-ui` ``.

Missing heading, missing table, malformed cells, duplicate labels, or wrong cell counts → exit code 2 with a clear stderr message (same class as today's matrix errors). The role table is required even when no domain workspace exists on disk.

### B2 · Recognise domain packages

A workspace `packages/<name>` is a **domain package** when `<name>` matches `^(?<domain>.+)-(core|api|ui)$` and `<domain>` is **not** equal to any kernel-library or development-tool **directory name** that appears as a non-app row label under the kernel matrix (today: `protocol`, `db`, `acp`, `ui`, `shared`, `hub-kit`, `web-kit`, `design-export`, `check-boundaries`). The domains documentation table is not an allow-list.

- A domain package is registered through the role-table template for its side (`packages/<d>-core` / `-api` / `-ui`); it does **not** need its own concrete row in the kernel matrix.
- A workspace that matches the suffix pattern but whose `<domain>` is a forbidden kernel/tool name **matches no role** → rule 3 violation (or the same class of registration failure with an explicit message).
- A workspace that is neither in the kernel matrix nor a valid domain package still fails rule 3 as today.

### B3 · Effective permissions

For each workspace, the script builds an effective allow-map for `@pulk/<pkg>` names:

1. **Kernel / development-tool rows** (non-app rows of the kernel matrix): keep their kernel cells. Every concrete domain package name is **forbidden** (derived `no`), without listing those names as columns in the kernel matrix.
2. **Apps** (`apps/hub`, `apps/web`, `apps/daemon`): take kernel cells from the kernel matrix. Take domain cells from the matching app row of the role table. For each kernel column that appears in **both** tables for that app, the cell values must be identical; otherwise exit 2. Resolve:
   - `own core` and `other core` → any `@pulk/<domain>-core` (apps belong to no domain; both mean any domain's `-core`, as architecture.md states).
   - `` `*-api` `` → any `@pulk/<domain>-api`; `` `*-ui` `` → any `@pulk/<domain>-ui`.
3. **Domain packages:** take the role-table row for their side. Resolve against the **importer's** domain:
   - `own core` → `@pulk/<same-domain>-core` only (`—` means not allowed, including self).
   - `other core` → `@pulk/<other-domain>-core` only.
   - `` `*-api` `` / `` `*-ui` `` → any domain's `-api` / `-ui`.
   - Kernel columns (`protocol`, `db`, …) as written in the role table.

Rule 2 uses this effective map: a declared `@pulk/` dependency without an effective `yes` is a violation. Unknown `@pulk/` names that are not domain packages and not kernel columns remain forbidden.

### B4 · Acyclic `-core` graph

After declarations are known, build a directed graph whose nodes are domain `-core` workspaces on disk and whose edges are `@pulk/<domain>-core` entries in those workspaces' `package.json` dependency fields (`dependencies`, `devDependencies`, `peerDependencies`, `optionalDependencies` only). If the graph contains a cycle, report a violation (new rule **4**) naming the cycle, exit 1. Source imports are not scanned for this rule.

### B5 · Observable acceptance examples

On scratch fixtures (tests first, constitution rule 9):

| Setup                                                                                 | Result                                        |
| ------------------------------------------------------------------------------------- | --------------------------------------------- |
| `packages/auth-core` with role-table-allowed deps only                                | pass (no rule 3)                              |
| `apps/hub` declaring `@pulk/auth-api` (and otherwise allowed)                         | pass                                          |
| `packages/auth-ui` declaring `@pulk/auth-api`                                         | fail rule 2                                   |
| `packages/auth-core` → `@pulk/bots-core` and `packages/bots-core` → `@pulk/auth-core` | fail rule 4                                   |
| Today's repository (no domain packages)                                               | `bun run check` / `bun run boundaries` exit 0 |

### B6 · Documentation

Under rule 15 (see proposed document changes):

- `docs/architecture.md` "Development tools": remove the claim that domain packages are blocked and that the script does not know the role table; describe that the script reads both tables, derives domain rows and app domain cells, rejects `-core` cycles, and keeps the ADR 0004 kernel format.
- Update the domain-rules check table so C1 import direction, C5, and rule 8 name the script (rules 2 and 4) instead of "review until the follow-up".
- `packages/check-boundaries/README.md`: document role-table location, domain recognition, effective columns, and rule 4.
- No new ADR: ADR 0005 decision 7 already specifies this follow-up. ADR 0004's matrix-as-single-source decision stays (Markdown, not JSON/YAML).

### Failure and boundary cases

- Role table missing or invalid → exit 2, even with zero domain workspaces.
- App kernel cell in the role table differs from the kernel matrix → exit 2.
- `packages/ui-core` (domain name equals kernel library `ui`) → matches no role.
- `packages/auth` (no side suffix) with no kernel row → rule 3 as today.
- Kernel library declaring `@pulk/auth-core` → rule 2.
- Domain `-api` declaring another domain's `-api` → rule 2 (`*-api` is `no` on `-api` rows).

## Out of scope

- Creating real domain packages or apps.
- Moving the matrix or role table to JSON/YAML.
- Checking deep imports past `exports`, non-literal import specifiers, or C2/C4 (still review).
- Building `hub-kit` / enforcing ADR 0005 hub-kit security points (#56).
- Changing the domains documentation list into an allow-list.

## Resolved decisions

| Question                               | Answer                                                                                                                                                                       | Source                                      | Acceptance impact                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------ |
| Domain package recognition             | Naming convention `packages/<domain>-(core\|api\|ui)`; `<domain>` must not be a kernel/tool name from the kernel matrix; domains table is documentation only                 | owner, 2026-11-30                           | B2, B5, failure cases                      |
| App kernel cells differ between tables | Exit 2; role table may only mirror app kernel cells; domain columns from role table only                                                                                     | owner, 2026-11-30                           | B1, B3                                     |
| Locate role table                      | First table under `### Domain packages` after the kernel matrix under `## Dependency rules`                                                                                  | owner, 2026-11-30                           | B1                                         |
| `-core` cycle edges                    | Only `@pulk/*-core` in domain `-core` `package.json` dependency fields                                                                                                       | owner, 2026-11-30                           | B4, B5                                     |
| JSON/YAML matrix                       | Keep Markdown as single source (ADR 0004); no format split                                                                                                                   | owner, 2026-11-30                           | Out of scope; B6                           |
| Cold-worker surface                    | Permanent constitution amendment: any host surface with cold Anthropic workers and the same tier bindings (examples: Claude Code Agent, Cursor Task); not a closed host list | owner, 2026-11-30 (rework: generic wording) | Execution agreement; Constitution proposal |
| Role table always required             | Yes; missing/invalid → exit 2 even without domain workspaces                                                                                                                 | owner, 2026-11-30                           | B1                                         |

**Open questions:** None.

## Proposed changes to project documents

Under constitution rule 15:

1. **`docs/architecture.md`** — "Development tools" and the domain-rules check table: as in B6.
2. **`docs/CONSTITUTION.md`** — amendment (owner, 2026-11-30, permanence: permanent; wording rework same day): change §7 **Allowed surfaces** from a Claude-Code-only sentence to: any host surface that provides cold Anthropic workers with the constitution's tier → model bindings, isolation, and fallbacks; name Claude Code's native Agent tool and Cursor Task/subagents as **examples**, not as an exclusive list. Keep "No external CLI without an amendment." Replace the surface-keyed **Stable bindings** table with **one** binding table keyed by tier only (quick → Sonnet 5.5, standard → Opus 5.5, deep → Fable 5.2) that applies to every allowed host surface. Record as the next `K*` amendment row on Spec approval.
3. **`packages/check-boundaries/README.md`** — developer docs for the new behaviour (rule 11 / documentation task).

No ADR file change required beyond what architecture already states for #54.

## Acceptance criteria

1. Scratch fixture: `packages/auth-core` following the role table passes `bun run boundaries` (exit 0 for that setup).
2. Scratch fixture: `apps/hub` declaring `@pulk/auth-api` (with allowed kernel deps) passes.
3. Scratch fixture: `packages/auth-ui` declaring `@pulk/auth-api` fails with a rule 2 violation.
4. Scratch fixture: cycle `auth-core` → `bots-core` → `auth-core` fails with a rule 4 violation.
5. On the change branch head with today's workspaces only: `bun run boundaries` and `bun run check` exit 0; existing `packages/check-boundaries` tests still pass.
6. `docs/architecture.md` no longer states that domain packages are blocked or that the script does not read the role table.
7. After approval of this Spec's amendment: Constitution §7 Allowed surfaces uses the generic host-surface wording (cold Anthropic workers, same tier bindings; Claude Code and Cursor Task as examples) and keeps "No external CLI without an amendment."; Stable bindings is one tier-keyed table (not per host surface).
8. Tests for the new behaviour are written first (rule 9); coverage threshold still met.

## Execution agreement

**Inherited policy:** `docs/CONSTITUTION.md` on `origin/main` at `0d2ea41958cad6a55a9264030abc876141647dc8`, §6 delivery and §7 execution (tiers, unexpected decisions, attempt limits 3/3, publication limit 3, terminal incomplete draft, no human Plan gate).
**New policy answers and permanence:** Allowed worker surfaces generalized to any host with cold Anthropic workers and the constitution tier bindings (examples include Claude Code Agent and Cursor Task) — **permanent** constitution amendment (owner, 2026-11-30; wording rework same day). All other execution rules inherited unchanged.
**Run-only exceptions (this change only):** Anthropic models unavailable (weekly usage). Owner approved Grok 4.7 (`grok-4.7-high`) for: Spec cold challenge, Plan review, and Implement/Verify (2026-11-30). Not a constitution amendment.
**Change rating:** medium (extends an existing package with a second table and derived columns; does not invent a new check style).

| Surface / provider                   | Model / effort                                                    | Status and evidence                                                                                                                  | Access and isolation                                                    |
| ------------------------------------ | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Cursor Task / Anthropic              | Sonnet 5.5 / effort inherited via slug `claude-sonnet-5.5-*`      | Configured in this session's available subagent models (2026-11-30); confirmation per worker via requested vs effective model fields | Fresh subagent context; repo filesystem; no parent interview transcript |
| Cursor Task / Anthropic              | Opus 5.5 / `claude-opus-5-*` or nearest listed Opus 5.5 slug      | Same catalog                                                                                                                         | Same                                                                    |
| Cursor Task / Anthropic              | Fable 5.2 / `claude-fable-5-2-*`                                  | Same catalog                                                                                                                         | Same                                                                    |
| Claude Code native Agent / Anthropic | Sonnet 5.5 / Opus 5.5 / Fable 5.2 as constitution Stable bindings | Documented in constitution §7; not the host of this Specify session                                                                  | Cold Agent contexts when that surface is used                           |

| Rule                           | Agreed value                                                                                                  | Source                                                                  |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Role bindings and ceiling      | quick → Sonnet 5.5; standard → Opus 5.5; deep → Fable 5.2; Sonnet never above quick                           | Constitution §7 + Q6                                                    |
| Requested/effective evidence   | Each worker record states requested model slug and effective model (surface metadata or self-report)          | Constitution §7                                                         |
| Ordered fallbacks              | Sonnet 5.5 → Opus 5.5; Opus 5.5 → Fable 5.2; Fable 5.2 → Opus 5.5 once; then terminal failure                 | Constitution §7                                                         |
| Unexpected decisions           | Technical: decide-and-document in scope. Observable product behaviour: stop and ask Spec approver             | Constitution §7, permanent                                              |
| Task attempts / branch cycles  | 3 / 3                                                                                                         | Constitution §7                                                         |
| Packet/dispatch recovery bound | One packet repair and one unusable-output retry before fallback                                               | Constitution §7                                                         |
| Terminal failure disposition   | Incomplete draft PR with unmet checks; local report if publication impossible                                 | Constitution §7                                                         |
| Required human gates           | Spec only (no Plan approval)                                                                                  | Constitution §6                                                         |
| Publication                    | Live GitHub: draft before Spec gate and until delivery; ready at successful delivery; target `main`; no merge | Constitution §6; `gh` authenticated as `lorenzh` (confirmed 2026-11-30) |
| Publication attempts           | 3 per checkpoint                                                                                              | Constitution §7                                                         |
| Commit/push cadence            | Workers commit at phase/task cadence; push at human gates and delivery                                        | Constitution §6                                                         |
| Cross-provider review          | Not available (Anthropic only); fresh context; different model than author when tier allows                   | Constitution §7                                                         |
| Worktree                       | `.claude/worktrees/054-domain-role-table`, branch `054-domain-role-table`                                     | Constitution §6; adopted 2026-11-30                                     |

## Cold spec challenge

**Reviewer:** requested `claude-fable-5-2-high` (unavailable) → Anthropic fallbacks unavailable → run-only `grok-4.7-high`; effective: Grok 4.7 (worker self-report)
**Verdict:** ready (after focused recheck fix)
**Focused recheck:** 1 (Grok 4.7) — Stable bindings must be tier-keyed only; fixed in proposed document change 2 and AC7.

| Finding                                                                                                                                                                       | Evidence                             | Resolution                                                          |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------- |
| None blocking. Non-blocking: ADR/architecture kebab-case naming is prose, not a script predicate (owner settled suffix + non-kernel domain).                                  | ADR 0005 decision 2; spec B2         | No change — machine predicate is B2.                                |
| None blocking. Non-blocking: mixed `own core`/`other core` on an app row has no separate exit-2 rule; effective yes still follows the cells.                                  | spec B3; architecture role table     | Accepted — today's app rows keep matching pairs.                    |
| None blocking. Non-blocking: exit-2 and `ui-core` cases are in behaviour/failure sections more than the numbered AC list; `ui-core` message text is free within rule-3 class. | spec B1, B5, failure cases; AC 1–8   | Accepted — still testable under B1/B2 and criterion 8.              |
| None blocking. Non-blocking: role-table corner cell `Row imports column` vs empty kernel corner.                                                                              | architecture.md; matrix.ts; AC5      | Accepted — AC5 requires today's file to parse.                      |
| None blocking. Non-blocking: this challenge used run-only Grok; permanent amendment stays Anthropic host surfaces (generic wording after rework).                             | constitution §7; execution agreement | Recorded under run-only exceptions; wording reworked.               |
| None blocking. Non-blocking: In one minute matches the contract.                                                                                                              | spec summary vs B1–B6                | No change.                                                          |
| Blocking (recheck): Stable bindings still offered a per-example-surface table alternative.                                                                                    | proposed change 2 before fix         | Fixed: one tier-keyed Stable bindings table only; AC7 strengthened. |

## Approval

- Gate state: approved
- Presented version: `1113bf3730f5f2cfa090e61fc7cecb9c62819261`
- Publication evidence: draft PR https://github.com/lorenzh/pulk/pull/62 ; head `1113bf3730f5f2cfa090e61fc7cecb9c62819261`; target `main`; `isDraft: true`; attempts 2/3
- Approved by: Lorenz Hilpert on 2026-11-30
- Approved version: `1113bf3730f5f2cfa090e61fc7cecb9c62819261` (approval recorded in the following commit)
- Scope: behavior, resolved decisions, execution agreement, and the listed Constitution amendment.
- Rework rounds: 1

## Execution decisions

| Decision                                                                                                                                                       | Reason                                                                                                                  | Impact                                | Date             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | ---------------- |
| Self-dependency on a `-core` package is rule 2 only, not a one-node rule 4 cycle                                                                               | Spec AC-own-other treats `auth-core`→`@pulk/auth-core` as rule 2; a trivial self-loop is not the cycle the AC describes | Rule 4 reports multi-node cycles only | 2026-11-30 agent |
| Rule 4 violation is filed on the lexicographically first workspace's `package.json`; message lists the cycle from there                                        | Need a stable file attribution for sorted violation output                                                              | CLI/test expectations for rule 4      | 2026-11-30 agent |
| Role table invalid (exit 2) if it lacks a kernel column, `own core`, `other core`, `` `*-api` ``, `` `*-ui` ``, or a `packages/<d>-core\|api\|ui` template row | Role table must be complete enough to derive permissions                                                                | Parser exit-2 cases                   | 2026-11-30 agent |
