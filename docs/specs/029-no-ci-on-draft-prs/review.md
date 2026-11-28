# Branch review — 029-no-ci-on-draft-prs

## Cycle 1

### Review: Do not run CI on draft pull requests

Reviewed commit: e79ebf68878ef13dde5af5b8e78dbc4e9999fa03 (029-no-ci-on-draft-prs, 2026-11-28)
Base (merge-base): 621ddb43ee48267acdf2529628c5ac937a652620
CI run belongs to: e79ebf68878ef13dde5af5b8e78dbc4e9999fa03 SAME (hosted runs skipped as a draft; local gates on the same commit)

Settings: small-diff=50/3 (default), ci-local-minutes=15 (default), comparable-places=3 (default), reviewer-router=ask (default). The branch diff outside `docs/specs/` is 5 files, 41 insertions and 21 deletions; one reviewer checked it in sequence.

#### One Minute

**approve with suggestions.** Both workflows skip their job on a draft pull request and run when it is marked ready. The documents describe exactly that and the new delivery order.

- Findings: 0 needs fix · 0 should fix · 0 can fix
- CI: local gates on the reviewed commit (the hosted runs of a draft are skipped by design, rule 17 and the execution agreement); hosted draft runs 46195815162 (CI) and 46195815114 (Audit), `skipped`
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (sections 3 to 8), `docs/ci.md`, `biome.json`, `lefthook.yml`, the contract `task.md`
- Security: no trust boundary touched; `permissions: contents: read` unchanged in both workflows
- Criteria: 8 of 10 proven locally; 4 and 10 are delivery criteria, see Outcome in `task.md`
- Reviewed by: Opus 5.5 (one-task verifier)
- Not checked: the hosted `success` after "ready" (delivery), the `push` and `schedule` events (fire only on `main` and by cron)

#### CI result

Source: local gates on the reviewed commit, plus the hosted draft runs · commit e79ebf68878ef13dde5af5b8e78dbc4e9999fa03 · green locally, hosted `skipped`

| Job                                         | Result                     | Duration |
| ------------------------------------------- | -------------------------- | -------- |
| `bun run check`                             | [OK] exit 0                | < 1 s    |
| `bunx lefthook run pre-push --force`        | [OK] exit 0                | < 1 s    |
| `bun audit`                                 | [OK] exit 0                | < 1 s    |
| `bun run typecheck` by hand                 | known-red exit 2 (TS18003) | < 1 s    |
| `bun test` by hand                          | known-red exit 1 (0 files) | < 1 s    |
| hosted `CI` run 46195815162, job `ci`       | [SKIPPED] draft            | 0 s      |
| hosted `Audit` run 46195815114, job `audit` | [SKIPPED] draft            | 0 s      |

Reports: no test files exist yet; `bun audit` finds no vulnerability in 48 packages. The two known-red commands are the baseline of the contract and are not run by the hook or the workflow in this form.

#### Acceptance criteria

| #   | Criterion (verbatim, shortened to its claim)                                                          | Status                | Evidence                                                                                                                                                                |
| --- | ----------------------------------------------------------------------------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `ci.yml`: only the `types` line and the job condition of P1 are added; parses; no `workflow_dispatch` | [OK]                  | `git diff origin/main HEAD` shows two added lines; Bun script with `Bun.YAML.parse`: types list equal, condition equal, rest identical after removing both, no dispatch |
| 2   | `audit.yml`: the same; `schedule` and every step unchanged                                            | [OK]                  | Same script, same result                                                                                                                                                |
| 3   | The condition is evaluated correctly for the three events                                             | [OK]                  | Script: draft false, not draft true, `push` true, `schedule` true; table in `task.md`; `push` and `schedule` are proven by the table only, as the criterion says        |
| 4   | Hosted proof on this pull request: skipped as a draft, `success` after ready                          | delivery, see Outcome | Draft part: runs 46195815162 and 46195815114 `skipped`, `gh pr checks 33` shows `skipping`                                                                              |
| 5   | `docs/ci.md` states P3; frontmatter; findable                                                         | [OK]                  | Every P3 statement present, nothing beyond it; `query -t quality-gates` and `query -k ci` return the file                                                               |
| 6   | Constitution: exactly the P2 sentences, the K7 row; `CLAUDE.md` sentence                              | [OK]                  | `git diff -w --word-diff origin/main HEAD -- docs/CONSTITUTION.md`: four rewritten places, the Source suffix, the K7 row, one Biome separator re-alignment              |
| 7   | No document outside `docs/specs/` says CI runs on every pull request or green before ready            | [OK]                  | The grep finds line 120 (the new rule) and line 237 (history row K2) only                                                                                               |
| 8   | `bun run fix` unchanged, `check`, `pre-push`, links                                                   | [OK]                  | Tree clean after `bun run fix`; exits 0, 0; links resolve                                                                                                               |
| 9   | Only the five files changed outside the spec folder                                                   | [OK]                  | `git diff --name-status origin/main -- . ':!docs/specs/029-no-ci-on-draft-prs'` lists the five `M` files                                                                |
| 10  | After ready: `ci` `success`, MERGEABLE, CLEAN, empty review decision                                  | delivery, see Outcome | Measured by the delivery step before the record-only push                                                                                                               |

#### Checked

- Correctness of the condition: `github.event.pull_request.draft` is true only on a draft `pull_request` event; for `push` and `schedule` the first operand is true, so the second is not needed -> the jobs on `main` and the daily audit run as before.
- Trigger list: without `ready_for_review` in `types`, marking a draft ready would start no run; the list holds it -> the ready event starts both workflows (research 2).
- Merge safety: a skipped draft run counts as success for the required check, but a draft cannot be merged (research 5), and after "ready" the new run is queued and blocks the merge (research 6) -> no path to `main` through a skipped result.
- Concurrency sentence of `docs/ci.md`: the group is set at workflow level with `cancel-in-progress` true for `pull_request`, so a new draft run enters the group before its job condition is evaluated -> the sentence is true; `audit.yml` has no group and the sentence names only `CI`.
- Merge commit `e79ebf6` (E1): the changed lines of the five files against `origin/main` equal those of the task commit against `6138629` (hash per file) -> the merge adds nothing; K6 then K7 in section 8.
- Consistency of the five files: the constitution (section 4, PR mode, PR requirements, Delivery preparation, K7), `docs/ci.md` and `CLAUDE.md` state the same order (draft skipped, ready starts the runs, `ci` green before merge, red `ci` back to draft). The rows "Publication verified" and rule 17 still fit: the conclusion of each CI job is recorded after "ready".
- Other sentences outside `docs/specs/` that could be false now: grep for "pull request", "draft", "ready" and "ci" over the files of `main` -> only the changed lines and unrelated design-system state words ("ready" as a bot state).
- Comprehension: the diff alone shows two lines per workflow and sentences that quote P2 to P4; each criterion maps to a visible line.
- 0 suspicions without proof discarded

#### Not checked

- Hosted `success` after "ready" and the merge state: delivery criteria 4 and 10, recorded in `task.md` `## Outcome` and the Delivery row.
- `push` to `main` and the daily `schedule`: they fire only after the merge.
- Whether E1 (the agent merged `main` into the draft branch) agrees with the execution agreement sentence "if `main` moved the owner updates the branch and the agent does not": the sentence and E1's reading of it conflict; the Spec approver decides. The merge content is proven neutral above.

#### Models and effort

| Role                                            | Model (runtime-verified)                             | Effort    | Family    |
| ----------------------------------------------- | ---------------------------------------------------- | --------- | --------- |
| Main reviewer, one-task verifier, report writer | requested `opus`, effective Opus 5.5 (self-reported) | inherited | Anthropic |

Cross-family rule: NOT MET (the implementer, Sonnet 5.5, and the reviewer are both Anthropic models)
Round 1 · Base 621ddb43ee48267acdf2529628c5ac937a652620

#### VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none. The verdict is not `approve` because three items under Not checked could not be run or decided here.
Next: Merge allowed. 0 can-fix findings may become follow-up issues.

approve with suggestions
