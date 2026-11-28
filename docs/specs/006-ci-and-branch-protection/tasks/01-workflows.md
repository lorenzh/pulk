# Task 01: Workflows CI and Audit

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by change 004 (9c79e77)
**Complexity:** medium — first workflows of the repository; a wrong trigger or permission is invisible until GitHub runs them
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort; models as named in the tiers
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Terminal failure: the PR stays a draft marked incomplete.

## Goal

The two workflow files exist as B1 and B2 fix them and are ready to run on GitHub.

## Execution decisions

None.

# Context packet

## Rules in force

| Source                    | Rule, verbatim                                                                                                                                                                                                                                                                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.1         | Code comments, commit messages, branches, PR title, body and comments use English.                                                                                                                                                                                                                                                       |
| Constitution §3.3         | Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.                                                                                                                                                                                                                                                                    |
| Constitution §3.5         | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files.                                                                                                                                     |
| Constitution §3.7         | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                                                                                                                   |
| Constitution §3.18        | Project documents are found and written with the `managing-docs` skill where it is installed. Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10).                                           |
| Spec, execution agreement | Anything that contradicts or goes beyond the spec text copied below in substance (a trigger, a permission, a job or step, an action, a protection setting, constitution wording) is product behaviour: stop and report it; do not decide it. Wording and structure inside `docs/ci.md` are technical: decide and note it in your report. |
| Spec, tools               | Write the frontmatter block, then run `bun run fix` (Biome inserts a blank line after the opening `---`, which is expected); flow list form; no Markdown emphasis characters in values. The agent never merges.                                                                                                                          |

## Spec text (verbatim copy of the approved contract, version `dbdbef7`)

#### B1 · Workflow `CI` (`.github/workflows/ci.yml`)

- `name: CI`. Triggers: `pull_request` and `push` to `main`. Top-level `permissions: contents: read`. A `concurrency` group per workflow and ref that cancels in-progress runs for pull requests only, never for `main`.
- One job with the id and name `ci` on `ubuntu-latest` with `timeout-minutes: 10`. Its steps, in this order: `actions/checkout@v7`; `oven-sh/setup-bun@v2` with `bun-version: 1.4.5`; `bun install --frozen-lockfile`; then three named steps `check`, `typecheck` and `test`.
  - `check` runs `bun run check`.
  - `typecheck` runs `bun run typecheck` only when `git ls-files '*.ts' '*.tsx'` is not empty (the condition of the `pre-push` hook); otherwise the step succeeds and prints why it skipped.
  - `test` runs `bun test --pass-with-no-tests`.
  - The steps `check`, `typecheck` and `test` carry `if: ${{ !cancelled() }}`, so each runs when an earlier one failed. The job fails when any of them fails.
- No job uses a secret, a token other than the default read-only one, a dependency cache, an artifact or a third-party action beyond the two named. The Bun binary cache that `oven-sh/setup-bun@v2` keeps by default for a pinned version is accepted. No step prints environment variables.
- A `pull_request` run builds the merge commit of the PR with its base branch and reports on the head commit; it does not start while the PR has a merge conflict.

#### B2 · Workflow `Audit` (`.github/workflows/audit.yml`)

- `name: Audit`. Triggers: `pull_request` and `schedule` (daily; the cron minute is not 0). `permissions: contents: read`.
- One job `audit`, `timeout-minutes: 10`, with the same three setup steps (checkout, setup-bun, frozen install), then `bun audit`. It fails when `bun audit` exits non-zero, which it does for a finding of any severity, and it needs the npm registry.

#### Failure and boundary cases

- A workflow that needs a secret, a permission above `contents: read`, or a third action fails the change.
- A job id or name other than `ci` and `audit` fails the change (the later protection refers to them). A step name other than `check`, `typecheck` and `test` in the job `ci` fails the change.
- A document that claims branch protection is active fails the change.
- A workflow with a dependency cache, an artifact or a trigger other than those named fails the change.

## Files to read

| Path                                                        | Why                                   |
| ----------------------------------------------------------- | ------------------------------------- |
| `CLAUDE.md`, `docs/CONSTITUTION.md`                         | Known project facts and binding rules |
| `package.json`, `lefthook.yml`, `biome.json`, `bunfig.toml` | What the gates run                    |

## Files this task may change

- `.github/workflows/ci.yml`
- `.github/workflows/audit.yml`

**Out of bounds:** every other file.
**Workspace:** `<worktree>`, branch `006-ci-and-branch-protection`. Do not commit; leave edits in the working tree (task 02: see its criteria).

## Acceptance criteria

- [x] 1. `.github/workflows/ci.yml` parses as YAML (`bun -e 'console.log(JSON.stringify(Bun.YAML.parse(await Bun.file(".github/workflows/ci.yml").text())))'`) and has: `name: CI`; `push` with `branches: [main]` and `pull_request` with no `branches`, `paths` or `types` filter (so a pull request into any branch runs it); top-level `permissions: {contents: read}`; a `concurrency` group per workflow and ref with `cancel-in-progress` true for pull requests only (read the expression); exactly one job with id `ci` and name `ci`, `runs-on: ubuntu-latest`, `timeout-minutes: 10`
- [x] 2. The `ci` steps are, in order: `actions/checkout@v7`, `oven-sh/setup-bun@v2` with `bun-version: 1.4.5`, `bun install --frozen-lockfile`, then steps named `check`, `typecheck`, `test` that run `bun run check`, `bun run typecheck` (only when `git ls-files '*.ts' '*.tsx'` is not empty; otherwise the step prints why it skipped and succeeds) and `bun test --pass-with-no-tests`; each of the three carries `if: ${{ !cancelled() }}` (read)
- [x] 3. `.github/workflows/audit.yml` parses as YAML and has: `name: Audit`; `pull_request` (no filter) and `schedule` with one daily cron whose minute is not 0; `permissions: {contents: read}`; one job `audit` with `timeout-minutes: 10`, the same three setup steps, then `bun audit`
- [x] 4. `grep -n 'uses:' .github/workflows/*.yml` shows exactly `actions/checkout@v7` and `oven-sh/setup-bun@v2` in each file; `grep -n -i -E 'secrets\.|github\.token|GITHUB_TOKEN|actions/cache|cache:|upload-artifact|download-artifact|workflow_dispatch|printenv|env:' .github/workflows/*.yml` finds nothing; `grep -n 'permissions' .github/workflows/*.yml` shows only the top-level `contents: read`
- [x] 5. The two action references exist: `gh api repos/actions/checkout/git/ref/tags/v7` and `gh api repos/oven-sh/setup-bun/git/ref/tags/v2` both succeed; `gh api repos/oven-sh/setup-bun/git/ref/tags/bun-v1.4.5` is not required (setup-bun downloads the Bun release `bun-v1.4.5`; check that `gh release view bun-v1.4.5 --repo oven-sh/bun` succeeds)
- [x] 6. Local equivalents of every step exit as B1 expects: `bun install --frozen-lockfile` 0 with no lockfile change (`git diff --stat bun.lock` empty), `bun run check` 0, the skip condition evaluates as in the hook (`test -z "$(git ls-files '*.ts' '*.tsx')"` is true today), `bun test --pass-with-no-tests` 0, `bun audit` 0 (needs the network; if it is missing say so and mark this part not-checkable)
- [x] 7. `git status --short -uall` lists only the two workflow files; Read: nothing in the files goes beyond or contradicts the copied spec text in substance (every trigger, permission, step, job and name is one that B1, B2 or B6 names)
- [x] 8. `bun run fix` leaves `git diff` unchanged and `bun run check` exits 0

## Baseline commands for this surface

**Captured at:** 9c79e77 — see `baseline.md`

| Command                                 | Can this task break it?                      | Baseline result                  |
| --------------------------------------- | -------------------------------------------- | -------------------------------- |
| `bun run check`                         | yes — formats Markdown and YAML              | exit 0                           |
| `bunx lefthook run pre-push --force`    | no — no hook change; deferred to branch head | exit 0                           |
| `bun run typecheck`, `bun test` by hand | no                                           | known-red: TS18003, 0 test files |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

- **Commit:** the files above, this task file, `docs/specs/006-ci-and-branch-protection/log.md`
- **Message:** `006-ci-and-branch-protection task 01: Workflows CI and Audit`

## Verify log

| Attempt | Criteria met | Baseline held | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------- | ------------ | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 1–8          | yes           | 1: Bun.YAML.parse ok; `name: CI`; `push.branches: [main]`, `pull_request: null` (no filter); `permissions: {contents: read}`; group `${{ github.workflow }}-${{ github.ref }}`, `cancel-in-progress: ${{ github.event_name == 'pull_request' }}` (true only for PR events; a push to `main` gets false); one job `ci`, name `ci`, `ubuntu-latest`, `timeout-minutes: 10`. 2: steps in order checkout@v7, setup-bun@v2 with `bun-version` the string `1.4.5`, `bun install --frozen-lockfile`, `check`/`typecheck`/`test` each with `if: ${{ !cancelled() }}` (parses as a string; valid expression); typecheck runs the hook condition and prints a skip reason. 3: `name: Audit`; `pull_request: null`; one cron `17 4 * * *` (daily, minute 17); `permissions: {contents: read}`; job `audit`, `timeout-minutes: 10`, same three setup steps, then `bun audit`. 4: `uses:` → exactly checkout@v7 and setup-bun@v2 per file; forbidden-content grep → no match (exit 1); `permissions` only top level, `contents: read`. 5: `gh api .../actions/checkout/git/ref/tags/v7` → refs/tags/v7; `.../oven-sh/setup-bun/git/ref/tags/v2` → refs/tags/v2; `gh release view bun-v1.4.5 --repo oven-sh/bun` → published 2026-11-19. 6: local Bun 1.4.5: `bun install --frozen-lockfile` 0, `git diff --stat bun.lock` empty; `bun run check` 0; skip condition true; the typecheck `run` block extracted from the YAML and run in bash prints the skip line, exit 0; `bun test --pass-with-no-tests` 0; `bun audit` 0 (no vulnerabilities, 48 packages; network available). 7: `git status --short -uall` → only the two workflow files; read: every trigger, permission, job, step and name is one B1 or B2 names. 8: `bun run fix` → no fixes, workflow hashes and `git diff` unchanged; `bun run check` exit 0. |

**Verifier:** requested `opus`, effective Opus 5.5 (`claude-opus-5-5`, self-reported), cold context
**Verdict:** met

## Task review

| Question                                              | Answer | Evidence                                                                                                                                                                                                                                              |
| ----------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Were copied rules obeyed?                             | yes    | §3.1: the one YAML comment and the skip message are English. §3.3: only Bun in the steps and in verification. §3.5: `bun run check` exit 0. §3.7: no hook skipped. Execution agreement: no trigger, permission, job, step or action beyond B1 and B2. |
| Did edits stay within the task surface?               | yes    | `git status --short -uall` before the records → `?? .github/workflows/audit.yml`, `?? .github/workflows/ci.yml`; nothing else changed.                                                                                                                |
| Is the work finished?                                 | yes    | Criteria 1–8 met; no placeholder or `TODO` in either file.                                                                                                                                                                                            |
| Is the diff legible without its author's explanation? | yes    | 61 lines of YAML; each key maps to a B1 or B2 bullet; the typecheck comment names the hook condition and why it exists.                                                                                                                               |

Judgment on choices the spec text leaves open (all technical, none a change in substance):

- `runs-on: ubuntu-latest` for `audit`: B2 names no runner; it matches B1 and adds no capability or trigger. Technical.
- Cron `17 4 * * *`: daily with minute not 0, as B2 asks; the hour is free. Technical.
- No `concurrency` in `audit.yml`: B2 does not ask for one; adding it would go beyond the spec. No job `name`: the check name falls back to the id `audit`, which the failure cases allow. Technical.
- Typecheck skip as a shell `if` in one `run` block with the message "Skipped: git tracks no .ts or .tsx file, so there is nothing to typecheck.": B1 fixes the condition and that the step prints why; the shell form and wording are technical.
- Unnamed setup steps: B1 names only `check`, `typecheck`, `test`; the failure case forbids other names, not unnamed steps. Technical.
- Concurrency: `github.ref` is `refs/pull/<n>/merge` for PR runs (one group per PR) and `refs/heads/main` for pushes; `cancel-in-progress` evaluates true only for `pull_request`, so `main` runs never cancel each other.
- `git ls-files` reads the index, which the default `fetch-depth: 1` checkout fills completely; no extra fetch is needed.

Notes (info, carry to the branch review):

- `actions/checkout@v7` keeps its default `persist-credentials: true`, so the default read-only token is written to `.git/config` for the job. B1 allows the default read-only token, and no step uses it; the hosted proof (task 02) is where a stricter choice would be raised, not here.
- `bun-version: 1.4.5` is unquoted but parses as the string `1.4.5` (two dots), so no float coercion.
- The merge-conflict and merge-commit behaviour of B1 is GitHub's default for `pull_request`; it is not configurable in the file and only the hosted proof shows it.
- The scheduled `Audit` run uses the workflow file on the default branch, so it starts only after this branch is merged.

**Task review verdict:** clean (no blocking finding).
