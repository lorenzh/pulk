# Task 01: Require pull requests for main

**Origin:** minor-lane request (issue #19, https://github.com/lorenzh/pulk/issues/19)
**Path:** normal (minor lane, not fast) — a repository setting changes and three documents are rewritten
**Status:** open
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by changes 004, 006, 007 and 017 (`e5cbf88`)
**Complexity:** medium — it changes the protection of the default branch (a shared contract of the repository); the main session rates it, because the minor lane has no plan
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row of the role table, medium)
**Routes:** cold spec challenge: native Agent tool / Anthropic / Fable 5.2 (`fable`) / inherited effort (deep tier, medium rating). Implement and one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. Main session (author, preparation): Sonnet 5.5.
**Fallbacks and limits:** Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 task attempts, 3 branch cycles, 3 publication attempts per checkpoint. Terminal failure: the PR stays a draft marked incomplete; local branch and failure report if publication is impossible.

## Goal

`main` accepts a change only through a pull request, with `ci` mandatory for everyone, no required approval from anyone and no exemption for any account; the three documents say exactly that.

## Current state at `e5cbf88`

- The protection of `main` reads back (`gh api repos/lorenzh/pulk/branches/main/protection`, 2026-11-28): required check `ci` with `app_id` 15368, `strict` true, `enforce_admins` true, force pushes false, deletions false, `required_linear_history` false, `required_conversation_resolution` false, `required_signatures` false, `block_creations` false, `lock_branch` false, `allow_fork_syncing` false; the keys `required_pull_request_reviews` and `restrictions` are absent. `gh api repos/lorenzh/pulk/rulesets` returns `[]`.
- Change 017 documented that a commit with a green `ci` can still be pushed directly, and that "in practice every change goes through a pull request".
- The repository belongs to a user account; the session's token is the owner's, with admin rights. There is no second account.
- Research on 2026-11-28 on a throwaway branch `protection-test` (all artifacts deleted again; the throwaway pull request #20 was merged into that branch and stays in the history of the repository as a merged pull request):
  1. Classic protection with `required_pull_request_reviews: {required_approving_review_count: 0}`, `enforce_admins: true` and the required check `ci`: accepted; a direct commit by the admin owner through the contents API was rejected with "Changes must be made through a pull request. Required status check "ci" is expected."
  2. Classic protection with `bypass_pull_request_allowances` for the owner: rejected by GitHub, "Only organization repositories can have users and team restrictions".
  3. A ruleset with the rule `pull_request` (0 approvals) and no bypass actor: a direct push of a commit with a green `ci` by the admin owner was declined, "Changes must be made through a pull request".
  4. The same ruleset with a bypass actor for the admin role: a direct push of a commit with a green `ci` was accepted; a direct commit without a green `ci` was rejected by the classic protection.
  5. The token of the experiments is the token that agents use, so an exemption for the owner would also be an exemption for agents.
     Not tested: a ruleset on `main` itself, the merge button with 0 approvals, other roles, a machine user, a GitHub App.
- Statements that this change makes out of date: in `docs/ci.md`, the section "Branch protection of `main`" (settings list, "These settings are not set", "A direct push to `main` is rejected unless the job `ci` already passed on that exact commit ... in practice every change needs a pull request", the command and its history, the tracking paragraph); in `docs/CONSTITUTION.md` section 6, row "PR requirements", the sentence added by K3; in `CLAUDE.md` the sentence at the GitHub Actions bullet. `docs/README.md` and `docs/tech-stack.md` are correct as they are; the section 8 rows are history.

## In one minute

- Bisher kann ein Commit mit grünem `ci` direkt auf `main` gepusht werden. Künftig geht jede Änderung nur noch über einen Pull Request, auch deine und die jedes Agenten.
- Du hast entschieden: PR für alle, keine Ausnahme für dich. `ci` bleibt Pflicht für alle, Administratoren eingeschlossen. Niemand muss reviewen: Es sind 0 Genehmigungen nötig, also blockiert dich kein Review und du mergst deine eigenen PRs.
- Technik (getestet auf einem Wegwerf-Branch): Die klassische Branch-Protection bekommt `required_pull_request_reviews` mit `required_approving_review_count: 0`. Ein Ruleset ist nicht nötig, eine Ausnahmeliste gibt es auf einem persönlichen Repo ohnehin nicht.
- Diese Änderung wendet die Einstellung auf `main` an, mit dem Befehl aus `docs/ci.md` (vollständiger Text, weil der Befehl den ganzen Schutz ersetzt). Vorher wird der heutige Stand festgehalten, nachher zurückgelesen: Nur der PR-Teil darf sich ändern. Zurücksetzen geht mit dem alten Befehl.
- Dokumente: `docs/ci.md` beschreibt den neuen Zustand (neuer Befehl, die Geschichte des Befehls, die Grenze unten); die Constitution bekommt Ergänzung K4 in Abschnitt 6 (Satz „nur über einen Pull Request mit grünem `ci`") plus eine Zeile in Abschnitt 8; `CLAUDE.md` bekommt denselben Satz.
- Grenze, die dokumentiert wird: Der Schutz regelt nicht, wer mergt. Jeder mit Schreibrecht kann einen PR mit grünem `ci` mergen. „Der Agent mergt nie" bleibt eine Regel der Constitution, keine Einstellung.
- Nachweis: Der PR dieser Änderung muss nach dem Anwenden der Einstellung mergebar bleiben (`mergeStateStatus` CLEAN). Ein Direkt-Push auf `main` wird nicht versucht, weil ein Erfolg die öffentliche Historie ändern würde; der Test auf dem Wegwerf-Branch gilt als Beleg.
- Unverändert: Workflows, Code, andere Dokumente, die früheren Zeilen in Abschnitt 8.
- Bitte prüfen: dass der Befehl den bestehenden Schutz ersetzt (alle anderen Einstellungen stehen im Befehl), und der K4-Satz.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                           | Answer                                                                          | Source                                                       | Acceptance impact |
| --- | ---------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------ | ----------------- |
| 1   | Which variant                      | Classic protection with a pull request rule; no ruleset, no bypass              | user answer 2026-11-28 (option "PR für alle, auch für dich") | criteria 1, 6     |
| 2   | Reviews                            | None required; `required_approving_review_count` 0                              | user message 2026-11-28 ("keiner meinen code reviewed")      | criterion 1       |
| 3   | `ci`                               | Required for everyone, administrators and owner included, as today              | user message 2026-11-28 ("CI ist Pflicht für alle")          | criterion 1       |
| 4   | Exemption for the owner            | None. An exemption would also apply to agents that run with the owner's token   | user answer 2026-11-28; research 5                           | criteria 1, 6     |
| 5   | Is the setting part of this change | Yes: it is applied by this change, and the documents describe the applied state | issue #19                                                    | criteria 1, 5     |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | The setting is applied with exactly this command and body (the body is the one of `docs/ci.md` at `e5cbf88` plus the key `required_pull_request_reviews`): `gh api -X PUT repos/lorenzh/pulk/branches/main/protection --input -` with the body `{"required_status_checks":{"strict":true,"checks":[{"context":"ci"}]},"enforce_admins":true,"required_pull_request_reviews":{"required_approving_review_count":0},"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}`                                                                                                                                                                                                              |
| P2  | K4, the new sentence of the "PR requirements" row: "Branch protection on `main` is applied (`docs/ci.md`) and binds administrators: a change reaches `main` only through a pull request whose head commit has passed the job `ci` and is up to date with `main`; no approval is required." It replaces the sentence added by K3; the Source cell appends `; proposal approved with change 019`; section 8 gets one row (K4) dated 2026-11-28 with the approver Lorenz Hilpert; the K3 row stays                                                                                                                                                                                                         |
| P3  | `CLAUDE.md`: the sentence after "See docs/ci.md." becomes "`main` is protected: a change reaches `main` only through a pull request whose head commit has passed the job `ci` and is up to date with `main`; no approval is required; force pushes and deletion of `main` are rejected."                                                                                                                                                                                                                                                                                                                                                                                                                |
| P4  | `docs/ci.md` states: pull requests are required for every change and `required_approving_review_count` is 0; a direct push is rejected for everyone, administrators and owner included; the owner merges their own pull requests without an approval; the protection does not decide who merges, and that an agent never merges is a rule of the constitution, not a setting; the first application of the protection on 2026-11-28 had no pull request rule and change 019 added it the same day; the command replaces the whole protection, so it carries every setting; before running it the readback is saved, and after it the readback is compared; the tracking paragraph names #19 next to #14 |
| P5  | The previous state can be restored by running the command of `docs/ci.md` at `e5cbf88` (the body with `required_pull_request_reviews` null); that body is recorded in the task record                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| P6  | No test of a direct push to `main` is made, because a success would change the public history; the experiment 1 on the throwaway branch with the same body is the evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

**Open questions:** None.

**Execution agreement:** **Inherited policy:** `docs/CONSTITUTION.md` at `e5cbf88`, sections 3 to 7; all rules of section 3 apply, notably: rule 12 (documentation is the final criterion), rule 14 (no ADR: no choice of `docs/tech-stack.md` and no fixed rule of `docs/security.md` changes), rule 17 (the review follows `lorenzh:reviewing-changes`; the report is saved as `review.md` in the change folder and `## Outcome` summarises it), rule 18 (`docs/ci.md` keeps its frontmatter), rule 19 (documentation and settings only: executable observations replace tests), rule 20 (no listed boundary of `docs/security.md` changes: the protection of the default branch is not one of them; this change tightens it). Surface: native Agent tool, confirmed in changes 001 to 017 (models `sonnet`, `opus`, `fable`; fresh context per worker; shared worktree; effective model self-reported by the worker). Limitation: all workers are Anthropic models, so there is no cross-provider review; author, challenger, implementer and verifier are separate contexts. The setting is applied by the implementer with the command of P1 after the Spec approval, with the readback before and after saved in the task record (the contract's approval authorizes this one command); if the permission layer refuses a worker, the main session applies it and records the limitation. If the readback after the command differs from the baseline in anything but the pull request part, the implementer restores the baseline with the command of P5 and reports. Unexpected decisions: anything that changes another protection setting, adds a ruleset, a bypass or an exemption, changes a workflow, or changes constitution text other than the K4 sentence is product behaviour: ask the Spec approver and wait; wording of `docs/ci.md` is technical. Required human gate: Spec approval by Lorenz Hilpert; no Plan. Publication: draft PR to `main` before the Spec gate with `Closes #19`; the one-task verifier delivers and marks the same PR ready after the job `ci` of the head commit is green; a red `audit` job is named in the delivery report and does not block; the PR merges only with a green `ci` and an up-to-date branch; if `main` moved the owner updates the branch and waits for the new run, and the agent does not update it after "ready"; the agent never merges. Limits: 3 attempts, 3 branch cycles, 3 publication attempts; terminal failure as in the header.
**New policy answers and permanence:** K4 (proposal P2) is permanent constitution text once approved.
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
| Contract           | Anything beyond the setting, the sentences and the files named in this contract is not yours to decide: stop and report it. Never write a local machine path or a company name into a file.                                                                                                    |

## Files to read

| Path                   | Why                                                     |
| ---------------------- | ------------------------------------------------------- |
| `docs/ci.md`           | The section "Branch protection of `main`"               |
| `docs/CONSTITUTION.md` | Section 6 row "PR requirements" and the section 8 table |
| `CLAUDE.md`            | The GitHub Actions bullet in "Formatting and hooks"     |

## Files this task may change

- `docs/ci.md`
- `docs/CONSTITUTION.md`
- `CLAUDE.md`
- the repository setting named in P1 (one `gh api -X PUT` on the protection of `main`; nothing else)

**Out of bounds:** every other file, the workflows, every other repository setting, rulesets.
**Workspace:** the repository root of the worktree on branch `019-require-pull-requests`. Do not commit; leave edits in the working tree.

## Acceptance criteria

- [ ] 1. The setting is applied and nothing else changed: the task record holds the readback before (`gh api repos/lorenzh/pulk/branches/main/protection`) and after; the after readback shows `required_pull_request_reviews` with `required_approving_review_count` 0, `dismiss_stale_reviews` false, `require_code_owner_reviews` false, `require_last_push_approval` false, `bypass_pull_request_allowances` absent; every other field equals the readback before (check `ci` with `app_id` 15368, `strict` true, `enforce_admins` true, force pushes false, deletions false, linear history false, conversation resolution false, signatures false, `restrictions` absent); `gh api repos/lorenzh/pulk/rulesets` returns `[]` (the verifier re-reads the live settings with the same command and compares)
- [ ] 2. `docs/ci.md` states the applied protection and every statement matches the live settings; it contains each statement of P4; the command body in the document equals the body of P1 character for character (extract both and `cmp`); the document no longer says that a direct push of a commit with a green `ci` is accepted or that "in practice every change needs a pull request"; frontmatter: only the `description` may change, tags and keywords stay, `Status: current` stays; one tag and one keyword each still return the file with the `managing-docs` script (`query -t`, `query -k`, `--limit 1000`)
- [ ] 3. `docs/CONSTITUTION.md`: exactly the sentence of the "PR requirements" row changes as P2 states, the Source cell of that row appends `; proposal approved with change 019`, section 8 gains one row for K4 dated 2026-11-28 with approver Lorenz Hilpert and a short Change and Reason text that states only what K4 does, the K3 row stays; every hunk of `git diff -w --word-diff $(git merge-base HEAD origin/main) -- docs/CONSTITUTION.md` maps to these or to Biome table re-alignment; frontmatter unchanged
- [ ] 4. `CLAUDE.md`: the sentence of P3 replaces the sentence of change 017 and nothing else changes
- [ ] 5. The pull request of this change stays mergeable after the setting is applied: `gh pr view <n> --json mergeStateStatus,mergeable,reviewDecision` shows `mergeable` MERGEABLE, `mergeStateStatus` CLEAN (or BEHIND only if `main` moved) and no required review, observed on the head commit with a green `ci`
- [ ] 6. No document and no setting contains an exemption or a bypass: `gh api repos/lorenzh/pulk/rulesets` is `[]`, the readback has no `bypass_pull_request_allowances`, and `git grep -n -i -E 'bypass|exempt|exemption' -- docs ':!docs/specs' CLAUDE.md` finds only sentences that say there is none
- [ ] 7. Documentation (constitution rule 12; the final criterion): `docs/README.md`, `docs/tech-stack.md`, `docs/security.md`, `docs/architecture.md`, `docs/code-conventions.md`, `SECURITY.md` and `.github/` contain no statement that says or implies that a direct push is possible or that a pull request is not required; the greps `git grep -n -i -E 'direct push|pushed directly|in practice every change|needs a pull request' -- . ':!docs/specs'` and `git grep -n -i protect -- . ':!docs/specs'` are repeated and their output is recorded
- [ ] 8. `bun run fix` leaves `git diff` unchanged, `bun run check` exits 0, and every relative link of the three files resolves (shell loop and output recorded)
- [ ] 9. Outside `docs/specs/019-require-pull-requests/` only these three files changed: after `git add -A` (or on the committed head) `git diff --cached --name-status $(git merge-base HEAD origin/main) -- . ':!docs/specs/019-require-pull-requests'` lists exactly `M docs/CONSTITUTION.md`, `M docs/ci.md` and `M CLAUDE.md`, and `git status --porcelain --untracked-files=all -- . ':!docs/specs/019-require-pull-requests'` shows no other file
- [ ] 10. After the push, the job `ci` of the head commit of the pull request is `success` (`gh pr checks <n>`, `gh run view <id> --json jobs`); observed by the verifier or by delivery, recorded in `## Outcome`; a red `audit` job is named in the delivery report and does not block

## Baseline commands for this surface

**Captured at:** `e5cbf88` — Merge pull request #18

| Command                                              | Can this task break it?                      | Baseline result                  |
| ---------------------------------------------------- | -------------------------------------------- | -------------------------------- |
| `gh api repos/lorenzh/pulk/branches/main/protection` | yes — the task changes it                    | the readback of "Current state"  |
| `gh api repos/lorenzh/pulk/rulesets`                 | yes                                          | `[]`                             |
| `bun run check`                                      | yes — Biome formats Markdown                 | exit 0                           |
| `bunx lefthook run pre-push --force`                 | no — no hook change; deferred to branch head | exit 0                           |
| `bun audit`                                          | no — no dependency change; head gate         | exit 0                           |
| `bun run typecheck`, `bun test` by hand              | no                                           | known-red: TS18003, 0 test files |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

The verifier writes both verdicts after independent reports exist, appends the log row, commits the three documents, this task file (with the observation record), `log.md`, `review.md` and `pr.md`, and delivers (one-task lane).

- **Message:** `019-require-pull-requests task 01: Require pull requests for main`

## Observation record

Filled by the implementer: the readback before, the command output, the readback after, the comparison.

## Verify log

| Attempt | Criteria met | Baseline held | Notes |
| ------- | ------------ | ------------- | ----- |

**Verifier:** pending
**Verdict:** pending

## Task review

Pending.

## Outcome

Pending.
