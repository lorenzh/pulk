# Task 01: Add structure rules for web, hub and daemon to the code conventions

**Origin:** minor-lane request (issue #49, https://github.com/lorenzh/pulk/issues/49), with the owner's decisions of 2026-11-29 in the issue
**Lane triage:** minor lane. Documentation and lint configuration only: `docs/code-conventions.md` (rule 15), the styling row of `docs/tech-stack.md`, one line each of `CLAUDE.md` and `docs/architecture.md`, `biome.json`, and amendment K11 to constitution rule 6. No product code, no workspace, no dependency, no workflow, no protocol, pairing, command approval or agent start, no trust boundary (rule 20). Biome only gains rules; no gate is lowered or disabled. Rule 14 needs no ADR: the Choice cell of `docs/tech-stack.md:69` keeps every listed item (Tailwind v4, shadcn/ui theme, `hx-` components, Geist and Geist Mono) and only marks the `hx-` components as the reference; the Purpose cell adds that `packages/ui` builds React components with Tailwind v4 and shadcn/ui, which is an addition (rule 14: adding a library needs no ADR; rule 13 applies when #34 adds the packages). No dependency rule of `docs/architecture.md` changes.
**Path:** normal (minor lane, not fast). Six existing files change, one of them configuration, one the constitution.
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended through K10 (`a25b236`)
**Complexity:** medium. The text is copied verbatim from this contract, but it introduces the structure pattern for every later workspace and spans six files; the Biome rules are observed on probe files in a scratch repository. The main session rates it.
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row, medium)
**Routes:**

- Cold spec challenge: native Agent tool / Anthropic / Fable 5.2 (`fable`) / inherited effort (deep tier, medium row).
- Implement: Opus 5.5 (`opus`).
- One-task verifier: Opus 5.5 (`opus`).
- Branch review (rule 17): Opus 5.5 (`opus`), cold, after the verifier's commit.
- Main session: Opus 5.5.

**Fallbacks and limits:** Fable → Opus with the limitation recorded; Opus → Fable; then terminal failure. 3 task attempts, 3 branch cycles, 3 publication attempts; one packet repair and one unusable-output retry per task before the fallback route.
**Recovery:** a failed verify returns the task to a fresh implementer with the verifier's findings, up to 3 attempts; a `fix first` branch review starts a new branch cycle.
**Terminal failure:** the PR stays a draft marked incomplete, with the unmet checks listed; the main session records the state in `log.md` and reports to the owner.

## Goal

`docs/code-conventions.md` holds short structure rules for all workspaces and for web, hub and daemon; where a tool checks part of a rule, the rule names it, and the review checks the rest; `biome.json` enables the Biome rules the text names; `docs/tech-stack.md`, `CLAUDE.md`, `docs/architecture.md` and constitution rule 6 (K11) describe the styling decision: Tailwind v4 and shadcn/ui in `packages/ui`, the `hx-` components of `docs/design/bundle.css` as the reference.

## Current state at `a25b236`

Read and reproduced by the main session on 2026-11-29 with Biome 2.6.9:

1. **Conventions.** `docs/code-conventions.md` has general rules (names, TypeScript, errors, tests, the quality gates with cognitive complexity 15) and for UI only one sentence (`## UI`, line 112: "UI code follows the design system … and the screens …"). It has no rule on structure, file size, roles of web code, routes, services, repositories or adapters. Line 19: "File names are kebab-case."; line 27: "Use named exports only, except where a tool requires a default export." Neither names a tool.
2. **Styling documents.**
   - `docs/tech-stack.md:69`: "Tailwind v4, shadcn/ui theme, `hx-` components, Geist and Geist Mono, pinned when added" — "Styling and components of the web UI, after the design system" — `planned`.
   - `CLAUDE.md:75`: "Components are plain CSS with the prefix `hx-`. The theme switches through `data-theme`, the device through `data-device`."
   - `docs/architecture.md:83` (`packages/ui`): "Responsibility: the `hx-` components, the theme and the tokens."
   - Constitution rule 6 (`docs/CONSTITUTION.md:56`): "UI work follows `docs/design-system.md` and the files in `docs/design/`: shadcn variable names, `hx-` component prefix, seven bot states …".
   - `docs/design-system.md` describes `bundle.css` as plain CSS with `hx-` classes and gives the `app/globals.css` block "for a shadcn/ui project with Tailwind v4". It is copied from the Design System artifact and stays true: it describes the reference.
3. **Server state and #50.** `docs/tech-stack.md:63` already lists "TanStack Router, TanStack Query" as `planned` (founding decision of change 004). The owner decided in #49 that the server-state library is settled later; issue #50 now proposes TanStack Query and records two owner decisions: Zustand for global UI state ("one small store per concern") and Storybook for `packages/ui`. #50 leaves open: the bundler, TanStack Form or React Hook Form, Paraglide JS or i18next; Zustand and Storybook still pass rule 13 there. Neither is in `docs/tech-stack.md` yet.
4. **Package names.** The issue's rules speak of domain `*-ui` and `*-api` packages. That cut is #48's (an ADR, not decided); `docs/architecture.md` today has `apps/web`, `apps/hub`, `apps/daemon`, `packages/ui`, `db`, `acp`, `protocol`, `shared`.
5. **Biome 2.6.9.** Probed in a scratch copy of `a25b236` (`git archive`, `node_modules` linked; removed afterwards):
   - With `noBarrelFile` at error level, the two `src/index.ts` files of the current workspaces are reported (they re-export); every other file passes. `noReExportAll`, `noDefaultExport`, `useFilenamingConvention` (`kebab-case`, ASCII) and `useMaxParams` report nothing on the current code.
   - `noExcessiveLinesPerFile` at 200 lines would fail three files (`packages/check-boundaries/src/scanner.ts` 218 lines, `imports.test.ts` 210, `packages/design-export/src/render.test.ts` 203); `noExcessiveLinesPerFunction` at 50 lines fails five test callbacks. The owner chose a guideline, so neither is proposed.
   - Biome's React domain switches on by itself in a workspace whose `package.json` depends on `react`: `useHookAtTopLevel`, `useExhaustiveDependencies` and `noComponentHookFactories` reported a probe at error level with the current `biome.json`. They need no configuration.
   - Stable rules that a setting switches on and that fire on probes: `noBarrelFile`, `noDefaultExport`, `useFilenamingConvention`, `useReactFunctionComponents`, `noRestrictedGlobals` (with `fetch` denied). Nursery rules of the `tailwind` domain that fire on probes: `noTailwindRawColors` (since 2.5.15), `noTailwindRestyledComponents` (2.6.0), `noTailwindRestrictedClasses` (2.6.8). `cn(…)` class strings are recognised without configuration.
   - `noTailwindRestyledComponents` reports a shadcn-style component in `packages/ui` that styles a primitive (`<Slot className="rounded-md bg-primary">`), so it must stay off in `packages/ui`.
   - `useFilenamingConvention` with `kebab-case` accepts `__root.tsx`, `_layout.tsx` and `bots_.index.tsx` but reports `$botId.tsx` and `bots.$botId.tsx` (TanStack Router file routes with a camelCase parameter).
   - With the configuration of P2, `bun run check` on the current code exits 0 ("Checked 154 files", boundaries ok), in about the same time as today (100–165 ms).
   - Re-probed after the cold challenge (scratch copies of `a25b236`, removed): with `text-*` replaced by the text sizes and `*-<colour>` for each of the 64 colours of the theme block in `docs/design-system.md`, `text-center`, `text-balance` and `text-nowrap` pass, `text-sm`, `text-muted-foreground` and `border-muted` are reported, and `box-border` is reported too (its value is the colour name `border`; Tailwind's preflight already sets `border-box`). With the override on `**/*.{ts,tsx}`, `cn("bg-muted")` in a `.ts` file is reported; a plain string constant is not.
   - Not seen by the rules: `window.fetch` and `globalThis.fetch`, `style={{ color: "red" }}`, the arbitrary values `[color:red]` and `text-[#555]`, class strings outside `className` and class helpers.
   - Generated and tool-named files fail the new rules: TanStack Router `$botId.tsx`, `bots.$botId.tsx`, `-components.tsx` and `routeTree.gen.ts`, and a Paraglide `hello_world.js` fail `useFilenamingConvention`; a Paraglide `messages.js` with `export *` fails `noBarrelFile`; a `*.stories.tsx` with `export default` fails `noDefaultExport`.
   - A Tailwind v4 stylesheet (`@theme`) gives the parse error "Tailwind-specific syntax is disabled" until `css.parser.tailwindDirectives` is set. Setting it now is not harmless: Biome then formats the CSS code blocks of `docs/design-system.md` (copied from the artifact), and `bun run check` fails. It is left to #34.

## In one minute

- `docs/code-conventions.md` bekommt die 21 Regeln aus #49, gekürzt und an die heutigen Dokumente angepasst: ein Abschnitt „Structure" für alle Workspaces, dazu „Web", „Hub" und „Daemon". Der alte Abschnitt „UI" geht in „Web" auf.
- Deine Entscheidungen sind umgesetzt: Tailwind v4 und shadcn/ui, Styling nur in `packages/ui`; etwa 200 Zeilen pro Datei als Richtwert im Review, Komplexität 15 bleibt die harte Grenze; keine Server-State-Bibliothek im Text. Zu #50 passend: „ein kleiner Store pro Anliegen" ohne Zustand beim Namen; Storybook und die offenen Paare bleiben bei #50.
- Werkzeug, wo Biome 2.6.9 es kann (an Probedateien nachgeprüft): keine Barrel-Dateien außer `src/index.ts`, Dateinamen in kebab-case, keine Default-Exports, nur Funktionskomponenten, kein globales `fetch` in `.tsx`, und – wie von dir entschieden, schon jetzt – drei Tailwind-Regeln: keine Palettenfarben; außerhalb von `packages/ui` kein Umstylen von Komponenten und keine Farb-, Rahmen-, Radius-, Schatten-, Schriftgrößen- oder Schriftklassen. Ausrichtung wie `text-center` bleibt erlaubt. Den Rest jeder Regel prüft das Review. Der heutige Code besteht alles.
- Dazu: die Styling-Zeile in `docs/tech-stack.md` (die `hx-`-Komponenten bleiben dort, als Referenz markiert, daher kein ADR), die `hx-`-Zeile in `CLAUDE.md`, die Zeile zu `packages/ui` in `docs/architecture.md` und, wie entschieden, Constitution-Regel 6 per K11.
- Nach der Spec-Prüfung eingearbeitet: Overrides für generierte und werkzeugbenannte Dateien (Routen, Paraglide, Stories), bekannte Lücken der Werkzeuge (`window.fetch`, Klassen in reinen Strings, `style`, beliebige Werte) als Review-Sache; `tailwindDirectives` für Tailwind-CSS bleibt bei #34.
- Keine offenen Fragen.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question             | Answer                                                                                                                                                                                                 | Source                                                          | Acceptance impact |
| --- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | ----------------- |
| 1   | Scope                | The 21 proposed rules of issue #49, one section "Structure" for all workspaces and sections for web, hub and daemon; the styling row of `docs/tech-stack.md` and the styling line of `CLAUDE.md`       | issue #49                                                       | criteria 1, 5     |
| 2   | Styling              | Tailwind v4 and shadcn/ui; styling only in `packages/ui`; `bundle.css` and the `hx-` classes are the reference                                                                                         | owner decision 2026-11-29 (issue #49, "In one minute")          | criteria 1, 3–5   |
| 3   | Size                 | About 200 lines per file and small functions as a guideline checked in the review; cognitive complexity 15 stays the hard limit; no line-count rule in Biome                                           | owner decision 2026-11-29 (issue #49); Current state 5          | criteria 1, 2     |
| 4   | Server-state library | Not chosen here; the text points to `docs/tech-stack.md`                                                                                                                                               | owner decision 2026-11-29 (issue #49); issue #50                | criterion 1       |
| 5   | Alignment with #50   | Global UI state lives in "one small store per concern" (Zustand, decided in #50, is not named until it is in `docs/tech-stack.md`); Storybook, the bundler and the open pairs of #50 are not mentioned | issue #50 (owner decisions 2026-11-29 on Zustand and Storybook) | criterion 1       |
| 6   | Tool or review       | A rule names its tool where Biome 2.6.9 or `bun run boundaries` checks part of it; the part a tool checks is checked by it, everything else in the review                                              | issue #49, acceptance criteria; cold challenge at `fe51a6a`     | criteria 1–3      |
| 7   | Tests                | No unit test: documentation and configuration; executable observations, with probe files red at `BASE` and green with the change (rule 9)                                                              | rule 9; rule 19 ("configuration")                               | criteria 2–4      |
| 8   | Tailwind rules now?  | Yes: `noTailwindRawColors`, `noTailwindRestyledComponents` and `noTailwindRestrictedClasses` are enabled in this change, although they are in Biome's nursery group                                    | owner answer to Q1, 2026-11-29                                  | criteria 2–4      |
| 9   | Constitution rule 6  | Amended with K11 (the next free number on `origin/main`, after K10 of change 022)                                                                                                                      | owner answer to Q2, 2026-11-29                                  | criterion 5       |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | `docs/code-conventions.md` (rule 15): a section `## Structure` after `## Files and names` with the text of Appendix A1; the section `## UI` (lines 110–112) is replaced by the sections `## Web`, `## Hub` and `## Daemon` with the text of Appendix A2, before `## Git`; the line edits, the new bullet in `## Files and names` and the frontmatter of Appendix A3. All other text stays. Reason: the owner's rules, worded against the documents as they are (rule map below).                                                                                                                                                                                                                                                                                                         |
| P2  | `biome.json`: becomes exactly Appendix B. It adds at error level `noBarrelFile` (off for `**/src/index.ts`), `noDefaultExport`, `useFilenamingConvention` (`kebab-case`, ASCII), `useReactFunctionComponents`, `noTailwindRawColors`; for `**/*.tsx` `noRestrictedGlobals` with `fetch`; for `**/*.{ts,tsx}` outside `packages/ui` `noTailwindRestyledComponents` and `noTailwindRestrictedClasses` with 87 patterns: ten utility families (`bg-*`, `border-*`, `divide-*`, `outline-*`, `ring-*`, `rounded-*`, `shadow-*`, `font-*`, `leading-*`, `tracking-*`), the 13 text sizes (`text-xs` to `text-9xl`) and `*-<colour>` for the 64 colours of the theme block of `docs/design-system.md`. Nothing existing changes; `css.parser.tailwindDirectives` is not set (Current state 5). |
| P3  | `docs/tech-stack.md:69`, the row of "UI styling and components" becomes: Choice "Tailwind v4, shadcn/ui theme, `hx-` components (reference), Geist and Geist Mono, pinned when added"; Purpose "Styling and components of the web UI, after the design system: `packages/ui` implements the `hx-` components of [`design/bundle.css`](design/bundle.css) as React components with Tailwind v4 and shadcn/ui and is the only workspace that styles ([code conventions](code-conventions.md#web))"; Status `planned`. Every item of the Choice cell stays (lane triage); Biome re-aligns the table.                                                                                                                                                                                        |
| P4  | `CLAUDE.md:75` becomes: "- The `hx-` components of `docs/design/bundle.css` are plain CSS and the reference. The web UI implements them as React components in `packages/ui` with Tailwind v4 and shadcn/ui, and only `packages/ui` styles (section Web of [docs/code-conventions.md](docs/code-conventions.md)). The theme switches through `data-theme`, the device through `data-device`."                                                                                                                                                                                                                                                                                                                                                                                            |
| P5  | `docs/architecture.md:83` becomes: "Responsibility: the components of the design system as React components built with Tailwind v4 and shadcn/ui, the theme and the tokens. The `hx-` components of `docs/design/bundle.css` are their reference." (wrapped at 100 columns like the file). Reason: otherwise the document contradicts P3 (rule 12); a responsibility text, not a dependency rule, so no ADR. The "Must not" line stays.                                                                                                                                                                                                                                                                                                                                                  |
| P6  | K11 (decision 9), constitution rule 6 (line 56): "shadcn variable names, `hx-` component prefix," becomes "shadcn variable names, the `hx-` components of `docs/design/bundle.css` as the reference for the React components of `packages/ui`,"; the rest of the rule stays; its Source cell appends `; change 049`. Section 8 gets one row after K10, dated with the day of approval, approver Lorenz Hilpert: "K11: rule 6, `hx-` components as the reference" — "`packages/ui` implements the `hx-` components with Tailwind v4 and shadcn/ui; `bundle.css` is the reference (change 049)". Biome re-aligns both tables.                                                                                                                                                              |

**Rule map** (issue #49 rule → where in P1 → check → deviation from the issue's wording):

| #   | Where     | Check                                                                                                                                                            | Deviation and reason                                                                                                                                                                                                                                                                                                   |
| --- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Structure | Biome `useFilenamingConvention` (name case); review (one main thing, test next to it)                                                                            | Adds "an adapter" to the list. Files and names gains the override clause for tool-named and generated files (Current state 5).                                                                                                                                                                                         |
| 2   | Structure | review                                                                                                                                                           | "reach the logic as data or as a function passed in" says how I/O meets pure logic.                                                                                                                                                                                                                                    |
| 3   | Structure | review                                                                                                                                                           | none                                                                                                                                                                                                                                                                                                                   |
| 4   | Structure | Biome `noExcessiveCognitiveComplexity` (existing)                                                                                                                | none                                                                                                                                                                                                                                                                                                                   |
| 5   | Structure | Biome `noBarrelFile`, off for `**/src/index.ts`                                                                                                                  | "re-exports (`export … from`)" instead of "bundles": the tool reports every re-export outside `src/index.ts`, also in a file with other code (Current state 5).                                                                                                                                                        |
| 6   | Structure | review                                                                                                                                                           | "module-level singleton that holds state or a connection", except the web UI's stores for global UI state: #50 decided Zustand, whose stores are module-level.                                                                                                                                                         |
| 7   | Structure | review                                                                                                                                                           | Names `src/index.ts`, `src/main.ts` or `src/main.tsx` and what wiring is.                                                                                                                                                                                                                                              |
| 8   | Structure | review (owner decision 3)                                                                                                                                        | "a longer file needs a reason".                                                                                                                                                                                                                                                                                        |
| 9   | Web       | Biome `noRestrictedGlobals` (global `fetch` in `.tsx`); review (`window.fetch`, `globalThis.fetch`, client calls)                                                | "clients talk to the hub"; hooks reach them "through the server-state cache of `tech-stack.md`" without a library name (decisions 4, 5); the text names the gaps.                                                                                                                                                      |
| 10  | Web       | `bun run boundaries` (imports of `packages/ui`); review (presentational, typed variants, doc comment, drift)                                                     | The counterpart and section go into the component's doc comment; drift: "the review compares … until a tool catches the drift" (the issue leaves the tool to #34).                                                                                                                                                     |
| 11  | Web       | Biome `noTailwindRestyledComponents`, `noTailwindRestrictedClasses`, `noTailwindRawColors` (decision 8); review (plain class strings, arbitrary values, `style`) | "Other UI code" instead of "domain `*-ui` packages" (#48 is open). Also allows margins and sizes on components (what the tool allows; needed to place a component) and alignment such as `text-center` (layout). Also forbids borders, outlines, dividers, rings and shadows. `box-border` is caught as a side effect. |
| 12  | Web       | review                                                                                                                                                           | none                                                                                                                                                                                                                                                                                                                   |
| 13  | Web       | Biome `useReactFunctionComponents`, `noDefaultExport`; review (`<Name>Props`)                                                                                    | none                                                                                                                                                                                                                                                                                                                   |
| 14  | Web       | review (Biome's React domain checks hook order and effect dependencies by itself)                                                                                | Adds where server and global UI state live, with libraries from `tech-stack.md` (decisions 4, 5).                                                                                                                                                                                                                      |
| 15  | Web       | review                                                                                                                                                           | "A page (the component that a route renders)" instead of "Pages in `*-ui` packages" (#48).                                                                                                                                                                                                                             |
| 16  | Web       | review                                                                                                                                                           | "find elements by role and visible text" without naming Testing Library, which is not in `docs/tech-stack.md`.                                                                                                                                                                                                         |
| 17  | Hub       | review                                                                                                                                                           | "the hub and every workspace that holds its routes, message handlers or storage" instead of "`*-api` packages" (#48).                                                                                                                                                                                                  |
| 18  | Hub       | review                                                                                                                                                           | none                                                                                                                                                                                                                                                                                                                   |
| 19  | Hub       | `bun run boundaries` (no `packages/db` in web UI and daemon); review                                                                                             | Names the better-auth exception of `docs/architecture.md` (section Data).                                                                                                                                                                                                                                              |
| 20  | Daemon    | review                                                                                                                                                           | "per agent" instead of "per harness", the term of `docs/architecture.md`.                                                                                                                                                                                                                                              |
| 21  | Daemon    | review                                                                                                                                                           | none                                                                                                                                                                                                                                                                                                                   |

Also tool-checked after P1 and P2: "File names are kebab-case" and "Use named exports only" of the existing sections. A new bullet in `## Files and names` says that a file whose name, default export or re-exports a tool prescribes gets an override in `biome.json` from the change that adds it, and that a generated file is ignored there instead.

**Open questions:** None. Q1 and Q2 of the first draft were answered by the owner on 2026-11-29 (decisions 8 and 9).

**New policy answers and permanence:** P1 to P5 are permanent project documentation once approved (rule 15). K11 (P6) is permanent constitution text: rule 6 names the `hx-` components as the reference for `packages/ui`. No ADR (lane triage: no choice of `docs/tech-stack.md` is replaced or removed, no dependency rule changes, no gate is lowered; Biome only gains rules).

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `a25b236`, sections 3 to 7. Notably:
  - rule 5 and rule 7: changed files pass `bun run check`; hooks are not skipped;
  - rule 9: documentation and configuration, so executable observations replace tests;
  - rule 12: documentation is the final criterion;
  - rule 15: the documents change only as P1 to P5; the constitution only as P6;
  - rule 17: the branch review follows `lorenzh:reviewing-changes`, saved as `review.md`;
  - rule 18: the frontmatter of `docs/code-conventions.md` changes as Appendix A3; the others stay;
  - rule 20: no trust boundary is touched.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Unexpected decisions:** a change to the wording of Appendix A or B, to another Biome rule, to `docs/design-system.md`, `docs/design/`, `package.json`, `lefthook.yml`, CI, or any file outside the list is not yours to decide: ask and wait.
- **Amendment number:** K11 is the next free number on `origin/main` (K10 is change 022, merged). If another change is approved with an amendment first, the main session renumbers before the merge and records it as an execution decision (precedent: `f99facf`).
- **Overlap:** #50 changes `docs/tech-stack.md` (web UI rows, possibly the founding decisions) and may add rules for Zustand and Storybook to the conventions; #48 may rename `*-ui`/`*-api` workspaces in `docs/architecture.md`; #34 builds `packages/ui`, sets `css.parser.tailwindDirectives` for its stylesheet (and decides how the CSS blocks of `docs/design-system.md` stay unformatted), adds the overrides for its tool-named files and may tune the Biome rules of P2. Whichever change merges second merges `main` into its branch and keeps both edits.
- **Required human gate:** Spec approval by Lorenz Hilpert.
- **Publication:**
  - A draft PR with `Closes #49` from `049-code-conventions`.
  - The verifier commits; a cold branch review follows (rule 17). The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** not-ready at `fe51a6a` (requested Fable 5.2, effective Opus 5.5 as the fallback, self-reported); blocking: (1) P3 removed "`hx-` components" from the Choice cell and widened "shadcn/ui theme", which removes a listed choice, so the no-ADR reading did not match the edit — resolved: the Choice cell keeps every item and marks the `hx-` components "(reference)", the lane triage argues from the actual edit; (2) the intro "a rule that names a tool is checked by that tool" let reviewers skip rules that a tool checks only in part — resolved: "The part of a rule that a tool checks is checked by that tool; everything else is checked in the review." Non-blocking notes worked in: override clause for tool-named and generated files in Files and names; `tailwindDirectives` left to #34 (setting it now fails `bun run check`); explicit text sizes and theme colours instead of `text-*`; the `fetch` gaps named; `main.tsx`; "the code it touches"; a separate negative probe for component margins; expected lines in criterion 7; further probes with known negatives. Focused recheck at `563675b` (Opus 5.5, self-reported): ready; Appendix B applied to scratch copies, `bun run check` on the current code exits 0, criteria 3 and 4 fire exactly as written, negative probes clean, a dry run of P1–P6 passes; K11 free on main.
**Gate state:** approved
**Presented version:** `5debfbd`
**Publication evidence:** draft PR #51 (https://github.com/lorenzh/pulk/pull/51)
**Approved by:** Lorenz Hilpert, 2026-11-29 ("49 Approved")

## Execution decisions

- **E1** (2026-11-29, Opus 5.5): Branch cycle 2 fix: the five plain classes `rounded`, `border`, `shadow`, `ring`, `outline` are added to the restricted patterns outside `packages/ui` (92 instead of 87 patterns). Reason: branch review cycle 1 finding 1 (they passed Biome although the Web section forbids them). Impact: `biome.json` differs from Appendix B by those five entries, inserted after `"divide-*"` in the `classes` of `noTailwindRestrictedClasses`:

  ```json
  "rounded": "Only packages/ui styles (docs/code-conventions.md, Web).",
  "border": "Only packages/ui styles (docs/code-conventions.md, Web).",
  "shadow": "Only packages/ui styles (docs/code-conventions.md, Web).",
  "ring": "Only packages/ui styles (docs/code-conventions.md, Web).",
  "outline": "Only packages/ui styles (docs/code-conventions.md, Web).",
  ```

  Affected criteria: 2 (compare `biome.json` with Appendix B plus these five entries) and 3 (the extra probe below, appended to the probe script; red at `BASE`: exit 0, "Checked 15 files", no diagnostic; with the change: exit 1, "Checked 15 files", 15 diagnostics, the ten of criterion 3 plus `noTailwindRestrictedClasses` five times on `plain.tsx` line 2, columns 25, 33, 40, 47 and 52 for `rounded`, `border`, `shadow`, `ring`, `outline`):

  ```sh
  printf 'export function Plain() {\n\treturn <div className="rounded border shadow ring outline" />;\n}\n' > apps/web/src/plain.tsx
  ```

# Context packet

## Rules in force

| Source             | Rule, verbatim                                                                                                                                                                                                                                                                                |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.5  | Biome formats and lints every file it covers, including Markdown and YAML. Changed files pass `bun run check`. […]                                                                                                                                                                            |
| Constitution §3.6  | UI work follows `docs/design-system.md` and the files in `docs/design/`: shadcn variable names, `hx-` component prefix, seven bot states shown as mark plus fixed word, Geist and Geist Mono. […]                                                                                             |
| Constitution §3.9  | […] Pure documentation and configuration changes are exempt and use an executable observation instead.                                                                                                                                                                                        |
| Constitution §3.12 | […] It updates the `README.md` of each affected package and the project documentation under `docs/` (not `docs/specs/` and not this file) wherever the change made them wrong or incomplete […]. On a one-task minor change, documentation is the final acceptance criterion of that task.    |
| Constitution §3.15 | A spec may propose a change to `docs/architecture.md`, `docs/tech-stack.md`, `docs/code-conventions.md`, or the templates. The spec names the proposed change and its reason in a section of its own; Spec approval approves it […]                                                           |
| Constitution §3.18 | Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10). […]                                                                                          |
| Constitution §3.19 | […] Not tested from the start: […] wiring, re-exports, configuration and trivial accessors […]                                                                                                                                                                                                |
| Contract           | Never write a local path into a repository file. Scratch repositories live outside the repository and are removed afterwards. Anything beyond the listed files is not yours to decide: stop and report. Copy Appendix A and B verbatim; Biome may only re-align tables and wrap nothing else. |

## Files to read

- `docs/code-conventions.md`, `biome.json`, `package.json`
- `docs/tech-stack.md` (line 69), `CLAUDE.md` (section Design, line 75), `docs/architecture.md` (section `packages/ui`, line 83)
- `docs/CONSTITUTION.md`: rule 6, section 8
- `docs/design-system.md` (section "Use it"), to confirm it stays true

## Files this task may change

- `docs/code-conventions.md`
- `biome.json`
- `docs/tech-stack.md`
- `CLAUDE.md`
- `docs/architecture.md`
- `docs/CONSTITUTION.md` (rule 6 and section 8 only)

**Out of bounds:** everything else, including `docs/design-system.md`, `docs/design/`, `docs/README.md`, `package.json`, `lefthook.yml`, `.github/` and the workspaces. **Workspace:** the repository root; do not commit.

## Acceptance criteria

`BASE` is `$(git merge-base HEAD origin/main)`. A scratch repository `<R>` is a directory outside the repository, filled with `git archive <rev> | tar -x -C <R>`, then `git init` in `<R>` and a symbolic link `<R>/node_modules` to the repository's `node_modules`; for the change, the edited `biome.json` is copied over. The probe files are written in `<R>` with this script (the same files at both revisions):

```sh
mkdir -p packages/ui/src apps/web/src
echo '{ "name": "@pulk/ui", "private": true, "type": "module", "dependencies": { "react": "19.2.0", "tailwindcss": "4.1.0" } }' > packages/ui/package.json
echo '{ "name": "@pulk/web", "private": true, "type": "module", "dependencies": { "@pulk/ui": "workspace:*", "react": "19.2.0", "tailwindcss": "4.1.0" } }' > apps/web/package.json
printf 'export function Button({ className }: { className?: string }) {\n\treturn <Slot className={`rounded-md bg-primary text-sm ${className}`} />;\n}\n\nfunction Slot(props: { className: string }) {\n\treturn <button type="button" {...props} />;\n}\n' > packages/ui/src/button.tsx
printf 'export function Raw() {\n\treturn <div className="bg-slate-950" />;\n}\n' > packages/ui/src/raw.tsx
printf 'export { Button } from "./button.tsx";\n' > packages/ui/src/index.ts
printf 'export { Raw } from "./raw.tsx";\n' > packages/ui/src/re-export.ts
printf 'import { Button } from "@pulk/ui";\n\nexport function BotsPage() {\n\treturn (\n\t\t<div className="flex gap-2 p-4 text-muted-foreground">\n\t\t\t<Button className="rounded-none" />\n\t\t</div>\n\t);\n}\n' > apps/web/src/bots-page.tsx
printf 'export function Centered() {\n\treturn <div className="text-center" />;\n}\n' > apps/web/src/centered.tsx
printf 'export function Loader() {\n\tfetch("/api/bots");\n\treturn null;\n}\n' > apps/web/src/loader.tsx
printf 'export function BotAvatar() {\n\treturn null;\n}\n' > apps/web/src/BotAvatar.tsx
printf 'export default function page() {\n\treturn null;\n}\n' > apps/web/src/default-page.tsx
printf 'import { Component } from "react";\n\nexport class Old extends Component {\n\trender() {\n\t\treturn null;\n\t}\n}\n' > apps/web/src/old.tsx
printf 'import { Button } from "@pulk/ui";\n\nexport function Placed() {\n\treturn <Button className="mt-4 w-full" />;\n}\n' > apps/web/src/placed.tsx
printf 'export function Sized() {\n\treturn <p className="text-sm" />;\n}\n' > apps/web/src/sized.tsx
```

1. **Conventions text.** In `docs/code-conventions.md` the sections run `Files and names`, `Structure`, `TypeScript`, …, `Security`, `Web`, `Hub`, `Daemon`, `Git` (`grep -n '^## '`), and `grep -c '^## UI$'` prints 0. The section `## Structure` (from its heading to the last line before the empty line that precedes `## TypeScript`) is byte-identical to Appendix A1, and the text from `## Web` to the last line before the empty line that precedes `## Git` is byte-identical to Appendix A2 (`diff` exit 0 each). Every line of Appendix A3 is in the file (`grep -Fx`), the replaced lines are gone, and `git diff -w BASE -- docs/code-conventions.md` has no other hunk.
2. **Biome configuration.** `jq -S . biome.json` equals `jq -S .` of Appendix B (`diff` exit 0). On the current code, `bun run check` exits 0.
3. **Red and green.** In `<R>` from `BASE` with the probe files: `./node_modules/.bin/biome lint packages/ui apps/web` reports none of the rules of P2 (red: exit 0, "Checked 14 files", no diagnostic). In `<R>` from the change: the same command exits 1 and reports exactly these ten diagnostics: `useFilenamingConvention` on `BotAvatar.tsx`; `noTailwindRestrictedClasses` on `bots-page.tsx` line 5 (`text-muted-foreground`) and line 6 (`rounded-none`); `noTailwindRestyledComponents` on `bots-page.tsx` line 6; `noDefaultExport` on `default-page.tsx`; `noRestrictedGlobals` on `loader.tsx` with the message "A component never calls fetch (docs/code-conventions.md, Web)."; `useReactFunctionComponents` on `old.tsx`; `noTailwindRestrictedClasses` on `sized.tsx` (`text-sm`); `noTailwindRawColors` on `raw.tsx`; `noBarrelFile` on `re-export.ts`. Negative probes, nothing reported: `button.tsx` (styling inside `packages/ui`), `index.ts` (the public interface), `centered.tsx` (`text-center` is layout), `placed.tsx` (`mt-4 w-full` on a component), and `flex gap-2 p-4` on the native element of `bots-page.tsx`.
4. **Further probes (known limits).** In `<R>` from the change, after the script of Appendix C, `./node_modules/.bin/biome lint` on the new files reports `noTailwindRestrictedClasses` on `classes.ts` line 3 (`cn("bg-muted")`) and on `sneaky.tsx` (`box-border`), and, as the cases that need an override or an ignore entry from the change that adds them (Files and names): `useFilenamingConvention` on `routes/$botId.tsx`, `routes/bots.$botId.tsx`, `routes/-components.tsx`, `routeTree.gen.ts` and `paraglide/messages/hello_world.js`; `noBarrelFile` on `paraglide/messages.js`; `noDefaultExport` on `button.stories.tsx`; and the parse error "Tailwind-specific syntax is disabled" on `globals.css`. It reports nothing for the plain string on `classes.ts` line 4, for `globalThis.fetch` and `window.fetch`, for `style={{ color: "red" }}`, `[color:red]` or `text-[#555]` in `sneaky.tsx`: these are the gaps that Web names as the review's part.
5. **Styling documents.** `docs/tech-stack.md` has the row of P3 and `git diff -w BASE -- docs/tech-stack.md` touches only that table (Biome re-aligns its header and separator rows); `CLAUDE.md:75` reads as P4; `docs/architecture.md` reads as P5 and the rest of the section `packages/ui` is unchanged. Rule 6, its Source cell and the K11 row read as P6, and `git diff -w --word-diff BASE -- docs/CONSTITUTION.md` changes no other word except Biome's re-alignment dashes.
6. **Links and frontmatter.** Every relative link in the changed Markdown files resolves: each path exists relative to its file, and each `#anchor` matches a heading of its target (`#quality-gates`, `#web`, `#structure`, `#files-and-names`, `#typescript` in `docs/code-conventions.md`, `#data` in `docs/architecture.md`). The frontmatter of `docs/code-conventions.md` has 6 tags and 10 keywords as Appendix A3; the frontmatter of `docs/tech-stack.md`, `docs/architecture.md` and `docs/CONSTITUTION.md` is unchanged (rule 18).
7. **Surface.** `git diff --name-only BASE -- . ':!docs/specs/049-code-conventions'` lists only files from "Files this task may change", and `git status --porcelain` shows no untracked file outside the change folder. `git diff BASE` contains no `/home/`, `/root/`, `/tmp/`, `/Users/` or e-mail address.
8. **Documentation (rule 12).** `grep -rn "Components are plain CSS" CLAUDE.md docs --exclude-dir=specs` exits 1. `grep -rn "hx-. components" CLAUDE.md docs/architecture.md docs/tech-stack.md docs/code-conventions.md docs/CONSTITUTION.md` prints exactly five lines: `CLAUDE.md:75` (P4), the second line of the `packages/ui` responsibility in `docs/architecture.md` (P5), `docs/tech-stack.md:69` (P3), and in `docs/CONSTITUTION.md` the row of rule 6 and the K11 row (P6). `git diff --quiet BASE -- docs/design-system.md docs/README.md` exits 0: the first still describes `bundle.css`, the second still calls the conventions "the rules for writing code in pulk".
9. **Gates.** `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck`, `bun test` and `bunx lefthook run pre-push --force` exit 0.
10. After the PR is marked ready (K7), the job `ci` of its head commit is `success`; observed by delivery.

## Baseline commands for this surface

**Captured at:** `a25b236`, before Spec approval: see `log.md`, row "Baseline".

## On success

The verifier writes the Verify log, Task review and Outcome, and the log row, and commits the files of the task, this task file, `log.md` and `review.md`. The branch review appends its report to `review.md`. The main session delivers.

- **Message:** `049-code-conventions task 01: Add structure rules for web, hub and daemon to the code conventions`

## Appendix A1: section Structure

The text from the heading `## Structure` up to the empty line before `## TypeScript`, verbatim:

```markdown
## Structure

Keep it simple: each file, component and service does one thing and does it well. These rules
apply to every workspace, the development tools included. The part of a rule that a tool checks is
checked by that tool; everything else is checked in the review. When a change edits a file written
before these rules, the code it touches follows them.

- One file holds one main thing (a component, a hook, a service, an adapter) and is named after
  it in kebab-case (Biome `useFilenamingConvention`). Its test sits next to it.
- Logic is pure. Input and output (network, storage, time, processes) stay at the edges, in
  clients, services, hooks or adapters, and reach the logic as data or as a function passed in.
- No abstraction in advance: a helper is extracted on its third use, not before.
- Early returns instead of nesting. A function stays at or below cognitive complexity 15 (see
  [Quality gates](#quality-gates)).
- No barrel files: only a package's `src/index.ts` re-exports (`export … from`), as the public
  interface of the package (Biome `noBarrelFile`, switched off for `**/src/index.ts`).
- Dependencies are passed as parameters, for example `createApproveCommand({ repo, events })`.
  No dependency injection framework, and no module-level singleton that holds state or a
  connection, except the stores for global UI state of the web UI (see [Web](#web)).
- An app's entry point (`src/index.ts`, `src/main.ts` or `src/main.tsx`) only wires: it reads the
  configuration, creates the parts, connects them and starts. It holds no logic.
- Size: a file stays around 200 lines and a function stays small. This is a guideline that the
  review checks; a longer file needs a reason. The hard limit is cognitive complexity 15.
```

## Appendix A2: sections Web, Hub and Daemon

The text from the heading `## Web` up to the empty line before `## Git`, verbatim:

```markdown
## Web

These rules apply to the React code of the web UI: `packages/ui` and every workspace that renders
React. UI code also follows the design system in [`design-system.md`](design-system.md) and the
screens in [`screens/`](screens/README.md).

- Three roles: components display, hooks (`use-<name>.ts`) hold state and logic, clients talk to
  the hub. Hooks reach the clients through the server-state cache of
  [`tech-stack.md`](tech-stack.md). A component calls neither `fetch` nor a client (Biome
  `noRestrictedGlobals` reports the global `fetch` in `.tsx` files, but not `window.fetch`,
  `globalThis.fetch` or a client call).
- `packages/ui` is presentational: the shadcn/ui components adapted to the design system, and
  own components in the same style (for example the state mark, `BotAvatar`, `Composer`,
  `ApprovalCard`, `EmptyState`). It holds no data access and no app state, and it imports no
  workspace except `packages/shared` (`bun run boundaries`). Variants are typed props, not free
  class strings. The doc comment of each component names its `hx-` counterpart in
  [`design/bundle.css`](design/bundle.css) and its section in
  [`design-system.md`](design-system.md); the review compares a changed component with that
  counterpart until a tool catches the drift.
- Styling: only `packages/ui` sets the look with Tailwind classes. Other UI code uses its
  components and adds layout only: layout utilities on its own elements (`flex`, `grid`, `gap-*`,
  `p-*`, `max-w-*`), and margins and sizes on components, never its own colours, radii, borders,
  shadows or typography; alignment such as `text-center` is layout. Biome checks part of this in
  `.ts` and `.tsx` files outside `packages/ui`: `noTailwindRestyledComponents` reports colour,
  spacing, type, shape, effect and motion utilities on a component, and
  `noTailwindRestrictedClasses` reports `bg-*`, `border-*`, `divide-*`, `outline-*`, `ring-*`,
  `rounded-*`, `shadow-*`, `font-*`, `leading-*`, `tracking-*`, the text sizes and every colour of
  the theme on any utility. `noTailwindRawColors` reports Tailwind's palette colours everywhere:
  colours come from the tokens. A change that adds a colour token adds it to that list in
  [`biome.json`](../biome.json). The tools do not see class strings outside `className` and class
  helpers such as `cn(…)`, arbitrary values such as `text-[#555]` or `[color:red]`, or `style`
  attributes.
- Composition over configuration: a component that needs more than about five props, or boolean
  props that exclude each other, is split or takes `children` or slots.
- Components are function components with named exports (Biome `useReactFunctionComponents` and
  `noDefaultExport`). Their props type is `<Name>Props`, in the same file.
- State stays as local as possible. A derived value is computed during render, not copied into
  state by `useEffect`; an effect only synchronises with the outside world. Server state lives in
  the server-state cache; global UI state lives in one small store per concern. Both use libraries
  listed in [`tech-stack.md`](tech-stack.md).
- A page (the component that a route renders) only composes components and hooks.
- Component tests find elements by role and visible text, as a user does, and hooks are tested on
  their own. No snapshot test of a whole page.

## Hub

These rules apply to the hub and to every workspace that holds its routes, message handlers or
storage.

- A route or message handler parses its input with Zod, calls one service and maps the result to
  the response. It holds no logic and no database access.
- A service does one task and is named after it: `approve-command.ts`, not a `bot-service.ts`
  with twenty methods.
- A repository is the only code that reads or writes its tables; services reach the database
  through it. better-auth writes its own tables through its adapter (see
  [`architecture.md`](architecture.md#data)). `bun run boundaries` keeps `packages/db` out of the
  web UI and the daemon.

## Daemon

- One adapter per agent (Claude Code, Codex, Cursor) behind one narrow interface; an adapter only
  translates. Starting processes, forwarding approvals and the connection to the hub are modules
  of their own.
- The state logic (when a bot is `waiting`, what needs approval) is pure and is tested without a
  started process.
```

## Appendix A3: line edits and frontmatter

Lines 4 to 6 (frontmatter `description`, `tags`, `keywords`) become:

```markdown
description: Rules for writing code in pulk, from structure for all workspaces and for web, hub and daemon to file names, TypeScript, errors, tests, dependencies, UI texts, logging and security, with the quality gates and the tools that enforce them.
tags: [code-conventions, structure, testing, quality-gates, tooling, security]
keywords: [single responsibility, react, tailwind, typescript, zod, error handling, bun test, cognitive complexity, workspace imports, accessibility]
```

Line 19 becomes these two lines (the second is new):

```markdown
- File names are kebab-case (Biome `useFilenamingConvention`).
- A file whose name, default export or re-exports a tool prescribes, such as a route file, a story or a configuration file, gets an override in [`biome.json`](../biome.json) from the change that adds it. A generated file, such as a route tree or translation messages, is ignored there instead.
```

Line 27 becomes:

```markdown
- Use named exports only (Biome `noDefaultExport`), except where an override of [Files and names](#files-and-names) applies.
```

After line 73 (the bullet on `bun run boundaries` in `## Quality gates`), this line is added:

```markdown
- Beyond Biome's recommended rules, [`biome.json`](../biome.json) enables at error level the rules named in [Files and names](#files-and-names), [TypeScript](#typescript), [Structure](#structure) and [Web](#web): `noBarrelFile`, `useFilenamingConvention`, `noDefaultExport`, `useReactFunctionComponents`, `noRestrictedGlobals` for `fetch` in `.tsx` files, and the Tailwind rules `noTailwindRawColors`, `noTailwindRestyledComponents` and `noTailwindRestrictedClasses`.
```

The dropped keywords are `naming`, `coverage` and `logging`; the tag `quality-gates` and the section titles still cover them.

## Appendix B: `biome.json`

```json
{
	"$schema": "https://biomejs.dev/schemas/2.6.9/schema.json",
	"vcs": {
		"enabled": true,
		"clientKind": "git",
		"useIgnoreFile": true
	},
	"files": {
		"ignoreUnknown": false,
		"includes": ["**", "!docs/design"]
	},
	"formatter": {
		"enabled": true,
		"indentStyle": "tab"
	},
	"linter": {
		"enabled": true,
		"rules": {
			"preset": "recommended",
			"complexity": {
				"noExcessiveCognitiveComplexity": {
					"level": "error",
					"options": {
						"maxAllowedComplexity": 15
					}
				}
			},
			"correctness": {
				"noUndeclaredDependencies": "error"
			},
			"performance": {
				"noBarrelFile": "error"
			},
			"style": {
				"noDefaultExport": "error",
				"useFilenamingConvention": {
					"level": "error",
					"options": {
						"filenameCases": ["kebab-case"],
						"requireAscii": true
					}
				},
				"useReactFunctionComponents": "error"
			},
			"nursery": {
				"noTailwindRawColors": "error"
			}
		}
	},
	"javascript": {
		"formatter": {
			"quoteStyle": "double"
		}
	},
	"assist": {
		"enabled": true,
		"actions": {
			"source": {
				"organizeImports": "on"
			}
		}
	},
	"overrides": [
		{
			"includes": ["**/src/index.ts"],
			"linter": {
				"rules": {
					"performance": {
						"noBarrelFile": "off"
					}
				}
			}
		},
		{
			"includes": ["**/*.tsx"],
			"linter": {
				"rules": {
					"style": {
						"noRestrictedGlobals": {
							"level": "error",
							"options": {
								"deniedGlobals": {
									"fetch": "A component never calls fetch (docs/code-conventions.md, Web)."
								}
							}
						}
					}
				}
			}
		},
		{
			"includes": ["**/*.{ts,tsx}", "!packages/ui/**"],
			"linter": {
				"rules": {
					"nursery": {
						"noTailwindRestyledComponents": "error",
						"noTailwindRestrictedClasses": {
							"level": "error",
							"options": {
								"classes": {
									"bg-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"font-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"leading-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"tracking-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"rounded-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"border-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"ring-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"shadow-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"outline-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"divide-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-xs": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-sm": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-base": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-lg": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-xl": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-2xl": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-3xl": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-4xl": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-5xl": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-6xl": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-7xl": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-8xl": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-9xl": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-background": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-card": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-card-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-popover": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-popover-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-primary": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-primary-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-brand": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-brand-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-secondary": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-secondary-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-muted": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-muted-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-accent": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-accent-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-destructive": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-destructive-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-border": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-input": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-ring": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-chart-1": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-chart-2": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-chart-3": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-chart-4": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-chart-5": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-sidebar": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-sidebar-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-sidebar-primary": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-sidebar-primary-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-sidebar-accent": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-sidebar-accent-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-sidebar-border": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-sidebar-ring": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-success": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-success-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-warning": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-warning-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-info": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-info-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-idle": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-idle-soft": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-thinking": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-thinking-soft": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-working": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-working-soft": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-waiting": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-waiting-soft": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-blocked": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-blocked-soft": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-done": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-done-soft": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-offline": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-state-offline-soft": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-overlay": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-code": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-code-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-terminal": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-terminal-foreground": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-terminal-muted": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-terminal-prompt": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-terminal-ok": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-terminal-error": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"*-terminal-border": "Only packages/ui styles (docs/code-conventions.md, Web)."
								}
							}
						}
					}
				}
			}
		}
	]
}
```

## Appendix C: further probes

Run in `<R>` from the change, after the probe script of the acceptance criteria (criterion 4):

```sh
mkdir -p apps/web/src/routes apps/web/src/paraglide/messages
printf 'import { cn } from "./cn.ts";\n\nexport const card = cn("bg-muted");\nexport const plain = "bg-muted rounded-lg";\n' > apps/web/src/classes.ts
printf 'export const cn = (...c: string[]) => c.join(" ");\n' > apps/web/src/cn.ts
printf 'export function Sneaky() {\n\tglobalThis.fetch("/a");\n\twindow.fetch("/b");\n\treturn <p style={{ color: "red" }} className="[color:red] text-[#555] box-border" />;\n}\n' > apps/web/src/sneaky.tsx
for f in '$botId' 'bots.$botId' '-components'; do printf 'export const R = 1;\n' > "apps/web/src/routes/$f.tsx"; done
printf 'export const routeTree = 1;\n' > apps/web/src/routeTree.gen.ts
printf 'export const hello_world = () => "Hi";\n' > apps/web/src/paraglide/messages/hello_world.js
printf 'export * from "./messages/hello_world.js";\n' > apps/web/src/paraglide/messages.js
printf 'export default { title: "Button" };\n' > packages/ui/src/button.stories.tsx
printf '@import "tailwindcss";\n@theme inline {\n\t--color-x: red;\n}\n' > packages/ui/src/globals.css
```

## Observation record

Implementer: Opus 5.5 (`claude-opus-5-5`), 2026-11-29, worktree of `049-code-conventions` at `9e39270`, uncommitted. `BASE` = `a25b236`. Before writing K11, `git fetch origin main`: `origin/main` is `a25b236`, its section 8 ends with K10, so K11 is the next free number. The appendix texts were copied from this file by a script (code blocks of Appendices A1, A2, A3 and B), not retyped. Scratch repositories `<tmp>/base` and `<tmp>/chg` (`git archive BASE`, `git init`, `node_modules` linked; `<tmp>/chg` with the edited `biome.json`), removed afterwards.

1. **Conventions text: met.** `grep -n '^## ' docs/code-conventions.md`: `Files and names` (17), `Structure` (24), `TypeScript` (48), `Boundaries`, `Errors`, `What to test`, `Tests`, `Quality gates`, `Dependencies`, `Comments and language`, `UI texts`, `Accessibility`, `Logging`, `Security` (124), `Web` (136), `Hub` (180), `Daemon` (194), `Git` (202). `grep -c '^## UI$'` prints 0. `diff` of lines `## Structure`..(`## TypeScript` − 2) against A1: exit 0; `## Web`..(`## Git` − 2) against A2: exit 0. Every non-empty line of A3 found with `grep -Fx`; the old line 19, line 27 and the old `description` occur 0 times. `git diff -w BASE -- docs/code-conventions.md` has four hunks: frontmatter, Files and names plus Structure, the Quality gates bullet, UI → Web/Hub/Daemon; its removed lines are only the three frontmatter lines, the two replaced bullets and the `## UI` section.
2. **Biome configuration: met.** `diff <(jq -S . biome.json) <(jq -S . <Appendix B>)`: exit 0; the file is also byte-identical to Appendix B (`bun run fix` left it as is). `bun run check`: exit 0, "Checked 157 files", "boundaries: ok (2 workspaces, 37 files)".
3. **Red and green: met.** `<tmp>/base`: `./node_modules/.bin/biome lint packages/ui apps/web` → "Checked 14 files … No fixes applied.", exit 0, no diagnostic. `<tmp>/chg`: exit 1, "Checked 14 files", "Found 10 errors":

   ```text
   apps/web/src/BotAvatar.tsx lint/style/useFilenamingConvention
   apps/web/src/bots-page.tsx:5:34 lint/nursery/noTailwindRestrictedClasses   (text-muted-foreground)
   apps/web/src/bots-page.tsx:6:23 lint/nursery/noTailwindRestrictedClasses   (rounded-none)
   apps/web/src/bots-page.tsx:6:23 lint/nursery/noTailwindRestyledComponents
   apps/web/src/default-page.tsx:1:8 lint/style/noDefaultExport
   apps/web/src/loader.tsx:2:2 lint/style/noRestrictedGlobals   "A component never calls fetch (docs/code-conventions.md, Web)."
   apps/web/src/old.tsx:3:8 lint/style/useReactFunctionComponents
   apps/web/src/sized.tsx:2:23 lint/nursery/noTailwindRestrictedClasses   (text-sm)
   packages/ui/src/raw.tsx:2:25 lint/nursery/noTailwindRawColors
   packages/ui/src/re-export.ts:1:1 lint/performance/noBarrelFile
   ```

   Negative probes: nothing on `button.tsx`, `index.ts`, `centered.tsx`, `placed.tsx`; on `bots-page.tsx` line 5 only column 34 (`text-muted-foreground`), not `flex gap-2 p-4`.
4. **Further probes: met.** After the script of Appendix C, `biome lint` on the new files: exit 1, "Checked 11 files", "Found 10 errors": `classes.ts:3:25` `noTailwindRestrictedClasses` (`bg-muted`); `sneaky.tsx:4:72` `noTailwindRestrictedClasses` (`box-border`); `useFilenamingConvention` on `routes/$botId.tsx`, `routes/bots.$botId.tsx`, `routes/-components.tsx`, `routeTree.gen.ts` (message "The file extension should be in kebab-case.") and `paraglide/messages/hello_world.js`; `paraglide/messages.js:1:1` `noBarrelFile`; `button.stories.tsx:1:8` `noDefaultExport`; `globals.css:2:2` parse "Tailwind-specific syntax is disabled." Nothing on `classes.ts` line 4, `globalThis.fetch`, `window.fetch`, `style={{ color: "red" }}`, `[color:red]` or `text-[#555]`.
5. **Styling documents: met.** `git diff -w BASE -- docs/tech-stack.md`: one hunk, the separator row and the row of P3 (Biome widened the table). `CLAUDE.md:75` reads as P4. `docs/architecture.md`: one hunk, line 83 → lines 83–85 as P5 (wrapped at 100 columns: 94, 99, 10 characters); "Must not" unchanged. `git diff -w --word-diff BASE -- docs/CONSTITUTION.md`: in rule 6 `{+the+}`, `[-component prefix,-]{+components of `docs/design/bundle.css`as the reference for the React components of`packages/ui`,+}`, Source `[-026-]{+026; change 049+}`; one added K11 row dated 2026-11-29, approver Lorenz Hilpert; no other word. Both constitution tables kept their column widths, so Biome re-aligned nothing there.
6. **Links and frontmatter: met.** A script resolved all 45 relative links of the five changed Markdown files (path relative to the file, `#anchor` against the target's headings, including `#quality-gates`, `#web`, `#structure`, `#files-and-names`, `#typescript`, `architecture.md#data`): 0 bad. Frontmatter of `docs/code-conventions.md`: 6 tags, 10 keywords. The diff hunks of `docs/tech-stack.md` (67), `docs/architecture.md` (83) and `docs/CONSTITUTION.md` (56, 250) are all below their frontmatter (ends at line 7).
7. **Surface: met.** `git diff --name-only BASE -- . ':!docs/specs/049-code-conventions'`: `CLAUDE.md`, `biome.json`, `docs/CONSTITUTION.md`, `docs/architecture.md`, `docs/code-conventions.md`, `docs/tech-stack.md`. `git status --porcelain`: only these six as `M`, no untracked file. `git diff BASE | grep -E '/home/|/root/|/tmp/|/Users/|<e-mail pattern>'`: one hit, the text of criterion 7 itself in this file (it lists the patterns); judged not a leak. The six changed files have no hit.
8. **Documentation: met.** `grep -rn "Components are plain CSS" CLAUDE.md docs --exclude-dir=specs`: exit 1. `grep -rn "hx-. components" …`: exactly five lines, `CLAUDE.md:75`, `docs/architecture.md:84`, `docs/tech-stack.md:69`, `docs/CONSTITUTION.md:56` (rule 6), `docs/CONSTITUTION.md:250` (K11). `git diff --quiet BASE -- docs/design-system.md docs/README.md`: exit 0; section "Use it" still describes `bundle.css` as plain CSS with the prefix `hx-`, which stays true for the reference.
9. **Gates: met.** `bun run fix`: "No fixes applied.", `git diff` byte-identical before and after (the first `bun run fix`, right after the edits, had re-aligned the table of `docs/tech-stack.md` and one other file). `bun run check` 0; `bun run typecheck` 0; `bun test` 0 (125 pass, 0 fail, 13 files); `bunx lefthook run pre-push --force` 0 (typecheck, test, boundaries).
10. Not observable here: after the PR is marked ready (main session).

Judgement calls: the Observation record is a new section at the end of this file (none existed). The K11 date is 2026-11-29, the day of approval recorded in the gate fields. Criterion 7's leak grep hits only the criterion's own text.

**Branch cycle 2 fix** (Opus 5.5, `claude-opus-5-5`, 2026-11-29; finding of branch review cycle 1 at `a28e5bc`): the plain classes `rounded`, `border`, `shadow`, `ring` and `outline` passed outside `packages/ui`. Five patterns were added after `divide-*` in `biome.json`, recorded as execution decision E1. P2, criterion 3 and Appendix B keep their approved text (`5debfbd`). E1 adds the probe `plain.tsx` to criterion 3 and expects 15 diagnostics in 15 files. Re-run in new scratch copies of `BASE` (removed afterwards):

- Criterion 2: `biome.json` equals Appendix B plus the five entries of E1, inserted after `"divide-*"`. During the fix, `jq -S` gave diff exit 0 against Appendix B with those entries. `bun run check` exits 0.
- Criterion 3, red at `BASE`: exit 0, "Checked 15 files … No fixes applied.", no diagnostic. With the `biome.json` of `a28e5bc`: exit 1, "Found 10 errors", none on `plain.tsx` (the gap). Green with the fix: exit 1, "Checked 15 files", "Found 15 errors", the ten of criterion 3 plus:

  ```text
  apps/web/src/plain.tsx:2:25 lint/nursery/noTailwindRestrictedClasses   The Tailwind CSS class rounded isn't allowed in this project.
  apps/web/src/plain.tsx:2:33 lint/nursery/noTailwindRestrictedClasses   … border …
  apps/web/src/plain.tsx:2:40 lint/nursery/noTailwindRestrictedClasses   … shadow …
  apps/web/src/plain.tsx:2:47 lint/nursery/noTailwindRestrictedClasses   … ring …
  apps/web/src/plain.tsx:2:52 lint/nursery/noTailwindRestrictedClasses   … outline …
  ```

  The negative probes still report nothing: `button.tsx`, `index.ts`, `centered.tsx`, `placed.tsx`, and `flex gap-2 p-4` in `bots-page.tsx`.
- Criterion 4: unchanged. Exit 1, "Checked 11 files", "Found 10 errors", the same list as before.
- Gates: `bun run fix` leaves the diff stable. `bun run check`, `bun run typecheck`, `bun test` and `bunx lefthook run pre-push --force` all exit 0.

`docs/code-conventions.md` was not changed. Its Web text already forbids radii, borders and shadows, and the five plain classes belong to the families it lists.

## Verify log

Attempt 1, 2026-11-29. Checked head `9e39270` plus the uncommitted implementation; blobs `docs/code-conventions.md` `22f3041fc73d`, `biome.json` `584e183beab7`, `docs/tech-stack.md` `04415ac903cd`, `CLAUDE.md` `8264df7821ba`, `docs/architecture.md` `3c3f9334e2c5`, `docs/CONSTITUTION.md` `d71c1e5a01fa`. BASE `a25b236` (`git merge-base HEAD origin/main`, after `git fetch origin main`). The Observation record was not reused; every row below is the verifier's own run. The appendices were extracted from the code blocks of this file by script and compared with `diff`; `git diff 5debfbd -- <this file>` shows that only the gate fields and the Observation record changed since the approved version, so the appendices are the approved ones. Scratch repositories outside the repository, written `<scratch>/base` and `<scratch>/chg` (`git archive a25b236`, `git init`, `node_modules` linked; `<scratch>/chg` with the edited `biome.json` copied over), the probe script of the acceptance criteria extracted from this file and run in both. Biome 2.6.9.

| #   | Met     | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | yes     | `grep -n '^## '`: Files and names 17, Structure 24, TypeScript 48, … Security 124, Web 136, Hub 180, Daemon 194, Git 202; `grep -c '^## UI$'` 0. Lines 24–46 against A1 and 136–200 against A2: `diff` exit 0 each (the line before each next heading is empty). All seven lines of A3 found with `grep -Fx`; the old lines 4–6, 19 and 27 of BASE found 0 times. `git diff -w a25b236 -- docs/code-conventions.md`: four hunks; removed lines are only the three frontmatter lines, the two replaced bullets and the `## UI` section; the Quality gates bullet follows the `bun run boundaries` bullet.                                                                                                                                                                                                                                      |
| 2   | yes     | `diff <(jq -S . biome.json) <(jq -S . <Appendix B>)` exit 0; `cmp` with Appendix B also identical. 87 class patterns; the 64 `*-<colour>` patterns equal the 64 `--color-*` names of `docs/design-system.md` (`diff` of the sorted lists exit 0). The only removed lines of `biome.json` are the one-line `options` of the complexity rule, now expanded with the same value. `bun run check` exit 0, "Checked 157 files", "boundaries: ok (2 workspaces, 37 files)".                                                                                                                                                                                                                                                                                                                                                                         |
| 3   | yes     | `<scratch>/base`: `./node_modules/.bin/biome lint packages/ui apps/web` exit 0, "Checked 14 files … No fixes applied.", no diagnostic. `<scratch>/chg`: exit 1, "Checked 14 files", "Found 10 errors": `BotAvatar.tsx` `useFilenamingConvention`; `bots-page.tsx:5:34` `noTailwindRestrictedClasses` (`text-muted-foreground`); `bots-page.tsx:6:23` `noTailwindRestrictedClasses` (`rounded-none`) and `noTailwindRestyledComponents`; `default-page.tsx:1:8` `noDefaultExport`; `loader.tsx:2:2` `noRestrictedGlobals` with "A component never calls fetch (docs/code-conventions.md, Web)."; `old.tsx:3:8` `useReactFunctionComponents`; `sized.tsx:2:23` (`text-sm`); `raw.tsx:2:25` `noTailwindRawColors`; `re-export.ts:1:1` `noBarrelFile`. Nothing on `button.tsx`, `index.ts`, `centered.tsx`, `placed.tsx`, or on `flex gap-2 p-4`. |
| 4   | yes     | Appendix C run in `<scratch>/chg`; `biome lint` on its eleven files: exit 1, "Checked 11 files", "Found 10 errors": `classes.ts:3:25` (`bg-muted`), `sneaky.tsx:4:72` (`box-border`), `useFilenamingConvention` on `routes/$botId.tsx`, `routes/bots.$botId.tsx`, `routes/-components.tsx`, `routeTree.gen.ts` and `paraglide/messages/hello_world.js`, `paraglide/messages.js:1:1` `noBarrelFile`, `button.stories.tsx:1:8` `noDefaultExport`, `globals.css:2:2` parse "Tailwind-specific syntax is disabled." Nothing on `classes.ts` line 4, `globalThis.fetch`, `window.fetch`, `style`, `[color:red]` or `text-[#555]`.                                                                                                                                                                                                                  |
| 5   | yes     | Scripted string comparison with the contract: Choice, Purpose and Status (`planned`) of `docs/tech-stack.md:69` equal P3; `CLAUDE.md:75` equals P4; `docs/architecture.md:83–85` joined equals P5 (94, 99 and 10 characters, none over 100), the "Must not" line and the rest of the section unchanged. `git diff -w a25b236 -- docs/tech-stack.md`: one hunk, the separator and P3 rows. `git diff -w --word-diff=porcelain a25b236 -- docs/CONSTITUTION.md`: `+the`, `-component prefix,` / `+components of … packages/ui,`, `-026` / `+026; change 049`, the K11 row; no other word. K11 row: 2026-11-29 (approval day, `log.md`), P6's title and reason, Lorenz Hilpert.                                                                                                                                                                  |
| 6   | yes     | A link script over the five changed Markdown files: 45 relative links, 0 bad (path relative to the file, `#anchor` against the target's headings: `#quality-gates`, `#web`, `#structure`, `#files-and-names`, `#typescript`, `architecture.md#data`, `code-conventions.md#web`). Frontmatter of `docs/code-conventions.md`: 6 tags, 10 keywords as A3; lines 1–7 of `docs/tech-stack.md`, `docs/architecture.md` and `docs/CONSTITUTION.md` identical to BASE.                                                                                                                                                                                                                                                                                                                                                                                |
| 7   | yes     | `git diff --name-only a25b236 -- . ':!docs/specs/049-code-conventions'`: `CLAUDE.md`, `biome.json`, `docs/CONSTITUTION.md`, `docs/architecture.md`, `docs/code-conventions.md`, `docs/tech-stack.md`. `git status --porcelain --untracked-files=all`: those six and this file, no untracked file. Local-path and e-mail grep over `git diff a25b236`: two hits, both the pattern list of criterion 7 (contract and Observation record), no path; over the diff outside `docs/specs`: 0 hits.                                                                                                                                                                                                                                                                                                                                                  |
| 8   | yes     | "Components are plain CSS" grep exit 1. "hx-. components" grep: exactly `CLAUDE.md:75`, `docs/architecture.md:84`, `docs/tech-stack.md:69`, `docs/CONSTITUTION.md:56`, `docs/CONSTITUTION.md:250`. `git diff --quiet a25b236 -- docs/design-system.md docs/README.md` exit 0; `docs/README.md:21` still calls the conventions "the rules for writing code in pulk". No link to `code-conventions.md#ui` anywhere outside `docs/specs`.                                                                                                                                                                                                                                                                                                                                                                                                        |
| 9   | yes     | `bun run fix` exit 0, "No fixes applied", `git diff` `cmp`-equal before and after; `bun run check` exit 0 (157 files, boundaries ok); `bun run typecheck` exit 0; `bun test` exit 0, 125 pass, 0 fail, 13 files; `bunx lefthook run pre-push --force` exit 0 (typecheck, test, boundaries).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 10  | pending | observed by delivery after ready (K7).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

Extra probes in `<scratch>/chg`: `<Button className="p-4 mx-2 h-8" />` outside `packages/ui` reports only `p-4` (`noTailwindRestyledComponents`), so margins and sizes on components pass as Web says; `font-mono` on a native element is reported (`noTailwindRestrictedClasses`), the known note of the focused recheck.

K11: after `git fetch origin main`, `origin/main` is `a25b236`; its section 8 ends with K10 and holds no K11, so K11 is the next free number. Rule 6, its Source cell and the K11 row are all present.

Both scratch repositories and the verifier's scratch files were removed after the probes.

Verifier corrections: none.

Privacy: no local path or e-mail in any repository file the change touches (grep above); `git grep` for the scratch location finds nothing.

**Verifier:** requested `opus` (native Agent tool, Anthropic, inherited effort); effective Opus 5.5 (`claude-opus-5-5`), self-reported
**Verdict:** met (criteria 1–9; 10 pending at delivery)

Branch cycle 2, 2026-11-29. Cold branch reviewer, who wrote none of the change; the Observation record was not reused. Checked head `a0794de` plus the uncommitted fix: blobs `biome.json` `2503c37b0445`, this file `92c48b47d305` (before this entry). BASE `a25b236`. Scratch repositories outside the repository (`git archive` of BASE, of head with its committed `biome.json`, equal to that of `a28e5bc` (`cmp`), and of head with the fixed `biome.json`; `git init`, `node_modules` linked), the probe script, Appendix B and Appendix C extracted from this file by script. Biome 2.6.9. Removed afterwards.

| #   | Met | Evidence                                                                                                                                                                                                                                                                                                   |
| --- | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2   | yes | As amended by E1: `cmp biome.json <Appendix B with the five E1 entries inserted after "divide-*">` identical; `jq -S` diff exit 0; 92 class patterns; `bun run check` exit 0, "Checked 158 files"                                                                                                          |
| 3   | yes | BASE: exit 0, "Checked 15 files … No fixes applied.", no diagnostic. Cycle-1 `biome.json`: exit 1, "Found 10 errors", none on `plain.tsx`. Probe script plus the E1 probe. Fix: exit 1, "Found 15 errors", the ten as before plus `plain.tsx:2:25`, `2:33`, `2:40`, `2:47`, `2:52`; negative probes silent |
| 4   | yes | Appendix C with the fix: exit 1, "Checked 11 files", "Found 10 errors", the list of the criterion; the named gaps silent                                                                                                                                                                                   |
| 9   | yes | `bun run fix` "No fixes applied", `git diff` `cmp`-equal before and after; `bun run check`, `bun run typecheck`, `bun test` (125 pass), `bunx lefthook run pre-push --force` and `bun audit` exit 0                                                                                                        |

Extra probes with the fix: `hover:border md:shadow focus:ring dark:rounded focus-visible:outline` outside `packages/ui` reports five errors (none with the cycle-1 `biome.json`); `rounded border shadow ring outline` inside `packages/ui` reports nothing. `git status` lists only `biome.json` and this file. The first form of the fix edited P2, criterion 3 and Appendix B of the approved contract in place and left `## Execution decisions` at "None yet." (review.md, branch review cycle 2, finding 2). Recheck after the implementer's correction: P2, criterion 3 with the probe script and Appendix B are `cmp`-identical to `5debfbd`; `git diff 5debfbd` of this file above the Observation record touches only the gate fields and `## Execution decisions` (E1); `biome.json` equals Appendix B plus exactly the five E1 entries; criteria 2 and 3 as amended by E1 pass as above; gates rerun, all exit 0.

**Verifier:** cold branch reviewer, Opus 5.5 (`claude-opus-5-5`), self-reported
**Verdict:** criteria 2 and 3 (as amended by E1), 4 and 9 met with the fix; branch review cycle 2 `approve with suggestions` (criterion 10 pending after ready)

## Task review

| #   | Question                               | Answer | Evidence                                                                                                                                                                                  |
| --- | -------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Rules in force obeyed?                 | yes    | §3.5 check exit 0, `fix` idempotent; §3.9 red/green observation (decision 7); §3.12 criterion 8; §3.14 no listed choice removed; §3.15 only P1–P5; §3.18 criterion 6; §3.19 no test added |
| 2   | Stayed inside the surface?             | yes    | criterion 7; constitution only rule 6 and section 8; `docs/design-system.md`, `docs/design/`, `package.json`, `lefthook.yml` and CI untouched                                             |
| 3   | Work finished?                         | yes    | criteria 1–9 met; 10 is observed after ready by contract                                                                                                                                  |
| 4   | Diff legible without author reasoning? | yes    | each hunk maps to P1–P6; the rest is Biome's table re-alignment and the expanded `options` object of `biome.json`                                                                         |

**Verdict:** clean. No findings; full report in [review.md](review.md).

## Outcome

**Status:** done
**Verify attempts:** 1 / 3
**Verdict:** clean (review verdict `approve`: 0 needs fix, 0 should fix, 0 can fix)
**Checked state:** head `9e39270` plus the implementation (blobs in the Verify log), no correction; committed as the task commit
**Head gates:** `bun run check` exit 0; `bun run typecheck` exit 0; `bun test` exit 0 (125 pass); pre-push exit 0
**Criterion 10:** pending; observed by delivery after ready (K7)
