# Task 01: Make the pre-commit hook check what Biome checks

**Origin:** minor-lane request (issue #22, https://github.com/lorenzh/pulk/issues/22)
**Lane triage:** minor lane. One git hook in `lefthook.yml` and the sentences that describe it; no product code, no workspace, no dependency, no workflow, no protocol, pairing, command approval or agent start, no trust boundary. The hook becomes stricter, no gate is lowered or disabled, and no choice of `docs/tech-stack.md` is replaced, so rule 14 needs no ADR. The change edits rule 5 and section 4 of the constitution, so it carries amendment K10.
**Path:** normal (minor lane, not fast). Three existing files change, and a hook changes what it runs on; the fast path is for additive changes only.
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended through K8 (`026440f`)
**Complexity:** low. One line of configuration and four sentences, with behaviour that is observed by commits in a scratch repository. The main session rates it.
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row, low)
**Routes:**

- Cold spec challenge: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort.
- Implement: Sonnet 5.5 (`sonnet`).
- One-task verifier: Opus 5.5 (`opus`).
- Branch review (rule 17): Opus 5.5 (`opus`), cold, after the verifier's commit.
- Main session: Opus 5.5.

**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. 3 task attempts, 3 branch cycles, 3 publication attempts; one packet repair and one unusable-output retry per task before the fallback route.
**Recovery:** a failed verify returns the task to a fresh implementer with the verifier's findings, up to 3 attempts; a `fix first` branch review starts a new branch cycle.
**Terminal failure:** the PR stays a draft marked incomplete, with the unmet checks listed; the main session records the state in `log.md` and reports to the owner.

## Goal

The `pre-commit` hook checks and fixes every staged file that `bun run check` checks, Markdown and YAML included, and the documents describe the hook as it is.

## Current state at `026440f`

Reproduced by the main session on 2026-11-29 with Biome 2.6.9 and Lefthook 2.2.4, in a scratch repository built from `git archive 026440f` (`git init`, `bun install`, which installs the hooks through `prepare`):

1. **The hook.** `lefthook.yml:5` limits the job `biome` to `glob: "*.{js,jsx,ts,tsx,json,jsonc,css}"`; line 6 runs `bunx biome check --write --no-errors-on-unmatched --files-ignore-unknown=true {staged_files}`; line 7 sets `stage_fixed: true`.
2. **The bug.** A commit that stages `export const a  =  {b:1}` as `x.mts` and as `y.ts`, `#  Title\n\n*  item` as `docs/probe.md` and `a:   1\nb:\n    - x` as `probe.yml` exits 0. Only `y.ts` is fixed (Biome "Checked 1 file … Fixed 1 file"); the other three reach `HEAD` unformatted, and `biome check .` on that state reports a format error for each of them, so CI would fail. A valid CommonJS file `x.cjs` (`const a  =  {b:1}`, `module.exports = a`) also reaches `HEAD` unformatted (re-run 2026-11-29). An `export` in a `.cjs` file is not a format case: `biome check` reports the parse error "Illegal use of an export declaration outside of a module" and "Code formatting aborted due to parsing errors"; the hook at `026440f` lets that file through as well.
3. **What Biome checks here.** `biome check . --verbose` at `026440f` checks 128 files: 95 `.md`, 22 `.ts`, 7 `.yml`, 4 `.json`. In a probe directory Biome 2.6.9 reports format errors for badly formatted `.md`, `.markdown`, `.yml`, `.yaml`, `.mts`, `.cts`, `.mjs`, `.cjs` and `.graphql`, and also processes `.html`, `.vue`, `.svelte`, `.astro` and `.grit`. It skips `bun.lock`, `bunfig.toml`, `LICENSE`, `.gitignore`, `.gitkeep` and binary files when they are passed with `--files-ignore-unknown=true` ("Checked 5 files" for those plus four probe scripts and one `.yaml`).
4. **Explicit paths keep the excludes.** `biome check --write --no-errors-on-unmatched --files-ignore-unknown=true docs/design/tokens.json docs/design/bundle.css docs/design/tokens.css` checks 0 files and leaves them byte-identical (sha256), although Biome would reformat all three if it covered them; a `.md` file under `docs/design/` is skipped the same way. A `.ts` file under the git-ignored `node_modules/` passed explicitly is skipped too (`vcs.useIgnoreFile`).
5. **The documents.**
   - `CLAUDE.md:39`: "`pre-commit` runs `biome check --write` on staged files and re-stages the fixes."
   - `CLAUDE.md:41`: "The `pre-commit` hook does not cover Markdown. Run `bun run fix` on changed Markdown files."
   - `docs/CONSTITUTION.md:55`, rule 5: "Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files."
   - `docs/CONSTITUTION.md:87`, section 4: "Lefthook runs Biome on `pre-commit` (not on Markdown)."
   - Still true after the change, so unchanged: `docs/tech-stack.md:38` ("`pre-commit` runs Biome"), `docs/ci.md:69` (the CI step `check`, "including Markdown and YAML"), `.claude/skills/exporting-design/SKILL.md:101` ("Run `bun run fix` on the new Markdown file before committing", which stays harmless and gives the same result as the hook).
6. **Amendment number.** Section 8 ends with K8 (change 011); change 009 (merged in `026440f`) added no amendment. The open change 010 (branch `010-package-boundary-script`, not approved) proposes K9 and edits the same Lefthook paragraph of section 4. This change therefore takes K10.

## In one minute

- Der `pre-commit`-Hook prüft heute nur `js, jsx, ts, tsx, json, jsonc, css`. Biome prüft in `bun run check` (und damit in CI) auch `.mts`, `.cts`, `.mjs`, `.cjs`, Markdown und YAML. Eine schlecht formatierte `.mts`-, `.md`- oder `.yml`-Datei kommt deshalb durch den Commit und fällt erst in CI auf (nachgestellt).
- Deine Entscheidung: Markdown und YAML kommen dazu, der Hook prüft, was `bun run check` prüft.
- Vorschlag: Der Hook verliert seine Dateiliste (`glob`) und gibt alle gestagten Dateien an Biome. Biome wählt selbst aus (seine Sprachen, `files.includes`, `.gitignore`) und überspringt den Rest. So kann die Liste nicht wieder auseinanderlaufen. `docs/design/` bleibt ausgenommen und byteweise gleich (nachgeprüft).
- Dokumente: `CLAUDE.md` und die Constitution (Regel 5, Abschnitt 4) sagen nicht mehr „ohne Markdown". Neue Constitution-Ergänzung K10 (K9 ist von Change 010 vorgemerkt).
- Bitte prüfen: das Weglassen der Liste statt einer längeren Liste (P1), der neue Text von Regel 5 und die Nummer K10.
- Unverändert: CI, `bun run check`, `biome.json`, `pre-push`, Abhängigkeiten.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                   | Answer                                                                                   | Source                                             | Acceptance impact |
| --- | -------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------- | ----------------- |
| 1   | Scope                      | The hook misses `.mts`, `.cts`, `.mjs` and `.cjs`; the documents describe its coverage   | issue #22                                          | criteria 1, 4, 6  |
| 2   | Do Markdown and YAML join? | Yes: the hook checks what `bun run check` checks                                         | owner decision 2026-11-29 ("Markdown + YAML dazu") | criteria 1–3, 6   |
| 3   | Tests                      | No unit test: a configuration and documentation change; executable observations (rule 9) | rule 9, rule 19 ("wiring, … configuration")        | criteria 1–4      |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | `lefthook.yml`: the job `biome` loses its `glob:` line; `run:` and `stage_fixed: true` stay as they are. A comment above the job says: "No glob: every staged file goes to Biome, which checks the files `bun run check` checks (its languages, `files.includes`, `.gitignore`) and skips the rest." Reason: an extension list is what drifted; Biome's own selection cannot drift from `bun run check`. Rejected alternative: a longer list (`*.{js,jsx,ts,tsx,mts,cts,mjs,cjs,json,jsonc,css,md,yml,yaml}`), which also passed every probe but misses `.markdown`, `.yaml` variants or languages Biome adds later. |
| P2  | `CLAUDE.md`: line 39 becomes "`pre-commit` runs `biome check --write` on every staged file and re-stages the fixes. Biome checks the files `bun run check` checks, Markdown and YAML included, and skips the rest." Line 41 is removed.                                                                                                                                                                                                                                                                                                                                                                              |
| P3  | K10, constitution rule 5 (line 55): "Biome formats and lints every file it covers, including Markdown and YAML. Changed files pass `bun run check`. The `pre-commit` hook runs Biome on the staged files it covers: it fixes what Biome can fix and rejects the commit when an error remains." Its Source cell appends `; change 022`.                                                                                                                                                                                                                                                                               |
| P4  | K10, constitution section 4 (line 87): "Lefthook runs Biome on `pre-commit` (not on Markdown)." becomes "On `pre-commit`, Lefthook runs Biome on every staged file that Biome covers, including Markdown and YAML." The rest of the paragraph stays.                                                                                                                                                                                                                                                                                                                                                                 |
| P5  | K10, constitution section 8: one row after K8, dated with the day of approval, approver Lorenz Hilpert: "K10: rule 5 and section 4, `pre-commit` coverage" — "The `pre-commit` hook checks every staged file that Biome covers, Markdown and YAML included (change 022)". Earlier rows stay.                                                                                                                                                                                                                                                                                                                         |

**Open questions:** None.

**New policy answers and permanence:** K10 (proposals P3 to P5) is permanent constitution text once approved: the `pre-commit` hook covers what Biome covers, Markdown and YAML included, and rule 5 no longer asks for `bun run fix` on Markdown before a commit. No other policy changes; no ADR (rule 14: the hook becomes stricter).

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `026440f`, sections 3 to 7. Notably:
  - rule 5 and rule 7: changed files pass `bun run check`; hooks are not skipped (the scratch repositories of the criteria run the real hook);
  - rule 9: configuration and documentation, so executable observations replace tests;
  - rule 12: documentation is the final criterion;
  - rule 17: the branch review follows `lorenzh:reviewing-changes`, saved as `review.md`;
  - rule 18: frontmatter unchanged;
  - rule 20: no trust boundary is touched.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Unexpected decisions:** a change to `biome.json`, to `run:` or `stage_fixed` of the hook, to `pre-push`, to CI, or to any file outside the list is not yours to decide: ask and wait.
- **Amendment number:** K10 assumes change 010 is approved first with K9. If 022 is approved first, the main session renumbers this amendment to K9 before the merge and records it as an execution decision (precedent: `f99facf`). Change 010 (branch `010-package-boundary-script`) proposes edits to the same three files: `lefthook.yml` (a job `boundaries` in `pre-push`), `CLAUDE.md` (the `pre-push` bullet of "Formatting and hooks") and the Lefthook paragraph of constitution section 4. Whichever change merges second merges `main` into its branch and keeps both edits in each file.
- **Required human gate:** Spec approval by Lorenz Hilpert.
- **Publication:**
  - A draft PR with `Closes #22` from `ccr-9773bbea-czu6mt` (harness).
  - The verifier commits; a cold branch review follows (rule 17). The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** not-ready at `c658011` (requested Opus 5.5, effective Opus 5.5, self-reported); blocking the `.cjs` probe (an `export` in CommonJS is a parse error, so "fixed" could only fail); resolved: the probe is valid CommonJS and Current state 2 states Biome's parse error. Five non-blocking notes worked in (lefthook diff criterion, more probes, P3/P4 wording, table realignment, merge note); focused recheck at `0baaa79` (Opus 5.5, self-reported): ready; criterion 1 run red at the base and green with P1, criteria 2–4 and 6 run as written; two wording notes on criterion 6 worked in (separator dashes, "documentation criterion").
**Gate state:** approved
**Presented version:** `11c9fa4`
**Publication evidence:** draft PR #46 (https://github.com/lorenzh/pulk/pull/46)
**Approved by:** Lorenz Hilpert, 2026-11-29 ("Approved")

## Execution decisions

| #   | Decision                                                                       | Reason                                         | Impact            |
| --- | ------------------------------------------------------------------------------ | ---------------------------------------------- | ----------------- |
| 1   | The branch is `ccr-9773bbea-czu6mt`; the folder is `docs/specs/022-hook-glob`. | The harness allows pushes only to that branch. | Links in `pr.md`. |

# Context packet

## Rules in force

| Source             | Rule, verbatim                                                                                                                                                                                                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.5  | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files.                                                                                                                |
| Constitution §3.7  | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                                                                                              |
| Constitution §3.9  | […] A task without this failing-then-passing evidence is not met. Pure documentation and configuration changes are exempt and use an executable observation instead.                                                                                                                                                |
| Constitution §3.12 | […] It updates the `README.md` of each affected package and the project documentation under `docs/` (not `docs/specs/` and not this file) wherever the change made them wrong or incomplete […]. On a one-task minor change, documentation is the final acceptance criterion of that task.                          |
| Constitution §3.18 | Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10).                                                                                                                    |
| Contract           | Never write a local path into a repository file. Scratch repositories live outside the repository and are removed afterwards. Anything beyond the listed files is not yours to decide: stop and report. Section 8 of the constitution is edited only by P5; this change makes the amendment that P3 to P5 describe. |

## Files to read

- `lefthook.yml`, `biome.json`, `package.json`
- `CLAUDE.md`, section "Formatting and hooks"
- `docs/CONSTITUTION.md`: rule 5, section 4 (the Lefthook paragraph), section 8
- `docs/tech-stack.md` (line 38), `docs/ci.md` (line 69), `.claude/skills/exporting-design/SKILL.md` (line 101), to confirm they stay true

## Files this task may change

- `lefthook.yml`
- `CLAUDE.md`
- `docs/CONSTITUTION.md`

**Out of bounds:** everything else, including `biome.json`, `.github/`, `docs/tech-stack.md`, `docs/ci.md` and the skills. **Workspace:** the repository root; do not commit.

## Acceptance criteria

`BASE` is `$(git merge-base HEAD origin/main)`. A scratch repository `<R>` is a directory outside the repository, filled with `git archive <rev> | tar -x -C <R>`, then in `<R>`: `git init`, a local `user.name` and `user.email`, `bun install` (installs the hooks through `prepare`), `git add -A`, `git commit -m base` with the hook. For the change, `<rev>` is `HEAD` and the edited `lefthook.yml` is copied over before `git add -A`. The probe files are:

- `packages/probe/x.mts`: `export const a  =  {b:1}`
- `packages/probe/x.cjs`: `const a  =  {b:1}`, `module.exports = a`
- `docs/probe.md`: `#  Title`, empty line, `*  item`
- `probe.yml`: `a:   1`, `b:`, `    - x`

1. **Red and green.** In `<R>` from `BASE`: stage the four probe files and `git commit -m probe`: exit 0, and `git show HEAD:<file>` prints each file unformatted (red observation). In `<R>` from the change: the same commit exits 0, `git show HEAD:<file>` prints each file formatted by Biome, `git status --porcelain` is empty, and `./node_modules/.bin/biome check .` exits 0. The same holds for `.cts`, `.mjs` and `.yaml` probes. A staged file Biome cannot parse (`export const a  =  {b:1}` as `packages/probe/bad.cjs`, a parse error in a CommonJS file) makes the commit exit non-zero (rejected); at `BASE` the same commit exits 0.
2. **Excludes hold.** In `<R>` from the change: a staged edit of `docs/design/tokens.css` that Biome would reformat (append `/* x */   .a{color:red}`) is committed byte-identical to what was staged (`git show HEAD:docs/design/tokens.css | cmp - <copy>`); a staged edit of `bunfig.toml` passes unchanged; a commit that only deletes a file exits 0 with the job `biome` skipped ("no files for inspection").
3. **Further probes.** In `<R>` from the change, each commit exits 0:
   - partial staging: stage a badly formatted heading added to `docs/probe.md`, then add a second badly formatted heading without staging it, and commit: `HEAD` has the staged heading formatted, the working tree keeps the unstaged heading as written (`git status --porcelain` shows ` M docs/probe.md`), and `git stash list` is empty;
   - a rename with a bad edit (`git mv docs/README.md docs/README2.md`, append `##   Bad`, stage): the commit records a rename (`git show --stat -M HEAD`) and the heading is fixed;
   - a path with spaces (`docs/with space/a b.md` with `#  T`): fixed;
   - an unknown or binary file (`img.png` with a few PNG bytes): Biome reports "Checked 0 files" and the file is committed unchanged.
4. **Hook diff.** `git diff BASE -- lefthook.yml` shows only the removed `glob:` line and the added comment of P1; the lines `run:` and `stage_fixed: true` and the whole `pre-push` block are unchanged.
5. `git diff --name-only BASE -- . ':!docs/specs/022-hook-glob'` lists only files from "Files this task may change", and `git status --porcelain` shows no untracked file outside the change folder.
6. **Documentation and amendment.** `CLAUDE.md` and the constitution read exactly as P2 to P5; `grep -rnE "not cover Markdown|not on Markdown" CLAUDE.md docs .claude --exclude-dir=specs` finds nothing (exit 1); `git diff -w BASE -- docs/CONSTITUTION.md` has hunks only for rule 5, the section 4 sentence, the K10 row and Biome's table re-alignment (appending `; change 022` widens the Source column of rule 5, so Biome re-aligns every row of the section 3 table; that hunk is expected, and `git diff -w --word-diff` shows no other word change in it apart from the dashes of the separator row); the frontmatter is unchanged; `docs/tech-stack.md:38`, `docs/ci.md:69` and `.claude/skills/exporting-design/SKILL.md:101` still describe the hook truly (documentation criterion, rule 12).
7. `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck`, `bun test` and `bunx lefthook run pre-push --force` exit 0.
8. After the PR is marked ready (K7), the job `ci` of its head commit is `success`; observed by delivery.

## Baseline commands for this surface

**Captured at:** `026440f`, before Spec approval: see `log.md`, row "Baseline".

## On success

The verifier writes the Verify log, Task review and Outcome, and the log row, and commits the files of the task, this task file, `log.md` and `review.md`. The branch review appends its report to `review.md`. The main session delivers.

- **Message:** `022-hook-glob task 01: Make the pre-commit hook check what Biome checks`

## Observation record

Implemented by Sonnet 5.5. `BASE` = `026440f`. Scratch repositories `<tmp>/i22/base` (`git archive 026440f`) and `<tmp>/i22/new` (`git archive HEAD` plus the edited `lefthook.yml`), each with `git init`, local identity, `bun install`, `git add -A`, `git commit -m base` (exit 0 with the hook).

1. **Red and green.** Probes: `packages/probe/x.mts`, `x.cts`, `x.cjs`, `x.mjs`, `docs/probe.md`, `probe.yml`, `probe.yaml`; commit `probe`.
   - Red at BASE: exit 0, the job `biome` printed "(skip) no files for inspection", `git show HEAD:<file>` printed all seven unformatted (`export const a  =  {b:1}`, `#  Title`, `a:   1`), `biome check .` exit 1 ("Some errors were emitted while running checks"). Staged `packages/probe/bad.cjs`: commit exit 0.
   - Green with the change: exit 0, "Checked 7 files … Fixed 7 files", `HEAD` has `export const a = { b: 1 };`, `# Title`, `a: 1` / `b:` / `  - x`; `git status --porcelain` empty; `biome check .` "Checked 138 files … No fixes applied", exit 0. Staged `bad.cjs`: commit exit 1 (rejected).
2. **Excludes hold.** Appended `/* x */   .a{color:red}` to `docs/design/tokens.css` and a comment to `bunfig.toml`: Biome "Checked 0 files", exit 0; `git show HEAD:... | cmp` identical for both. Deleting `docs/probe.md` alone: exit 0, "biome (skip) no files for inspection".
3. **Further probes** (all exit 0):
   - partial staging: `HEAD` has `# One`; working tree still `# One` / `##   Two`; status ` M docs/probe.md`; `git stash list` empty.
   - rename with `##   Bad`: `docs/{README.md => README2.md}` in `git show --stat -M HEAD`; heading is `## Bad`.
   - `docs/with space/a b.md`: `# T`.
   - `img.png`: "Checked 0 files", committed byte-identical (`cmp`).
4. **Hook diff.** `git diff 026440f -- lefthook.yml`: two added comment lines, one removed `glob:` line; `run:`, `stage_fixed: true`, `pre-push` unchanged.
5. **Files.** `git diff --name-only 026440f -- . ':!docs/specs/022-hook-glob'` lists `CLAUDE.md`, `docs/CONSTITUTION.md`, `lefthook.yml`; `git status --porcelain` shows only those three modified files and no untracked file.
6. **Documentation.** P2 to P5 applied with the wording of the contract (rule 5 Source cell now ends `; change 022`; K10 row dated 2026-11-29 after K8). `grep -rnE "not cover Markdown|not on Markdown" CLAUDE.md docs .claude --exclude-dir=specs` exit 1. `git diff -w --word-diff` of the constitution: only rule 5, the section 4 sentence, the K10 row and the table re-alignment. Frontmatter untouched. `docs/tech-stack.md:38`, `docs/ci.md:69` and the skill line 101 read unchanged and stay true.
7. **Gates.** `bun run fix` (Fixed 1 file: the table re-alignment), then no further diff; `bun run check`, `bun run typecheck`, `bun test` (55 pass) and `bunx lefthook run pre-push --force` all exit 0.
8. Not observed here (delivery).

Judgement calls: P1's comment is wrapped over two lines (the contract text is one sentence; line length). The K10 row's date is the approval day 2026-11-29. The scratch repos were built from `HEAD`, which has the unedited documents; only the hook matters for the probes. In the probe `docs/probe.md`, Biome rewrites `*  item` to `-  item`.

## Verify log

Attempt 1, 2026-11-29. Checked head `0454bc7` plus the uncommitted implementation; blobs `lefthook.yml` `e4a6534dce99`, `CLAUDE.md` `8824287dbd7e`, `docs/CONSTITUTION.md` `af88c7bbfb15`. BASE `026440f` (`git merge-base HEAD origin/main`). The Observation record was not reused; every row below is the verifier's own run. Scratch repositories outside the repository, written `<scratch>/base` (`git archive 026440f`) and `<scratch>/new` (`git archive HEAD` plus the three edited files copied over, `lefthook.yml` `diff`-equal to the working tree), each with `git init`, local identity, `bun install`, `bunx lefthook install`, `git add -A`, `git commit -m base` (hook ran, exit 0). Biome 2.6.9, Lefthook 2.2.4.

| #   | Met     | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | yes     | Probes `packages/probe/x.mts`, `x.cts`, `x.mjs`, `x.cjs` (CommonJS), `docs/probe.md`, `probe.yml`, `probe.yaml`, one commit. Red at BASE: exit 0, "biome (skip) no files for inspection", `git show HEAD:<file>` prints all seven as staged (`export const a  =  {b:1}`, `#  Title` / `*  item`, `a:   1` / `    - x`), `biome check .` exit 1; staged `bad.cjs` commit exit 0. Green in `<scratch>/new`: exit 0, "Checked 7 files … Fixed 7 files", `HEAD` has `export const a = { b: 1 };`, `const a = { b: 1 };` / `module.exports = a;`, `# Title` / `-  item`, `a: 1` / `b:` / `  - x`; `git status --porcelain` empty; `biome check .` exit 0, "Checked 138 files … No fixes applied". Staged `bad.cjs`: exit 1, "Illegal use of an export declaration outside of a module", "Code formatting aborted due to parsing errors". |
| 2   | yes     | `docs/design/tokens.css` with `/* x */   .a{color:red}` appended (Biome would reformat it: `biome format --stdin-file-path=z.css` gives `.a {` / `color: red;`) and a comment appended to `bunfig.toml`, one commit: "Checked 0 files", exit 0; `git show HEAD:<file> \| cmp - <copy>` identical for both. A commit that only deletes `docs/probe.md`: exit 0, "biome (skip) no files for inspection".                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 3   | yes     | All exit 0. Partial staging (`docs/part.md`, a new file, since `docs/probe.md` was deleted by criterion 2): staged `#  One`, unstaged `##   Two`; `HEAD` has `# One`, working tree `# One` / `##   Two`, status ` M docs/part.md`, `git stash list` empty. Rename: `git show --stat -M HEAD` shows `docs/{README.md => README2.md}`, last line `## Bad`. `docs/with space/a b.md`: `# T`. `img.png` (PNG header bytes): "Checked 0 files", `cmp` identical. Final `git status --porcelain` empty.                                                                                                                                                                                                                                                                                                                                   |
| 4   | yes     | `git diff 026440f -- lefthook.yml`: two added comment lines (P1's sentence, wrapped), one removed `glob:` line; `run:`, `stage_fixed: true` and `pre-push` unchanged.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 5   | yes     | `git diff --name-only 026440f -- . ':!docs/specs/022-hook-glob'` → `CLAUDE.md`, `docs/CONSTITUTION.md`, `lefthook.yml`; `git status --porcelain` shows those three and `task.md` modified, no untracked file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 6   | yes     | `CLAUDE.md:39` reads P2 verbatim, the old line 41 is gone. Rule 5 reads P3 verbatim, Source `established: biome.json, Biome 2.6.9 behaviour, lefthook.yml; change 022`. Section 4 line 87 reads P4, rest of the paragraph unchanged. K10 row after K8: `2026-11-29` (approval day), "K10: rule 5 and section 4, `pre-commit` coverage", P5's reason, `Lorenz Hilpert`; same columns as the other rows, earlier rows unchanged. `git diff -w --word-diff=porcelain` of the constitution: only those words plus the separator dashes. Frontmatter unchanged. Old-wording grep exit 1; `grep -rn "pre-commit\|Lefthook" CLAUDE.md docs .claude packages --exclude-dir=specs` finds only the new lines and `docs/tech-stack.md:38`; that line, `docs/ci.md:69` and the skill line 101 stay true.                                        |
| 7   | yes     | `bun run fix` "No fixes applied", `git diff` `cmp`-equal before and after; `bun run check` exit 0 (131 files); `bun run typecheck` exit 0; `bun test` exit 0, 55 pass, 0 fail, 99.39 % lines; `bunx lefthook run pre-push --force` exit 0 (typecheck, test).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 8   | pending | observed at delivery after ready (K7).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

Both scratch repositories were removed after the probes.

Verifier corrections: none.

Privacy: `git diff 026440f -- .` has no `/home/`, `/root/`, `/tmp/`, `/Users/` or email (grep exit 1).

**Verifier:** requested `opus` (native Agent tool, Anthropic, inherited effort); effective Opus 5.5 (`claude-opus-5-5`), self-reported
**Verdict:** met (criteria 1–7; 8 pending at delivery)

## Task review

| #   | Question                               | Answer | Evidence                                                                                                                                                            |
| --- | -------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Rules in force obeyed?                 | yes    | §3.5 check exit 0, `fix` idempotent; §3.7 hooks ran in the scratch commits; §3.9 red/green observation (decision 3); §3.12 criterion 6; §3.18 frontmatter unchanged |
| 2   | Stayed inside the surface?             | yes    | criterion 5; `biome.json`, `run:`, `stage_fixed`, `pre-push` and CI untouched                                                                                       |
| 3   | Work finished?                         | yes    | criteria 1–7 met; 8 is observed after ready by contract                                                                                                             |
| 4   | Diff legible without author reasoning? | yes    | each hunk maps to P1–P5; the rest of the constitution diff is Biome's table re-alignment                                                                            |

**Verdict:** clean. No findings; full report in [review.md](review.md).

## Outcome

**Status:** done
**Verify attempts:** 1 / 3
**Verdict:** clean (review verdict `approve`: 0 needs fix, 0 should fix, 0 can fix)
**Checked state:** head `0454bc7` plus the implementation (blobs in the Verify log), no correction; committed as the task commit
**Head gates:** `bun run check` exit 0; `bun run typecheck` exit 0; `bun test` exit 0 (55 pass); pre-push exit 0
**Criterion 8:** pending; observed by delivery after ready (K7)
