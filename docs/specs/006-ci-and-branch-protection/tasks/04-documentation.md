# Task 04: Documentation

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 2 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by change 004 (9c79e77)
**Complexity:** medium — one new document with several precise statements plus four small edits; last task (constitution rule 12)
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort; models as named in the tiers
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Terminal failure: the PR stays a draft marked incomplete.

## Goal

`docs/ci.md` and the documentation updates exist as B4 and B5 fix them. This is the documentation task of rule 12.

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

#### B4 · Branch protection (described now, applied later)

`docs/ci.md` states the protection that applies once GitHub allows it:

- Required status check `ci`; branches must be up to date before merging; force pushes and deletion of `main` blocked; no required pull request reviews; applies to administrators, so direct pushes to `main` are rejected for the owner too and, in effect, every change needs a pull request, because `ci` runs only there. `audit` is not required. The check name `ci` is the job name; B1 fixes it.
- The command, with this body verbatim (marked in the document as "not executed: HTTP 403 on 2026-11-28"):

  ```text
  gh api -X PUT repos/lorenzh/pulk/branches/main/protection --input - <<'JSON'
  {"required_status_checks":{"strict":true,"checks":[{"context":"ci"}]},"enforce_admins":true,"required_pull_request_reviews":null,"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}
  JSON
  ```

  The document says the command is run by the owner, or by an agent the owner instructs, as soon as the repository is public or on GitHub Pro, and that the first run must be checked with `gh api repos/lorenzh/pulk/branches/main/protection`.
- Until then: the owner merges only when the job `ci` is green, and only the human merges.
- At delivery the agent files the follow-up issue "Enable branch protection for main" with the headings of the planned-work form (constitution rule 8). It carries the command, the trigger condition (public repository or Pro) and the dependency on #6; its number is recorded in `docs/ci.md` and in `pr.md`. `Closes #6` closes the issue of this change; the protection half is tracked in the follow-up.

#### B5 · `docs/ci.md` and documentation updates (documentation task, last)

- New `docs/ci.md` with the frontmatter block of constitution rule 18 (tags reused from `list-tags`, 3 to 6; keywords 5 to 10): the two workflows with their triggers, the job `ci` with its three steps, and the job `audit`; how to run each job locally (`bun run check`, `bun run typecheck`, `bun test --pass-with-no-tests`, `bun audit`); that the audit is not a required check and why; the action references and the tag risk of decision 3; B4 and the follow-up issue; how to read a red run; that a pull request run tests the merge with the base branch and does not start on a merge conflict; that the record-only commit that delivery pushes after "ready" starts a new run, so the owner waits for it before merging, while the logged conclusions are those of the delivered head; that `bun audit` fails for a finding of any severity and needs the network.
- `docs/tech-stack.md`: one row "GitHub Actions" (status `in use`) with the two actions; the SonarQube note changes from "After CI and a server exist" to "After a server exists". These changes are proposed under constitution rule 15: they follow from this spec (reason: CI exists after this change) and replace or remove no choice, so rule 14 requires no ADR.
- `docs/README.md`: one index line for `ci.md`.
- `CLAUDE.md`: a bullet in "Formatting and hooks" that names the two workflows and links `docs/ci.md`.

#### B1 · Workflow `CI` (`.github/workflows/ci.yml`)

- `name: CI`. Triggers: `pull_request` and `push` to `main`. Top-level `permissions: contents: read`. A `concurrency` group per workflow and ref that cancels in-progress runs for pull requests only, never for `main`.
- One job with the id and name `ci` on `ubuntu-latest` with `timeout-minutes: 10`. Its steps, in this order: `actions/checkout@v7`; `oven-sh/setup-bun@v2` with `bun-version: 1.4.5`; `bun install --frozen-lockfile`; then three named steps `check`, `typecheck` and `test`.
  - `check` runs `bun run check`.
  - `typecheck` runs `bun run typecheck` only when `git ls-files '*.ts' '*.tsx'` is not empty (the condition of the `pre-push` hook); otherwise the step succeeds and prints why it skipped.
  - `test` runs `bun test --pass-with-no-tests`.
  - The steps `check`, `typecheck` and `test` carry `if: ${{ !cancelled() }}`, so each runs when an earlier one failed. The job fails when any of them fails.
- No job uses a secret, a token other than the default read-only one, a dependency cache, an artifact or a third-party action beyond the two named. The Bun binary cache that `oven-sh/setup-bun@v2` keeps by default for a pinned version is accepted. No step prints environment variables.
- A `pull_request` run builds the merge commit of the PR with its base branch and reports on the head commit; it does not start while the PR has a merge conflict.

#### B2 · Workflow `Audit` (`.github/workflows/audit.yml`)

- `name: Audit`. Triggers: `pull_request` and `schedule` (daily; the cron minute is not 0). `permissions: contents: read`.
- One job `audit`, `timeout-minutes: 10`, with the same three setup steps (checkout, setup-bun, frozen install), then `bun audit`. It fails when `bun audit` exits non-zero, which it does for a finding of any severity, and it needs the npm registry.

#### B3 · Proof that the workflows work

- The PR of this change shows the checks `ci` and `audit` as successful for its head commit (`gh pr checks <pr>`; `gh run list --commit <head> --json name,conclusion` lists the workflows `CI` and `Audit`), and the job `ci` lists the steps `check`, `typecheck` and `test` as `success` (`gh run view <id> --json jobs`). A failing `audit` is accepted when the delivery report names it (decision 4).
- Control: a throwaway branch `ci-proof` from the PR head with one file that Biome rejects and that is not a `.ts` or `.tsx` file (a `.json` file with a syntax error) is pushed and a draft PR from it to the change branch is opened. The run of that PR concludes with the step `check` and the job `ci` as `failure` while the steps `typecheck` and `test` are `success`. Then the PR is closed without merging and the branch is deleted (`git push origin --delete ci-proof`). The observation is recorded in the task file. No `workflow_dispatch` trigger is added.
- The `schedule` trigger runs only from the default branch and is not observable before the merge; it is verified by reading the YAML.
- Both workflow files parse as YAML and `bun run check` exits 0.

## Files to read

| Path                                                        | Why                                   |
| ----------------------------------------------------------- | ------------------------------------- |
| `CLAUDE.md`, `docs/CONSTITUTION.md`                         | Known project facts and binding rules |
| `package.json`, `lefthook.yml`, `biome.json`, `bunfig.toml` | What the gates run                    |

## Files this task may change

- `docs/ci.md`
- `docs/tech-stack.md`
- `docs/README.md`
- `CLAUDE.md`

**Out of bounds:** every other file.
**Workspace:** `<worktree>`, branch `006-ci-and-branch-protection`. Do not commit; leave edits in the working tree (task 02: see its criteria).

## Acceptance criteria

- [x] 1. `docs/ci.md` exists with the frontmatter block of rule 18 (3 to 6 tags, reused from `node <managing-docs-skill>/scripts/docs.mjs list-tags --root <worktree> --limit 1000` where they fit, 5 to 10 keywords, flow lists, non-empty title and description) and `Status: current` below its title; one tag and one keyword each return it with `query -t` / `query -k` (`--limit 1000`). READ: the section on branch protection says in its own text that the protection is not applied
- [x] 2. It contains every item that B4 and B5 list for it: the workflows with triggers; the job `ci` with its three steps; the job `audit`; how to run each locally; the audit not being required and why; the action references and the tag risk of decision 3; how to read a red run; the merge-with-base-branch and merge-conflict behaviour; the record-only successor run; `bun audit` severity and network; B4 with the required settings, who runs the command, the first-run check, the consequence for administrators, and "until then". The follow-up issue is filed before this task (decision E2): the line `Follow-up issue: #<n>` carries the real number given to you in this packet's note below, and `grep -c 'not yet filed' docs/ci.md` → 0
- [x] 3. The B4 JSON body in `docs/ci.md` equals the spec's body character for character (extract both and `diff`)
- [x] 4. `docs/tech-stack.md` has one new row "GitHub Actions" with status `in use` naming the two actions, and the SonarQube note now reads "After a server exists; adds duplication, coverage history and security analysis"; no other row changes (`git diff -w HEAD -- docs/tech-stack.md`)
- [x] 5. `docs/README.md` has one new index line for `ci.md` and nothing else changes except what the index needs; `CLAUDE.md` has the one bullet in "Formatting and hooks" that B5 states, linking `docs/ci.md`
- [x] 6. READ AGAINST THE SPEC: no statement in `docs/ci.md` goes beyond the spec text (workflow facts match `.github/workflows/ci.yml` and `audit.yml`; nothing claims that branch protection is active)
- [x] 7. Link check over the four edited or new Markdown files: every relative link resolves (shell loop and output in the report)
- [x] 8. `bun run fix` leaves `git diff` unchanged and `bun run check` exits 0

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
- **Message:** `006-ci-and-branch-protection task 04: Documentation`

## Verify log

| Attempt | Criteria met              | Baseline held                                                         | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------- | ------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 1–5, 7, 8 of 8; 6 not met | yes (`bun run check` exit 0; `bun run fix` leaves the diff unchanged) | Criterion 6 not met: `docs/ci.md` line 55 says "Runs for `main` are never cancelled." B1 says the group cancels in-progress runs for pull requests only, never for `main`; with `cancel-in-progress: false` GitHub still cancels a pending run of the same group when a newer run queues, so a queued `main` run can be cancelled. Required change: limit the sentence to in-progress runs, for example "An in-progress run for `main` is never cancelled." Everything else verified: frontmatter 4 tags (all reused) and 10 keywords, `Status: current`; `query -t quality-gates` and `query -k "red run"` return docs/ci.md; JSON body and command `cmp`-equal to the spec and to issue #14 (open, title "Enable branch protection for main"); `Follow-up issue: #14`, `not yet filed` count 0; tech-stack, README and CLAUDE.md diffs as allowed; all relative links resolve                                                       |
| 2       | 1–8 of 8                  | yes (`bun run check` exit 0; `bun run fix` leaves the diff unchanged) | Line 55 now reads "An in-progress run for `main` is never cancelled."; it matches `cancel-in-progress: ${{ github.event_name == 'pull_request' }}` in ci.yml and B1. Re-ran all criteria on the current tree: 4 reused tags and 10 keywords, flow lists, `Status: current`; `query -t quality-gates` and `query -k "red run"` return docs/ci.md; JSON body and full command `cmp`-equal to spec.md and to issue #14 (OPEN, "Enable branch protection for main"); `Follow-up issue: #14`, `not yet filed` count 0; `git diff -w` of tech-stack.md: new `### CI` section with the one GitHub Actions row (in use, both actions) and the SonarQube note, plus Biome re-alignment of its separator row; README one index line, CLAUDE.md one bullet; link loop 22 links OK, 0 FAIL; every workflow and protection statement re-read against ci.yml, audit.yml, B1–B5, decisions 1, 3, 4, K2 and the task 02 record, none goes beyond them |

**Verifier:** requested `opus`, effective Opus 5.5 (self-reported)
**Verdict:** met

## Task review

| Question                         | Answer | Evidence                                                                                                                                           |
| -------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rules obeyed                     | yes    | English text; frontmatter per rule 18 with reused tags; `bun run fix` leaves the diff unchanged and `bun run check` exits 0; no hook skip, no push |
| Stayed inside the surface        | yes    | `git status --short` showed only `docs/ci.md`, `docs/tech-stack.md`, `docs/README.md` and `CLAUDE.md` before the task files were edited            |
| Finished                         | yes    | Criteria 1–8 ticked in attempt 2; the attempt-1 finding (a sentence about cancelled `main` runs that claimed more than B1) is fixed                |
| Legible without author reasoning | yes    | Every statement in `docs/ci.md` traces to B1–B5, decisions 1, 3 and 4, K2, the workflow files or the task 02 record                                |

**Verdict:** clean.

Notes for the branch review:

- `docs/tech-stack.md` gets the GitHub Actions row in a new `### CI` section with its own table header, because each area of that document has its own section; the only other changed line is the Biome re-alignment of the SonarQube table separator.
- `docs/ci.md` says "public or on GitHub Pro" (B4 verbatim); K2 says "public or on a plan that offers it". Both agree: Pro is one such plan.
- `docs/ci.md` gives the cron `17 4 * * *` without saying that GitHub reads it as UTC.
- Issue #14 also mentions #7 (license) as context.

## Note from the main session

The follow-up issue number is filled in by the main session before this task starts: see the line `ISSUE-NUMBER:` below.

ISSUE-NUMBER: 14
