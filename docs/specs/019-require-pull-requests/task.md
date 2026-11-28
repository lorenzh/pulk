# Task 01: Require pull requests for main

**Origin:** minor-lane request (issue #19, https://github.com/lorenzh/pulk/issues/19)
**Path:** normal (minor lane, not fast) — a repository setting changes and three documents are rewritten. Lane triage (constitution section 5 forces the full lane for "public or shared contracts"): this change is kept on the minor lane because it is not code, a protocol, an API or data; it tightens a path that every change already takes (every change after the initial commit has been a pull request), and it is applied with one command, read back before and after, with a documented rollback. It differs from change 006, which introduced the workflows and the first protection. The Spec approver may demand the full lane; it would add a plan, an independent plan review and a separate branch review pass
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by changes 004, 006, 007 and 017 (`e5cbf88`)
**Complexity:** medium — it changes the protection of the default branch; the main session rates it, because the minor lane has no plan
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row of the role table, medium)
**Routes:** cold spec challenge: requested Fable 5.2 (`fable`, the deep tier of the medium rating); Fable 5.2 was unavailable (usage limit until 2026-12-01), so the agreed fallback applied: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort, a limitation recorded here and in `log.md`. Implement and one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. Main session (author, preparation): Sonnet 5.5.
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
- Du hast entschieden: PR für alle, keine Ausnahme für dich. `ci` bleibt Pflicht für alle, Administratoren eingeschlossen. Niemand muss reviewen: Es sind 0 Genehmigungen nötig, also blockiert dich kein Review und du mergst, laut GitHub, deine eigenen PRs.
- Technik (getestet auf einem Wegwerf-Branch): Die klassische Branch-Protection bekommt `required_pull_request_reviews` mit `required_approving_review_count: 0`. Ein Ruleset ist nicht nötig, eine Ausnahmeliste gibt es auf einem persönlichen Repo ohnehin nicht.
- Diese Änderung wendet die Einstellung auf `main` an, schon beim Umsetzen und vor dem Merge, mit dem Befehl aus der Spec (Punkt P1; vollständiger Text, weil der Befehl den ganzen Schutz ersetzt). Vorher wird der heutige Stand festgehalten, nachher zurückgelesen: Nur der PR-Teil darf sich ändern. Zurücksetzen geht mit dem alten Befehl. Scheitert die Änderung endgültig oder wird der PR ohne Merge geschlossen, setzt die Hauptsitzung den alten Zustand zurück, außer du entscheidest ausdrücklich, ihn zu behalten.
- Dokumente: `docs/ci.md` beschreibt den neuen Zustand (neuer Befehl, die Geschichte des Befehls, die Grenze unten); die Constitution bekommt Ergänzung K4 in Abschnitt 6 (Satz „nur über einen Pull Request mit grünem `ci`") plus eine Zeile in Abschnitt 8; `CLAUDE.md` bekommt denselben Satz.
- Grenzen, die dokumentiert werden: Der Schutz regelt nicht, wer mergt: Jeder mit Schreibrecht kann einen PR mit grünem `ci` mergen. Und wer deinen Token hat, kann den Schutz selbst ändern, auch Agenten; keine Einstellung verhindert das. Eine Änderung darf den Schutz nur anfassen, wenn ihr freigegebener Vertrag ihn nennt (Constitution, Abschnitt 7: keine ungenannte Erweiterung des Umfangs). „Der Agent mergt nie" ist ebenfalls eine Regel der Constitution, keine Einstellung.
- Nachweis: Der PR dieser Änderung muss nach „ready" und mit grünem `ci` mergebar sein (`mergeable`, `mergeStateStatus` CLEAN, bei rotem, nicht verpflichtendem `audit` UNSTABLE, keine Review-Pflicht). Dass du deine eigenen PRs mit 0 Genehmigungen mergen kannst, steht in GitHubs Dokumentation, ist aber noch nicht getestet; der Merge dieses PRs ist der erste Beweis und wird als Kommentar am Issue #19 festgehalten. Ein Direkt-Push auf `main` wird nicht versucht, weil ein Erfolg die öffentliche Historie ändern würde; der Test auf dem Wegwerf-Branch gilt als Beleg.
- Unverändert: Workflows, Code, andere Dokumente, die früheren Zeilen in Abschnitt 8.
- Bitte prüfen: dass der Befehl den bestehenden Schutz ersetzt (alle anderen Einstellungen stehen im Befehl), der K4-Satz, und die Einordnung als „kleine Änderung" (Vollspur wäre möglich, siehe Kopf der Spec; sie würde einen Plan und eine getrennte Prüfung ergänzen).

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

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | The setting is applied with exactly this command and body (the body of the protection at `e5cbf88`, with `required_pull_request_reviews` changed from null to `{"required_approving_review_count":0}`): `gh api -X PUT repos/lorenzh/pulk/branches/main/protection --input -` with the body `{"required_status_checks":{"strict":true,"checks":[{"context":"ci"}]},"enforce_admins":true,"required_pull_request_reviews":{"required_approving_review_count":0},"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| P2  | K4, the new sentence of the "PR requirements" row: "Branch protection on `main` is applied (`docs/ci.md`) and binds administrators: a change reaches `main` only through a pull request whose head commit has passed the job `ci` and is up to date with `main`; no approval is required." It replaces the sentence added by K3; the Source cell appends `; proposal approved with change 019`; section 8 gets one row (K4) dated 2026-11-28 with the approver Lorenz Hilpert; the K3 row stays                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| P3  | `CLAUDE.md`: the sentence after "See docs/ci.md." becomes "`main` is protected: a change reaches `main` only through a pull request whose head commit has passed the job `ci` and is up to date with `main`; no approval is required; force pushes and deletion of `main` are rejected."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| P4  | `docs/ci.md` states: pull requests are required for every change and `required_approving_review_count` is 0; a direct push is rejected for everyone, administrators and owner included; the owner merges their own pull requests without an approval; the protection does not decide who merges, and that an agent never merges is a rule of the constitution, not a setting; the protection can be changed by the owner's token, which agents also use, no setting prevents that; a change may touch the protection only when its approved contract names it (constitution section 7: no unrelated scope expansion); the first application of the protection on 2026-11-28 had no pull request rule and change 019 added it the same day (the old body is not kept as a code block); the command replaces the whole protection, so it carries every setting; before running it the readback is saved, and after it the readback is compared; the tracking paragraph names #19 next to #14; the document keeps exactly one JSON body, the new one |
| P5  | The previous state can be restored by running the command of `docs/ci.md` at `e5cbf88` (the body with `required_pull_request_reviews` null); that body is recorded in the task record                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| P6  | No test of a direct push to `main` is made, because a success would change the public history; the experiment 1 on the throwaway branch with the same body is the evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

**Open questions:** None.

**Execution agreement:** **Inherited policy:** `docs/CONSTITUTION.md` at `e5cbf88`, sections 3 to 7; all rules of section 3 apply, notably: rule 12 (documentation is the final criterion), rule 14 (no ADR: no choice of `docs/tech-stack.md` and no fixed rule of `docs/security.md` changes), rule 17 (the review follows `lorenzh:reviewing-changes`; the report is saved as `review.md` in the change folder and `## Outcome` summarises it), rule 18 (`docs/ci.md` keeps its frontmatter), rule 19 (documentation and settings only: executable observations replace tests), rule 20 (no listed boundary of `docs/security.md` changes: the protection of the default branch is not one of them; this change tightens it). Surface: native Agent tool, confirmed in changes 001 to 017 (models `sonnet`, `opus`, `fable`; fresh context per worker; shared worktree; effective model self-reported by the worker). Limitation: all workers are Anthropic models, so there is no cross-provider review; author, challenger, implementer and verifier are separate contexts. The setting is applied by the implementer with the command of P1 after the Spec approval, with the readback before and after saved in the task record (the contract's approval authorizes this one command); if the permission layer refuses a worker, the main session applies it and records the limitation. If the readback after the command differs from the baseline in anything but the pull request part, the implementer restores the baseline with the command of P5 and reports. If the task ends in terminal failure, or the pull request is closed without a merge, the main session runs the command of P5, records the readback and reports, unless the Spec approver decides explicitly to keep the setting. If the verifier or delivery sees `reviewDecision` REVIEW_REQUIRED or a merge state blocked by a review, that is a trigger for the same restore, because the owner cannot approve their own pull request and no second account exists. After such a restore, delivery converts the pull request to a draft marked incomplete (the terminal-failure path) and asks the Spec approver. A later implementer attempt compares the live readback with the baseline of "Current state" and does not run the command again if the readback already shows the new state; its "before" record stays the original baseline. A change that is merged with wrong documents is an ordinary documentation bug and becomes a follow-up issue. After the owner has merged the pull request, the main session records on issue #19 that the owner merged without an approval (a comment, because `main` can only change through a pull request). Unexpected decisions: anything that changes another protection setting, adds a ruleset, a bypass or an exemption, changes a workflow, or changes constitution text other than the K4 sentence is product behaviour: ask the Spec approver and wait; wording of `docs/ci.md` is technical. Required human gate: Spec approval by Lorenz Hilpert; no Plan. Publication: draft PR to `main` before the Spec gate with `Closes #19`; the one-task verifier delivers and marks the same PR ready after the job `ci` of the head commit is green; a red `audit` job is named in the delivery report and does not block; the PR merges only with a green `ci` and an up-to-date branch; if `main` moved the owner updates the branch and waits for the new run, and the agent does not update it after "ready"; the agent never merges. Limits: 3 attempts, 3 branch cycles, 3 publication attempts; terminal failure as in the header.
**New policy answers and permanence:** K4 (proposal P2) is permanent constitution text once approved.
**Cold spec verdict:** not-ready at `aaef379` (requested Fable 5.2, unavailable because of its usage limit; effective Opus 5.5, native Agent tool, cold context; 3 blocking, 6 non-blocking findings; the setting body and the replace behaviour of the PUT were found correct). Resolutions:

| #   | Finding                                                                           | Resolution                                                                                                                                          |
| --- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Lane triage contradicted section 5 ("shared contract")                            | Triage written into the header with the reasons and the difference to change 006; the approver can demand the full lane; named under "Bitte prüfen" |
| 2   | Criterion 5 could not pass as written (draft, UNSTABLE, BLOCKED, review decision) | Criterion 5 now runs at delivery after "ready" with pass values; REVIEW_REQUIRED triggers the restore                                               |
| 3   | No rule for the live setting if the change does not land                          | Execution agreement: restore with the P5 command unless the approver decides otherwise                                                              |
| 4   | Criterion 6 grep matched rule 9                                                   | Named as the expected unrelated match                                                                                                               |
| 5   | Merge button not tested                                                           | Summary says so; the merge of this pull request is the first proof, recorded on issue #19                                                           |
| 6   | The token can change the protection                                               | P4 and `docs/ci.md` say so                                                                                                                          |
| 7   | P1 wording; criterion 2 ambiguity                                                 | P1 reworded; one JSON body in the document                                                                                                          |
| 8   | Criterion 7 had no pass condition                                                 | Pass condition and expected hits added                                                                                                              |
| 9   | Summary gaps                                                                      | Summary rewritten                                                                                                                                   |

**Focused spec recheck:** at `3613fff` (Opus 5.5, the same fallback): not-ready on one regression (the summary and P4 cited a constitution rule about agents changing the protection that does not exist); findings 1 to 9 otherwise resolved; the regression and four non-blocking gaps (the initial commit, the state after a restore, a second implementer attempt, two summary nits) were corrected afterwards. The one permitted recheck is used.
**Gate state:** approved
**Presented version:** `57a6761`
**Publication evidence:** draft https://github.com/lorenzh/pulk/pull/21, head `57a6761`, target `main`, draft; `gh pr view`; 0/3 failed attempts
**Approved by:** Lorenz Hilpert on 2026-11-28, version `57a6761`; the approval authorizes the one command of P1 and the restore command of P5.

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

- [x] 1. The setting is applied and nothing else changed: the task record holds the readback before (`gh api repos/lorenzh/pulk/branches/main/protection`) and after; the after readback shows `required_pull_request_reviews` with `required_approving_review_count` 0, `dismiss_stale_reviews` false, `require_code_owner_reviews` false, `require_last_push_approval` false, `bypass_pull_request_allowances` absent; every other field equals the readback before (check `ci` with `app_id` 15368, `strict` true, `enforce_admins` true, force pushes false, deletions false, linear history false, conversation resolution false, signatures false, `restrictions` absent); `gh api repos/lorenzh/pulk/rulesets` returns `[]` (the verifier re-reads the live settings with the same command and compares)
- [x] 2. `docs/ci.md` states the applied protection and every statement matches the live settings; it contains each statement of P4; the one JSON body in the document (the single code block with `gh api -X PUT`) equals the body of P1 character for character (extract both and `cmp`); the document no longer says that a direct push of a commit with a green `ci` is accepted or that "in practice every change needs a pull request"; frontmatter: only the `description` may change, tags and keywords stay, `Status: current` stays; one tag and one keyword each still return the file with the `managing-docs` script (`query -t`, `query -k`, `--limit 1000`)
- [x] 3. `docs/CONSTITUTION.md`: exactly the sentence of the "PR requirements" row changes as P2 states, the Source cell of that row appends `; proposal approved with change 019`, section 8 gains one row for K4 dated 2026-11-28 with approver Lorenz Hilpert and a short Change and Reason text that states only what K4 does, the K3 row stays; every hunk of `git diff -w --word-diff $(git merge-base HEAD origin/main) -- docs/CONSTITUTION.md` maps to these or to Biome table re-alignment; frontmatter unchanged
- [x] 4. `CLAUDE.md`: the sentence of P3 replaces the sentence of change 017 and nothing else changes
- [x] 5. The pull request of this change stays mergeable after the setting is applied. This is checked by delivery, after the PR is marked ready, on a head commit whose `ci` is green, and recorded in `## Outcome`: `gh pr view <n> --json isDraft,mergeable,mergeStateStatus,reviewDecision` shows `isDraft` false, `mergeable` MERGEABLE, `mergeStateStatus` CLEAN (UNSTABLE only if caused by the not required `audit`; BEHIND only if `main` moved) and `reviewDecision` empty or null, never REVIEW_REQUIRED; a REVIEW_REQUIRED or review-blocked state triggers the restore of the execution agreement
- [x] 6. No document and no setting contains an exemption or a bypass: `gh api repos/lorenzh/pulk/rulesets` is `[]`, the readback has no `bypass_pull_request_allowances`, and `git grep -n -i -E 'bypass|exempt|exemption' -- docs ':!docs/specs' CLAUDE.md` finds only sentences that say there is none, plus the expected unrelated match in rule 9 of the constitution ("documentation and configuration changes are exempt", meaning exempt from tests)
- [x] 7. Documentation (constitution rule 12; the final criterion): `docs/README.md`, `docs/tech-stack.md`, `docs/security.md`, `docs/architecture.md`, `docs/code-conventions.md`, `SECURITY.md` and `.github/` contain no statement that says or implies that a direct push is possible or that a pull request is not required; the greps `git grep -n -i -E 'direct push|pushed directly|in practice every change|needs a pull request' -- . ':!docs/specs'` and `git grep -n -i protect -- . ':!docs/specs'` are repeated and their output is recorded; the first grep finds no hit outside the section 8 history rows, and every hit of the second grep is listed with a judgment (expected unrelated hits: the CSRF rule in `docs/security.md`, the word in `LICENSE`)
- [x] 8. `bun run fix` leaves `git diff` unchanged, `bun run check` exits 0, and every relative link of the three files resolves (shell loop and output recorded)
- [x] 9. Outside `docs/specs/019-require-pull-requests/` only these three files changed: after `git add -A` (or on the committed head) `git diff --cached --name-status $(git merge-base HEAD origin/main) -- . ':!docs/specs/019-require-pull-requests'` lists exactly `M docs/CONSTITUTION.md`, `M docs/ci.md` and `M CLAUDE.md`, and `git status --porcelain --untracked-files=all -- . ':!docs/specs/019-require-pull-requests'` shows no other file
- [x] 10. After the push, the job `ci` of the head commit of the pull request is `success` (`gh pr checks <n>`, `gh run view <id> --json jobs`); observed by the verifier or by delivery, recorded in `## Outcome`; a red `audit` job is named in the delivery report and does not block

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

### Readback before (baseline)

Captured 2026-11-28 by the implementer, before any change, with `gh api repos/lorenzh/pulk/branches/main/protection` (exit 0):

```json
{
	"url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection",
	"required_status_checks": {
		"url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection/required_status_checks",
		"strict": true,
		"contexts": ["ci"],
		"contexts_url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection/required_status_checks/contexts",
		"checks": [
			{
				"context": "ci",
				"app_id": 15368
			}
		]
	},
	"required_signatures": {
		"url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection/required_signatures",
		"enabled": false
	},
	"enforce_admins": {
		"url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection/enforce_admins",
		"enabled": true
	},
	"required_linear_history": {
		"enabled": false
	},
	"allow_force_pushes": {
		"enabled": false
	},
	"allow_deletions": {
		"enabled": false
	},
	"block_creations": {
		"enabled": false
	},
	"required_conversation_resolution": {
		"enabled": false
	},
	"lock_branch": {
		"enabled": false
	},
	"allow_fork_syncing": {
		"enabled": false
	}
}
```

`gh api repos/lorenzh/pulk/rulesets` (exit 0):

```json
[]
```

Comparison with "Current state": equal. Required check `ci` with `app_id` 15368, `strict` true, `enforce_admins` true, force pushes false, deletions false, `required_linear_history` false, `required_conversation_resolution` false, `required_signatures` false, `block_creations` false, `lock_branch` false, `allow_fork_syncing` false; the keys `required_pull_request_reviews` and `restrictions` are absent; rulesets `[]`.

Restore body of P5 (the body of `docs/ci.md` at `e5cbf88`, extracted with `git show e5cbf88:docs/ci.md`):

```json
{
	"required_status_checks": { "strict": true, "checks": [{ "context": "ci" }] },
	"enforce_admins": true,
	"required_pull_request_reviews": null,
	"restrictions": null,
	"allow_force_pushes": false,
	"allow_deletions": false
}
```

### Command (P1)

Run once by the implementer on 2026-11-28, after the baseline was saved:

```text
gh api -X PUT repos/lorenzh/pulk/branches/main/protection --input - <<'JSON'
{"required_status_checks":{"strict":true,"checks":[{"context":"ci"}]},"enforce_admins":true,"required_pull_request_reviews":{"required_approving_review_count":0},"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}
JSON
```

Output summary: exit 0, no error. The response echoes the new protection: required check `ci` (`app_id` 15368), `strict` true, `required_pull_request_reviews` with `required_approving_review_count` 0, `dismiss_stale_reviews` false, `require_code_owner_reviews` false, `require_last_push_approval` false, `enforce_admins` true, every other flag false, no `restrictions` key.

### Readback after

`gh api repos/lorenzh/pulk/branches/main/protection` (exit 0):

```json
{
	"url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection",
	"required_status_checks": {
		"url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection/required_status_checks",
		"strict": true,
		"contexts": ["ci"],
		"contexts_url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection/required_status_checks/contexts",
		"checks": [
			{
				"context": "ci",
				"app_id": 15368
			}
		]
	},
	"required_pull_request_reviews": {
		"url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection/required_pull_request_reviews",
		"dismiss_stale_reviews": false,
		"require_code_owner_reviews": false,
		"require_last_push_approval": false,
		"required_approving_review_count": 0
	},
	"required_signatures": {
		"url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection/required_signatures",
		"enabled": false
	},
	"enforce_admins": {
		"url": "https://api.github.com/repos/lorenzh/pulk/branches/main/protection/enforce_admins",
		"enabled": true
	},
	"required_linear_history": {
		"enabled": false
	},
	"allow_force_pushes": {
		"enabled": false
	},
	"allow_deletions": {
		"enabled": false
	},
	"block_creations": {
		"enabled": false
	},
	"required_conversation_resolution": {
		"enabled": false
	},
	"lock_branch": {
		"enabled": false
	},
	"allow_fork_syncing": {
		"enabled": false
	}
}
```

`gh api repos/lorenzh/pulk/rulesets` (exit 0):

```json
[]
```

### Comparison

Method: `jq -S 'del(.required_pull_request_reviews)'` on both readbacks, then `cmp`: equal. Field by field:

| Field                              | Before                                        | After                                                                                                                                               | Result              |
| ---------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `required_status_checks`           | `strict` true, check `ci` with `app_id` 15368 | the same                                                                                                                                            | equal               |
| `enforce_admins`                   | true                                          | true                                                                                                                                                | equal               |
| `allow_force_pushes`               | false                                         | false                                                                                                                                               | equal               |
| `allow_deletions`                  | false                                         | false                                                                                                                                               | equal               |
| `required_linear_history`          | false                                         | false                                                                                                                                               | equal               |
| `required_conversation_resolution` | false                                         | false                                                                                                                                               | equal               |
| `required_signatures`              | false                                         | false                                                                                                                                               | equal               |
| `block_creations`                  | false                                         | false                                                                                                                                               | equal               |
| `lock_branch`                      | false                                         | false                                                                                                                                               | equal               |
| `allow_fork_syncing`               | false                                         | false                                                                                                                                               | equal               |
| `restrictions`                     | absent                                        | absent                                                                                                                                              | equal               |
| `required_pull_request_reviews`    | absent                                        | count 0, `dismiss_stale_reviews` false, `require_code_owner_reviews` false, `require_last_push_approval` false, no `bypass_pull_request_allowances` | the intended change |
| rulesets                           | `[]`                                          | `[]`                                                                                                                                                | equal               |

Result: only the pull request part changed. No restore was needed.

## Verify log

| Attempt | Criteria met                                                   | Baseline held | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------- | -------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1       | yes (1–4, 6–9; 5 and 10 are observed at delivery, see Outcome) | yes           | Checked head `72e0220` plus uncommitted edits, blobs `docs/ci.md` `becbb224b9cb`, `docs/CONSTITUTION.md` `66de75017c98`, `CLAUDE.md` `003c61303a5b`. C1: own live readback of the protection, `jq -S 'del(.required_pull_request_reviews)'` on it and on the recorded baseline, `cmp` equal; recorded "after" equals the live readback (`jq -S`, `cmp`); live `required_pull_request_reviews` has count 0, the three flags false, no `bypass_pull_request_allowances`; no `restrictions` key; rulesets `[]`; the recorded baseline shows every field of "Current state"; the recorded P5 body equals line 131 of `git show e5cbf88:docs/ci.md` byte for byte (`jq -c`). C2: one `gh api -X PUT` block, its body `cmp`-equal to the P1 body; every P4 statement present (P4's "a direct push is rejected" is written as "A commit pushed to `main` without a pull request is rejected for everyone, administrators and the owner included", the same statement; P4 fixes content, wording of `docs/ci.md` is technical); frontmatter and `Status: current` unchanged; `query -t quality-gates` and `query -k "branch protection"` return `docs/ci.md`. C3: word diff has two hunks, the P2 sentence plus Source suffix (with Biome table re-alignment) and the K4 row; K3 row stays; the P2 sentence matches with `grep -F` (1 hit). C4: the P3 sentence matches with `grep -F` (1 hit), the diff is that one line. C6: hits are rule 9 ("exempt" from tests) and `docs/ci.md:123` ("There is no bypass list and no ruleset"). C7: first grep has no hit (exit 1); second grep hits listed in Outcome, all expected. C8: `bun run fix` exit 0, `git diff` byte-equal before and after, `bun run check` exit 0 (57 files), five relative links resolve (`docs/CONSTITUTION.md` has none). C9: `M CLAUDE.md`, `M docs/CONSTITUTION.md`, `M docs/ci.md`, no other path |

**Verifier:** requested `opus` (native Agent tool, Anthropic, inherited effort); effective Opus 5.5 (`claude-opus-5-5`), self-reported
**Verdict:** met

## Task review

| #   | Question                               | Answer | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --- | -------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Rules in force obeyed?                 | yes    | §3.1 English in the three documents; §3.3 only Bun used; §3.5 `bun run check` exit 0 after `bun run fix`; §3.18 `docs/ci.md` frontmatter unchanged and found by `managing-docs`; contract rule: no machine path or company name in the diff (a case-insensitive grep of the diff for home-directory paths and the company name: no hit); only the one PUT of P1 was run (observation record; live readback equals the record) |
| 2   | Stayed inside the surface?             | yes    | `docs/ci.md`, `docs/CONSTITUTION.md`, `CLAUDE.md`, the task record; the setting changed only in the pull request part; rulesets `[]`                                                                                                                                                                                                                                                                                          |
| 3   | Work finished?                         | yes    | criteria 1–4 and 6–9 met; 5 and 10 are delivery observations by contract                                                                                                                                                                                                                                                                                                                                                      |
| 4   | Diff legible without author reasoning? | yes    | each hunk maps to one of P2, P3, P4; the observation record gives before, command, after and comparison                                                                                                                                                                                                                                                                                                                       |

**Verdict:** clean

| Note                                                                                                                                                  | Mark | Why                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------- |
| P4's "a direct push is rejected" is phrased without the words "direct push", so the criterion 7 grep finds nothing; the sentence states the same rule | info | judged faithful: same content, and the contract leaves wording of `docs/ci.md` technical |

## Outcome

Branch review cycle 1, full report in [review.md](review.md).

**Verdict:** clean (review verdict `approve with suggestions`: no finding; criterion 5 is observed only after "ready")
**Cycle count:** 1 of 3
**Checked head:** `8c0d934778c7db38cc97b04eecf491d4848c3ffc` (the task commit; the later commits add only records under `docs/specs/019-require-pull-requests/`)
**Passes:** comprehension clear (every criterion maps to a visible hunk or a recorded readback); correctness clean (`docs/ci.md`, constitution section 6 with K4 and "PR mode", and `CLAUDE.md` agree with each other and with the live readback; the observation record agrees with the verifier's own readback); 0 findings, 4 suspicions without proof discarded; cross-family rule NOT MET (Anthropic only)
**Head gates:** criterion 10: CI run 46163092390 job `ci` success, Audit run 46163092388 job `audit` success, both at `8c0d934` (`gh pr checks 21`, `gh run view --json jobs`); `bun audit` exit 0; `bunx lefthook run pre-push --force` exit 0; `bun run typecheck` exit 2 (TS18003) and `bun test` exit 1 (0 test files), both known-red as in the baseline
**Criterion 5:** met. After `gh pr ready 21`, on head `b1267d8951f93afd3be53e0417cbb0ba3e835048` with `ci` success (run 46163306118) and `audit` success (run 46163306121), `gh pr view 21 --repo lorenzh/pulk --json isDraft,mergeable,mergeStateStatus,reviewDecision` showed `isDraft` false, `mergeable` MERGEABLE, `mergeStateStatus` CLEAN, `reviewDecision` empty; no restore needed
**Delivery disposition:** ready
