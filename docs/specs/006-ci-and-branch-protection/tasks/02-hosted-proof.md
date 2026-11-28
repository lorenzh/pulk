# Task 02: Hosted proof of the workflows

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by change 004 (9c79e77)
**Complexity:** medium — the only task with outward side effects (a branch and a pull request on GitHub) and a mandatory cleanup
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** quick (Sonnet 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort; models as named in the tiers
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Terminal failure: the PR stays a draft marked incomplete.

## Goal

The workflows of task 01 ran on GitHub and behaved as B3 states, with the observations recorded.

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

#### B3 · Proof that the workflows work

- The PR of this change shows the checks `ci` and `audit` as successful for its head commit (`gh pr checks <pr>`; `gh run list --commit <head> --json name,conclusion` lists the workflows `CI` and `Audit`), and the job `ci` lists the steps `check`, `typecheck` and `test` as `success` (`gh run view <id> --json jobs`). A failing `audit` is accepted when the delivery report names it (decision 4).
- Control: a throwaway branch `ci-proof` from the PR head with one file that Biome rejects and that is not a `.ts` or `.tsx` file (a `.json` file with a syntax error) is pushed and a draft PR from it to the change branch is opened. The run of that PR concludes with the step `check` and the job `ci` as `failure` while the steps `typecheck` and `test` are `success`. Then the PR is closed without merging and the branch is deleted (`git push origin --delete ci-proof`). The observation is recorded in the task file. No `workflow_dispatch` trigger is added.
- The `schedule` trigger runs only from the default branch and is not observable before the merge; it is verified by reading the YAML.
- Both workflow files parse as YAML and `bun run check` exits 0.

#### B1 · Workflow `CI` (`.github/workflows/ci.yml`)

- `name: CI`. Triggers: `pull_request` and `push` to `main`. Top-level `permissions: contents: read`. A `concurrency` group per workflow and ref that cancels in-progress runs for pull requests only, never for `main`.
- One job with the id and name `ci` on `ubuntu-latest` with `timeout-minutes: 10`. Its steps, in this order: `actions/checkout@v7`; `oven-sh/setup-bun@v2` with `bun-version: 1.4.5`; `bun install --frozen-lockfile`; then three named steps `check`, `typecheck` and `test`.
  - `check` runs `bun run check`.
  - `typecheck` runs `bun run typecheck` only when `git ls-files '*.ts' '*.tsx'` is not empty (the condition of the `pre-push` hook); otherwise the step succeeds and prints why it skipped.
  - `test` runs `bun test --pass-with-no-tests`.
  - The steps `check`, `typecheck` and `test` carry `if: ${{ !cancelled() }}`, so each runs when an earlier one failed. The job fails when any of them fails.
- No job uses a secret, a token other than the default read-only one, a dependency cache, an artifact or a third-party action beyond the two named. The Bun binary cache that `oven-sh/setup-bun@v2` keeps by default for a pinned version is accepted. No step prints environment variables.
- A `pull_request` run builds the merge commit of the PR with its base branch and reports on the head commit; it does not start while the PR has a merge conflict.

## Files to read

| Path                                                        | Why                                   |
| ----------------------------------------------------------- | ------------------------------------- |
| `CLAUDE.md`, `docs/CONSTITUTION.md`                         | Known project facts and binding rules |
| `package.json`, `lefthook.yml`, `biome.json`, `bunfig.toml` | What the gates run                    |

## Files this task may change

- `docs/specs/006-ci-and-branch-protection/tasks/02-hosted-proof.md (the observation record)`

**Out of bounds:** every other file.
**Workspace:** `<worktree>`, branch `006-ci-and-branch-protection`. Do not commit; leave edits in the working tree (task 02: see its criteria).

## Acceptance criteria

- [x] 1. Precondition: the main session has pushed the commit of task 01 to `origin/006-ci-and-branch-protection` (`git ls-remote origin 006-ci-and-branch-protection | cut -f1` equals `git rev-parse HEAD`). If not, stop and report; do not push the change branch yourself. Do not push to the change branch while a run you want to quote is still running (a newer push cancels it)
- [x] 2. Observe the runs of the head commit: `gh run list --repo lorenzh/pulk --commit <head> --json databaseId,name,status,conclusion` (an empty list right after the push means not finished, retry); then run `gh run watch <id> --repo lorenzh/pulk --exit-status` for each run as a background command (`run_in_background`), limit 15 minutes. `gh pr checks 12 --repo lorenzh/pulk` shows `ci` successful and `audit` successful, or `audit` failed with the reason quoted (decision 4 accepts it if the delivery report names it); `gh run view <id> --repo lorenzh/pulk --json jobs` shows the job `ci` with the steps `check`, `typecheck`, `test` as `success`. Record the run ids, the commands and their outputs. If a run is delayed, queued or the runner download fails, retry once; if it still does not finish, report not-checkable (this does not consume an attempt)
- [x] 3. Control, using execution decision E1 (no local commit, so the `pre-commit` hook is not involved and the working tree does not switch branch): `SHA=$(git rev-parse HEAD)`; `gh api -X POST repos/lorenzh/pulk/git/refs -f ref=refs/heads/ci-proof -f sha=$SHA`; `gh api -X PUT repos/lorenzh/pulk/contents/ci-proof.json -f message='Add a broken JSON file for the CI proof' -f content="$(printf '{ "broken": ' | base64 -w0)" -f branch=ci-proof`; `gh pr create --repo lorenzh/pulk --draft --base 006-ci-and-branch-protection --head ci-proof --title 'CI proof (throwaway)' --body 'Throwaway pull request for change 006. Closed without merging.'`. Wait for its runs as above (`gh run list --repo lorenzh/pulk --branch ci-proof --json databaseId,name,status,conclusion,headSha`). Record that the step `check` and the job `ci` concluded `failure` while `typecheck` and `test` concluded `success` (`gh run view <id> --json jobs`; `gh pr checks` exits non-zero here, which is expected). If the step conclusions differ, record them exactly and report the criterion as not met
- [x] 4. Cleanup, always, also after a failure: `gh pr close <n> --repo lorenzh/pulk --delete-branch` (or close and `git push origin --delete ci-proof`). Show `git ls-remote origin ci-proof` empty, `gh pr list --repo lorenzh/pulk --head ci-proof --state open` empty, and `git status --short -uall` clean apart from this task file
- [x] 5. The record in this task file holds the run ids, the control PR number, and the commands with outputs, so that the verifier can re-read them with `gh run view`, `gh pr view <n> --json state,mergedAt` and `git ls-remote origin ci-proof` without repeating the control
- [x] 6. The `schedule` trigger is read in `.github/workflows/audit.yml` and recorded as not observable before the merge
- [x] 7. If the worker cannot run `git push`, `gh api` writes or `gh pr create` because the permission layer refuses them, it stops and reports; the main session then performs the control and records the limitation
- [x] 8. Only the observation record in this task file changes; the working tree has no other change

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
- **Message:** `006-ci-and-branch-protection task 02: Hosted proof of the workflows`

## Observation record

Recorded on 2026-11-28 by the implementer (Opus 5.5). Head commit of PR #12: `97f23dde98f765a701ab7b9323acd77e27764ebd`.

| Item                     | Value                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Head commit, run `CI`    | `46127271728` (success)                                                                   |
| Head commit, run `Audit` | `46127271715` (success)                                                                   |
| Control PR               | #13 (draft, `ci-proof` into `006-ci-and-branch-protection`), closed without merging       |
| Control commit           | `31ca2d69e8677029c7fb5ca8b09e8ba950f66e5b` (adds `ci-proof.json`, content `{ "broken": `) |
| Control, run `CI`        | `46127379671` (failure, as expected)                                                      |
| Control, run `Audit`     | `46127379718` (success)                                                                   |

### Criterion 1: precondition

```text
$ git rev-parse HEAD
97f23dde98f765a701ab7b9323acd77e27764ebd
$ git ls-remote origin 006-ci-and-branch-protection | cut -f1
97f23dde98f765a701ab7b9323acd77e27764ebd
```

### Criterion 2: runs of the head commit

```text
$ gh run list --repo lorenzh/pulk --commit 97f23dde98f765a701ab7b9323acd77e27764ebd --json databaseId,name,status,conclusion
[{"conclusion":"success","databaseId":46127271715,"name":"Audit","status":"completed"},{"conclusion":"success","databaseId":46127271728,"name":"CI","status":"completed"}]

$ gh pr checks 12 --repo lorenzh/pulk        (exit 0)
audit	pass	11s	https://github.com/lorenzh/pulk/actions/runs/46127271715/job/140924547010
ci	pass	9s	https://github.com/lorenzh/pulk/actions/runs/46127271728/job/140924547064

$ gh run watch 46127271728 --repo lorenzh/pulk --exit-status    (exit 0, run already completed)
$ gh run watch 46127271715 --repo lorenzh/pulk --exit-status    (exit 0, run already completed)

$ gh run view 46127271728 --repo lorenzh/pulk --json jobs --jq '.jobs[] | {name, conclusion, steps: [.steps[] | {name, conclusion}]}'
{"conclusion":"success","name":"ci","steps":[{"conclusion":"success","name":"Set up job"},{"conclusion":"success","name":"Run actions/checkout@v7"},{"conclusion":"success","name":"Run oven-sh/setup-bun@v2"},{"conclusion":"success","name":"Run bun install --frozen-lockfile"},{"conclusion":"success","name":"check"},{"conclusion":"success","name":"typecheck"},{"conclusion":"success","name":"test"},{"conclusion":"success","name":"Post Run oven-sh/setup-bun@v2"},{"conclusion":"success","name":"Post Run actions/checkout@v7"},{"conclusion":"success","name":"Complete job"}]}

$ gh run view 46127271715 --repo lorenzh/pulk --json jobs --jq '...same filter...'
{"conclusion":"success","name":"audit","steps":[{"conclusion":"success","name":"Set up job"},{"conclusion":"success","name":"Run actions/checkout@v7"},{"conclusion":"success","name":"Run oven-sh/setup-bun@v2"},{"conclusion":"success","name":"Run bun install --frozen-lockfile"},{"conclusion":"success","name":"Run bun audit"},{"conclusion":"success","name":"Post Run oven-sh/setup-bun@v2"},{"conclusion":"success","name":"Post Run actions/checkout@v7"},{"conclusion":"success","name":"Complete job"}]}
```

Result: `ci` and `audit` successful; the steps `check`, `typecheck` and `test` are `success`.

### Criterion 3: control (execution decision E1)

```text
$ SHA=$(git rev-parse HEAD)
$ gh api -X POST repos/lorenzh/pulk/git/refs -f ref=refs/heads/ci-proof -f sha=$SHA --jq '{ref, sha: .object.sha}'
{"ref":"refs/heads/ci-proof","sha":"97f23dde98f765a701ab7b9323acd77e27764ebd"}

$ gh api -X PUT repos/lorenzh/pulk/contents/ci-proof.json -f message='Add a broken JSON file for the CI proof' -f content="$(printf '{ "broken": ' | base64 -w0)" -f branch=ci-proof --jq '{path: .content.path, commit: .commit.sha}'
{"commit":"31ca2d69e8677029c7fb5ca8b09e8ba950f66e5b","path":"ci-proof.json"}

$ gh pr create --repo lorenzh/pulk --draft --base 006-ci-and-branch-protection --head ci-proof --title 'CI proof (throwaway)' --body 'Throwaway pull request for change 006. Closed without merging.'
https://github.com/lorenzh/pulk/pull/13

$ gh run list --repo lorenzh/pulk --branch ci-proof --json databaseId,name,status,conclusion,headSha
[{"conclusion":"success","databaseId":46127379718,"headSha":"31ca2d69e8677029c7fb5ca8b09e8ba950f66e5b","name":"Audit","status":"completed"},{"conclusion":"failure","databaseId":46127379671,"headSha":"31ca2d69e8677029c7fb5ca8b09e8ba950f66e5b","name":"CI","status":"completed"}]

$ gh run watch 46127379671 --repo lorenzh/pulk --exit-status    (exit 1, expected)

$ gh run view 46127379671 --repo lorenzh/pulk --json jobs --jq '...same filter...'
{"conclusion":"failure","name":"ci","steps":[{"conclusion":"success","name":"Set up job"},{"conclusion":"success","name":"Run actions/checkout@v7"},{"conclusion":"success","name":"Run oven-sh/setup-bun@v2"},{"conclusion":"success","name":"Run bun install --frozen-lockfile"},{"conclusion":"failure","name":"check"},{"conclusion":"success","name":"typecheck"},{"conclusion":"success","name":"test"},{"conclusion":"skipped","name":"Post Run oven-sh/setup-bun@v2"},{"conclusion":"success","name":"Post Run actions/checkout@v7"},{"conclusion":"success","name":"Complete job"}]}

$ gh pr checks 13 --repo lorenzh/pulk        (exit 1, expected)
ci	fail	9s	https://github.com/lorenzh/pulk/actions/runs/46127379671/job/140924872087
audit	pass	11s	https://github.com/lorenzh/pulk/actions/runs/46127379718/job/140924871839

$ gh run view 46127379671 --repo lorenzh/pulk --log-failed | grep -i -m5 'ci-proof.json'
ci	check	2026-11-28T08:46:45.7506776Z ci-proof.json:1:13 parse ━━━…
ci	check	2026-11-28T08:46:45.7536848Z ci-proof.json format ━━━…
```

Result: the step `check` and the job `ci` concluded `failure`; the steps `typecheck` and `test` concluded `success`. Biome rejected `ci-proof.json` with a parse error. The post step of `oven-sh/setup-bun@v2` was `skipped` after the failure; it is not one of the three named steps.

### Criterion 4: cleanup

```text
$ gh pr close 13 --repo lorenzh/pulk --delete-branch
✓ Closed pull request lorenzh/pulk#13 (CI proof (throwaway))
✓ Deleted branch ci-proof

$ git ls-remote origin ci-proof
(empty)
$ gh pr list --repo lorenzh/pulk --head ci-proof --state open
(empty)
$ git status --short -uall
(empty before this record was written; afterwards only this task file)
$ gh pr view 13 --repo lorenzh/pulk --json state,mergedAt
{"mergedAt":null,"state":"CLOSED"}
```

### Criterion 6: schedule trigger

`.github/workflows/audit.yml`, lines 3 to 6:

```yaml
on:
  pull_request:
  schedule:
    - cron: "17 4 * * *"
```

A `schedule` trigger runs only from the default branch. It is not observable before the merge; it is verified by reading the YAML.

### Criterion 7: permission layer

No refusal. `gh api` writes, `gh pr create` and `gh pr close --delete-branch` ran. No `git push` was needed (E1).

## Verify log

| Attempt | Criteria met | Baseline held | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------- | ------------ | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 1–8 of 8     | yes           | Re-read read-only: CI run 46127271728 and Audit run 46127271715 succeeded on head 97f23dd (steps check, typecheck, test all success); control CI run 46127379671 on 31ca2d6 had check failure, typecheck success, test success, job ci failure; `gh pr checks 12` exits 0; PR 13 CLOSED, mergedAt null, draft, base 006-ci-and-branch-protection; `ci-proof` absent on origin, no open PR from it; remote branch head equals local HEAD; `bun run check` exit 0 |

**Verifier:** requested `sonnet`, effective Sonnet 5.5 (self-reported)
**Verdict:** met

## Task review

| Question                         | Answer | Evidence                                                                                                                                                          |
| -------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rules obeyed                     | yes    | English text; only `gh api` writes (E1), no `git push`, no hook skip; Markdown passes `bun run check`                                                             |
| Stayed inside the surface        | yes    | `git status --short -uall` shows only this task file; the control branch and PR are cleaned up                                                                    |
| Finished                         | yes    | Criteria 1–8 ticked; run ids, PR number, commands and outputs recorded; the schedule trigger is recorded as not observable and matches `audit.yml` (`17 4 * * *`) |
| Legible without author reasoning | yes    | Every recorded id re-reads with `gh run view`, `gh pr view` and `git ls-remote` and matches the record                                                            |

**Verdict:** clean.

Notes for the branch review:

- The record shows the post step of `oven-sh/setup-bun@v2` as `skipped` in the control run; it is not one of the three named steps.
- The `schedule` trigger stays unverified until the merge to the default branch.
- `audit` passed on the head commit, so no failing audit needs naming in the delivery report.
