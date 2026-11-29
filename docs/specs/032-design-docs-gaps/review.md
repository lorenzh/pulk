# Branch review — 032-design-docs-gaps

## Cycle 1

Reviewed state: `50519b9a3b9c0c89a59fedbeeb2d5e5f5bc8fded` plus the uncommitted implementation of task 01 (blobs in the Verify log of `task.md`); committed afterwards as the task commit with no further change to the reviewed files
Base (merge-base): `0405d18eaeff5aa7b8e9a96f796488e94d6a0eec`
CI run belongs to: none yet; the pull request is a draft (K7). The task commit is checked after ready (criterion 5).

Lane: one task (minor). The one-task verifier is also the branch reviewer (constitution rule 17).

### One Minute

**approve.** The README of `@pulk/design-export` now states the exact format of `docs/design/tokens.css` from 026 P1 (c), and every point agrees with `src/tokens-css.ts` and the committed file; `docs/design-system.md` links to it from the file list and from step 2 of "Changing the design"; the screens example carries the labels **Copy:** and **Markup:**.

- Findings: 0 needs fix · 0 should fix · 2 can fix (one corrected, one left) · 0 legacy
- CI: none on the draft (K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 9, 11, 12, 18, verify and task review), the contract `docs/specs/032-design-docs-gaps/task.md`
- Security: no trust boundary (rule 20 not touched); no local path in a repository file
- Criteria: 4 of 5 checked [OK]; criterion 5 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Cross-family rule NOT MET: author and reviewer are both Anthropic models (no other family in this lane)

### CI result

No CI run: the pull request is a draft (K7). Local gates at the working tree:

| Gate                | Result | Output                                                                       |
| ------------------- | ------ | ---------------------------------------------------------------------------- |
| `bun run fix`       | [OK]   | first run fixed `task.md` only (finding 1); second run byte-equal `git diff` |
| `bun run check`     | [OK]   | exit 0, "Checked 116 files … No fixes applied"                               |
| `bun run typecheck` | [OK]   | exit 0, `tsc --noEmit`                                                       |
| `bun test`          | [OK]   | exit 0, 54 pass, 0 fail                                                      |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                       | Status  | Evidence                                                                                                      |
| --- | ----------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------- |
| 1   | README states the format of P1 (c); `cmp`; no "proposal P1"; link | [OK]    | seven checklist points against generator and file; `tokens-css … \| cmp -` exit 0; `grep` exit 1; link exists |
| 2   | Six labels in order, two-space indent, blank lines, outer fence   | [OK]    | `sed -n '/^````markdown/,/^````$/p'` output                                                                   |
| 3   | Only the three files; frontmatter unchanged; no untracked file    | [OK]    | `git diff -w BASE --stat` lists three files; first `---` block equal to BASE; `git status` clean of untracked |
| 4   | `fix` leaves the diff unchanged; check, typecheck, test exit 0    | [OK]    | see CI result; met after the `fix` run of finding 1                                                           |
| 5   | `ci` success after ready                                          | pending | observed at delivery (K7)                                                                                     |

### Findings

#### 1. The Observation record table was not formatted · `docs/specs/032-design-docs-gaps/task.md:149` · can fix (corrected)

- Effect: the record says for criterion 4 that `bun run fix` leaves the diff stable, but on the handed-over tree it does not, and `bun run check` would have reported the file.
- Proof: the first `bun run fix` printed "Checked 116 files … Fixed 1 file."; the `git diff` before and after differed only in the table of the Observation record (columns aligned). The three changed documents were byte-equal before and after.
- Fix: `bun run fix` (applied by the verifier); a second run "No fixes applied".

#### 2. The blank lines around the `css` example make the command list loose · `packages/design-export/README.md:62-71` · can fix (not corrected)

- Effect: the outer list (`tokens-css`, `render`, `copy`) and the format list now render as loose lists, so their items get paragraph spacing; before the change the command list was tight. The text and the code block render correctly.
- Proof: `Bun.markdown.html` of lines 44–90 wraps the items in `<p>`; the same range at BASE has no `<p>` inside the list. Removing the blank line before the fence and after it, then `bun run fix`: Biome restores both, the file returns byte for byte.
- Fix: none possible while Biome formats Markdown and the example stays a fenced block, which P1 asks for ("the first lines as an example"). Left as is.

### Checked

- Every point of the README's format list against `src/tokens-css.ts`: header and blank line, the two themed blocks over `[...color.tokens, ...shadow.tokens]`, the empty line after each, block 3 over `[...spacing.tokens, ...radius.tokens]` then the two font lines, `\n` join plus one final newline. Against `docs/design/tokens.css`: openers at lines 3, 72, 141; 148 entry lines (2 × 66 + 16); first radius line `--radius: 0.5rem;`; `--font-mono` with `"Geist Mono"`; no trailing space, no `\r`, UTF-8, ends in `}\n`. The README example equals lines 1–5 of the file.
- The kept sentences about `--out` and invalid input agree with `cli.ts` (`write` to stdout without `--out`; Zod path in `parseTokens`).
- The wording follows 026 P1 (c) point by point; only the script sentence is left out, as criterion 1 allows.
- The skill `exporting-design` (step 7) already uses the labels **Copy:** and **Markup:**, so the screens example now matches the skill as well.
- Both links in `docs/design-system.md` resolve; frontmatter of the three files equal to BASE; no local path.
- 1 suspicion without proof discarded: "no trailing spaces" and "UTF-8" are not enforced by the generator, but they hold for every input value without trailing spaces, they hold for the committed file, and P1 (c) states them the same way.

### Not checked

- Criterion 5 (CI after ready).
- Rendering on GitHub itself; checked with Bun's CommonMark renderer.

### Models and effort

| Role               | Model                                            | Family    | Effort    |
| ------------------ | ------------------------------------------------ | --------- | --------- |
| Implementer        | Sonnet 5.5 (`claude-sonnet-5-5`, per its record) | Anthropic | inherited |
| Verifier, reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported)      | Anthropic | inherited |

Cross-family rule NOT MET (Anthropic only).

approve
