# Branch review — 022-hook-glob

## Cycle 1

Reviewed state: `0454bc7` plus the uncommitted implementation of task 01 (blobs in the Verify log of `task.md`); committed afterwards as the task commit with no change to the reviewed files
Base (merge-base): `026440ff3ed3c6aa9fd0e234d06e1491ba8782d7`
CI run belongs to: none yet; the pull request is a draft (K7). The task commit is checked after ready (criterion 8).

Lane: one task (minor). This report is the task review of the one-task verifier; the cold branch review of rule 17 appends its own cycle report.

### One Minute

**approve.** The job `biome` of `pre-commit` has lost its `glob:` and now hands every staged file to Biome, which picks what `bun run check` checks. In scratch repositories the verifier reproduced the bug at BASE (seven badly formatted `.mts`, `.cts`, `.mjs`, `.cjs`, `.md`, `.yml`, `.yaml` files committed as staged, `biome check .` exit 1, a CommonJS parse error let through) and the fix with the change (all seven fixed, `biome check .` exit 0, the parse error rejected). `docs/design/` stays excluded, unknown and binary files are skipped, partial staging, renames and paths with spaces work. `CLAUDE.md` and the constitution (K10) read as P2 to P5.

- Findings: 0 needs fix · 0 should fix · 0 can fix · 0 legacy
- CI: none on the draft (K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 5, 9, 12, 17, 19, sections 4 and 8), the contract `docs/specs/022-hook-glob/task.md`
- Security: no trust boundary (rule 20); no local path or email in a repository file
- Criteria: 7 of 8 checked [OK]; criterion 8 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Cross-family rule NOT MET: author and reviewer are both Anthropic models (no other family in this lane)

### CI result

No CI run: the pull request is a draft (K7). Local gates at the working tree:

| Gate                                 | Result | Output                                                     |
| ------------------------------------ | ------ | ---------------------------------------------------------- |
| `bun run fix`                        | [OK]   | "No fixes applied"; `git diff` byte-equal before and after |
| `bun run check`                      | [OK]   | exit 0, "Checked 131 files … No fixes applied"             |
| `bun run typecheck`                  | [OK]   | exit 0                                                     |
| `bun test`                           | [OK]   | exit 0, 55 pass, 0 fail, lines 99.39 % overall             |
| `bunx lefthook run pre-push --force` | [OK]   | exit 0, typecheck and test                                 |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                                 | Status  | Evidence                                                                                                                                                   |
| --- | --------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Probes unformatted at BASE, formatted with the change; parse error rejected | [OK]    | BASE: "(skip) no files for inspection", seven files as staged, `biome check .` exit 1, `bad.cjs` exit 0; change: "Fixed 7 files", exit 0, `bad.cjs` exit 1 |
| 2   | Excludes hold; deletion-only commit skips the job                           | [OK]    | `tokens.css` and `bunfig.toml` `cmp`-identical, "Checked 0 files"; deletion: "(skip) no files for inspection"                                              |
| 3   | Partial staging, rename, space in path, binary file                         | [OK]    | ` M docs/part.md`, empty stash; `README.md => README2.md`, `## Bad`; `# T`; `img.png` "Checked 0 files", `cmp`-identical                                   |
| 4   | Hook diff only P1                                                           | [OK]    | two comment lines added, `glob:` removed                                                                                                                   |
| 5   | Only allowed files                                                          | [OK]    | `CLAUDE.md`, `docs/CONSTITUTION.md`, `lefthook.yml`; no untracked file                                                                                     |
| 6   | Documents read as P2–P5; old wording gone; other documents still true       | [OK]    | verbatim comparison; grep exit 1; `git diff -w --word-diff` only the P3–P5 words and separator dashes; frontmatter unchanged                               |
| 7   | Gates                                                                       | [OK]    | see CI result                                                                                                                                              |
| 8   | `ci` success after ready                                                    | pending | observed at delivery (K7)                                                                                                                                  |

### Findings

None.

### Checked

- Explicit paths keep Biome's excludes: Biome would reformat the appended `tokens.css` rule (`biome format --stdin-file-path` gives `.a {` / `color: red;`), yet the hook checked 0 files and committed it as staged, so `files.includes` holds for paths passed by the hook.
- The rejection path: with `stage_fixed: true` a Biome error still fails the commit (exit 1 on `bad.cjs`), so the new rule 5 sentence "rejects the commit when an error remains" is true.
- K10 row: number after K8 as the contract fixes it (K9 reserved by change 010; renumbering is the main session's execution decision if 022 merges first), date of approval, approver and reason as P5, column layout as the other rows.
- No other document describes the hook wrongly: `grep -rn "pre-commit\|Lefthook" CLAUDE.md docs .claude packages --exclude-dir=specs` finds the new lines and `docs/tech-stack.md:38` ("`pre-commit` runs Biome"), which stays true; `docs/ci.md:69` and `.claude/skills/exporting-design/SKILL.md:101` stay true.
- Biome writes `*  item` as `-  item` (keeps the two spaces); `biome check .` accepts that, so it is Biome's formatting, not a hook gap.
- Privacy: `git diff 026440f -- .` has no `/home/`, `/root/`, `/tmp/`, `/Users/` or email (grep exit 1).

### Not checked

- Criterion 8 (CI after ready).

### Models and effort

| Role               | Model                                        | Family    | Effort    |
| ------------------ | -------------------------------------------- | --------- | --------- |
| Implementer        | Sonnet 5.5 (`claude-sonnet-5-5`, per record) | Anthropic | inherited |
| Verifier, reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported)  | Anthropic | inherited |

Cross-family rule NOT MET (Anthropic only).

### VERDICT: APPROVE

approve

## Branch review, cycle 1

Reviewed commit: `7f759d049a428d6b18d7d244c6f321418fe312ac` (`ccr-9773bbea-czu6mt`, 2026-11-29)
Base (merge-base): `026440ff3ed3c6aa9fd0e234d06e1491ba8782d7`
CI run belongs to: `7f759d049a428d6b18d7d244c6f321418fe312ac` SAME; CI and Audit are `skipped` there (draft pull request, K7). CI has not run on this commit.

Lane: one task (minor). Cold branch reviewer of constitution rule 17, skill `lorenzh:reviewing-changes`; wrote none of the change.

settings: small-diff=50/3 (default)
settings: ci-local-minutes=15 (default)
settings: comparable-places=3 (default)
settings: reviewer-router=ask (default)

### One Minute

**approve with suggestions.** Without `glob:` the job `biome` hands every staged file to Biome, which fixes `.mts`, Markdown and YAML, keeps `docs/design/` byte-identical, skips unknown files and rejects a parse error; at BASE the same probes reach `HEAD` unformatted. Large commits, mixed deletions and Markdown edge cases pass. Every document names the hook truly; K10 follows K9 of change 010 in order of approval. No finding; the suggestion status comes only from criterion 8, which cannot be checked before ready.

- Findings: 0 needs fix · 0 should fix · 0 can fix · 1 legacy
- CI: GitHub Actions at `7f759d0`: CI `skipped` (job `ci` skipped), Audit `skipped` (draft, K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 5, 7, 12, 17, 18, sections 4 and 8), the contract `docs/specs/022-hook-glob/task.md`, `lefthook.yml`, `biome.json`, the contract of change 010 on `origin/010-package-boundary-script`
- Security: no trust boundary touched; no local path, email or name added outside `docs/specs`
- Criteria: 7 of 8 [OK]; criterion 8 [NOT-CHECKABLE] before ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), cold branch reviewer
- Not checked: criterion 8 (CI after ready); the merge with change 010

### CI result

Source: `gh run list --commit 7f759d049a428d6b18d7d244c6f321418fe312ac` → run 46255518645 CI `completed/skipped`, run 46255518638 Audit `completed/skipped`. Local gates at the clean working tree, equal to head:

| Gate                                 | Result | Output                                                   |
| ------------------------------------ | ------ | -------------------------------------------------------- |
| `bun run check`                      | [OK]   | exit 0, "Checked 132 files … No fixes applied"           |
| `bun run typecheck`                  | [OK]   | exit 0, `tsc --noEmit`                                   |
| `bun test`                           | [OK]   | exit 0, 55 pass, 0 fail, 100 % functions, 99.39 % lines  |
| `bunx lefthook run pre-push --force` | [OK]   | exit 0, typecheck and test passed                        |
| `bun audit`                          | [OK]   | exit 0, "No vulnerabilities found (checked 50 packages)" |

### Acceptance criteria

Scratch repository from `git archive HEAD`, `git init`, local identity, `bun install`, `bunx lefthook install`, `git add -A`, `git commit -m base` (hook ran, exit 0); Biome 2.6.9, Lefthook 2.2.4. Removed after the review.

| #   | Criterion (short form; verbatim in task.md)                   | Status          | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --- | ------------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Red at BASE, green with the change; a parse error is rejected | [OK]            | head: `x.mts`, `docs/probe.md`, `probe.yml` in one commit: exit 0, "Checked 3 files … Fixed 3 files", `HEAD` has `export const a = { b: 1 };`, `# Title`, `a: 1` / `  - x`; status empty; `biome check .` exit 0. `bad.ts` (`{b:1` unclosed): exit 1, "Code formatting aborted due to parsing errors". BASE hook (`lefthook.yml` of `026440f`): `.mts`, `.md` and `bad.cjs` exit 0, "(skip) no files for inspection", committed as staged, `biome check .` exit 1 |
| 2   | Excludes hold                                                 | [OK]            | `docs/design/tokens.css` with `/* x */   .a{color:red}` appended, committed with the probes: `git show HEAD:… \| cmp` identical; `Dockerfile`, `run.sh`, `c.toml` committed unchanged; a deletion beside an added `.md`: "Checked 1 file … Fixed 1 file"                                                                                                                                                                                                          |
| 3   | Further probes                                                | [OK]            | 2500 staged `.md` files with 95-character names (about 240 KB of arguments): exit 0, Lefthook split the call ("Checked 1528 files" and "Checked 972 files"), all fixed; Markdown with HTML, a table, nested lists, an unclosed fence, a BOM, CRLF and `.markdown`: "Fixed 4 files", a second `biome check --write` "No fixes applied". Partial staging, rename, spaces and binary: verifier's run                                                                 |
| 4   | Hook diff only the removed `glob:` and the comment            | [OK]            | `git diff 026440f HEAD -- lefthook.yml`: `-glob:` line, two `+#` lines; `run:`, `stage_fixed: true`, `pre-push` unchanged                                                                                                                                                                                                                                                                                                                                         |
| 5   | Only allowed files                                            | [OK]            | `git diff --name-only 026440f -- . ':!docs/specs/022-hook-glob'` → `CLAUDE.md`, `docs/CONSTITUTION.md`, `lefthook.yml`; `git status --porcelain` empty before this report                                                                                                                                                                                                                                                                                         |
| 6   | Documentation and amendment as P2 to P5                       | [OK]            | old-wording grep exit 1; `git diff -w --word-diff` of the constitution: rule 5, the section 4 sentence, the K10 row, separator dashes; first hunk at line 46, frontmatter unchanged; `git grep -nE 'pre-commit\|Lefthook\|bun run fix'` outside `docs/specs` finds only true lines (`docs/tech-stack.md:38`, skill line 101, the new lines)                                                                                                                       |
| 7   | `bun run fix` idempotent; gates exit 0                        | [OK]            | see CI result                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 8   | `ci` success after ready                                      | [NOT-CHECKABLE] | the pull request is a draft; CI runs after ready (K7)                                                                                                                                                                                                                                                                                                                                                                                                             |

### Findings

None.

### Legacy in the surroundings (never blocks)

#### 1. Biome reads a one-key frontmatter as a heading · Biome 2.6.9 Markdown formatter

- Effect: `---`, `title: X`, `---` is formatted to `---`, empty line, `## title: X`. The hook now applies this at commit; `bun run fix` and CI did before.
- Proof: `printf -- '---\ntitle: X\n---\n\n# X\n' | biome format --stdin-file-path=z.md` → `## title: X`. Control: the four-key frontmatter of rule 18 keeps its lines and gains only the empty line every file in `docs/` already has.
- Fix: none needed in this change; rule 18 asks for four keys.

### Checked

- Amendment order: section 8 numbers "in order of approval"; change 010 was approved at `3ffb148` (2026-11-29T10:59:41Z, K9), change 022 at `0454bc7` (11:01:11Z), so K10 is right whichever change merges first. The K10 row has the columns, date and approver of the earlier rows.
- Change 010 on `origin/010-package-boundary-script` holds only its spec folder and ADR 0004; its proposals P10 and P12 edit the `pre-push` block and the section 4 row and Lefthook paragraph, which 022 leaves apart from the first sentence. The task's merge note covers both orders.
- A lint error (`debugger` in a staged `.ts`): commit exit 1; the working tree keeps Biome's safe fixes, as with the old glob.
- Privacy: `git diff 026440f HEAD` has no `/home/`, `/root/`, `/tmp/`, `/Users/` or email outside the verifier's privacy line (grep).
- 4 suspicions without proof discarded.

### Not checked

- Criterion 8: CI runs only after the pull request is marked ready (K7).
- The merge with change 010: not performed; whichever change merges second keeps both edits (task.md, execution agreement).

### Models and effort

| Role                 | Model (runtime-verified)                    | Effort    | Family    |
| -------------------- | ------------------------------------------- | --------- | --------- |
| Cold branch reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | inherited | Anthropic |

Cross-family rule NOT MET: author and reviewer are both Anthropic models.
Round 1 · Base `026440ff3ed3c6aa9fd0e234d06e1491ba8782d7`

### VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none
Next: Merge allowed after ready and a green `ci`. No can-fix finding; criterion 8 is the only open item.

approve with suggestions
