# Task 01: Do not run CI on draft pull requests

**Origin:** minor-lane request (issue #29, https://github.com/lorenzh/pulk/issues/29)
**Path:** normal (minor lane, not fast) — two workflows, three documents, and the delivery order changes. Lane triage (constitution section 5): no public or shared contract, auth, data, migration, concurrency or money is touched; the change moves when two existing jobs run and does not weaken a gate (the required check `ci` is still required and runs before every merge), so rule 14 needs no ADR
**Status:** open
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by changes 004, 006, 017, 019 and 003 (`6138629`)
**Complexity:** low — one trigger list and one job condition in each of two files and four sentences; the main session rates it, because the minor lane has no plan
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row of the role table, low)
**Routes:** cold spec challenge and one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. Implement: native Agent tool / Anthropic / Sonnet 5.5 (`sonnet`) / inherited effort. Main session (author, preparation): Sonnet 5.5.
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable (unavailable until 2026-12-01 because of its usage limit); Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 task attempts, 3 branch cycles, 3 publication attempts per checkpoint. Terminal failure: the PR stays a draft marked incomplete; local branch and failure report if publication is impossible.

## Goal

No job that does work runs while a pull request is a draft; the runs start when the pull request is marked ready; the constitution, `docs/ci.md` and `CLAUDE.md` describe the new order, in which a pull request is marked ready first and its run is awaited afterwards.

## Current state at `6138629`

- `.github/workflows/ci.yml` and `.github/workflows/audit.yml` run on `pull_request` without a filter, so every push to a draft pull request starts a run of `ci` and of `audit`. `ci.yml` also runs on `push` to `main`; `audit.yml` also runs daily.
- The constitution (section 4 paragraph, section 6 row "PR requirements" with amendments K2 to K4) says: "The job `ci` of the head commit is green before the PR is marked ready". Every verifier of earlier changes waited for the runs of a draft pull request before marking it ready. `docs/ci.md` lists the triggers (lines 22 and 23) and the pull-request notes (lines 88 to 94). The review method of rule 17 quotes the CI result of the reviewed head.
- Another session works on issue #26 in parallel (branch `ccr-9773bbea-czu6mt`, draft pull request #27, folder `docs/specs/026-design-system-docs/`, constitution amendment K6). Both changes edit the constitution; the later one updates its branch and keeps both rows. The amendment of this change is K7.

## Research (2026-11-28, on throwaway branches of this repository with modified copies of both workflows; all branches deleted, throwaway pull requests #30 and #31 closed or merged into a deleted throwaway branch)

The modification: `on.pull_request.types: [opened, synchronize, reopened, ready_for_review]` and, on the job, `if: ${{ github.event_name != 'pull_request' || !github.event.pull_request.draft }}`.

| #   | Step                                                                                                                           | Observed                                                                                                                                                                                                                                                                                                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | A draft pull request is opened                                                                                                 | The workflow runs conclude `skipped`; `gh pr checks` shows `ci` and `audit` as "skipping"; `mergeStateStatus` is CLEAN. A job skipped by its own condition counts as success for a required check                                                                                                        |
| 2   | The pull request is marked ready                                                                                               | A new run of both workflows starts at once (event `pull_request`, action `ready_for_review`) and concludes `success` on the same head commit                                                                                                                                                             |
| 3   | The pull request is converted back to draft and a commit is pushed                                                             | The new runs conclude `skipped` on the new head commit                                                                                                                                                                                                                                                   |
| 4   | A manually dispatched run (a `workflow_dispatch` trigger added to the throwaway `ci.yml`, `gh workflow run CI --ref <branch>`) | It concludes `success` on the head commit of the draft branch; the pull request's check list still shows the skipped `ci` of the pull request event, not the dispatched run                                                                                                                              |
| 5   | `gh pr merge` on a draft pull request, also with `--admin`, against a throwaway base branch with the same protection as `main` | Refused both times: "Pull Request is still a draft (mergePullRequest)". A draft cannot be merged, administrators included; no setting is needed                                                                                                                                                          |
| 6   | The pull request of step 5 is marked ready and merged at once, attempted every two seconds                                     | First second: the state reads CLEAN, but the merge is refused: "Required status check "ci" is queued". Then BLOCKED while the run is in progress; the merge succeeded only after both runs had concluded `success`. No window in which the skipped result of the draft lets a merge through was observed |

Not tested: a ready pull request that receives a new push (the usual `synchronize` run), the effect on pull request #27, an attempt to merge into `main` itself (not tried, because a success would change the public history).

## In one minute

- Heute starten `ci` und `audit` bei jedem Push auf einen Draft-PR. Künftig überspringen beide Workflows die Jobs, solange der PR ein Draft ist, und laufen sofort los, wenn du ihn auf „ready" setzt. Beides ist getestet, ebenso für `audit`.
- Die Frage, ob man Drafts am Mergen hindern kann: Das ist in GitHub schon so, auch für Administratoren (`--admin` hilft nicht): „Pull Request is still a draft". Das ist getestet, es braucht keine Einstellung und wird in `docs/ci.md` festgehalten.
- Kein Schlupfloch: Direkt nach „ready" ist der Pflicht-Check `ci` „queued", und der Merge wird abgelehnt, bis der Lauf grün ist. Ein übersprungener Draft-Lauf zählt zwar als Erfolg, reicht aber nicht aus. Ein kurzes „CLEAN" nach „ready" in `mergeStateStatus` ist nicht verlässlich; maßgeblich ist der Lauf.
- Der Ablauf ändert sich: Bisher stand in der Constitution „`ci` ist grün, bevor der PR auf ready gesetzt wird". Künftig setzt der Verifizierer den PR zuerst auf ready, wartet auf den Lauf und hält das Ergebnis fest; ist `ci` rot, geht der PR zurück auf Draft. Das Review läuft bis dahin mit den lokalen Gates. Neue Constitution-Ergänzung K7 (K6 gehört der Design-System-Änderung).
- Weitere Dateien: `docs/ci.md` (Trigger-Tabelle, Abschnitt zu Drafts und zur Reihenfolge) und ein Satz in `CLAUDE.md`.
- Beweis an diesem PR selbst: Nach dem Push läuft der Draft-PR mit den neuen Workflows und die Läufe sind „skipped"; nach „ready" laufen beide und werden grün. Kein Wegwerf-PR nötig.
- Unverändert: `push` auf `main`, der tägliche Audit, Berechtigungen, alle Schritte der Jobs, der Branch-Schutz.
- Bitte prüfen: die neue Reihenfolge (ready, dann CI abwarten, rot heißt zurück auf Draft) und dass auch `audit` Drafts überspringt.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question              | Answer                                                                                                                                             | Source                                                                                                                                                      | Acceptance impact |
| --- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| 1   | Order of delivery     | Mark ready first, then wait for the run and record it; a red `ci` sends the pull request back to draft; the review uses the local gates until then | user answer 2026-11-28 (option "Erst ready, dann CI abwarten")                                                                                              | criteria 4, 5     |
| 2   | Which workflows       | Both, `CI` and `Audit`                                                                                                                             | author proposal P1, confirmed by Spec approval (the issue and the request name drafts and "CI"; `audit` is not a required check and runs on the same event) | criteria 1, 2     |
| 3   | Can a draft be merged | No; GitHub refuses it, administrators included. Nothing is configured; `docs/ci.md` records it                                                     | research 5; user question 2026-11-28                                                                                                                        | criterion 4       |
| 4   | Manual trigger        | None is added (`workflow_dispatch` stays absent)                                                                                                   | user answer 2026-11-28 (the dispatch option was not chosen)                                                                                                 | criteria 1, 2     |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | In both workflows `pull_request:` gets `types: [opened, synchronize, reopened, ready_for_review]`, and the job (`ci` and `audit`) gets `if: ${{ github.event_name != 'pull_request'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |     | !github.event.pull_request.draft }}`directly below its`name:` or id line; nothing else in either file changes |
| P2  | K7, constitution section 4: "on every pull request and every push to `main`" becomes "on every pull request that is not a draft and every push to `main`", and "the workflow `Audit` runs the job `audit` on every pull request and daily" becomes "the workflow `Audit` runs the job `audit` on every pull request that is not a draft and daily". Section 6, row "PR requirements": the sentence "The job `ci` of the head commit is green before the PR is marked ready; a red `audit` job is named in the delivery report and does not block." becomes "CI does not run while a PR is a draft: the PR is marked ready first, and the job `ci` of the head commit is green before the PR is merged; a red `ci` sends the PR back to draft; a red `audit` job is named in the delivery report and does not block."; the Source cell of that row appends `; proposal approved with change 029`; section 8 gets one row (K7) dated 2026-11-28 with the approver Lorenz Hilpert; earlier rows stay |
| P3  | `docs/ci.md`: the triggers table says "every pull request that is not a draft (events opened, synchronize, reopened, ready_for_review); every push to `main`" and "… daily"; the section "How a pull request run works" gains, and a new section "Draft pull requests" states: the jobs are skipped while the pull request is a draft and show as skipped, which counts as success for the required check; a draft cannot be merged, not even with administrator rights (observed 2026-11-28); marking the pull request ready starts both workflows at once; while the run is queued or running the merge is refused, and `mergeStateStatus` may read CLEAN for a moment after marking ready, so the run is what counts; the order of delivery (review with local gates, mark ready, wait, record; a red `ci` sends the pull request back to draft); a new push to a ready pull request runs as before; no manual trigger exists                                                                  |
| P4  | `CLAUDE.md`: the GitHub Actions bullet gains the sentence "Draft pull requests are not tested: marking a pull request ready starts the runs, so a result exists only after that."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| P5  | The hosted proof is made on the pull request of this change itself, not on throwaway pull requests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

**Open questions:** None.

**Execution agreement:** **Inherited policy:** `docs/CONSTITUTION.md` at `6138629`, sections 3 to 7; all rules of section 3 apply, notably: rule 12 (documentation is the final criterion), rule 14 (no ADR: no gate is lowered or disabled), rule 17 (the review follows `lorenzh:reviewing-changes`; the report is saved as `review.md` and `## Outcome` summarises it; while the pull request is a draft the CI step of the skill falls back to the local gates, and the hosted result is quoted after "ready"), rule 18 (`docs/ci.md` keeps its frontmatter), rule 19 (configuration and documentation: executable observations replace tests), rule 20 (no listed boundary). Surface: native Agent tool, confirmed in changes 001 to 003 (models `sonnet`, `opus`; fresh context per worker; shared worktree; effective model self-reported). Limitation: all workers are Anthropic models, so there is no cross-provider review; author, challenger, implementer and verifier are separate contexts. Unexpected decisions: anything that changes another trigger, job, step or permission, the branch protection, or constitution text other than the sentences of P2 is product behaviour: ask the Spec approver and wait; wording of `docs/ci.md` is technical. Required human gate: Spec approval by Lorenz Hilpert; no Plan. Publication: draft PR to `main` before the Spec gate with `Closes #29`; the Spec gate publication has no CI result (the pull request is a draft). The one-task verifier delivers in this order: verify the criteria locally, commit and push the task commit (the draft runs are skipped, which is the first hosted observation), review with the local gates, write the final `pr.md`, push, mark the pull request ready, wait for both runs, record them, and if the job `ci` is red convert the pull request back to draft, report and stop; a red `audit` is named and does not block; then the record-only commit (its push starts a normal run that the owner waits for). `main` is protected: a pull request with a green `ci` and an up-to-date branch is required, no approval; if `main` moved the owner updates the branch and the agent does not; the agent never merges. If the pull request is not mergeable because of this change, the main session restores the previous workflows by a pull request after the owner's decision. Limits: 3 attempts, 3 branch cycles, 3 publication attempts; terminal failure as in the header.
**New policy answers and permanence:** K7 (proposal P2) is permanent constitution text once approved.
**Cold spec verdict:** pending
**Focused spec recheck:** unused
**Gate state:** pending publication
**Presented version:** recorded in `log.md`
**Publication evidence:** recorded in `log.md`
**Approved by:** pending

## Execution decisions

None.

# Context packet

## Rules in force

| Source             | Rule, verbatim                                                                                                                                                                                                                                                                                 |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.1  | Code comments, commit messages, branches, PR title, body and comments use English.                                                                                                                                                                                                             |
| Constitution §3.3  | Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.                                                                                                                                                                                                                          |
| Constitution §3.5  | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files.                                                                                           |
| Constitution §3.7  | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                                                                         |
| Constitution §3.18 | Project documents are found and written with the `managing-docs` skill where it is installed. Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10). |
| Contract           | Anything beyond the lines and sentences named in this contract is not yours to decide: stop and report it. Never write a local machine path or a company name, nor a fragment of one, into any file, command pattern or record.                                                                |

## Files to read

| Path                                                      | Why                     |
| --------------------------------------------------------- | ----------------------- |
| `.github/workflows/ci.yml`, `.github/workflows/audit.yml` | The triggers and jobs   |
| `docs/ci.md`, `CLAUDE.md`, `docs/CONSTITUTION.md`         | The sentences to change |

## Files this task may change

- `.github/workflows/ci.yml`
- `.github/workflows/audit.yml`
- `docs/ci.md`
- `CLAUDE.md`
- `docs/CONSTITUTION.md`

**Out of bounds:** every other file, every other trigger, job, step or permission.
**Workspace:** the repository root of the worktree on branch `029-no-ci-on-draft-prs`. Do not commit; leave edits in the working tree.

## Acceptance criteria

- [ ] 1. `.github/workflows/ci.yml`: only the `types` line and the job condition of P1 are added (`git diff` shows exactly those lines); the file parses as YAML (`Bun.YAML.parse`); `on.pull_request.types` equals `["opened","synchronize","reopened","ready_for_review"]`; `on.push`, `permissions`, `concurrency`, the job id and name, `timeout-minutes` and every step are unchanged; there is no `workflow_dispatch`
- [ ] 2. `.github/workflows/audit.yml`: the same for its `pull_request` trigger and the job `audit`; `schedule` and every step unchanged; no `workflow_dispatch`
- [ ] 3. The condition is evaluated correctly: the verifier checks the expression for the three events with a small table in the record (`pull_request` draft → job skipped; `pull_request` not draft → runs; `push` and `schedule` → runs, because `github.event.pull_request` is absent and the first operand is true) and shows that the real runs below agree
- [ ] 4. Hosted proof on the pull request of this change (verifier, P5): after the push of the task commit, with the pull request still a draft, the runs of that head commit for `CI` and `Audit` conclude `skipped` (`gh run list --repo lorenzh/pulk --commit <head> --json name,event,conclusion`) and `gh pr checks <n>` shows `skipping`; after the pull request is marked ready, new runs for the same head commit start and conclude `success` (event `pull_request`), the job `ci` lists the steps `check`, `typecheck`, `test` as `success` (`gh run view <id> --json jobs`); the verifier tries `gh pr merge <n> --merge` once on the draft before "ready" and records the refusal ("Pull Request is still a draft"); no merge is attempted after "ready". If a runner problem delays a run, retry once, else report not-checkable
- [ ] 5. `docs/ci.md` states P3 (triggers table, the notes on pull request runs, the new section "Draft pull requests" with every statement of P3); frontmatter unchanged except that `description` may mention drafts; `Status: current` kept; one tag and one keyword each still return the file with the `managing-docs` script (`query -t`, `query -k`, `--limit 1000`)
- [ ] 6. `docs/CONSTITUTION.md`: exactly the sentences of P2 change (section 4 twice, the row "PR requirements"), the Source cell of that row appends `; proposal approved with change 029`, section 8 gains one K7 row dated 2026-11-28 with approver Lorenz Hilpert and a short Change and Reason text that states only what K7 does; every hunk of `git diff -w --word-diff $(git merge-base HEAD origin/main) -- docs/CONSTITUTION.md` maps to these or to Biome table re-alignment; frontmatter unchanged. `CLAUDE.md`: the sentence of P4 is added to the GitHub Actions bullet and nothing else changes
- [ ] 7. Documentation (constitution rule 12; the final criterion): no document outside `docs/specs/` still says that CI runs on every pull request or that `ci` is green before the pull request is marked ready: `git grep -n -i -E "every pull request( and|;|\\.|,| and every)|before the PR is marked ready|green before" -- . ':!docs/specs'` finds only sentences that now say "that is not a draft" or the new rule; the pattern results and a judgment per hit are recorded
- [ ] 8. `bun run fix` leaves `git diff` unchanged, `bun run check` exits 0, `bunx lefthook run pre-push --force` exits 0, and every relative link of the changed Markdown files resolves
- [ ] 9. Outside `docs/specs/029-no-ci-on-draft-prs/` only these five files changed: after `git add -A` (or on the committed head) `git diff --cached --name-status $(git merge-base HEAD origin/main) -- . ':!docs/specs/029-no-ci-on-draft-prs'` lists exactly `M .github/workflows/audit.yml`, `M .github/workflows/ci.yml`, `M CLAUDE.md`, `M docs/CONSTITUTION.md` and `M docs/ci.md`, and `git status --porcelain --untracked-files=all -- . ':!docs/specs/029-no-ci-on-draft-prs'` shows no other file
- [ ] 10. After "ready", the job `ci` of the head commit is `success` and `gh pr view <n> --json mergeStateStatus,mergeable,reviewDecision` shows MERGEABLE, CLEAN and an empty review decision once the runs have concluded (not earlier: the field can read CLEAN for a moment after "ready"); recorded in `## Outcome`; a red `audit` job is named in the delivery report and does not block

## Baseline commands for this surface

**Captured at:** `6138629` — Merge pull request #23

| Command                                 | Can this task break it?               | Baseline result                                                            |
| --------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------- |
| `bun run check`                         | yes — Biome formats YAML and Markdown | exit 0                                                                     |
| `bunx lefthook run pre-push --force`    | no — no hook change                   | exit 0                                                                     |
| `bun audit`                             | no — no dependency change; head gate  | exit 0                                                                     |
| `bun run typecheck`, `bun test` by hand | no                                    | known-red: TS18003, 0 test files                                           |
| runs on a draft pull request            | yes                                   | run on every push (observed on the draft pull requests of earlier changes) |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

The verifier writes both verdicts after independent reports exist, appends the log row, commits the five files, this task file, `log.md`, `review.md` and `pr.md`, and delivers (one-task lane) in the order of the execution agreement.

- **Message:** `029-no-ci-on-draft-prs task 01: Do not run CI on draft pull requests`

## Verify log

| Attempt | Criteria met | Baseline held | Notes |
| ------- | ------------ | ------------- | ----- |

**Verifier:** pending
**Verdict:** pending

## Task review

Pending.

## Outcome

Pending.
