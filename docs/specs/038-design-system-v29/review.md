# Branch review — 038-design-system-v29

## Cycle 1

Reviewed state: `1c4b9249352612eadbf0bd23e115e73d695708ba` plus the uncommitted implementation of task 01 and two verifier corrections (blobs in the Verify log of `task.md`); committed afterwards as the task commit with no further change to the reviewed files
Base (merge-base): `b4eca0059f3a7f769189aecc87928b647f93ba87`
CI run belongs to: none yet; the pull request is a draft (K7). The task commit is checked after ready (criterion 6).

Lane: one task (minor). The one-task verifier is also the branch reviewer (constitution rule 17).

### One Minute

**approve.** The change copies `tokens.json` of Design System version 30 byte for byte and translates its new usage notes, the shadow note, the `body` line height (22px) and the version-30 guides of Button, Dialog, Select and Tabs into `docs/design-system.md`. Each changed line was compared with the German source; two small deviations were corrected in place.

- Findings: 0 needs fix · 0 should fix · 2 can fix (both corrected) · 0 legacy
- CI: none on the draft (K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules quoted in the contract), the contract `docs/specs/038-design-system-v29/task.md`
- Security: no trust boundary (rule 20 not touched); no local path in a repository file
- Criteria: 5 of 6 checked [OK]; criterion 6 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Cross-family rule NOT MET: author and reviewer are both Anthropic models (no other family in this lane)

### CI result

No CI run: the pull request is a draft (K7). Local gates at the working tree:

| Gate                | Result | Output                                         |
| ------------------- | ------ | ---------------------------------------------- |
| `bun run fix`       | [OK]   | `git diff` byte-equal between two runs         |
| `bun run check`     | [OK]   | exit 0, "Checked 107 files … No fixes applied" |
| `bun run typecheck` | [OK]   | exit 0, `tsc --noEmit`                         |
| `bun test`          | [OK]   | exit 0, 44 pass, 0 fail                        |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                             | Status  | Evidence                                                                                                                           |
| --- | ----------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `tokens.json` and `bundle.css` byte-identical to version 30             | [OK]    | `cmp` exit 0 for both; sha256 `cd0f50a8…28b5`; `bundle.css` unchanged against BASE                                                 |
| 2   | `tokens-css` equals `tokens.css`, unchanged                             | [OK]    | `tokens-css … \| cmp - docs/design/tokens.css` exit 0                                                                              |
| 3   | Notes translated, `body` 22px, four sections, greps, version, `diff -w` | [OK]    | 15 usages and the note compared; four guides compared; 0 hits for each stale phrase; `1795917045-e190`; 52 `-w` lines, all allowed |
| 4   | Only the two files changed                                              | [OK]    | `git diff --name-only` lists exactly them; no untracked file                                                                       |
| 5   | `fix` idempotent; check, typecheck, test exit 0                         | [OK]    | see CI result                                                                                                                      |
| 6   | `ci` success after ready                                                | pending | observed at delivery (K7)                                                                                                          |

### Findings

#### 1. The `state-idle` note kept "the state" that version 30 dropped · `docs/design-system.md:349` · can fix (corrected)

- Effect: the English note read "Mark for the state idle"; version 29/30 changed "Marke für Zustand idle" to "Marke für idle", in line with the other state rows.
- Proof: `git diff -U0 BASE -- docs/design/tokens.json` shows `-"Marke für Zustand idle / „bereit“ (Form: Cursor-Strich)…"` → `+"Marke für idle / „bereit“ (Form: großer grauer Punkt, steht still)…"`.
- Fix: "Mark for idle, …" (applied by the verifier).

#### 2. The Tabs segment example invented "Status" with Open / Done · `docs/design-system.md:1481` · can fix (corrected)

- Effect: replacing the "Effort" example was required (version 30 moves effort into the `Composer`), but Open / Done is named nowhere in the guide, reuses the fixed bot-state word "done", and is a filter, which the guide gives to `hx-tabs--line` with `hx-need-tabs`.
- Proof: `<v30>/project/components/Tabs/README.md` names only "Übersicht / Workspace" as views and says the segment switch is "für zwei bis vier Ansichten"; filters are the `hx-need-tabs` bullet.
- Fix: `aria-label="View"` with Overview / Workspace (applied by the verifier).

### Checked

- Every changed table row against its German version-30 usage: `border`, the six state marks, `overlay`, `body`, `space-6`, `space-8`, `radius-lg`, `radius-xl`, `shadow-popover`, `shadow-dialog` and the shadow note carry the same content, nothing added or dropped (after finding 1). The dropped "pulsing avatar frame" of `state-waiting` is dropped in the source too.
- Button, Dialog, Select, Tabs sentence by sentence against their guides; the Select and Tabs do-and-don't lines restate guide bullets.
- `git diff -w BASE -- docs/design-system.md` shows nothing outside the allowed rows, note, sections and version sentence; the remaining whitespace changes are table realignment by Biome.
- English UI words follow the document ("Needs you", "command menu", "drawer" used elsewhere in it).
- 1 suspicion without proof discarded: the Select example's "Model" select. The version-30 guide keeps "the model depends on the harness" as its dependent-list example, so it does not contradict the source.

### Not checked

- Criterion 6 (CI after ready).
- The artifact itself; only `<v30>` as given by the main session.

### Models and effort

| Role               | Model                                       | Family    | Effort    |
| ------------------ | ------------------------------------------- | --------- | --------- |
| Implementer        | Sonnet 5.5 (per contract route)             | Anthropic | inherited |
| Verifier, reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | Anthropic | inherited |

Cross-family rule NOT MET (Anthropic only).

approve
