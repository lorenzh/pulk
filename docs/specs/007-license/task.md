# Task 01: Choose the license

**Origin:** minor-lane request (issue #7, https://github.com/lorenzh/pulk/issues/7)
**Path:** fast — two changed files (`LICENSE`, `package.json`), both additive, no control flow, no dependency change; no disqualifier of constitution section 5 applies
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by changes 004 and 006 (c1b10f0)
**Complexity:** low — one verbatim file and one added line; Plan does not exist on the minor lane, so the main session rates it
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row of the role table, low)
**Routes:** cold spec challenge and one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. Implement: native Agent tool / Anthropic / Sonnet 5.5 (`sonnet`) / inherited effort. Main session (author, preparation): Sonnet 5.5.
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 task attempts, 3 branch cycles, 3 publication attempts per checkpoint. Terminal failure: the PR stays a draft marked incomplete; local branch and failure report if publication is impossible.

## Goal

The repository carries the GNU Affero General Public License, version 3, as `LICENSE`, and `package.json` names it as `AGPL-3.0-only`.

**Current state at `c1b10f0`:** no `LICENSE` or `COPYING` file exists; `package.json` has no `license` field. Issue #7 asks to decide the license, add `LICENSE` and set the `license` field; contributor license agreements are out of scope. The dependencies of the root `package.json` are licensed MIT (`@types/bun`, `lefthook`), Apache-2.0 (`typescript`) and MIT OR Apache-2.0 (`@biomejs/biome`), read from `node_modules`. Constitution rule 13 allows new dependencies under MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC or 0BSD. The GNU project publishes the license text at https://www.gnu.org/licenses/agpl-3.0.txt (661 lines, sha256 `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0`, fetched 2026-11-28); the text served by the GitHub licenses API differs from it only in the line wrapping of one example sentence and a trailing blank line. Observed on a trial in a throwaway copy: with `LICENSE` added and the field set, `bun run check` exits 0 and leaves `LICENSE` byte-identical, and `bun install --frozen-lockfile` exits 0 without a change to `bun.lock`. No document outside `docs/specs/` mentions a license for pulk (`grep -rIn -i 'licen[cs]e' docs CLAUDE.md SECURITY.md .github` outside `docs/specs/` finds only rule 13 about dependency licenses). The repository is private; publication preparation is issue #15.

## In one minute

- pulk bekommt eine Lizenz: die GNU Affero General Public License, Version 3 (AGPL-3.0). Du hast sie gewählt.
- Die Datei `LICENSE` im Wurzelverzeichnis enthält den offiziellen Text von gnu.org, Zeichen für Zeichen, ohne Änderung und ohne Copyright-Zeile.
- `package.json` bekommt eine einzige neue Zeile: `"license": "AGPL-3.0-only"`. „Only" heißt: nur Version 3. Eine spätere AGPL-Version gilt nur, wenn die Rechteinhaber es beschließen; bei fremden Beiträgen ohne Beitragslizenzvereinbarung (CLA) bräuchtest du deren Zustimmung.
- Kurz gesagt: Wer eine geänderte Fassung von pulk als Dienst anbietet, muss deren vollständigen Quelltext den Nutzern des Dienstes anbieten.
- Es gibt keine Datei-Kopfzeilen mit Lizenzhinweis; `LICENSE` und das Feld in `package.json` sind der Hinweis. Das kannst du später per Spec ändern.
- Die erlaubten Abhängigkeits-Lizenzen aus der Constitution (MIT, Apache-2.0, BSD, ISC, 0BSD) sind meiner Einschätzung nach mit der AGPL-3.0 vereinbar. Das ist keine Rechtsberatung und nicht geprüft.
- Offen: Die Lizenzen indirekter Abhängigkeiten prüft noch niemand (Hinweis in Issue #15).
- Unverändert: kein Code, keine Abhängigkeit, kein Dokument. Das Repo bleibt privat; die Veröffentlichung bereitet Issue #15 vor.
- Bitte prüfen: `AGPL-3.0-only` steht nur im Feld von `package.json`. Der Lizenztext selbst (§ 14) erlaubt jede Version, wenn das Programm keine nennt; ohne Datei-Kopfzeilen und ohne Copyright-Zeile ist das Feld der einzige Hinweis. Keine Datei-Kopfzeilen und kein Copyright-Name in `LICENSE`. Pakete in `apps/` und `packages/` entscheidest du, wenn das erste existiert.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                | Answer                                                                                                                                                    | Source                            | Acceptance impact |
| --- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ----------------- |
| 1   | Which license           | GNU Affero General Public License, version 3                                                                                                              | user message 2026-11-28           | criteria 1, 2     |
| 2   | Publication preparation | Filed as issue #15 (machine paths in task packets, privacy check, private vulnerability reporting, making the repository public); not part of this change | agent; user's go-ahead 2026-11-28 | out of scope      |
| 3   | Which SPDX form         | `AGPL-3.0-only`                                                                                                                                           | interview 2026-11-28              | criterion 2       |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                                                                                                                                                                  |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | `LICENSE` holds the unmodified text from gnu.org, with no copyright line and no "how to apply" edits                                                                                                                                                                                                      |
| P2  | The field `license` sits in `package.json` directly after `"private": true,`                                                                                                                                                                                                                              |
| P3  | No license headers in source files; the root file and the field are the notice                                                                                                                                                                                                                            |
| P4  | No documentation change: no document states a license or says that none exists (grep above)                                                                                                                                                                                                               |
| P5  | The statement on dependency license compatibility is the author's inference from the FSF compatibility list, not legal advice, and no rule is added to the constitution; rule 13 covers direct dependencies only, so a license check of transitive dependencies is an open point (follow-up on issue #15) |

**Open questions:** None.

**Execution agreement:** **Inherited policy:** `docs/CONSTITUTION.md` at `c1b10f0`, sections 3 to 7; all rules of section 3 apply, notably: rule 13 (no dependency is added), rule 16 (low: no competition), rule 17 (the review follows `lorenzh:reviewing-changes`; the report is saved as `review.md` in the change folder and `## Outcome` of this file summarises it), rule 18 (no document under `docs/` is written), rule 19 (configuration and a text file: executable observations replace tests), rule 20 (no listed boundary). Surface: native Agent tool, confirmed in changes 001 to 006 (models `sonnet`, `opus`, `fable`; fresh context per worker; shared worktree; effective model self-reported by the worker). Limitation: all workers are Anthropic models, so there is no cross-provider review; author, challenger, implementer and verifier are separate contexts. Unexpected decisions: anything that changes the license, the SPDX form, the file name or location, or adds a file or a field beyond the two named is product behaviour: ask the Spec approver and wait; wording of the records is technical. Required human gate: Spec approval by Lorenz Hilpert; no Plan. Publication: draft PR to `main` before the Spec gate with `Closes #7`; the one-task verifier delivers and marks the same PR ready after the job `ci` of the head commit is green; a red `audit` job is named in the delivery report and does not block; `bun audit` runs at branch head with the other head gates; the agent never merges. Limits: 3 attempts, 3 branch cycles, 3 publication attempts; terminal failure as in the header.
**New policy answers and permanence:** None.
**Cold spec verdict:** not-ready at `5cfeb77` (Opus 5.5, native Agent tool, cold context; 1 blocking, 8 non-blocking findings; the checks of criteria 1 to 5 ran and passed in a throwaway copy). Resolutions:

| #   | Finding                                                                        | Resolution                                                                      |
| --- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| 1   | Report location contradicted rule 17                                           | `review.md` and `pr.md` named in the agreement, the commit list and criterion 5 |
| 2   | `-only` stated only in the SPDX field (license text § 14); sentence overstated | Summary softened; § 14 named under "Bitte prüfen"                               |
| 3   | "Dienst" sentence inaccurate (AGPL § 13)                                       | Reworded to the complete source of a modified version                           |
| 4   | Workspace manifests open                                                       | Named under "Bitte prüfen"; decided when the first package exists               |
| 5   | Rule 13 covers direct dependencies only                                        | Stated in P5; follow-up on #15                                                  |
| 6   | Criteria 2 and 5 not rerunnable after the commit                               | Compared with `c1b10f0`                                                         |
| 7   | Documentation not wired to rule 12                                             | Criterion 7, last, labelled; all of section 3 applies                           |
| 8   | Audit head gate and delivery rule missing                                      | Baseline row and publication clause                                             |
| 9   | `node` instead of Bun                                                          | `bun -e`                                                                        |

**Focused spec recheck:** at `284501d`: ready; findings 1 to 9 resolved; one non-blocking regression (criterion 5 only sees an untracked `LICENSE` after staging) and two nits (a German term, the transitive dependency point missing from the summary) corrected afterwards. The one permitted recheck is used.
**Gate state:** approved
**Presented version:** `dd6357e`
**Publication evidence:** draft https://github.com/lorenzh/pulk/pull/16, head `dd6357e`, target `main`, draft; `gh pr view`; 0/3 failed attempts
**Approved by:** Lorenz Hilpert on 2026-11-28, version `dd6357e`.

## Execution decisions

None.

# Context packet

## Rules in force

| Source            | Rule, verbatim                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| Constitution §3.1 | Code comments, commit messages, branches, PR title, body and comments use English.                    |
| Constitution §3.3 | Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.                                 |
| Constitution §3.5 | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. |
| Constitution §3.7 | Do not skip git hooks (`--no-verify`).                                                                |
| Contract          | Anything beyond the two files and the one line named here is not yours to decide: stop and report it. |

## Files to read

| Path           | Why                          |
| -------------- | ---------------------------- |
| `package.json` | Receives the `license` field |
| `bun.lock`     | Must stay unchanged          |

## Files this task may change

- `LICENSE` — new
- `package.json` — one added line

**Out of bounds:** every other file.
**Workspace:** the repository root of the worktree on branch `007-license`. Do not commit; leave edits in the working tree.

## Acceptance criteria

- [x] 1. `LICENSE` is the GNU text byte for byte: `curl -sS https://www.gnu.org/licenses/agpl-3.0.txt -o <temp>`, then `cmp <temp> LICENSE` exits 0, `sha256sum LICENSE` prints `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0`, `wc -l < LICENSE` prints 661, and the first line is `                    GNU AFFERO GENERAL PUBLIC LICENSE` (if the network is missing, the hash decides and the missing `cmp` is recorded as not-checkable)
- [x] 2. `git diff c1b10f0 -- package.json` shows exactly one added line, `+<tab>"license": "AGPL-3.0-only",`, directly after the `"private": true,` line and no removed line; `bun -e 'console.log(require("./package.json").license)'` prints `AGPL-3.0-only`
- [x] 3. `bun install --frozen-lockfile` exits 0 and `git diff --stat bun.lock` is empty
- [x] 4. `bun run fix` leaves `git diff` and the hash of `LICENSE` unchanged, and `bun run check` exits 0
- [x] 5. Outside `docs/specs/007-license/` only `LICENSE` and `package.json` changed: after `git add -A`, `git diff --cached --name-status c1b10f0 -- . ':!docs/specs/007-license'` lists `A	LICENSE` and `M	package.json` and nothing else (on the committed head the same command without `--cached`) (the files of the change folder are the task file, `log.md`, `review.md` and `pr.md`)
- [x] 6. After the push, the job `ci` of the head commit of the pull request is `success` (`gh pr checks <n>`, `gh run view <id> --json jobs`); observed by the verifier or by delivery, recorded in `## Outcome`; a red `audit` job is named in the delivery report and does not block
- [x] 7. Documentation (constitution rule 12; the final criterion): read — no document under `docs/` (outside `docs/specs/`), `CLAUDE.md`, `SECURITY.md` or `.github/` states that pulk has no license or names another license (the grep of the current state is repeated and its output recorded); nothing needs an update, and the record says so with that evidence

## Baseline commands for this surface

**Captured at:** `c1b10f0` — Add CI and branch protection for main (#12)

| Command                                 | Can this task break it?                      | Baseline result                  |
| --------------------------------------- | -------------------------------------------- | -------------------------------- |
| `bun run check`                         | yes — Biome reads `package.json`             | exit 0                           |
| `bun install --frozen-lockfile`         | yes — reads `package.json`                   | exit 0, no change                |
| `bunx lefthook run pre-push --force`    | no — no hook change; deferred to branch head | exit 0                           |
| `bun audit`                             | no — no dependency change; head gate         | exit 0                           |
| `bun run typecheck`, `bun test` by hand | no                                           | known-red: TS18003, 0 test files |
| `gh run list --commit c1b10f0`          | no                                           | CI `success` (push to `main`)    |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

The verifier writes both verdicts after independent reports exist, appends the log row, commits `LICENSE`, `package.json`, this task file, `log.md`, `review.md` and `pr.md`, and delivers (one-task lane).

- **Message:** `007-license task 01: Choose the license`

## Verify log

| Attempt | Criteria met                                | Baseline held | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------- | ------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | yes (1–5, 7; 6 after the push, see Outcome) | yes           | Checked on HEAD `2b6b45e` plus the uncommitted diff (blobs `LICENSE` `be3f7b2`, `package.json` `2b3b4d1`), Bun 1.4.5, 2026-11-28. 1: fresh `curl -sS https://www.gnu.org/licenses/agpl-3.0.txt` exit 0, `cmp` exit 0, `sha256sum LICENSE` `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0`, `wc -l` 661, first line `                    GNU AFFERO GENERAL PUBLIC LICENSE`. 2: `git diff c1b10f0 -- package.json` one added line `+	"license": "AGPL-3.0-only",` after `"private": true,`, no removed line; `bun -e` prints `AGPL-3.0-only`. 3: `bun install --frozen-lockfile` exit 0 ("no changes"), `git diff --stat bun.lock` empty. 4: `bun run fix` "No fixes applied", `git diff` byte-identical before and after, `LICENSE` hash unchanged; `bun run check` exit 0. 5: after `git add -A`, `git diff --cached --name-status c1b10f0 -- . ':!docs/specs/007-license'` lists `A	LICENSE`, `M	package.json` only. 7: `grep -rIn -i 'licen[cs]e' docs CLAUDE.md SECURITY.md .github` outside `docs/specs/` finds only `docs/CONSTITUTION.md:63` (rule 13, dependency licenses); no document states that pulk has no license or names another license; nothing needs an update. |

**Verifier:** requested `opus` (native Agent tool, Anthropic, inherited effort); effective Opus 5.5 (`claude-opus-5-5`, self-reported); cold context, no implementer reasoning received
**Verdict:** met

## Task review

| #   | Question                               | Answer | Evidence                                                                                                                                                                                                                                                                                           |
| --- | -------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Rules in force obeyed?                 | yes    | §3.1: the added text is the license file and an SPDX value, records are English; §3.3: only Bun was used (`bun install`, `bun -e`); §3.5: `bun run check` exit 0; §3.7: no commit by the implementer, the verifier commits with hooks; contract: only the two named files and the one line changed |
| 2   | Stayed inside the surface?             | yes    | Changed paths outside the change folder: `LICENSE` (new), `package.json` (one line); `bun.lock` unchanged                                                                                                                                                                                          |
| 3   | Work finished?                         | yes    | Criteria 1–5 and 7 met above; no placeholder in `LICENSE` (byte-identical to gnu.org)                                                                                                                                                                                                              |
| 4   | Diff legible without author reasoning? | yes    | `package.json` line 4 `"license": "AGPL-3.0-only",` names its purpose; `LICENSE` is the published GNU text                                                                                                                                                                                         |

**Verdict:** clean

| Note | Mark | Why |
| ---- | ---- | --- |
| None | —    | —   |

## Outcome

Full report: [review.md](review.md), `## Cycle 1`.

**Verdict:** clean (review verdict `approve`; 0 findings, 0 discarded)
**Cycle count:** 1 of 3
**Checked head:** `26a29628efd6e976e0891bddb8eae68577c68293` (tested surface: `LICENSE` blob `be3f7b2`, `package.json` blob `2b3b4d1`; later commits on this branch are record-only and change neither file)
**Passes:** comprehension — the diff is a verbatim license file and one SPDX field, legible without author reasoning; criteria 1–5 and 7 are visible in the diff and their commands. Correctness — the branch delivers the contract; `AGPL-3.0-only` is a valid, non-deprecated SPDX identifier (SPDX license list) and matches the version 3 text in `LICENSE`; no contradiction with the constitution (rule 13 governs dependency licenses only), `SECURITY.md`, the docs or `package.json` (`"private": true` stays). Criterion 6: CI run 46131457240 on `26a2962`, job `ci` success with steps check, typecheck and test success; Audit run 46131457228 job `audit` success; `gh pr checks 16`: `ci pass`, `audit pass`.
**Head gates:** at `26a2962`: `bun run check` exit 0; `bun install --frozen-lockfile` exit 0, no change; `bunx lefthook run pre-push --force` exit 0; `bun audit` exit 0, no vulnerabilities (48 packages); `bun run typecheck` by hand exit 2 (TS18003) and `bun test` by hand exit 1 (0 test files), both known-red as in the baseline.
**Delivery disposition:** ready — the verifier delivers the same PR #16 and marks it ready; the agent does not merge.
