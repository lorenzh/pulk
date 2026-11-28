# Task 01: Update the documents for the applied branch protection

**Origin:** minor-lane request (issue #17, https://github.com/lorenzh/pulk/issues/17)
**Path:** normal (minor lane, not fast) — three files change and existing sentences are rewritten, so the additive fast path does not apply
**Status:** open
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by changes 004, 006 and 007 (`e52a092`)
**Complexity:** low — bounded text edits in three documents; Plan does not exist on the minor lane, so the main session rates it
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row of the role table, low)
**Routes:** cold spec challenge and one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. Implement: native Agent tool / Anthropic / Sonnet 5.5 (`sonnet`) / inherited effort. Main session (author, preparation): Sonnet 5.5.
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 task attempts, 3 branch cycles, 3 publication attempts per checkpoint. Terminal failure: the PR stays a draft marked incomplete; local branch and failure report if publication is impossible.

## Goal

`docs/ci.md`, `docs/CONSTITUTION.md` and `CLAUDE.md` describe the branch protection of `main` as what it is today, and no document says that it is missing.

**Current state at `e52a092`:** the protection was applied on 2026-11-28 with the command of `docs/ci.md`. `gh api repos/lorenzh/pulk/branches/main/protection` reads back: required check `ci` bound to GitHub Actions (`app_id` 15368; GitHub filled it in because the command omits it), `strict` true, `enforce_admins` true, force pushes and deletions blocked, `required_linear_history` false, `required_conversation_resolution` false, `required_signatures` false; the keys `required_pull_request_reviews` and `restrictions` are absent (no required reviews, no push restrictions). The command ran against this repository when it was still named `pulk-new`; only its body is identical to the one in `docs/ci.md`. Issue #14 is closed.

What the settings guarantee, and what they do not (GitHub's documentation of protected branches): a change reaches `main` only after the job `ci` has passed on the pull request's head commit (or, for a direct push, on the pushed commit itself) and that commit is up to date with `main`; force pushes and deletion are rejected; all of this binds administrators. They do **not** force a pull request: with no required reviews and no push restrictions, anyone with write access can push a commit directly to `main` (for example `git push origin <sha>:main`) when that commit already carries a successful `ci`. In practice the commit with a passing `ci` is the head of a pull request. The statements that "a direct push is rejected" and "every change needs a pull request" are therefore too strong.

Statements that are out of date or too strong:

- `docs/ci.md`: the `description` in the frontmatter ("described but not applied yet"); the sentence in the job `ci` section ("The later branch protection requires this name"); the sentence in "The audit is not a required check" ("once branch protection is possible"); in the section "Branch protection of `main`": "The protection is not applied", "This section describes the protection that applies once GitHub allows it", "Direct pushes to `main` are then rejected for the owner too. In effect, every change needs a pull request, because `ci` runs only there" (too strong, and `ci` also runs on pushes to `main`), "(not executed: HTTP 403 on 2026-11-28)", "runs this command as soon as the repository is public or on GitHub Pro" (a sentence that is split across two lines), "Until then:" with its two bullets, and "Follow-up issue: #14" with the paragraph that describes issue #14 in the present tense.
- `docs/CONSTITUTION.md`, section 6, row "PR requirements": "Branch protection on `main` is applied as soon as the repository is public or on a plan that offers it; until then only the owner merges, and only on green."
- `CLAUDE.md` says nothing about the protection; an agent that reads only `CLAUDE.md` does not learn that `main` is protected and what that means.
- Matches of the stale-phrase grep that are **not** stale and stay: `docs/CONSTITUTION.md` line 67 (rule 17: "can-fix findings become one follow-up issue") and `docs/architecture.md` line 194 ("Until then the contract is Zod ...").
- `docs/README.md` ("and the branch protection of `main`") and `docs/tech-stack.md` are correct as they are. The section 8 rows of the constitution (K2) are history and stay unchanged.

## In one minute

- Der Branch-Schutz von `main` ist seit dem 2026-11-28 aktiv. `docs/ci.md` und die Constitution sagen noch, er fehle oder werde später angewendet; `CLAUDE.md` erwähnt ihn gar nicht.
- `docs/ci.md`: Der Abschnitt beschreibt den Ist-Zustand, wie GitHub ihn zurückgibt: Pflicht-Check `ci` (an GitHub Actions gebunden, die App-Nummer setzt GitHub selbst), Branch muss aktuell sein, kein Force-Push, kein Löschen, gilt auch für Administratoren. Nicht gesetzt sind Pflicht-Reviews, Push-Beschränkungen, linearer Verlauf, Gespräche-lösen und signierte Commits.
- Wichtige Korrektur gegenüber dem, was bisher dort stand: Der Schutz erzwingt keinen Pull Request. Eine Änderung kommt nur auf `main`, wenn `ci` auf ihrem Commit (Kopf des PRs oder direkt gepushter Commit) grün war und der Branch aktuell ist. Ein direkter Push eines Commits mit grünem `ci` wäre erlaubt; in der Praxis ist das der Kopf eines PRs. Der frühere Satz „direkte Pushes werden abgelehnt, jede Änderung braucht einen PR" war zu stark und fällt weg.
- Der Befehl bleibt im Text Zeichen für Zeichen derselbe, jetzt als „so wurde der Schutz angewendet (damals lief er gegen `pulk-new`) und so stellst du ihn wieder her". „Bis dahin"-Regeln und die Gegenwartsform zu Issue #14 fallen weg; ein Satz „Tracking: Issue #14, geschlossen" bleibt. „Nur der Mensch mergt, ein Agent nie" bleibt als eigener Absatz.
- Constitution, Abschnitt 6, Zeile „PR requirements": Der Satz „wird angewendet, sobald …; bis dahin merged nur der Eigentümer" wird durch eine Aussage über das, was der Schutz garantiert, ersetzt (K3). „Nur der Eigentümer mergt" entfällt dort, weil der Schutz es nicht erzwingt; „Der Agent mergt nie" steht schon in der Zeile „PR mode". Dazu eine Zeile K3 in Abschnitt 8; frühere Zeilen bleiben.
- `CLAUDE.md`: ein Satz am GitHub-Actions-Stichpunkt mit derselben, vorsichtigen Aussage.
- Lieferung: Weil der Schutz „aktuell sein" verlangt, kann der PR nach dem letzten Commit nicht gemergt werden, wenn `main` sich inzwischen bewegt hat; dann aktualisierst du den Branch und wartest auf das neue `ci`. Der Agent aktualisiert ihn nach „ready" nicht.
- Unverändert: Workflows, Code, Einstellungen des Repos, alle anderen Dokumente, die Historie.
- Bitte prüfen: der K3-Satz, der `CLAUDE.md`-Satz und die Korrektur, dass der Schutz keinen PR erzwingt.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question             | Answer                                                                                                                      | Source                                                                           | Acceptance impact |
| --- | -------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------- |
| 1   | What is documented   | The protection as applied on 2026-11-28, as GitHub reads it back                                                            | issue #17; `gh api` readback 2026-11-28                                          | criteria 2, 3     |
| 2   | The command body     | Unchanged character for character; the text around it changes from "not executed" to "executed on 2026-11-28 and read back" | issue #17 ("The command body stays identical to the one that ran")               | criterion 3       |
| 3   | The constitution row | The conditional sentence becomes a statement of fact (amendment K3)                                                         | issue #17 ("check ... the constitution for sentences that need the same update") | criterion 5       |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | K3 — the wording of the "PR requirements" row: "Branch protection on `main` is applied (`docs/ci.md`) and binds administrators: a change reaches `main` only after the job `ci` has passed on its commit (the head of a pull request, or a commit pushed directly) and that commit is up to date with `main`, so in practice every change goes through a pull request." replaces "Branch protection on `main` is applied as soon as the repository is public or on a plan that offers it; until then only the owner merges, and only on green."; the clause "only the owner merges" is dropped because nothing enforces it and the row "PR mode" already says that the agent never merges; the Source cell of the row appends `; proposal approved with change 017`; section 8 gets one row (K3) dated 2026-11-28 with the approver Lorenz Hilpert |
| P2  | `CLAUDE.md`: the existing GitHub Actions bullet gains the sentence "`main` is protected: a change reaches `main` only after the job `ci` has passed on its commit (the head of a pull request, or a commit pushed directly) and that commit is up to date with `main`, so in practice every change goes through a pull request; force pushes and deletion of `main` are rejected."                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| P3  | `docs/ci.md` describes the settings as read back (including `app_id` 15368, set by GitHub because the command omits it, and the settings that are not set: no required reviews, no push restrictions, no linear history, no required conversation resolution, no required signatures), says that the command ran unchanged against the repository then named `pulk-new`, and replaces the sentence "Direct pushes to `main` are then rejected for the owner too. In effect, every change needs a pull request, because `ci` runs only there." by "A direct push to `main` is rejected unless the job `ci` already passed on that exact commit. `ci` runs only for pull requests and for pushes to `main`, so in practice every change needs a pull request. The protection binds administrators too."                                              |
| P4  | `docs/ci.md` keeps "Only the human merges. An agent never merges." as its own paragraph; the paragraph about issue #14 becomes "Tracking: issue #14 (closed 2026-11-28) tracked the protection; it carried the command and the trigger condition. `Closes #6` closed the issue of the CI change; the protection half was tracked in #14."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| P5  | `docs/README.md`, `docs/tech-stack.md`, `docs/architecture.md` and the section 8 rows of the constitution are not changed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| P6  | `docs/ci.md` adds one sentence on delivery: "Because branches must be up to date, a pull request whose `main` has moved cannot be merged until the owner updates the branch and the new `ci` run is green."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

**Open questions:** None.

**Execution agreement:** **Inherited policy:** `docs/CONSTITUTION.md` at `e52a092`, sections 3 to 7; all rules of section 3 apply, notably: rule 12 (the change is the documentation task itself; criterion 7 is the final criterion), rule 14 (no ADR: no choice of `docs/tech-stack.md` and no fixed rule of `docs/security.md` changes), rule 17 (the review follows `lorenzh:reviewing-changes`; the report is saved as `review.md` in the change folder and `## Outcome` of this file summarises it), rule 18 (`docs/ci.md` keeps its frontmatter; tags and keywords unchanged), rule 19 (documentation only: executable observations replace tests), rule 20 (no listed boundary is touched). Surface: native Agent tool, confirmed in changes 001 to 007 (models `sonnet`, `opus`, `fable`; fresh context per worker; shared worktree; effective model self-reported by the worker). Limitation: all workers are Anthropic models, so there is no cross-provider review; author, challenger, implementer and verifier are separate contexts. Unexpected decisions: anything that changes a protection setting, a workflow, a rule of the constitution other than the one sentence of K3, or adds or removes a file is product behaviour: ask the Spec approver and wait; wording of the records and of `docs/ci.md` is technical. Required human gate: Spec approval by Lorenz Hilpert; no Plan. Publication: draft PR to `main` before the Spec gate with `Closes #17`; the one-task verifier delivers and marks the same PR ready after the job `ci` of the head commit is green; a red `audit` job is named in the delivery report and does not block; `main` is protected, so the PR merges only with a green `ci` and an up-to-date branch, and the record-only commit that delivery pushes after "ready" starts a new run that the owner waits for; if `main` moved in the meantime the owner updates the branch ("Update branch") and waits for the new run, and the agent does not update it after "ready"; the agent never merges. Limits: 3 attempts, 3 branch cycles, 3 publication attempts; terminal failure as in the header.
**New policy answers and permanence:** K3 (proposal P1) is permanent constitution text once approved.
**Cold spec verdict:** not-ready at `b31e724` (Opus 5.5, native Agent tool, cold context; 2 blocking, 7 non-blocking findings and one note; the live readback matched the contract). Resolutions:

| #   | Finding                                                                                              | Resolution                                                                                                                           |
| --- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Criterion 1 could never pass: its grep also matches rule 17 and a sentence of `docs/architecture.md` | Grep limited to `docs/ci.md` and `CLAUDE.md` plus an unwrapped check of the constitution; the two false positives named as unchanged |
| 2   | K3, P2 and a kept `docs/ci.md` sentence over-claimed: the protection does not force a pull request   | Current state, summary, K3, P2, P3 and criteria rewritten to what GitHub guarantees; the wrong statements named                      |
| 3   | "Only the owner merges" dropped from K3 without saying so                                            | P1 says why; P4 keeps "Only the human merges. An agent never merges." in `docs/ci.md`                                                |
| 4   | Stale passages missing from the list                                                                 | Listed, including the split-line sentence and the present-tense paragraph on #14                                                     |
| 5   | Criterion 9 missed untracked files                                                                   | `git add -A`, merge-base and a porcelain check                                                                                       |
| 6   | Criterion 2 incomplete                                                                               | Signatures, linear history, conversation resolution; absent keys                                                                     |
| 7   | App binding and `pulk-new`                                                                           | P3 says GitHub set `app_id` and that the command ran against `pulk-new`                                                              |
| 8   | Strict rule and the record-only commit                                                               | Execution agreement: the owner updates the branch; P6 in `docs/ci.md`                                                                |
| 9   | Summary mismatches                                                                                   | Summary rewritten                                                                                                                    |
| 10  | K3 does not contradict section 6, rule 17, K1 or the K2 row                                          | none needed                                                                                                                          |

**Focused spec recheck:** at `9a64435`: not-ready on one wording problem (the sentence "a commit reaches `main` only after `ci` passed on it" is false for squash and merge commits, and P2 lacked the hedge "in practice"); findings 1 to 8 and 10 resolved; corrected afterwards in P1, P2, the current-state paragraph and the summary. The one permitted recheck is used.
**Gate state:** approved
**Presented version:** `641527d`
**Publication evidence:** draft https://github.com/lorenzh/pulk/pull/18, head `641527d`, target `main`, draft; `gh pr view`; 0/3 failed attempts
**Approved by:** Lorenz Hilpert on 2026-11-28, version `641527d`.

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
| Contract           | Anything beyond the sentences and files named in this contract is not yours to decide: stop and report it.                                                                                                                                                                                     |

## Files to read

| Path                   | Why                                                     |
| ---------------------- | ------------------------------------------------------- |
| `docs/ci.md`           | The sections to rewrite                                 |
| `docs/CONSTITUTION.md` | Section 6 row "PR requirements" and the section 8 table |
| `CLAUDE.md`            | The GitHub Actions bullet in "Formatting and hooks"     |

## Files this task may change

- `docs/ci.md`
- `docs/CONSTITUTION.md`
- `CLAUDE.md`

**Out of bounds:** every other file, the workflows, and every repository setting.
**Workspace:** the repository root of the worktree on branch `017-branch-protection-docs`. Do not commit; leave edits in the working tree.

## Acceptance criteria

- [ ] 1. The stale statements are gone: `git grep -n -i -E 'not applied|HTTP 403|described but not|Until then|Follow-up issue|once branch protection|The later branch|as soon as the repository is public|are then rejected|In effect, every change' -- docs/ci.md CLAUDE.md` finds nothing; the unwrapped text `tr '\n' ' ' < docs/ci.md | tr -s ' '` does not contain `public or on GitHub Pro`; `tr '\n' ' ' < docs/CONSTITUTION.md | tr -s ' ' | grep -c 'as soon as the repository is public'` prints 0; the two known false positives (`docs/CONSTITUTION.md` line 67, `docs/architecture.md` line 194) are unchanged; no sentence says that GitHub refused the command, and the command is described as executed on 2026-11-28
- [ ] 2. `docs/ci.md` states the applied protection and every statement matches the live settings: the verifier runs `gh api repos/lorenzh/pulk/branches/main/protection` and compares required check `ci`, app binding GitHub Actions (`app_id` 15368), `strict` true, `enforce_admins` true, force pushes false, deletions false, `required_linear_history` false, `required_conversation_resolution` false, `required_signatures.enabled` false, and the keys `required_pull_request_reviews` and `restrictions` absent (`jq` yields null); the document does not say that a pull request is required or that a direct push is always rejected, and it contains the sentences of P3 and P6
- [ ] 3. The command body in `docs/ci.md` is byte-identical to the body in the version of `e52a092`: extract the JSON line from `git show e52a092:docs/ci.md` and from the working file and `cmp` them; the command line itself and the `gh api` readback command are unchanged
- [ ] 4. Frontmatter of `docs/ci.md`: only the `description` changes (no mention of "not applied"); title, tags and keywords are unchanged; one tag and one keyword each still return the file with the `managing-docs` script (`query -t`, `query -k`, `--limit 1000`); `Status: current` is kept
- [ ] 5. `docs/CONSTITUTION.md`: exactly the sentence of the "PR requirements" row changes as P1 states, the Source cell of that row appends `; proposal approved with change 017`, and section 8 gains one row for K3 dated 2026-11-28 with approver Lorenz Hilpert and a short Change and Reason text that states only what K3 does; every hunk of `git diff -w --word-diff $(git merge-base HEAD origin/main) -- docs/CONSTITUTION.md` maps to these or to Biome table re-alignment; frontmatter unchanged; the K2 row of section 8 is unchanged
- [ ] 6. `CLAUDE.md`: the GitHub Actions bullet gains exactly the sentence of P2 and nothing else changes; no document says that a pull request is enforced or that every direct push is rejected (`git grep -n -i -E 'direct push|every change goes through|needs a pull request' -- docs CLAUDE.md ':!docs/specs'` shows only the sentences of P1, P2 and P3 in their new wording)
- [ ] 7. Documentation (constitution rule 12; the final criterion): `docs/README.md`, `docs/tech-stack.md`, `docs/security.md`, `docs/architecture.md`, `docs/code-conventions.md`, `SECURITY.md` and `.github/` contain no other statement that says or implies that the protection is missing; the grep of criterion 1 and `git grep -n -i 'protect'` outside `docs/specs/` are repeated and their output recorded
- [ ] 8. `bun run fix` leaves `git diff` unchanged, `bun run check` exits 0, and every relative link of the three files resolves (shell loop and output recorded)
- [ ] 9. Outside `docs/specs/017-branch-protection-docs/` only these three files changed: after `git add -A` (or on the committed head) `git diff --cached --name-status $(git merge-base HEAD origin/main) -- . ':!docs/specs/017-branch-protection-docs'` lists exactly `M docs/CONSTITUTION.md`, `M docs/ci.md` and `M CLAUDE.md`, and `git status --porcelain --untracked-files=all -- . ':!docs/specs/017-branch-protection-docs'` shows no other file
- [ ] 10. After the push, the job `ci` of the head commit of the pull request is `success` (`gh pr checks <n>`, `gh run view <id> --json jobs`); observed by the verifier or by delivery, recorded in `## Outcome`; a red `audit` job is named in the delivery report and does not block

## Baseline commands for this surface

**Captured at:** `e52a092` — Add the AGPL-3.0 license (#16)

| Command                                 | Can this task break it?                      | Baseline result                  |
| --------------------------------------- | -------------------------------------------- | -------------------------------- |
| `bun run check`                         | yes — Biome formats Markdown                 | exit 0                           |
| `bunx lefthook run pre-push --force`    | no — no hook change; deferred to branch head | exit 0                           |
| `bun audit`                             | no — no dependency change; head gate         | exit 0                           |
| `bun run typecheck`, `bun test` by hand | no                                           | known-red: TS18003, 0 test files |
| `gh run list --commit e52a092`          | no                                           | CI `success` (push to `main`)    |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

The verifier writes both verdicts after independent reports exist, appends the log row, commits the three documents, this task file, `log.md`, `review.md` and `pr.md`, and delivers (one-task lane).

- **Message:** `017-branch-protection-docs task 01: Update the documents for the applied branch protection`

## Verify log

| Attempt | Criteria met | Baseline held | Notes |
| ------- | ------------ | ------------- | ----- |

**Verifier:** pending
**Verdict:** pending

## Task review

Pending.

## Outcome

Pending.
