# Branch review — 037-cli-error-messages

## Cycle 1

Reviewed state: `e29b5c704b0cfd09482a140d01639913ab1604a8` plus the uncommitted implementation of task 01 and two verifier corrections (blobs in the Verify log of `task.md`); committed afterwards as the task commit with no further change to the reviewed files
Base (merge-base): `a4d46112a7245cdff56fdacea24b0cb569da974c`
CI run belongs to: none yet; the pull request is a draft (K7). The task commit is checked after ready (criterion 8).

Lane: one task (minor). This report is the task review of the one-task verifier; the cold branch review of rule 17 appends its own cycle report.

### One Minute

**approve.** The three error messages of issue #37 are fixed as P1–P3 describe: `parseValues` turns an undefined or non-object `renderVals()` result into one message checked by the existing `valuesSchema`; `copy` keeps a numeric entity above `0x10FFFF` as text; read errors name the path once with the error code. Each fix has a test that fails at BASE and passes now. Two small test and README issues were corrected in place.

- Findings: 0 needs fix · 0 should fix · 2 can fix (both corrected) · 0 legacy
- CI: none on the draft (K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 9, 11, 12, 17, 19, section 4), the contract `docs/specs/037-cli-error-messages/task.md`
- Security: no trust boundary (rule 20); `sandbox.ts` changes one type only; no local path in a repository file
- Criteria: 7 of 8 checked [OK]; criterion 8 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Cross-family rule NOT MET: author and reviewer are both Anthropic models (no other family in this lane)

### CI result

No CI run: the pull request is a draft (K7). Local gates at the working tree:

| Gate                                 | Result | Output                                         |
| ------------------------------------ | ------ | ---------------------------------------------- |
| `bun run fix`                        | [OK]   | `git diff` byte-equal between two runs         |
| `bun run check`                      | [OK]   | exit 0, "Checked 112 files … No fixes applied" |
| `bun run typecheck`                  | [OK]   | exit 0                                         |
| `bun test`                           | [OK]   | exit 0, 54 pass, 0 fail, lines 99.39 % overall |
| `bunx lefthook run pre-push --force` | [OK]   | exit 0, typecheck and test                     |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                         | Status  | Evidence                                                                                         |
| --- | ------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------ |
| 1   | `parseValues` throws one message for five inputs; cli prefixes once | [OK]    | 6 tests pass; extra probes `"s"`, `1`, `true`, `Infinity` throw; `cli.ts:69-74` read             |
| 2   | Out-of-range numeric entity stays as text                           | [OK]    | test passes; `0x10FFFF` decodes, `0x110000` and huge values stay; hex and decimal alike          |
| 3   | Missing file: exit 1, `error: <path>: cannot read (ENOENT)`         | [OK]    | 3 cli tests pass; `render` and EISDIR checked by hand                                            |
| 4   | Each of 1–3 red before, green after                                 | [OK]    | red reproduced in a scratch worktree at BASE (export missing; RangeError; 2 of 3 cli tests fail) |
| 5   | Only allowed files                                                  | [OK]    | 8 tracked files plus `src/cli.test.ts`                                                           |
| 6   | Gates                                                               | [OK]    | see CI result                                                                                    |
| 7   | README states P5, error sentence true                               | [OK]    | `copy` item and export list read                                                                 |
| 8   | `ci` success after ready                                            | pending | observed at delivery (K7)                                                                        |

### Findings

#### 1. The temp-directory cleanup of `cli.test.ts` depended on the last test · `packages/design-export/src/cli.test.ts:16` · can fix (corrected)

- Effect: `rmSync(dir)` ran at the end of the third test, so a failing or filtered-out third test left a `design-export-cli-…` directory in the system temp directory.
- Proof: a first red run at BASE, before the scratch worktree had the workspace `node_modules`, failed all three cli tests; it left one `design-export-cli-…` directory behind, which the verifier listed and deleted. `bun test src/cli.test.ts -t "names a missing"` skips the third test, so its cleanup never ran either.
- Fix: `afterAll(() => rmSync(dir, { recursive: true }))` (applied by the verifier); the filtered run now leaves nothing.

#### 2. The README export list line was 113 characters wide · `packages/design-export/README.md:69` · can fix (corrected)

- Effect: one line broke the about-100-column wrap the rest of the README keeps.
- Proof: `parseValues` was inserted without rewrapping (`git diff BASE -- packages/design-export/README.md`).
- Fix: rewrapped, wording unchanged (applied by the verifier).

### Checked

- `parseValues` uses `valuesSchema.safeParse`, catches the `JSON.parse` failure, and holds the message once (`fail(): never`).
- `cli.ts` prefixes once on every path: `runTokensCss` reads before its `try`; `runRender` prefixes `parseValues` and sandbox errors once; `runCopy` reports `readInput`'s message unprefixed. The `bundle.css` read in `render` names its own path, as before.
- `readInput` falls back to `error.message` when `code` is undefined: only non-system errors lack a code, and their message is the only cause available; no path is repeated by Node there.
- `fromCode` covers decimal and hex; `Number.parseInt` of a very long digit run gives a large float or `Infinity`, both above `0x10FFFF`, so no `RangeError` is possible; `NaN` cannot occur because the regex requires at least one digit.
- Rule 19: each new test serves criterion 1, 2 or 3; the one-prefix test is the regression guard criterion 3 names. No test starts the browser.
- `SandboxResult.json` is now `string | undefined`, matching `JSON.stringify(undefined)`.

### Not checked

- The `render` path through the browser (criterion 1 is code reading by contract).
- Criterion 8 (CI after ready).

### Models and effort

| Role               | Model                                       | Family    | Effort    |
| ------------------ | ------------------------------------------- | --------- | --------- |
| Implementer        | Sonnet 5.5 (per contract route)             | Anthropic | inherited |
| Verifier, reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | Anthropic | inherited |

Cross-family rule NOT MET (Anthropic only).

## Branch review, cycle 1

Reviewed commit: `05afb803420474f38321e743e3d54ed48cf881e2` (`ccr-9773bbea-czu6mt`, 2026-11-29)
Base (merge-base): `a4d46112a7245cdff56fdacea24b0cb569da974c`
CI run belongs to: `05afb803420474f38321e743e3d54ed48cf881e2` SAME; CI and Audit are `skipped` there (draft pull request, K7). CI has not run on this commit.

Lane: one task (minor). Cold branch reviewer of constitution rule 17, skill `lorenzh:reviewing-changes`; wrote none of the change.

settings: small-diff=50/3 (default)
settings: ci-local-minutes=15 (default)
settings: comparable-places=3 (default)
settings: reviewer-router=ask (default)

### One Minute

**approve with suggestions.** The three errors of issue #37 now name the input file and the cause once: `render` with an undefined or `null` `renderVals()` result, `copy` on an out-of-range numeric entity, and unreadable input in all three commands. Each new test fails at BASE and passes at head. One can-fix: the cleanup fix of the task review still leaks a temp directory under a name filter. One legacy item: a `--out` write error is attributed to the input file.

- Findings: 0 needs fix · 0 should fix · 1 can fix · 1 legacy
- CI: GitHub Actions at `05afb80`: CI `skipped`, Audit `skipped` (draft, K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 9, 17, 19, 20), `bunfig.toml`, the contract `docs/specs/037-cli-error-messages/task.md`
- Security: no trust boundary touched; `sandbox.ts` changes one type only; no local path, email or name added outside `docs/specs`
- Criteria: 7 of 8 [OK]; criterion 8 [NOT-CHECKABLE] before ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), cold branch reviewer
- Not checked: criterion 8 (CI after ready)

### CI result

Source: `gh run list --commit 05afb803420474f38321e743e3d54ed48cf881e2` → run 46222011006 CI `completed/skipped`, run 46222010994 Audit `completed/skipped`. Local gates at the clean working tree, equal to head:

| Gate                                 | Result | Output                                                   |
| ------------------------------------ | ------ | -------------------------------------------------------- |
| `bun run check`                      | [OK]   | exit 0, "Checked 113 files … No fixes applied"           |
| `bun run typecheck`                  | [OK]   | exit 0, `tsc --noEmit`                                   |
| `bun test`                           | [OK]   | exit 0, 54 pass, 0 fail, 100 % functions, 99.39 % lines  |
| `bunx lefthook run pre-push --force` | [OK]   | exit 0, typecheck and test passed                        |
| `bun audit`                          | [OK]   | exit 0, "No vulnerabilities found (checked 50 packages)" |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                         | Status          | Evidence                                                                                                                                                                                                       |
| --- | ------------------------------------------------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `parseValues` throws one message for five inputs; cli prefixes once | [OK]            | 6 tests pass; `render` run in the real sandbox on scratch `.dc.html` files: `renderVals()` returning `undefined` and `null` → `error: <file>: renderVals() did not return an object`, exit 1; `{a:1}` → exit 0 |
| 2   | Out-of-range numeric entity stays as text                           | [OK]            | `src/copy.test.ts` passes                                                                                                                                                                                      |
| 3   | Missing file: exit 1, `error: <path>: cannot read (ENOENT)`         | [OK]            | `src/cli.test.ts` 3 pass; `copy` on a directory → `error: <dir>: cannot read (EISDIR)` (BASE: path plus Bun's message)                                                                                         |
| 4   | Each of 1–3 red before, green after                                 | [OK]            | head test files in a scratch worktree at BASE: cli 1 pass 2 fail; copy `RangeError`, 5 pass 1 fail; serialize-values `Export named 'parseValues' not found`; `render` at BASE → `JSON Parse error`             |
| 5   | Only allowed files                                                  | [OK]            | `git diff --name-only BASE HEAD -- . ':!docs/specs/037-cli-error-messages'` → the 9 allowed files                                                                                                              |
| 6   | Gates                                                               | [OK]            | see CI result                                                                                                                                                                                                  |
| 7   | README states P5, error sentence true                               | [OK]            | `copy` item and export list read; sentence holds for the three cases (criteria 1–3)                                                                                                                            |
| 8   | `ci` success after ready                                            | [NOT-CHECKABLE] | the pull request is a draft; CI runs after ready (K7)                                                                                                                                                          |

### Findings

#### 1. A name filter that skips the cli tests leaks a temp directory · `packages/design-export/src/cli.test.ts:14` · can fix

```ts
13	describe("cli read errors", () => {
14		const dir = mkdtempSync(join(tmpdir(), "design-export-cli-"));   <-- here
15		const missing = join(dir, "missing.json");
16		afterAll(() => rmSync(dir, { recursive: true }));
```

- Effect: The directory is made while the file is collected. When no test of the block runs, `afterAll` is skipped and the directory stays.
- Proof: `bun test -t parseValues` → 1 `design-export-cli-…` directory left in the system temp directory; `bun test src/cli.test.ts -t zzz` → 1 left. Control: `bun test src/cli.test.ts` → 0 left.
- Fix: Create the directory in `beforeAll`; keep the `afterAll` cleanup.

#### 2. A `--out` write error is attributed to the input file · `packages/design-export/src/cli.ts:56`, `:58` · legacy

- Effect: `tokens-css` with an unwritable `--out` prints the input path, then Bun's message with the output path. Unchanged from BASE.
- Proof: `tokens-css docs/design/tokens.json --out <scratch>/nodir/x.css` → `error: docs/design/tokens.json: ENOENT: no such file or directory, open '<scratch>/nodir/x.css'` at head and at BASE.
- Fix: Write outside the `try`, with its own `<out>: cannot write (<code>)` message.

### Checked

- `parseValues`: one message, `JSON.parse` failure caught, existing `valuesSchema`; all callers of `SandboxResult.json` (only `cli.ts`) handle `undefined`.
- `fromCode`: decimal and hex alike; the regex requires a digit, so no `NaN`.
- `readInput`: every caller prints the path once; `runTokensCss` reads before its `try`.
- Rule 19: each new test serves criterion 1, 2 or 3; the one-prefix test is the named regression guard.
- Privacy: `git diff BASE HEAD -- . ':!docs/specs'` has no `/home/`, `/root/`, `/tmp/`, `/Users/` or email (grep exit 1).
- 0 suspicions without proof discarded.

### Not checked

- Criterion 8: CI runs only after the pull request is marked ready (K7).

### Models and effort

| Role                 | Model (runtime-verified)                    | Effort    | Family    |
| -------------------- | ------------------------------------------- | --------- | --------- |
| Cold branch reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | inherited | Anthropic |

Cross-family rule NOT MET: author and reviewer are both Anthropic models.
Round 1 · Base `a4d46112a7245cdff56fdacea24b0cb569da974c`

### VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none
Next: Merge allowed after ready and a green `ci`. 1 can-fix finding may become a follow-up issue.

approve with suggestions
