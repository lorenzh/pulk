# Branch review — 049-code-conventions

## Cycle 1

Reviewed state: `9e39270` plus the uncommitted implementation of task 01 (blobs in the Verify log of `task.md`); committed afterwards as the task commit with no change to the reviewed files
Base (merge-base): `a25b23614402933a6c9f09251f3b04d4e9d91c9b`
CI run belongs to: none yet; the pull request is a draft (K7). The task commit is checked after ready (criterion 10).

Lane: one task (minor). This report is the task review of the one-task verifier; the cold branch review of rule 17 appends its own cycle report.

### One Minute

**approve.** `docs/code-conventions.md` gains the sections Structure, Web, Hub and Daemon byte-identical to Appendices A1 and A2, with the line edits and frontmatter of A3; `biome.json` is byte-identical to Appendix B. In scratch repositories the verifier reproduced the red state at BASE (the probe files lint clean, exit 0) and the green state with the change (exactly the ten diagnostics of criterion 3, negative probes clean), and the known limits of criterion 4 (ten diagnostics, the named gaps silent). `docs/tech-stack.md`, `CLAUDE.md`, `docs/architecture.md` and constitution rule 6 with K11 read as P3 to P6; K11 is free on `origin/main`.

- Findings: 0 needs fix · 0 should fix · 0 can fix · 0 legacy
- CI: none on the draft (K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 5, 6, 9, 12, 14, 15, 17–19, sections 4, 7 and 8), the contract `docs/specs/049-code-conventions/task.md`
- Security: no trust boundary (rule 20); no local path or e-mail in a repository file
- Criteria: 9 of 10 checked [OK]; criterion 10 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Cross-family rule NOT MET: author and reviewer are both Anthropic models (no other family in this lane)

### CI result

No CI run: the pull request is a draft (K7). Local gates at the working tree:

| Gate                                 | Result | Output                                                     |
| ------------------------------------ | ------ | ---------------------------------------------------------- |
| `bun run fix`                        | [OK]   | "No fixes applied"; `git diff` byte-equal before and after |
| `bun run check`                      | [OK]   | exit 0, "Checked 157 files", boundaries ok                 |
| `bun run typecheck`                  | [OK]   | exit 0                                                     |
| `bun test`                           | [OK]   | exit 0, 125 pass, 0 fail, 13 files                         |
| `bunx lefthook run pre-push --force` | [OK]   | exit 0, typecheck, test and boundaries                     |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                           | Status  | Evidence                                                                                                              |
| --- | --------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------- |
| 1   | Section order; Structure = A1, Web to Daemon = A2; A3 lines; no other | [OK]    | `diff` exit 0 for A1 and A2; seven A3 lines `grep -Fx`; old lines gone; `git diff -w` removes only the replaced lines |
| 2   | `biome.json` = Appendix B; `bun run check` exit 0                     | [OK]    | `jq -S` diff exit 0, `cmp` identical; 64 colour patterns equal the theme block; check exit 0                          |
| 3   | Red at BASE, ten diagnostics with the change, negatives clean         | [OK]    | BASE exit 0, "Checked 14 files", no diagnostic; change exit 1, "Found 10 errors" with the listed rule, file and line  |
| 4   | Known limits                                                          | [OK]    | ten diagnostics as listed; `classes.ts` line 4, `globalThis.fetch`, `window.fetch`, `style`, arbitrary values silent  |
| 5   | Styling documents as P3 to P6                                         | [OK]    | scripted comparison with P3, P4, P5; constitution word diff only rule 6, its Source cell and K11                      |
| 6   | Links and frontmatter                                                 | [OK]    | 45 links, 0 bad; 6 tags, 10 keywords; other frontmatter unchanged                                                     |
| 7   | Only allowed files; no local path                                     | [OK]    | six files plus the change folder; no untracked file; grep hits only the criterion's pattern list                      |
| 8   | Documentation (rule 12)                                               | [OK]    | old wording grep exit 1; five `hx-` lines; `docs/design-system.md` and `docs/README.md` unchanged and still true      |
| 9   | Gates                                                                 | [OK]    | see CI result                                                                                                         |
| 10  | `ci` success after ready                                              | pending | observed at delivery (K7)                                                                                             |

### Findings

None.

### Checked

- The appendices are the approved ones: `git diff 5debfbd -- docs/specs/049-code-conventions/task.md` changes only the gate fields and appends the Observation record.
- "Nothing existing changes" in `biome.json` (P2): the only removed lines are the one-line `options` of `noExcessiveCognitiveComplexity`, expanded with the same value; `jq -S` equality with Appendix B holds.
- Web's claim that margins and sizes on a component pass: `<Button className="p-4 mx-2 h-8" />` outside `packages/ui` reports only `p-4`.
- `docs/architecture.md` P5 wrap: lines of 94, 99 and 10 characters; the file is not wrapped greedily elsewhere (24 of 39 continuation lines at BASE would fit on the line before), so the wrap matches the file.
- No document outside `docs/specs` links to `code-conventions.md#ui` or repeats the replaced wording; `docs/design-system.md` still says the `hx-` components are plain CSS, which stays true for the reference.
- K11: `origin/main` (`a25b236`) ends section 8 with K10.

### Not checked

- Criterion 10 (CI after ready).

### Models and effort

| Role               | Model                                       | Family    | Effort    |
| ------------------ | ------------------------------------------- | --------- | --------- |
| Implementer        | Opus 5.5 (`claude-opus-5-5`, per record)    | Anthropic | inherited |
| Verifier, reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | Anthropic | inherited |

Cross-family rule NOT MET (Anthropic only).

### VERDICT: APPROVE

approve
