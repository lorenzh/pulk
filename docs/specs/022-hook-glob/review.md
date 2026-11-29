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
