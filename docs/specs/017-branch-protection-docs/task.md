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

**Current state at `e52a092`:** the protection was applied on 2026-11-28 with the command of `docs/ci.md`. `gh api repos/lorenzh/pulk/branches/main/protection` reads back: required check `ci` bound to GitHub Actions (`app_id` 15368), `strict` true, `enforce_admins` true, force pushes and deletions blocked, no required reviews, no push restrictions, no linear history, no required conversation resolution. The command ran against this repository when it was still named `pulk-new`. Issue #14 is closed.

Statements that are now out of date (`git grep -n -i -E 'not applied|HTTP 403|described but not|Until then|Follow-up issue|once branch protection|The later branch|as soon as the repository is public'` outside `docs/specs/`):

- `docs/ci.md`: the `description` in the frontmatter ("described but not applied yet"); the sentence in the job `ci` section ("The later branch protection requires this name"); the sentence in "The audit is not a required check" ("once branch protection is possible"); the whole section "Branch protection of `main`" ("The protection is not applied", "not executed: HTTP 403 on 2026-11-28", "as soon as the repository is public or on GitHub Pro", "Until then", "Follow-up issue: #14").
- `docs/CONSTITUTION.md`, section 6, row "PR requirements": "Branch protection on `main` is applied as soon as the repository is public or on a plan that offers it; until then only the owner merges, and only on green."
- `CLAUDE.md` says nothing about the protection; an agent that reads only `CLAUDE.md` does not learn that a direct push to `main` is rejected.
- `docs/README.md` ("and the branch protection of `main`") and `docs/tech-stack.md` are correct as they are.
- The section 8 rows of the constitution (K2) are history and stay unchanged.

## In one minute

- Der Branch-Schutz von `main` ist seit dem 2026-11-28 aktiv. Drei Dokumente sagen noch, er fehle: `docs/ci.md`, die Constitution und indirekt `CLAUDE.md`.
- `docs/ci.md`: Der Abschnitt wird vom Plan zur Beschreibung des Ist-Zustands. Die Einstellungen stehen drin, wie GitHub sie zurückgibt (Pflicht-Check `ci`, an GitHub Actions gebunden, Branch muss aktuell sein, kein Force-Push, kein Löschen, keine Pflicht-Reviews, gilt auch für Administratoren).
- Der Befehl bleibt, Zeichen für Zeichen unverändert. Er steht jetzt als „so wurde der Schutz angewendet, und so stellst du ihn wieder her". Er lief gegen das Repo, als es noch `pulk-new` hieß.
- „Bis dahin"-Regeln und der Hinweis „Folge-Issue #14" fallen weg; #14 ist erledigt. „Nur der Mensch mergt" bleibt.
- Constitution, Abschnitt 6, Zeile „PR requirements": Der Satz „wird angewendet, sobald das Repo öffentlich ist; bis dahin merged nur der Eigentümer" wird zu „ist angewendet: `ci` ist Pflicht-Check, `main` ändert sich nur über einen Pull Request mit grünem `ci`". Dazu eine Zeile K3 in Abschnitt 8. Frühere Zeilen bleiben.
- `CLAUDE.md`: ein Satz am GitHub-Actions-Stichpunkt: Direkte Pushes auf `main` werden abgelehnt, jede Änderung läuft über einen PR mit grünem `ci`.
- Unverändert: Workflows, Code, Einstellungen des Repos, alle anderen Dokumente, die Historie.
- Bitte prüfen: der Constitution-Satz (K3), der neue Satz in `CLAUDE.md`, und dass `docs/ci.md` den Schutz auch mit der Aussage „keine Pflicht-Reviews, kein linearer Verlauf" beschreibt, weil das der Ist-Zustand ist.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question             | Answer                                                                                                                      | Source                                                                           | Acceptance impact |
| --- | -------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------- |
| 1   | What is documented   | The protection as applied on 2026-11-28, as GitHub reads it back                                                            | issue #17; `gh api` readback 2026-11-28                                          | criteria 2, 3     |
| 2   | The command body     | Unchanged character for character; the text around it changes from "not executed" to "executed on 2026-11-28 and read back" | issue #17 ("The command body stays identical to the one that ran")               | criterion 3       |
| 3   | The constitution row | The conditional sentence becomes a statement of fact (amendment K3)                                                         | issue #17 ("check ... the constitution for sentences that need the same update") | criterion 5       |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | The wording of K3: "Branch protection on `main` is applied (`docs/ci.md`): the job `ci` is a required check, so `main` changes only through a pull request with a green `ci`." replaces "Branch protection on `main` is applied as soon as the repository is public or on a plan that offers it; until then only the owner merges, and only on green."; the Source cell of that row appends `; proposal approved with change 017`; section 8 gets one row dated 2026-11-28 with the approver Lorenz Hilpert |
| P2  | `CLAUDE.md`: the existing GitHub Actions bullet gains the sentence "`main` is protected: a direct push is rejected, and every change goes through a pull request whose job `ci` is green and whose branch is up to date."                                                                                                                                                                                                                                                                                   |
| P3  | `docs/ci.md` names the app binding (`GitHub Actions`, app id 15368) and lists the settings that are not set (no required reviews, no linear history, no required conversation resolution, no signed commits are asked for), taken from the readback                                                                                                                                                                                                                                                         |
| P4  | "Follow-up issue: #14" becomes one line "Tracking: issue #14, closed 2026-11-28", and the sentence about `Closes #6` stays as history                                                                                                                                                                                                                                                                                                                                                                       |
| P5  | `docs/README.md`, `docs/tech-stack.md` and the section 8 rows of the constitution are not changed                                                                                                                                                                                                                                                                                                                                                                                                           |

**Open questions:** None.

**Execution agreement:** **Inherited policy:** `docs/CONSTITUTION.md` at `e52a092`, sections 3 to 7; all rules of section 3 apply, notably: rule 12 (the change is the documentation task itself; criterion 7 is the final criterion), rule 14 (no ADR: no choice of `docs/tech-stack.md` and no fixed rule of `docs/security.md` changes), rule 17 (the review follows `lorenzh:reviewing-changes`; the report is saved as `review.md` in the change folder and `## Outcome` of this file summarises it), rule 18 (`docs/ci.md` keeps its frontmatter; tags and keywords unchanged), rule 19 (documentation only: executable observations replace tests), rule 20 (no listed boundary is touched). Surface: native Agent tool, confirmed in changes 001 to 007 (models `sonnet`, `opus`, `fable`; fresh context per worker; shared worktree; effective model self-reported by the worker). Limitation: all workers are Anthropic models, so there is no cross-provider review; author, challenger, implementer and verifier are separate contexts. Unexpected decisions: anything that changes a protection setting, a workflow, a rule of the constitution other than the one sentence of K3, or adds or removes a file is product behaviour: ask the Spec approver and wait; wording of the records and of `docs/ci.md` is technical. Required human gate: Spec approval by Lorenz Hilpert; no Plan. Publication: draft PR to `main` before the Spec gate with `Closes #17`; the one-task verifier delivers and marks the same PR ready after the job `ci` of the head commit is green; a red `audit` job is named in the delivery report and does not block; `main` is protected, so the PR merges only with a green `ci` and an up-to-date branch, and the record-only commit that delivery pushes after "ready" starts a new run that the owner waits for; the agent never merges. Limits: 3 attempts, 3 branch cycles, 3 publication attempts; terminal failure as in the header.
**New policy answers and permanence:** K3 (proposal P1) is permanent constitution text once approved.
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

- [ ] 1. The stale statements are gone: `git grep -n -i -E 'not applied|HTTP 403|described but not|Until then|Follow-up issue|once branch protection|The later branch|as soon as the repository is public' -- . ':!docs/specs'` finds nothing except the history row K2 of section 8 of the constitution (which contains "branch protection is applied when possible", not these phrases) and the new sentence "executed ... HTTP 403" is not allowed either: the command is described as executed
- [ ] 2. `docs/ci.md` states the applied protection and every statement matches the live settings: the verifier runs `gh api repos/lorenzh/pulk/branches/main/protection` and compares required check `ci`, app binding GitHub Actions (`app_id` 15368), `strict` true, `enforce_admins` true, force pushes false, deletions false, reviews null, restrictions null, and the settings that are not set (no linear history, no required conversation resolution)
- [ ] 3. The command body in `docs/ci.md` is byte-identical to the body in the version of `e52a092`: extract the JSON line from `git show e52a092:docs/ci.md` and from the working file and `cmp` them; the command line itself and the `gh api` readback command are unchanged
- [ ] 4. Frontmatter of `docs/ci.md`: only the `description` changes (no mention of "not applied"); title, tags and keywords are unchanged; one tag and one keyword each still return the file with the `managing-docs` script (`query -t`, `query -k`, `--limit 1000`); `Status: current` is kept
- [ ] 5. `docs/CONSTITUTION.md`: exactly the sentence of the "PR requirements" row changes as P1 states, the Source cell of that row appends `; proposal approved with change 017`, and section 8 gains one row for K3 dated 2026-11-28 with approver Lorenz Hilpert and a short Change and Reason text that states only what K3 does; every hunk of `git diff -w --word-diff e52a092 -- docs/CONSTITUTION.md` maps to these or to Biome table re-alignment; frontmatter unchanged; the K2 row of section 8 is unchanged
- [ ] 6. `CLAUDE.md`: the GitHub Actions bullet gains exactly the sentence of P2 and nothing else changes
- [ ] 7. Documentation (constitution rule 12; the final criterion): `docs/README.md`, `docs/tech-stack.md`, `docs/security.md`, `docs/architecture.md`, `docs/code-conventions.md`, `SECURITY.md` and `.github/` contain no other statement that says or implies that the protection is missing; the grep of criterion 1 and `git grep -n -i 'protect'` outside `docs/specs/` are repeated and their output recorded
- [ ] 8. `bun run fix` leaves `git diff` unchanged, `bun run check` exits 0, and every relative link of the three files resolves (shell loop and output recorded)
- [ ] 9. Outside `docs/specs/017-branch-protection-docs/` only these three files changed: `git diff --name-status e52a092 -- . ':!docs/specs/017-branch-protection-docs'` lists exactly `M docs/CONSTITUTION.md`, `M docs/ci.md` and `M CLAUDE.md`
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
