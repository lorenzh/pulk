---

title: CI and branch protection
description: The GitHub Actions workflows CI and Audit with their triggers, draft pull requests, jobs and steps, how to run each job locally, how to read a red run, and the branch protection of main that is applied.
tags: [quality-gates, tooling, process, testing]
keywords: [ci, continuous integration, pipeline, github actions, workflow, branch protection, required status check, bun audit, audit, red run]
---

# CI and branch protection

Status: current

CI runs on GitHub Actions in two workflows: `CI` in `.github/workflows/ci.yml` and `Audit` in
`.github/workflows/audit.yml`. The quality gates of the code are in
[code-conventions.md](code-conventions.md); the rules for pull requests are in the
[constitution](CONSTITUTION.md).

## Workflows

| Workflow | File                          | Triggers                                                                                                              | Job     |
| -------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------- |
| `CI`     | `.github/workflows/ci.yml`    | every pull request that is not a draft (events opened, synchronize, reopened, ready_for_review); every push to `main` | `ci`    |
| `Audit`  | `.github/workflows/audit.yml` | every pull request that is not a draft; daily (cron `17 4 * * *`)                                                     | `audit` |

Both workflows have `permissions: contents: read` and use no secret, no token other than the
default read-only one, no dependency cache and no artifact. The Bun binary cache that
`oven-sh/setup-bun@v2` keeps by default for a pinned Bun version is accepted. Each job runs on
`ubuntu-latest` with `timeout-minutes: 10`.

The `schedule` trigger runs only from the default branch.

### Job `ci`

The job id and the job name are both `ci`. The branch protection requires this name, so
do not rename the job.

Setup steps, in this order:

1. `actions/checkout@v7`
2. `oven-sh/setup-bun@v2` with `bun-version: 1.4.5`
3. `bun install --frozen-lockfile`

Then three named steps:

| Step        | Runs                                                                                                                                                                                                                                                  |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check`     | `bun run check`: Biome, then the boundary script `bun run boundaries`                                                                                                                                                                                 |
| `typecheck` | `bun run typecheck`, only when git tracks a `.ts`, `.tsx`, `.mts` or `.cts` file under `apps` or `packages` (the condition of the `pre-push` hook, which mirrors `include` in `tsconfig.json`); otherwise the step succeeds and prints why it skipped |
| `test`      | `bun test --pass-with-no-tests`                                                                                                                                                                                                                       |

The steps `check`, `typecheck` and `test` carry `if: ${{ !cancelled() }}`, so each runs when an
earlier one failed. The job fails when any of them fails.

The hook `pre-push` also runs `bun run boundaries`, and a Biome failure stops `bun run check` before the script runs.

The condition of the step `typecheck` is the same in the `pre-push` hook and in the workflow. It changes together with `include` in `tsconfig.json`.

The workflow `CI` has one `concurrency` group per workflow and ref. A new run cancels an
in-progress run of the same pull request. A skipped run of a draft pull request is in the same group and cancels an in-progress run of the same pull request before its job condition is evaluated. An in-progress run for `main` is never cancelled.

### Job `audit`

The check name of the job `audit` is its job id, `audit`, because the job sets no `name:`. The job runs the same three setup steps, then `bun audit`. It fails when `bun audit`
exits non-zero. `bun audit` does this for a finding of any severity, and it needs the network
to reach the npm registry.

## Run the jobs locally

| Job     | Step                                 | Command                         | Note                                                                                                                             |
| ------- | ------------------------------------ | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `ci`    | `check`                              | `bun run check`                 | Biome lint and format check, including Markdown and YAML, then the boundary script `bun run boundaries`                          |
| `ci`    | `typecheck`                          | `bun run typecheck`             | Only when git tracks such a `.ts`, `.tsx`, `.mts` or `.cts` file; otherwise `tsc` fails with TS18003 (`tsc` finds no input file) |
| `ci`    | `test`                               | `bun test --pass-with-no-tests` | Passes when no test file exists                                                                                                  |
| `audit` | Run bun audit (the step has no name) | `bun audit`                     | Needs the network; fails for a finding of any severity                                                                           |

## The audit is not a required check

The job `audit` fails on a finding, but it is not a required check; the job `ci` is the only
required check. A new vulnerability in a third-party package does not block an
unrelated change, and the daily run still shows it. A red `audit` is named in the delivery
report (the final report of the pull request body, `pr.md`) and does not block the pull request.

## Action references and the tag risk

The two actions are referenced by version tag: `actions/checkout@v7` and
`oven-sh/setup-bun@v2`. Pinning by commit SHA was recommended; the owner chose tags. The
consequence: a moved or compromised tag runs in the pipeline at once.

## How a pull request run works

- A `pull_request` run builds the merge commit of the pull request with its base branch and
  reports the result on the head commit of the pull request.
- A pull request with a merge conflict starts no run. Resolve the conflict first.
- While the pull request is a draft, the run is skipped: the job condition is false.
- The runs start when the pull request is marked ready (event `ready_for_review`).
- Delivery pushes a record-only commit (a commit that changes only the records of the change folder, `log.md`, `task.md` and `pr.md`, and no other file) after the pull request is marked ready. This commit
  starts a new run. The owner waits for that run before merging. The conclusions in the
  delivery log (the delivery row of `docs/specs/<NNN>-<slug>/log.md`) are those of the delivered head commit, not of the record-only commit.

## Draft pull requests

- While a pull request is a draft, the jobs `ci` and `audit` are skipped. They show as skipped,
  and a skipped job counts as success for the required check.
- A draft cannot be merged, not even with administrator rights (observed 2026-11-28).
- Marking the pull request ready starts both workflows at once.
- While the run is queued or running, the merge is refused. `mergeStateStatus` may read `CLEAN`
  for a moment after the pull request is marked ready, so the run is what counts.
- Order of delivery: review with the local gates, mark the pull request ready, wait for the run
  and record it. A red `ci` sends the pull request back to draft.
- A new push to a ready pull request runs as before.
- No manual trigger exists.

## How to read a red run

1. Run `gh pr checks <pr>` to see which job failed: `ci` or `audit`.
2. Open the run. A failed step shows as a red mark at the step inside the job `ci`, not as a
   job of its own. Because `check`, `typecheck` and `test` run even after an earlier step
   failed, one run shows every failing step.
3. Run `gh run view <id> --log-failed` to read the output of the failed steps.
4. Run the command of the failed step locally (see the table above), fix the cause and push
   again.

Example: a `.json` file with a syntax error makes the step `check` and the job `ci` fail,
while the steps `typecheck` and `test` succeed.

## Branch protection of `main`

The protection is applied. GitHub reads it back (`gh api repos/lorenzh/pulk/branches/main/protection`)
with these settings (the commands of this document name the repository `lorenzh/pulk`; a rename of the repository changes that name):

- Pull requests are required for every change. The number of required approvals
  (`required_approving_review_count`) is 0.
- Required status check `ci`, bound to GitHub Actions (`app_id` 15368, which GitHub set because
  the command omits it). The check name `ci` is the name of the job `ci`.
- Branches must be up to date before merging.
- Force pushes to `main` and deletion of `main` are blocked.
- The protection binds administrators (`enforce_admins`).
- `audit` is not required.

These settings are not set: no push restrictions, no dismissal of stale reviews, no required
review from code owners, no required approval of the last push, no linear history, no required
conversation resolution, no required signatures. There is no bypass list and no ruleset
(`gh api repos/lorenzh/pulk/rulesets` returns `[]`).

A commit pushed to `main` without a pull request is rejected for everyone, administrators and the
owner included. A change reaches `main` only through a pull request whose head commit has passed
the job `ci` and is up to date with `main`.

Because no approval is required, the owner merges their own pull requests without an approval.

Because branches must be up to date, a pull request whose `main` has moved cannot be merged until, after the pull request is ready, the owner updates the branch and the new `ci` run is green.

### Limits of the protection

- The protection does not decide who merges. Everyone with write access can merge a pull request
  with a green `ci`. That an agent never merges is a rule of the [constitution](CONSTITUTION.md),
  not a setting.
- The owner's token can change the protection. Agents use the same token, and no setting prevents
  that. A change may touch the protection only when its approved contract names it (constitution
  section 7: no unrelated scope expansion).

### Apply the protection

The command replaces the whole protection, so it carries every setting, not only the one that
changes. Before you run it, save the readback of
`gh api repos/lorenzh/pulk/branches/main/protection`. After you run it, read the protection back
with the same command and compare it with the saved readback.

```text
gh api -X PUT repos/lorenzh/pulk/branches/main/protection --input - <<'JSON'
{"required_status_checks":{"strict":true,"checks":[{"context":"ci"}]},"enforce_admins":true,"required_pull_request_reviews":{"required_approving_review_count":0},"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}
JSON
```

History: the protection was first applied on 2026-11-28, when this repository was still named
`pulk-new`, without a pull request rule. Change 019 added the pull request rule the same day. The
old command body is not kept here.

Issues #6, #14 and #19 tracked the CI change, the first protection and the pull request rule; all are closed.
