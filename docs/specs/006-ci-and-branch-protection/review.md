# Branch review: 006-ci-and-branch-protection

## Cycle 1

### Review: 006-ci-and-branch-protection, correctness against the approved spec

Reviewed commit: 687fc8acb3915b702de8bc7e6069b0b0ac16b3f8 (006-ci-and-branch-protection, 2026-11-28)
Base (merge-base): 9c79e772efa03d9ae738056c3d82b7322c1aedf2
CI run belongs to: 687fc8acb3915b702de8bc7e6069b0b0ac16b3f8 SAME

### One Minute

**approve with suggestions.** Behaviours B1 to B6 and amendments K1 and K2 are delivered. Both workflows are green on the head commit, and the control run shows a red `check` step with green `typecheck` and `test`. No finding has a proof. The `schedule` trigger and the merge-conflict behaviour cannot be observed before the merge.

- Findings: 0 needs fix · 0 should fix · 0 can fix
- CI: GitHub Actions, runs 46128114335 (`CI`) and 46128114343 (`Audit`), both `success`
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 7, 8, 13 to 20, sections 4, 6, 8), `docs/security.md`, `lefthook.yml`, `package.json`, `.github/ISSUE_TEMPLATE/planned_work.yml`, spec, plan, baseline, task review notes of tasks 01 to 04
- Security: the workflows touch the pipeline supply chain, which `docs/security.md` does not list as a boundary. Checked against spec B1 and security rule 11: no secret, no token other than the default read-only one, no step prints the environment.
- Criteria: 7 of 7 rows `[OK]`; the `schedule` trigger of B2 and the merge-conflict sentence of B1 are under Not checked
- Reviewed by: Opus 5.5 (self-reported), correctness; cross-family rule NOT MET
- Not checked: scheduled `Audit` run, PR run on a merge conflict, `pr.md` line with #14 (delivery step)

### CI result

Source: GitHub Actions · `gh run list --repo lorenzh/pulk --commit 687fc8acb3915b702de8bc7e6069b0b0ac16b3f8 --json databaseId,name,status,conclusion,headSha` -> run 46128114335 `CI` completed `success`, run 46128114343 `Audit` completed `success`, both `headSha` 687fc8acb3915b702de8bc7e6069b0b0ac16b3f8, event `pull_request` · commit 687fc8acb3915b702de8bc7e6069b0b0ac16b3f8 SAME · `success`

`gh pr checks 12 --repo lorenzh/pulk` -> `audit pass 8s`, `ci pass 8s`. `gh pr view 12` -> `headRefOid` 687fc8acb3915b702de8bc7e6069b0b0ac16b3f8.

| Job                                                                                 | Result                                                                                                                                                                | Duration  |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `ci` (run 46128114335)                                                              | [OK] steps `check`=success, `typecheck`=success (log: "Skipped: git tracks no .ts or .tsx file, so there is nothing to typecheck."), `test`=success                   | 8 s       |
| `audit` (run 46128114343)                                                           | [OK] step `Run bun audit`=success                                                                                                                                     | 8 s       |
| Control `ci` (run 46127379671)                                                      | [OK] as B3 requires: run `failure`, `headBranch` `ci-proof`, `headSha` 31ca2d69e8677029c7fb5ca8b09e8ba950f66e5b; `check`=failure, `typecheck`=success, `test`=success | 9 s       |
| Local `bun run check`                                                               | [OK] exit 0, "Checked 45 files in 167ms. No fixes applied."                                                                                                           | under 1 s |
| Local `bunx lefthook run pre-push --force`                                          | [OK] exit 0, "typecheck (skip) by condition", test passes with no test file                                                                                           | under 1 s |
| Local `bun audit`                                                                   | [OK] exit 0, "No vulnerabilities found (checked 48 packages)"                                                                                                         | under 1 s |
| Local `Bun.YAML.parse` of both workflows                                            | [OK] exit 0; `CI`: triggers `pull_request`, `push`; job `ci`; `Audit`: triggers `pull_request`, `schedule` cron `17 4 * * *`; job `audit`; both `{"contents":"read"}` | under 1 s |
| Local link check, 16 changed Markdown files (fenced blocks and code spans stripped) | [OK] relative links 24, missing 0                                                                                                                                     | under 1 s |
| Local `bun run typecheck`                                                           | [SKIPPED] known-red by constitution section 4: exit 2, TS18003                                                                                                        | under 5 s |
| Local `bun test`                                                                    | [SKIPPED] known-red by constitution section 4: exit 1, "0 test files matching"                                                                                        | under 1 s |

Control log, `gh run view 46127379671 --repo lorenzh/pulk --log-failed` (excerpt):

```text
ci	check	Run bun run check
ci	check	$ biome check .
ci	check	ci-proof.json:1:13 parse
ci	check	  × Expected an array, an object, or a literal but instead found the end of the file.
ci	check	  > 1 │ { "broken":·
ci	check	Checked 45 files in 52ms. No fixes applied.
ci	check	Found 2 errors.
ci	check	  × Some errors were emitted while running checks.
```

Reports: the local results agree with `baseline.md`. CI covers `check`, `typecheck`, `test` and `audit` on the head commit; locally only the hook run, the YAML parse and the link check add coverage. No new alert.

### Acceptance criteria

| #     | Criterion (verbatim)                                                         | Status | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----- | ---------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1    | "### B1 · Workflow `CI` (`.github/workflows/ci.yml`)"                        | [OK]   | Run 46128114335 on the head commit: job `ci`, steps in order checkout, setup-bun, install, `check`, `typecheck`, `test`. YAML parse: `name: CI`, triggers `pull_request` and `push` to `main`, `permissions: contents: read`, `timeout-minutes: 10`, `bun-version: 1.4.5`, `if: ${{ !cancelled() }}` on the three steps, concurrency `cancel-in-progress: ${{ github.event_name == 'pull_request' }}`. Typecheck condition `git ls-files '*.ts' '*.tsx'` equals `lefthook.yml:75`. Control run: `typecheck` and `test` ran after the red `check`. `grep -rnE 'secrets\.\|GITHUB_TOKEN\|github\.token\|actions/cache\|upload-artifact\|workflow_dispatch\|env:\|printenv' .github/workflows/` -> exit 1. setup-bun log: "Using a cached version of Bun: 1.4.5", the accepted binary cache. |
| B2    | "### B2 · Workflow `Audit` (`.github/workflows/audit.yml`)"                  | [OK]   | Run 46128114343 on the head commit: job `audit`, step `Run bun audit`=success. YAML: `name: Audit`, triggers `pull_request` and `schedule` cron `17 4 * * *` (minute 17), `permissions: contents: read`, `timeout-minutes: 10`, same three setup steps. Scheduled run: see Not checked.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| B3    | "### B3 · Proof that the workflows work"                                     | [OK]   | Head runs above. Control run 46127379671 re-read with `gh run view --json jobs`: `check`=failure, `typecheck`=success, `test`=success, job `ci`=failure. `gh pr view 13` -> `state` CLOSED, `mergedAt` null, `isDraft` true, `headRefName` ci-proof, base `006-ci-and-branch-protection`. `gh api repos/lorenzh/pulk/branches/ci-proof` -> HTTP 404; `git ls-remote origin ci-proof` -> empty. Both YAML files parse; `bun run check` exit 0.                                                                                                                                                                                                                                                                                                                                             |
| B4    | "### B4 · Branch protection (described now, applied later)"                  | [OK]   | The command lines in the fenced blocks of `docs/ci.md`, spec B4 and the body of issue #14 compared with `diff` -> identical; the JSON body parses with `strict: true`, `checks: [{context: "ci"}]`. `docs/ci.md:122` carries "not executed: HTTP 403 on 2026-11-28"; lines 109 to 143 state the settings, the trigger condition, the check command, "Only the human merges", and #14. Issue #14 is OPEN with the trigger condition and "Related: #6". No document claims protection is active (`docs/ci.md:109` "The protection is not applied.").                                                                                                                                                                                                                                        |
| B5    | "### B5 · `docs/ci.md` and documentation updates (documentation task, last)" | [OK]   | `docs/ci.md` covers every item of B5; frontmatter with 4 tags, all present on `origin/main` docs, and 10 keywords. `docs/tech-stack.md`: row "GitHub Actions with `actions/checkout@v7` and `oven-sh/setup-bun@v2`", status `in use`; SonarQube note "After a server exists". `docs/README.md` index line for `ci.md`; `CLAUDE.md:42` bullet naming both workflows and linking `docs/ci.md`. Link check: 0 missing.                                                                                                                                                                                                                                                                                                                                                                       |
| B6    | "### B6 · Constitution amendments"                                           | [OK]   | `Bun` script comparing the spec quotes with `docs/CONSTITUTION.md` -> "K1 verbatim: true", "K2 verbatim: true", "old texts gone: true". PR-requirements Source cell ends "; proposal approved with change 006". "Publication verified" ends "readiness, and the conclusion of each CI job;". Section 8 rows K1 and K2 dated 2026-11-28, approver Lorenz Hilpert. Padding-normalised diff: no other row changes in substance. Rule 17 and 18 text and section 6 "The agent never merges." unchanged.                                                                                                                                                                                                                                                                                       |
| K1–K2 | "K1 · Section 4." and "K2 · Section 6."                                      | [OK]   | Truth at head: K1 matches the two YAML files (triggers, job ids, step names). K2 matches `docs/ci.md` ("only the owner merges, and only on green"; red `audit` named in the delivery report) and run 46128114335 is green before the PR is marked ready (`gh pr view 12` state OPEN). No contradicting statement in `docs/ci.md`, `docs/tech-stack.md`, `docs/README.md` or `CLAUDE.md`; `grep -rniE 'there is no ci\|hosted check\|After CI'` outside `docs/specs/` -> no hit.                                                                                                                                                                                                                                                                                                           |

### Checked

- settings: small-diff=50/3 (default) · ci-local-minutes=15 (default) · comparable-places=3 (default) · reviewer-router=ask (default)
- `git rev-parse HEAD` -> 687fc8acb3915b702de8bc7e6069b0b0ac16b3f8; `git merge-base HEAD origin/main` -> 9c79e772efa03d9ae738056c3d82b7322c1aedf2
- `git diff --stat origin/main...HEAD` -> 16 files, 1281 insertions, 44 deletions; `git diff --name-only origin/main...HEAD | grep -E '\.(ts|tsx|json|js|css)$|package.json|bun.lock'` -> exit 1, no code, dependency or lockfile change
- Carry note `persist-credentials: true` (task 01): the checkout log shows `persist-credentials: true`; the persisted token is the default one with `permissions: contents: read`, which B1 allows; no step reads or prints it (grep above, exit 1); `docs/ci.md:25` says the same -> no violation of spec B1 or `docs/security.md` rule 11
- Carry note cron time zone (task 04): B2 asks for daily with a minute other than 0; `docs/ci.md:23` states the cron without a zone and makes no false claim -> nothing
- Carry note `### CI` section in `docs/tech-stack.md` (task 04): one row with status `in use` and both actions, in its own area section like every other area -> nothing beyond B5 in substance
- Carry note `runs-on` of `audit` (task 01): `ubuntu-latest`, as `docs/ci.md:28` states; B2 names no runner -> nothing
- Carry note setup-bun cache: CI log "no-cache: false", "Using a cached version of Bun: 1.4.5+a7733435c"; no `actions/cache`, no dependency cache step -> matches the accepted binary cache of B1
- Issue #14 headings against `.github/ISSUE_TEMPLATE/planned_work.yml`: all required fields present; optional "Out of scope" omitted, as in issues #10 and #11 -> nothing
- Constitution text, padding-normalised diff -> only K1, K2 and the two section 8 rows differ
- `/tmp` scratch files and the link-check script removed after use
- 6 suspicions without proof discarded

### Not checked

- Scheduled `Audit` run: the `schedule` trigger runs only from the default branch; it is observable after the merge. YAML read: cron `17 4 * * *`.
- `pull_request` run on a PR with a merge conflict (B1 last bullet): GitHub behaviour, not configurable in the file; no conflicting PR was created.
- `pr.md` line with the follow-up issue #14: execution decision E2 moves it to delivery; `grep -n '#14' docs/specs/006-ci-and-branch-protection/pr.md` -> no hit at this head.

### Models and effort

| Role                                                     | Model (runtime-verified)                                                                 | Effort  | Family    |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------- | --------- |
| Correctness reviewer (head gates, criteria, this report) | requested `opus`, effective Opus 5.5 (self-reported; the surface returns no model field) | unknown | Anthropic |
| Comprehension reviewer                                   | separate, appended by the main session                                                   | —       | —         |

Cross-family rule: NOT MET. All authors and reviewers of change 006 are Anthropic models.
Round 1 · Base 9c79e772efa03d9ae738056c3d82b7322c1aedf2

Routes of the blocking findings (constitution rule 17): none, no blocking finding.

### VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none
Next: Merge allowed. 0 can-fix findings may become follow-up issues.

approve with suggestions

### Comprehension review (cycle 1, appended by the main session)

**Reviewer:** requested `sonnet`, effective Sonnet 5.5 (self-reported), cold context; saw only the product diff and the acceptance criteria.
**Verdict:** unclear — twelve findings, none a correctness defect.

| #   | Finding                                                                   | Disposition                                                                           |
| --- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 1   | Issue numbers #6 and #14 and workflow terms unexplained in `docs/ci.md`   | follow-up: issue #11 (comment)                                                        |
| 2   | `Status: current` with a protection section that is not applied           | follow-up: issue #11; the section says in its own text that protection is not applied |
| 3   | `repos/lorenzh/pulk` hard-coded in the command                            | no change: the command is for this repository and the spec fixes its body             |
| 4   | Check name of `audit` falls back to the job id; not stated                | follow-up: issue #11                                                                  |
| 5   | Local-run table without step names                                        | follow-up: issue #11                                                                  |
| 6   | Constitution section 4 paragraph is one long line                         | follow-up: issue #11; the text is the approved K1 wording                             |
| 7   | Constitution and `docs/ci.md` read as obligation and option               | follow-up: issue #11                                                                  |
| 8   | K1/K2 prefix after A1 to A12                                              | follow-up: issue #11                                                                  |
| 9   | `TS18003` not explained                                                   | follow-up: issue #11                                                                  |
| 10  | `if: ${{ !cancelled() }}` has no comment                                  | follow-up: issue #11; a change to a verified workflow file is not made for wording    |
| 11  | Content that the criteria do not ask for (cache, schedule default branch) | no change: both statements are supported by the spec (B1, B3)                         |
| 12  | Blank line after the opening `---` of frontmatter                         | no change: Biome inserts it and `docs.mjs` reads it                                   |

### Routing of cycle 1

The correctness review has no finding, so nothing is routed into a task. The comprehension leftovers are tracked in issue #11. The branch review ends after cycle 1 of 3.
