---

title: CI and branch protection
description: The GitHub Actions workflows CI and Audit with their triggers, jobs and steps, how to run each job locally, how to read a red run, and the branch protection of main that is applied.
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

| Workflow | File                          | Triggers                                      | Job     |
| -------- | ----------------------------- | --------------------------------------------- | ------- |
| `CI`     | `.github/workflows/ci.yml`    | every pull request; every push to `main`      | `ci`    |
| `Audit`  | `.github/workflows/audit.yml` | every pull request; daily (cron `17 4 * * *`) | `audit` |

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

| Step        | Runs                                                                                                                                                                    |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check`     | `bun run check`                                                                                                                                                         |
| `typecheck` | `bun run typecheck`, only when `git ls-files '*.ts' '*.tsx'` is not empty (the condition of the `pre-push` hook); otherwise the step succeeds and prints why it skipped |
| `test`      | `bun test --pass-with-no-tests`                                                                                                                                         |

The steps `check`, `typecheck` and `test` carry `if: ${{ !cancelled() }}`, so each runs when an
earlier one failed. The job fails when any of them fails.

The workflow `CI` has one `concurrency` group per workflow and ref. A new run cancels an
in-progress run of the same pull request. An in-progress run for `main` is never cancelled.

### Job `audit`

The job `audit` runs the same three setup steps, then `bun audit`. It fails when `bun audit`
exits non-zero. `bun audit` does this for a finding of any severity, and it needs the network
to reach the npm registry.

## Run the jobs locally

| Job     | Command                         | Note                                                                            |
| ------- | ------------------------------- | ------------------------------------------------------------------------------- |
| `ci`    | `bun run check`                 | Lint and format check, including Markdown and YAML                              |
| `ci`    | `bun run typecheck`             | Only when git tracks a `.ts` or `.tsx` file; otherwise `tsc` fails with TS18003 |
| `ci`    | `bun test --pass-with-no-tests` | Passes when no test file exists                                                 |
| `audit` | `bun audit`                     | Needs the network; fails for a finding of any severity                          |

## The audit is not a required check

The job `audit` fails on a finding, but it is not a required check; the job `ci` is the only
required check. A new vulnerability in a third-party package does not block an
unrelated change, and the daily run still shows it. A red `audit` is named in the delivery
report and does not block the pull request.

## Action references and the tag risk

The two actions are referenced by version tag: `actions/checkout@v7` and
`oven-sh/setup-bun@v2`. Pinning by commit SHA was recommended; the owner chose tags. The
consequence: a moved or compromised tag runs in the pipeline at once.

## How a pull request run works

- A `pull_request` run builds the merge commit of the pull request with its base branch and
  reports the result on the head commit of the pull request.
- A pull request with a merge conflict starts no run. Resolve the conflict first.
- Delivery pushes a record-only commit after the pull request is marked ready. This commit
  starts a new run. The owner waits for that run before merging. The conclusions in the
  delivery log are those of the delivered head commit, not of the record-only commit.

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
with these settings:

- Required status check `ci`, bound to GitHub Actions (`app_id` 15368, which GitHub set because
  the command omits it). The check name `ci` is the name of the job `ci`.
- Branches must be up to date before merging.
- Force pushes to `main` and deletion of `main` are blocked.
- The protection binds administrators (`enforce_admins`).
- `audit` is not required.

These settings are not set: no required pull request reviews, no push restrictions, no linear
history, no required conversation resolution, no required signatures.

A direct push to `main` is rejected unless the job `ci` already passed on that exact commit. `ci` runs only for pull requests and for pushes to `main`, so in practice every change needs a pull request. The protection binds administrators too.

Because branches must be up to date, a pull request whose `main` has moved cannot be merged until the owner updates the branch and the new `ci` run is green.

The command ran unchanged on 2026-11-28 against this repository, when it was still named
`pulk-new`. GitHub accepted it and the readback matched. Run it again to restore the protection:

```text
gh api -X PUT repos/lorenzh/pulk/branches/main/protection --input - <<'JSON'
{"required_status_checks":{"strict":true,"checks":[{"context":"ci"}]},"enforce_admins":true,"required_pull_request_reviews":null,"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}
JSON
```

Check the result with `gh api repos/lorenzh/pulk/branches/main/protection`.

Only the human merges. An agent never merges.

Tracking: issue #14 (closed 2026-11-28) tracked the protection; it carried the command and the trigger condition. `Closes #6` closed the issue of the CI change; the protection half was tracked in #14.
