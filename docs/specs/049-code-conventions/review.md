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

## Branch review, cycle 1

Reviewed commit: `a28e5bcb4695898b361afa156e460a6d9f4fab21` (`049-code-conventions`, 2026-11-29)
Base (merge-base): `a25b23614402933a6c9f09251f3b04d4e9d91c9b`
CI run belongs to: `a28e5bcb4695898b361afa156e460a6d9f4fab21` SAME; CI and Audit are `skipped` there (draft pull request #51, K7). CI has not run on this commit.

Lane: one task (minor). Cold branch reviewer of constitution rule 17, skill `lorenzh:reviewing-changes`; wrote none of the change.

settings: small-diff=50/3 (default)
settings: ci-local-minutes=15 (default)
settings: comparable-places=3 (default)
settings: reviewer-router=ask (default)

### One Minute

**fix first.** The appendices, the styling documents, K11 and the probes of criteria 3 and 4 reproduce exactly as written, and the planned stack (Zustand, TanStack Query, code-based routes, React 19 error boundaries, shadcn/ui overlays, a domain `-ui` package of ADR 0005) lints clean. One gap blocks: outside `packages/ui` the bare classes `rounded`, `border`, `shadow`, `ring` and `outline` pass Biome, although Web forbids radii, borders and shadows and its list of tool gaps does not name them.

- Findings: 0 needs fix · 1 should fix · 0 can fix · 0 legacy
- CI: GitHub Actions at `a28e5bc`: CI `skipped`, Audit `skipped` (draft, K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 6, 9, 12, 14, 15, 17, 18, section 8), the contract `docs/specs/049-code-conventions/task.md`, `biome.json`, `docs/architecture.md`, ADR 0005 on `origin/048-domain-packages` (`0a2151df0bf5112aefb2b3dc2f0227c63edd053b`)
- Security: no trust boundary touched; no local path or e-mail outside `docs/specs` (grep exit 1); the approver name in K11 follows the earlier rows
- Criteria: 9 of 10 [OK]; criterion 10 [NOT-CHECKABLE] before ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), cold branch reviewer
- Not checked: criterion 10; one wording conflict with ADR 0005 (below)

### CI result

Source: `gh run list --commit a28e5bcb4695898b361afa156e460a6d9f4fab21` → run 46265289117 CI `completed/skipped`, run 46265289109 Audit `completed/skipped`. Local gates at the clean working tree, equal to head:

| Gate                                 | Result | Output                                                        |
| ------------------------------------ | ------ | ------------------------------------------------------------- |
| `bun run check`                      | [OK]   | exit 0, "Checked 158 files … No fixes applied", boundaries ok |
| `bun run typecheck`                  | [OK]   | exit 0                                                        |
| `bun test`                           | [OK]   | exit 0, 125 pass, 0 fail, 13 files                            |
| `bunx lefthook run pre-push --force` | [OK]   | exit 0, typecheck, test and boundaries                        |
| `bun audit`                          | [OK]   | exit 0, "No vulnerabilities found (checked 50 packages)"      |

### Acceptance criteria

Scratch repositories from `git archive` of BASE and of head, `git init`, `node_modules` linked; probe scripts extracted from `task.md`; Biome 2.6.9. Removed after the review.

| #   | Criterion (short form; verbatim in task.md)                           | Status          | Evidence                                                                                                                                                            |
| --- | --------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Section order; Structure = A1, Web to Daemon = A2; A3 lines; no other | [OK]            | A1 and A2 extracted from `task.md`, `diff` exit 0 each; `grep -c '^## UI$'` 0                                                                                       |
| 2   | `biome.json` = Appendix B; `bun run check` exit 0                     | [OK]            | `diff <(jq -S . biome.json) <(jq -S . B)` exit 0; check exit 0                                                                                                      |
| 3   | Red at BASE, ten diagnostics with the change, negatives clean         | [OK]            | BASE exit 0, "Checked 14 files", no diagnostic; head exit 1, "Found 10 errors", the ten rule/file/line pairs of the criterion                                       |
| 4   | Known limits                                                          | [OK]            | Appendix C at head: "Found 10 errors" as listed, parse "Tailwind-specific syntax is disabled."; the named gaps silent                                               |
| 5   | Styling documents as P3 to P6                                         | [OK]            | `git diff -w --word-diff=porcelain` of the constitution: `+the`, the rule 6 words, `+026; change 049`, the K11 row; nothing else                                    |
| 6   | Links and frontmatter                                                 | [OK]            | targets `design/bundle.css`, `screens/README.md` exist; the five anchors and `## Data` exist once each; 6 tags, 10 keywords; lines 1–7 of the other three unchanged |
| 7   | Only allowed files; no local path                                     | [OK]            | `git diff --name-only` outside the change folder: the six allowed files; path and e-mail grep outside `docs/specs` exit 1                                           |
| 8   | Documentation (rule 12)                                               | [OK]            | "Components are plain CSS" grep exit 1; five `hx-` lines as listed; `git diff --quiet` on `docs/design-system.md docs/README.md` exit 0                             |
| 9   | Gates                                                                 | [OK]            | see CI result                                                                                                                                                       |
| 10  | `ci` success after ready                                              | [NOT-CHECKABLE] | the pull request is a draft; CI runs after ready (K7)                                                                                                               |

### Should fix (blocks)

#### 1. Bare `rounded`, `border`, `shadow`, `ring` and `outline` pass outside `packages/ui` · `biome.json:105-109`, `docs/code-conventions.md:155-167`

```json
105									"rounded-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
106									"border-*": "Only packages/ui styles (docs/code-conventions.md, Web).",   <-- here
107									"ring-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
108									"shadow-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
109									"outline-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
```

- Effect: The patterns need a suffix, so the most common radius, border and shadow classes pass lint. Web says "never its own … radii, borders, shadows" and names other tool gaps, not these.
- Proof: in a scratch copy of head with the probe `package.json` files, `apps/web/src/bare.tsx` with `<div className="rounded border shadow ring outline rounded-md border-2 shadow-sm" />`, `biome lint` → "Found 3 errors": only `rounded-md`, `border-2`, `shadow-sm`. Control: the suffixed classes on the same element are reported; with `rounded`, `border`, `shadow`, `ring`, `outline` added to the classes of the override, the same file reports 8 errors, and `packages/bots-ui` with `flex flex-col gap-2 p-4` and `mt-2 w-full` on a component stays clean.
- Fix: Add the five bare classes to `noTailwindRestrictedClasses` (Appendix B and P2), or name them among the review's gaps in Web.

### Checked

- Planned stack at head, outside `packages/ui`: a Zustand-style store `use-ui-store.ts`, a code-based root route in `router.tsx`, `React.lazy` with a named export in `main.tsx`, and an error boundary class with `getDerivedStateFromError` (`useReactFunctionComponents` exempts it) lint clean. In `packages/ui` a shadcn/ui overlay with `bg-black/50 text-white` passes `noTailwindRawColors`. Variants are caught: `hover:bg-muted`, `dark:text-foreground`, `md:text-sm`, `focus-visible:ring-2` reported. Tool-named and generated files (Storybook, Paraglide, file routes, `routeTree.gen.ts`, a `vite.config.ts` default export) need the override the Files and names bullet prescribes.
- ADR 0005 (`origin/048-domain-packages`, accepted): a `packages/bots-ui` workspace with `@pulk/ui` lints clean; Web's scope "every workspace that renders React" covers `-ui` and `web-kit`; Hub's scope "every workspace that holds its routes, message handlers or storage" covers the `-api` packages; `packages/ui` importing only `packages/shared`, `packages/db` out of the web UI and the daemon, the daemon's own modules and one adapter per agent (in `packages/acp`) match the ADR's matrix and decision 1; the store exception of Structure stays within C4 (no global state of "the one user").
- K11: `origin/main` (`a25b236`) holds no K11; the row has the date, columns and approver of K10; rule 6's Source cell gains `; change 049`.
- 4 suspicions without proof discarded.

### Not checked

- Criterion 10: CI runs after ready (K7).
- Rule conflict with ADR 0005: `docs/code-conventions.md:185` "A route or message handler parses its input with Zod" against ADR 0005 decision 4 (`docs/adr/0005-cut-workspaces-by-domain.md:100` on `origin/048-domain-packages`) "The payload is parsed with the owning `-core` schema before the handler runs". Whichever change merges second settles the wording (overlap clause of `task.md`).

### Models and effort

| Role                         | Model (runtime-verified)                    | Effort    | Family    |
| ---------------------------- | ------------------------------------------- | --------- | --------- |
| Implementer                  | Opus 5.5 (`claude-opus-5-5`, per record)    | inherited | Anthropic |
| Branch reviewer (this cycle) | Opus 5.5 (`claude-opus-5-5`, self-reported) | unknown   | Anthropic |

Cross-family rule NOT MET (Anthropic only).
Round 1 · Base `a25b23614402933a6c9f09251f3b04d4e9d91c9b`

### VERDICT: FIX FIRST

Blocking: finding 1 (should fix)
Next: Fix the blocking findings, then request a re-review of the delta a28e5bcb4695898b361afa156e460a6d9f4fab21..HEAD

fix first
