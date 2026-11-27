# Constitution

Project rules for spec-driven (SDD) changes in pulk. `CLAUDE.md` names this path.
Ratification and permanent amendments join the Specify approval gate.

**Ratified:** pending (proposed in `docs/specs/001-constitution/`)
**Source key:** established = repository evidence; interview = explicit answer of
2026-11-27; default = proposed by the SDD skill and confirmed with ratification.
Runtime permissions remain binding.

## 1 · Project

| Fact             | Value                                                                                                                                | Source                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Project purpose  | Self-hosted platform for AI bots: a daemon per machine starts coding agents over the Agent Client Protocol, a hub serves the web UI. | established: `CLAUDE.md`                                  |
| Language/runtime | TypeScript (strict, no build step) on Bun 1.4.x. No npm, pnpm or yarn.                                                               | established: `package.json`, `tsconfig.json`, `CLAUDE.md` |
| Source and tests | `apps/*` deployable programs, `packages/*` shared libraries; tests are `*.test.ts` files next to the code, run by `bun test`.        | established: `package.json`, `CLAUDE.md`                  |
| SDD artifacts    | `docs/specs/<NNN>-<slug>/`, where `<NNN>` is the GitHub issue number, zero-padded to at least three digits and never truncated       | interview                                                 |
| Constitution     | `docs/CONSTITUTION.md`                                                                                                               | interview                                                 |

## 2 · Authoritative sources

This file does not override harness or system instructions. Resolve conflicts during Specify.

| Source                                                        | Scope and precedence                                                                     |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `CLAUDE.md`                                                   | Commands, layout, formatting, hooks, design rules. Wins over this file for those topics. |
| `docs/CONSTITUTION.md`                                        | SDD process: artifacts, gates, delivery, execution.                                      |
| `package.json`, `biome.json`, `tsconfig.json`, `lefthook.yml` | Executable configuration. Settles the commands and checks actually used.                 |

**External references:** the three design artifacts listed in `CLAUDE.md` (Design System,
Screens, Klick-Dummy), read with the Artifact tool before building UI.

## 3 · Rules

| #   | Rule                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Source                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| 1   | Code comments, commit messages, branches, PR title, body and comments use English.                                                                                                                                                                                                                                                                                                                                                                                                               | interview                                                        |
| 2   | SDD artifacts use English. The `In one minute` summary and the conversation use the user's language.                                                                                                                                                                                                                                                                                                                                                                                             | interview                                                        |
| 3   | Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.                                                                                                                                                                                                                                                                                                                                                                                                                            | established: `CLAUDE.md`                                         |
| 4   | Dev tools are pinned to exact versions in the root `package.json`. Workspaces depend on each other with `workspace:*`.                                                                                                                                                                                                                                                                                                                                                                           | established: `CLAUDE.md`                                         |
| 5   | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files.                                                                                                                                                                                                                                                                                             | established: `biome.json`, Biome 2.6.9 behaviour, `lefthook.yml` |
| 6   | UI work follows the design system: shadcn variable names, `hx-` component prefix, seven bot states shown as mark plus fixed word, Geist and Geist Mono.                                                                                                                                                                                                                                                                                                                                          | established: `CLAUDE.md`                                         |
| 7   | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                                                                                                                                                                                                                                                                           | default                                                          |
| 8   | Every change requires a GitHub issue in `lorenzh/pulk`. If none exists, Specify creates one before any artifact is written. The issue number is the change number `<NNN>`.                                                                                                                                                                                                                                                                                                                       | interview                                                        |
| 9   | Test-driven development: the implementer writes a failing `bun:test` unit test first, records the failure, then makes it pass. A task without this failing-then-passing evidence is not met. Pure documentation and configuration changes are exempt and use an executable observation instead.                                                                                                                                                                                                  | interview                                                        |
| 10  | Every change that touches a user-visible path in the web UI or the interplay of hub and daemon has a Playwright end-to-end test against the really started app. Pure library changes need unit tests only.                                                                                                                                                                                                                                                                                       | interview                                                        |
| 11  | Every workspace package under `apps/*` and `packages/*` has a `README.md` written for developers. It documents how to use the package: purpose, public API or commands, configuration, and an example.                                                                                                                                                                                                                                                                                           | interview                                                        |
| 12  | The last task of every change is the documentation task. It runs after all other tasks and before the branch review. It updates the `README.md` of each affected package and the project documentation under `docs/` (not `docs/specs/` and not this file) wherever the change made them wrong or incomplete, and creates a missing README. If nothing needs an update, it records that with evidence. On a one-task minor change, documentation is the final acceptance criterion of that task. | interview                                                        |

**Explicit exceptions:** None.

## 4 · Testing

| Surface         | Command                                                                             | Runtime                     | Source                                           |
| --------------- | ----------------------------------------------------------------------------------- | --------------------------- | ------------------------------------------------ |
| Lint and format | `bun run check`                                                                     | under 1 s on the empty repo | established: `package.json`; measured 2026-11-27 |
| Types           | `bun run typecheck`                                                                 | under 5 s on the empty repo | established: `package.json`; measured 2026-11-27 |
| Unit tests      | `bun test` (tests import from `bun:test`; no other unit test runner)                | not measurable yet          | established: `package.json`; interview           |
| End-to-end      | `bun run e2e` (Playwright; the script and the dependency arrive with the first app) | not measurable yet          | interview                                        |

There is no CI. Lefthook runs Biome on `pre-commit` (not on Markdown). On `pre-push` it runs
`bun run typecheck`, skipped while git tracks no `.ts` or `.tsx` file, and
`bun test --pass-with-no-tests`.

- Baseline runs commands the affected change can break, at the pre-change commit.
- Gate relevance needs a concrete reason. Deferred gates run once at branch head.
- Preparation owns baseline commands; the task verifier owns task gates.
- Correctness owns head gates; on a one-task change that is the verifier.
- The implementer runs its failing-then-passing check. Other matching evidence is reused.
- New behavior evidence: a `bun test` test written first (rule 9), plus a Playwright test where rule 10 applies. For documentation and configuration, an executable observation (a command and its output).
- End-to-end tests run at branch head as a head gate, not on every push and not in the git hooks.
- Known-red when run by hand on a repo without a package: `bun run typecheck` (TS18003, no TypeScript file) and `bun test` (no test file). Each stays known-red only until the first package removes its cause.
- Known-flaky policy (default): no flaky test is accepted. A test that fails without a code change is fixed or removed in its own change, never retried until green.

## 5 · Triage

Full lane is mandatory for public or shared contracts, auth, data integrity, migrations,
concurrency, money, and cross-component impact.

**Project disqualifiers:** the daemon–hub protocol, machine pairing, command approval,
and anything that starts or controls an agent process always take the full lane.
**Minor:** one compact contract with the same Specify interview, execution agreement,
cold challenge, Spec approval, independent checks, and ready-PR delivery.
**Fast path:** at most two additive changed files, no control flow or dependency change.
Its packet is compact; approval authority and evidence are never dropped for size.

## 6 · Delivery

| Item                     | Rule                                                                                                                                                       | Source                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Branch naming and target | `<NNN>-<slug>`, the same name as the spec directory, with `<NNN>` the issue number. Target `main`.                                                         | interview                                                   |
| Worktree root            | The worktree the harness provides (`.claude/worktrees/` under the main checkout). One worktree per change.                                                 | established: runtime                                        |
| Commit style             | One English imperative sentence without a type prefix, as in `f98e03a`. Task commits: `<NNN>-<slug> task <NN>: <title>`. Trailers as the harness requires. | established: git history                                    |
| PR mode                  | Draft before the Spec gate; the same PR is marked ready at successful handover. The agent never merges.                                                    | interview                                                   |
| PR requirements          | Body rendered from `pr.md`, opening with the `In one minute` summary and linking its issue with `Closes #<n>`. No required reviewers or hosted checks.     | interview (issue link); default (rest)                      |
| Intermediate pushes      | Push at each human gate and at delivery. Other pushes are optional. No per-push body update.                                                               | default                                                     |
| Install/run checks       | `bun install`, then the three commands of section 4. A run command joins once an app exists.                                                               | established: `CLAUDE.md`                                    |
| Publication fallback     | Push without PR if the PR operation fails; local branch with a failure report if the push fails.                                                           | interview (local failure report); default (push without PR) |
| Spec approver            | Lorenz Hilpert (repository owner).                                                                                                                         | interview                                                   |
| Human Plan approval      | Not required. A cold plan reviewer judges the plan.                                                                                                        | interview                                                   |

### Commit cadence

Each completed step has a commit with its log row. Failed implementation edits are not
committed as successful tasks. Record-only failure evidence can be saved.

| Completion                   | Commit contains                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------ |
| Required human gate pending  | Reviewable artifacts, cold review result, pending-gate `pr.md`, log; push and verify draft |
| Required human gate approved | Approver, date, exact approved version, any ratified Constitution changes, log             |
| Plan technically complete    | Plan with independent review and resolutions, log                                          |
| Baseline captured            | Baseline or minor block, evidence references, log                                          |
| Packets ready                | Tasks, coverage, route classifications, log                                                |
| Task passes both judgments   | Implementation, both verdicts, task record, log                                            |
| Branch review complete       | Review outcome, evidence, cycle count, log                                                 |
| Delivery preparation         | Final `pr.md` and gate/run evidence                                                        |
| Publication verified         | Log with observed URL, head, target, readiness; push and verify record-only successor      |
| Agreed terminal failure      | Failure evidence, unmet criteria, preserved counters, disposition and next state           |

**Cadence in force:** the table above (default).
**Already-done closure:** append a row with evidence to `docs/specs/log.md`; leave unrelated work untouched.

## 7 · Execution

The main session authors the spec, plan, and preparation, and delivers changes with two
or more tasks. Cold workers challenge, review, implement, and verify. Each run discovers
the actual runtime surfaces and model/effort pairs during Specify.

### Role tiers

| Tier     | Meaning                                                      | Binding    |
| -------- | ------------------------------------------------------------ | ---------- |
| quick    | Bounded packet, simple task, inexpensive comprehension check | Sonnet 5.5 |
| standard | Routine design and implementation                            | Opus 5.5   |
| deep     | Complex design or independent high-risk review               | Fable 5.2  |

| Role                                                                  | low      | medium   | high     |
| --------------------------------------------------------------------- | -------- | -------- | -------- |
| Cold spec challenge                                                   | standard | deep     | deep     |
| Plan review                                                           | —        | deep     | deep     |
| Implement                                                             | quick    | standard | deep     |
| Verify and task review (two or more tasks)                            | quick    | standard | standard |
| Comprehension (two or more tasks)                                     | quick    | quick    | quick    |
| Correctness (two or more tasks)                                       | standard | standard | deep     |
| One-task verifier: task verdicts, branch review, head gates, delivery | standard | standard | deep     |

Spec authoring, planning, preparation, and multi-task delivery run in the main session
on its own model and take no tier. Complexity is rated in Plan: low is a bounded existing
pattern, medium spans files or introduces a pattern, high changes dependent contracts.

### Policy

| Rule                          | Value                                                                                                                                                                                                                                                                     | Source/permanence    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| Allowed surfaces              | Native Agent tool of Claude Code (Anthropic models). No external CLI without an amendment.                                                                                                                                                                                | interview, permanent |
| Selection and ceiling         | Pinned by the tier table. Sonnet 5.5 never receives a task above the quick tier. Effort is inherited from the surface unless a run's agreement sets it.                                                                                                                   | interview, permanent |
| Role tuples/fallbacks         | A model that is unavailable or fails its recovery limit is replaced once: Sonnet 5.5 → Opus 5.5; Opus 5.5 → Fable 5.2; Fable 5.2 → Opus 5.5 with the limitation recorded. If the replacement is also unavailable, terminal failure applies.                               | default, permanent   |
| Identity evidence             | Each worker record states the requested model and the effective model. The effective model comes from the surface where it reports one; otherwise from the worker's self-report, recorded as such. A configured alias is not confirmation.                                | default, permanent   |
| Cross-provider review         | Not available: all permitted workers are Anthropic models. Reviews run in a fresh context, on a different model than the author where the tier allows. Each run records this limitation.                                                                                  | default, permanent   |
| Isolation                     | Cold contexts for challenge, reviews, implementation, and verification; the verifier never receives implementer reasoning.                                                                                                                                                | default, permanent   |
| Tasks                         | Sequential successful commits; concurrent reviewers use separate reports.                                                                                                                                                                                                 | default, permanent   |
| Unexpected decisions          | Technical decisions: the agent decides within the approved scope and documents. Questions about observable product behaviour: the agent stops the affected work, asks the Spec approver and waits. There is no time limit; the PR stays a draft while a question is open. | interview, permanent |
| Decision record               | `## Execution decisions` in the spec or minor task with reason, impact and affected checks; visible in the PR. Escalated answers are recorded there with the human as source.                                                                                             | default, permanent   |
| Task attempt limit            | 3                                                                                                                                                                                                                                                                         | interview, permanent |
| Branch cycle limit            | 3                                                                                                                                                                                                                                                                         | interview, permanent |
| Publication attempt limit     | 3 per checkpoint                                                                                                                                                                                                                                                          | default, permanent   |
| Recovery limits               | One packet repair and one unusable-output retry per task before the fallback route.                                                                                                                                                                                       | default, permanent   |
| Terminal failure              | The PR stays a draft marked incomplete, with the unmet checks listed. If publication is impossible: local branch and failure report.                                                                                                                                      | interview, permanent |
| No permitted isolated workers | Report the limitation before approval.                                                                                                                                                                                                                                    | default, permanent   |

Counters persist through replans, packet repair, lane changes, and resumed feedback.
An escalated product question pauses the affected task without consuming an attempt.
No policy overrides platform permissions or permits unrelated scope expansion.
The approved contract keeps its version identity.

### Stable bindings

| Surface/provider              | Role/tier | Model                 | Supported effort | Source    |
| ----------------------------- | --------- | --------------------- | ---------------- | --------- |
| Native Agent tool / Anthropic | standard  | Opus 5.5 (`opus`)     | inherited        | interview |
| Native Agent tool / Anthropic | deep      | Fable 5.2 (`fable`)   | inherited        | interview |
| Native Agent tool / Anthropic | quick     | Sonnet 5.5 (`sonnet`) | inherited        | interview |

Revalidate on resume. A model name here is a request; each worker record states the
effective model.

## 8 · Amendments

Permanent rule changes need explicit authority recorded during Specify. Run-only decisions
remain in the change record. After approval, act within the policy already approved.

| Date    | Change               | Reason                      | Approved by |
| ------- | -------------------- | --------------------------- | ----------- |
| pending | Initial ratification | Project had no constitution | pending     |
