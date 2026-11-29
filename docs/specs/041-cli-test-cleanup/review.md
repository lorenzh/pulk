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
