# Branch review — 028-design-export-skill

## Cycle 1

Reviewed state: `68af73c7a9880a9663150f872e479c419b9210c5` plus the uncommitted implementation of task 01, staged with `git add -A` (blobs listed in the Verify log of `task.md`); committed afterwards as the task commit with no further change to the reviewed files
Base (merge-base): `ee296b293768f83579bd5ad972abc352a90d151a`
CI run belongs to: `68af73c7a9880a9663150f872e479c419b9210c5`; CI and Audit are `skipped` there (draft pull request, K7). The task commit is checked after ready (criterion 12).

Lane: one task (minor). The one-task verifier is also the branch reviewer (constitution rule 17, skill `lorenzh:reviewing-changes` followed in spirit).

settings: small-diff=50/3 (default)
settings: ci-local-minutes=15 (default)
settings: comparable-places=3 (default)
settings: reviewer-router=ask (default)

### One Minute

**approve with suggestions.** The branch adds the first workspace, `packages/design-export`, with a hand-written tokenizer, pure expand, clean, class-map, select and copy functions, a `tokens-css` generator that reproduces `docs/design/tokens.css` byte for byte, and an offline Chromium sandbox for the screens' scripts that let 0 packets reach local TCP and UDP listeners in an independent test. The skill and the seven documents carry P7–P12 as written, with execution decision 3 for the name replacement.

- Findings: 0 needs fix · 0 should fix · 4 can fix · 0 legacy
- CI: GitHub Actions at `68af73c`: CI `skipped`, Audit `skipped` (draft, K7); local head gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules quoted in the contract), `docs/code-conventions.md` (diffed section), `biome.json`, `bunfig.toml`, the contract `docs/specs/028-design-export-skill/task.md`
- Security: rule 20 boundary of the contract (artifact code on a developer machine) tested: 0 TCP and 0 UDP hits for 11 network routes including a popup, an iframe, a worker and navigation; endless loop ends with the timeout error
- Criteria: 12 of 12 checked [OK] (1–11, 13); criterion 12 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Cross-family rule NOT MET: author and reviewer are both Anthropic models (no other family in this lane)

### CI result

Source: `gh run list --commit 68af73c7a9880a9663150f872e479c419b9210c5` → CI `completed/skipped`, Audit `completed/skipped`. The implementation was checked locally:

| Gate                                 | Result | Output                                                                                          |
| ------------------------------------ | ------ | ----------------------------------------------------------------------------------------------- |
| `bun run check`                      | [OK]   | exit 0, "Checked 99 files … No fixes applied" (after padding the decision-3 table of `task.md`) |
| `bun run typecheck`                  | [OK]   | exit 0, `tsc --noEmit` over `packages/design-export`                                            |
| `bun test`                           | [OK]   | exit 0, 44 pass, 0 fail, 100 % functions, 99.39 % lines                                         |
| `bunx lefthook run pre-push --force` | [OK]   | exit 0, typecheck ran, test passed                                                              |
| `bun install --frozen-lockfile`      | [OK]   | exit 0, no changes                                                                              |
| `bun audit`                          | [OK]   | exit 0, "No vulnerabilities found (checked 50 packages)"                                        |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                  | Status  | Evidence                                                                                                                               |
| --- | ------------------------------------------------------------ | ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `tokens-css` byte-identical; Zod path on error               | [OK]    | `cmp` exit 0 with and without `--out`; `invalid tokens.json at color.tokens`, exit 1                                                   |
| 2   | Pure expand, clean, class map, select, serializer with tests | [OK]    | a test per listed case; own probes on escaping, falsy values, shadowed loop variable, `__proto__`, malformed tags                      |
| 3   | `render` on real screens                                     | [OK]    | 7 other desktop screens of 7 areas, 0 forbidden strings, 0 classes outside the set, regions found; 3 unresolved `sc-if` holes judged   |
| 4   | Sandbox with listeners, timeout, no expose                   | [OK]    | 0 TCP, 0 UDP hits; CSP refusals logged; cookie denied; loop ends at 11.9 s with the timeout error; grep exit 1                         |
| 5   | `copy` pure with tests                                       | [OK]    | five tests; own probe on attributes, entities, duplicates, blank text                                                                  |
| 6   | Skill: frontmatter, both workflows, commands, three rules    | [OK]    | all steps of P7 (a) 1–8 and (b) 1–6; commands match `cli.ts`; decision 3 followed                                                      |
| 7   | Trial export recorded                                        | [OK]    | sizes reproduced (21/1096, 22/1154, 15/586); record complete; row counts see finding 4                                                 |
| 8   | Pins, frozen install, audit, README                          | [OK]    | exact pins; both commands exit 0; README has alternatives, version reason, boundary                                                    |
| 9   | Gates at the working tree                                    | [OK]    | see CI result; ignore list holds the two files                                                                                         |
| 10  | Only allowed files changed                                   | [OK]    | name-status list equals the allowed set                                                                                                |
| 11  | Documentation P8–P12, links, fix, findability, greps         | [OK]    | `git diff -w` per file shows only the proposed sentences and rows; 29 links resolve; `fix` idempotent; tag and keyword find the README |
| 12  | `ci` success after ready                                     | pending | observed at delivery after ready (K7)                                                                                                  |
| 13  | Class map equals `<classmap>`, targets defined               | [OK]    | 114 entries equal in order, frozen, 0 undefined targets                                                                                |

### Findings

#### 1. `render` loses the file name and cause when `renderVals()` returns no object · `packages/design-export/src/cli.ts:68` · can fix

```text
64	const sandbox = await runScreenScript(dc.script).catch((error: unknown) => {
65		throw new Error(`${input}: ${(error as Error).message}`);
66	});
67	for (const line of sandbox.log) process.stderr.write(`sandbox: ${line}\n`);
68	const parsed = valuesSchema.safeParse(JSON.parse(sandbox.json)); <-- here
```

- Effect: a screen whose `renderVals()` returns `undefined` makes `JSON.stringify` in the page return `undefined`, and `JSON.parse` throws outside the file-naming wrapper.
- Proof: a hand-made screen with `renderVals() { return undefined; }` → `error: JSON Parse error: Unexpected identifier "undefined"`, exit 1. The README says every command "exits 1 with a message that names the file and the cause on invalid input" (P1).
- Fix: parse inside a `try` that prefixes `${input}: renderVals() did not return an object`, or let the page return `"null"` for `undefined`.

#### 2. `copy` throws a bare `RangeError` on an out-of-range numeric entity · `packages/design-export/src/copy.ts:16` · can fix

- Effect: `String.fromCodePoint` rejects code points above `0x10FFFF`, so one bad entity stops the command without naming the file.
- Proof: `<p>a &#99999999; b</p>` → `error: Arguments contain a value that is out of range of code points`, exit 1.
- Fix: keep the entity text when the code point is out of range.

#### 3. `tokens-css` doubles the path when the input cannot be read · `packages/design-export/src/cli.ts:41`, `:57` · can fix

- Effect: `readInput` prefixes the path, and `runTokensCss` wraps the same error with the path again.
- Proof: `tokens-css <scratch>/missing.json` → `error: <scratch>/missing.json: <scratch>/missing.json: cannot read: ENOENT …`.
- Fix: call `readInput` outside the `try` in `runTokensCss`, as `runRender` does.

#### 4. The trial record counts `copy` rows in two ways · `docs/specs/028-design-export-skill/task.md`, Criterion 7 item 4 · can fix (record only)

- Effect: "10, 11 and 7 rows" reads as data rows, but the first two include the header line and the third does not.
- Proof: `copy … | tail -n +3 | wc -l` on the three re-rendered regions → 9, 10, 7 (region sizes equal to the record).
- Fix: none needed for the code; a later record may state the convention.

### Checked

- Comprehension: from the diff and the criteria alone, the branch adds the package (tokenizer, pure transforms, CLI, sandbox, class map), its README, the skill and the P8–P12 document sentences, and pins two dependencies.
- Sandbox escape routes beyond the criterion: `Image`, `XMLHttpRequest`, a `srcdoc` iframe, a `window.open` popup with WebSocket and fetch, a `data:` Worker and `location.href` navigation — 0 hits; the CSP refused or the context stayed offline. The screen's code shares the page world with the serializer; it can only change the returned data, which Bun parses as JSON and checks with Zod. No `exposeFunction`/`exposeBinding`; `Promise.race` handlers prevent an unhandled rejection; the `finally` closes the browser.
- Conventions: no `any`, no non-null assertion, no default export in `src/`; `new Function` only in `src/sandbox.ts` with the reason comment (P12); kebab-case files; Zod for `tokens.json`, `data-props` and page values; cognitive complexity enforced by `bun run check`.
- README against the code: commands, flags, options, removal list ("every `<script>` and `<link>`"), allowed classes, sandbox arguments, timeout and exported names match `cli.ts`, `clean.ts`, `classes.ts`, `sandbox.ts` and `index.ts`; the error-message sentence is contradicted only by findings 1 and 2.
- Privacy: the diff outside `docs/specs` adds no real name, no local path and no email address other than `example.com` ones.
- 8 suspicions without proof discarded (duplicate class after mapping `ch-ctx ch-ctx-s`: occurs in no screen; popup and iframe escapes: 0 hits; navigation escape: 0 hits; unhandled rejection in the race; prototype lookup: `Object.hasOwn` guards it; upper-case `</SCRIPT>`: parsed correctly; removal of every `script` and `link` beyond P3 (d): harmless and documented; `\|` inside copy cells: no such copy).

### Not checked

- Criterion 12 (CI after ready).
- Behaviour on Chromium builds other than 1243 and with `PLAYWRIGHT_CHROMIUM_EXECUTABLE` set.
- The red phases of rule 9 were read from the record, not re-run.

### Models and effort

| Role               | Model                                       | Family    | Effort    |
| ------------------ | ------------------------------------------- | --------- | --------- |
| Implementer        | Opus 5.5 (self-reported)                    | Anthropic | inherited |
| Verifier, reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | Anthropic | inherited |

Cross-family rule NOT MET (Anthropic only).

approve with suggestions
