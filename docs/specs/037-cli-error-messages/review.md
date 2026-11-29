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
