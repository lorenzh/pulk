# Branch review — 041-cli-test-cleanup

## Cycle 1

Reviewed state: `344f606` plus the uncommitted implementation of task 01 (blobs in the Verify log of `task.md`); committed afterwards as the task commit with no change to the reviewed files
Base (merge-base): `0405d18eaeff5aa7b8e9a96f796488e94d6a0eec`
CI run belongs to: none yet; the pull request is a draft (K7). The task commit is checked after ready (criterion 6).

Lane: one task (minor). This report is the task review of the one-task verifier; the cold branch review of rule 17 appends its own cycle report.

### One Minute

**approve.** Both findings of issue #41 are fixed as P1–P4 describe: `cli.test.ts` creates its temp directory in `beforeAll`, so a name filter that skips the block leaves nothing behind; a failed `--out` write prints `error: <out>: cannot write (<code>)` once, for `tokens-css` and `render`. The red runs at BASE and the green runs now were reproduced by the verifier.

- Findings: 0 needs fix · 0 should fix · 0 can fix · 0 legacy
- CI: none on the draft (K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 9, 11, 12, 17, 19, section 4, commit cadence), the contract `docs/specs/041-cli-test-cleanup/task.md`
- Security: no trust boundary (rule 20); no local path or email in a repository file
- Criteria: 5 of 6 checked [OK]; criterion 6 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Cross-family rule NOT MET: author and reviewer are both Anthropic models (no other family in this lane)

### CI result

No CI run: the pull request is a draft (K7). Local gates at the working tree:

| Gate                                 | Result | Output                                                     |
| ------------------------------------ | ------ | ---------------------------------------------------------- |
| `bun run fix`                        | [OK]   | "No fixes applied"; `git diff` byte-equal before and after |
| `bun run check`                      | [OK]   | exit 0, "Checked 116 files … No fixes applied"             |
| `bun run typecheck`                  | [OK]   | exit 0                                                     |
| `bun test`                           | [OK]   | exit 0, 55 pass, 0 fail, lines 99.39 % overall             |
| `bunx lefthook run pre-push --force` | [OK]   | exit 0, typecheck and test                                 |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                               | Status  | Evidence                                                                                                                        |
| --- | ------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Filtered and plain `bun test` leave no `design-export-cli-*`; red at BASE | [OK]    | BASE worktree: `-t parseValues` 1, `cli.test.ts -t zzz` 1, plain 0; working tree: 0, 0, 0                                       |
| 2   | Unwritable `--out`: exit 1, `error: <out>: cannot write (ENOENT)\n`       | [OK]    | new test red at BASE (input prefix plus Bun's message), green now; `od -c` of stderr; `render` run for real; stdout `cmp`-equal |
| 3   | Only allowed files                                                        | [OK]    | `README.md`, `src/cli.ts`, `src/cli.test.ts`; no untracked file                                                                 |
| 4   | Gates                                                                     | [OK]    | see CI result                                                                                                                   |
| 5   | README error sentence true for `--out` write errors                       | [OK]    | sentence read; holds for `tokens-css` and `render`, `copy` has no `--out`                                                       |
| 6   | `ci` success after ready                                                  | pending | observed at delivery (K7)                                                                                                       |

### Findings

None.

### Checked

- Only `--out` write errors change: `write` catches around `writeFileSync` only; the stdout branch and `runCopy` are untouched; in `runTokensCss` the `JSON.parse` and `tokensCss` errors keep the input prefix inside the `try`, and `write` now runs after it, so its error is not prefixed. Invalid input with an unwritable `--out` still reports the input error first.
- `render` reaches the message through `write` with no further change: `cli.ts:92` calls `write(result.html, …)` outside any `try`, and a real run in the sandbox with `--out <scratch>/nodir/x.html` printed `error: <scratch>/nodir/x.html: cannot write (ENOENT)`, exit 1.
- Fallback without a code: `code ?? message`, as in `readInput`. Every `fs` error from `writeFileSync` with a string path and string data carries a code (`ENOENT`, `EISDIR` probed); only a non-system error lacks one, and its message is the only cause available.
- `let css: string` is definitely assigned: the `catch` always throws (typecheck exit 0).
- Rule 19: the one new test serves criterion 2 through the CLI's public interface and checks exit code and exact stderr; it creates no browser. Decision 3 honoured: no test for P1; the `beforeAll` change is shown by the counting runs of criterion 1.
- Privacy: `git diff 0405d18 -- .` has no `/home/`, `/root/`, `/tmp/`, `/Users/` or email (grep exit 1).

### Not checked

- Criterion 6 (CI after ready).

### Models and effort

| Role               | Model                                        | Family    | Effort    |
| ------------------ | -------------------------------------------- | --------- | --------- |
| Implementer        | Sonnet 5.5 (`claude-sonnet-5-5`, per record) | Anthropic | inherited |
| Verifier, reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported)  | Anthropic | inherited |

Cross-family rule NOT MET (Anthropic only).

### VERDICT: APPROVE

approve

## Branch review, cycle 1

Reviewed commit: `763829a9d419a52406b6629e9d8f0ed1d91a3b22` (`ccr-9773bbea-czu6mt`, 2026-11-29)
Base (merge-base): `0405d18eaeff5aa7b8e9a96f796488e94d6a0eec`
CI run belongs to: `763829a9d419a52406b6629e9d8f0ed1d91a3b22` SAME; CI and Audit are `skipped` there (draft pull request, K7). CI has not run on this commit.

Lane: one task (minor). Cold branch reviewer of constitution rule 17, skill `lorenzh:reviewing-changes`; wrote none of the change.

settings: small-diff=50/3 (default)
settings: ci-local-minutes=15 (default)
settings: comparable-places=3 (default)
settings: reviewer-router=ask (default)

### One Minute

**approve with suggestions.** Both findings of issue #41 are fixed: `cli.test.ts` creates its temp directory in `beforeAll`, so filtered runs leave nothing behind, and an unwritable `--out` prints `error: <out>: cannot write (<code>)` once for `tokens-css` and `render`. Red at BASE and green at head reproduced. No finding; the suggestion status comes only from criterion 6, which cannot be checked before ready.

- Findings: 0 needs fix · 0 should fix · 0 can fix · 0 legacy
- CI: GitHub Actions at `763829a`: CI `skipped` (job `ci` skipped), Audit `skipped` (draft, K7); local gates green
- Rules read: `CLAUDE.md`, the contract `docs/specs/041-cli-test-cleanup/task.md` (rules in force 3.5, 3.7, 3.9, 3.19), issue #41, `packages/design-export/README.md`
- Security: no trust boundary touched; no local path, email or name added outside `docs/specs`
- Criteria: 5 of 6 [OK]; criterion 6 [NOT-CHECKABLE] before ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), cold branch reviewer
- Not checked: criterion 6 (CI after ready)

### CI result

Source: `gh run list --commit 763829a9d419a52406b6629e9d8f0ed1d91a3b22` → run 46245920996 CI `completed/skipped` (job `ci` skipped), run 46245921065 Audit `completed/skipped`. Local gates at the clean working tree, equal to head:

| Gate                                 | Result | Output                                                   |
| ------------------------------------ | ------ | -------------------------------------------------------- |
| `bun run check`                      | [OK]   | exit 0, "Checked 117 files … No fixes applied"           |
| `bun run typecheck`                  | [OK]   | exit 0, `tsc --noEmit`                                   |
| `bun test`                           | [OK]   | exit 0, 55 pass, 0 fail, 100 % functions, 99.39 % lines  |
| `bunx lefthook run pre-push --force` | [OK]   | exit 0, typecheck and test passed                        |
| `bun audit`                          | [OK]   | exit 0, "No vulnerabilities found (checked 50 packages)" |

No `design-export-cli-*` directory before or after the gates.

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                               | Status          | Evidence                                                                                                                                                                                                                                                                                  |
| --- | ------------------------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Filtered and plain `bun test` leave no `design-export-cli-*`; red at BASE | [OK]            | cleaned before each run; head: `-t parseValues` 0 left, `cli.test.ts -t zzz` 0, `cli.test.ts` 0, plain `bun test` 0; scratch worktree at BASE: `-t parseValues` 1, `-t zzz` 1                                                                                                             |
| 2   | Unwritable `--out`: exit 1, `error: <out>: cannot write (ENOENT)\n`       | [OK]            | head test file in the BASE worktree: 3 pass 1 fail (input prefix plus Bun's message); at head 4 pass; by hand exit 1, `od -c` ends `cannot write (ENOENT)\n`; `render` run in the real sandbox: `error: <scratch>/nodir/x.html: cannot write (ENOENT)`, exit 1; writable `--out` → exit 0 |
| 3   | Only allowed files                                                        | [OK]            | `git diff --name-only BASE HEAD -- . ':!docs/specs/041-cli-test-cleanup'` → `README.md`, `src/cli.test.ts`, `src/cli.ts`; `git status --porcelain` empty                                                                                                                                  |
| 4   | Gates                                                                     | [OK]            | see CI result                                                                                                                                                                                                                                                                             |
| 5   | README error sentence true for `--out` write errors                       | [OK]            | sentence holds for `tokens-css` and `render` (criterion 2); `copy` has no `--out` (`unexpected argument`)                                                                                                                                                                                 |
| 6   | `ci` success after ready                                                  | [NOT-CHECKABLE] | the pull request is a draft; CI runs after ready (K7)                                                                                                                                                                                                                                     |

### Findings

None.

### Checked

- Other messages and outputs, head against BASE: `tokens-css` without `--out` is `cmp`-equal to `docs/design/tokens.css` at both; a writable `--out` writes a file `cmp`-equal to it; invalid input with an unwritable `--out` still reports the input error first, exit 1; non-JSON input keeps `<file>: JSON Parse error: …`; `--out` without a value keeps `unexpected argument --out`.
- `--out` naming a directory: head `error: <dir>: cannot write (EISDIR)`; BASE `error: docs/design/tokens.json: EISDIR: …`.
- Missed cases of #41: `writeFileSync` has one caller (`write`); `runCopy` writes to standard output only; `mkdtempSync` occurs only in `cli.test.ts`.
- Rule 19: the one new test serves criterion 2 through the CLI and checks exit code and exact stderr; no browser starts; no test for P1 (decision 3).
- README: the Tests section names no temp directory; no other sentence states the write error.
- Privacy: `git diff BASE HEAD -- . ':!docs/specs'` has no `/home/`, `/root/`, `/tmp/`, `/Users/` or email (grep exit 1).
- 2 suspicions without proof discarded.

### Not checked

- Criterion 6: CI runs only after the pull request is marked ready (K7).

### Models and effort

| Role                 | Model (runtime-verified)                    | Effort    | Family    |
| -------------------- | ------------------------------------------- | --------- | --------- |
| Cold branch reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | inherited | Anthropic |

Cross-family rule NOT MET: author and reviewer are both Anthropic models.
Round 1 · Base `0405d18eaeff5aa7b8e9a96f796488e94d6a0eec`

### VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none
Next: Merge allowed after ready and a green `ci`. No can-fix finding; criterion 6 is the only open item.

approve with suggestions
