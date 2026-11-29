# Task 01: Add structure rules for web, hub and daemon to the code conventions

**Origin:** minor-lane request (issue #49, https://github.com/lorenzh/pulk/issues/49), with the owner's decisions of 2026-11-29 in the issue
**Lane triage:** minor lane. Documentation and lint configuration only: `docs/code-conventions.md` (rule 15), the styling row of `docs/tech-stack.md`, one line each of `CLAUDE.md` and `docs/architecture.md`, and `biome.json`. No product code, no workspace, no dependency, no workflow, no protocol, pairing, command approval or agent start, no trust boundary (rule 20). Biome only gains rules; no gate is lowered or disabled. Rule 14 needs no ADR: Tailwind v4, shadcn/ui, Geist and Geist Mono stay listed, and the `hx-` components stay in `docs/design/` as the reference that `packages/ui` implements (the owner's decision 2026-11-29); no dependency rule of `docs/architecture.md` changes. The cold challenge checks this reading. If the owner answers Q2 with yes, the change also carries amendment K11 to rule 6.
**Path:** normal (minor lane, not fast). Five existing files change, one of them configuration.
**Status:** Specify (draft, not approved)
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended through K10 (`a25b236`)
**Complexity:** medium. The text is copied verbatim from this contract, but it introduces the structure pattern for every later workspace and spans five files; the Biome rules are observed on probe files in a scratch repository. The main session rates it.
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

`docs/code-conventions.md` holds short structure rules for all workspaces and for web, hub and daemon, each naming the tool that checks it or, by a general sentence, the review; `biome.json` enables the Biome rules the text names; `docs/tech-stack.md`, `CLAUDE.md` and `docs/architecture.md` describe the styling decision: Tailwind v4 and shadcn/ui in `packages/ui`, the `hx-` components of `docs/design/bundle.css` as the reference.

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

## In one minute

- `docs/code-conventions.md` bekommt die 21 Regeln aus #49, gekürzt und an die heutigen Dokumente angepasst: ein Abschnitt „Structure" für alle Workspaces, dazu „Web", „Hub" und „Daemon". Der alte Abschnitt „UI" geht in „Web" auf.
- Deine Entscheidungen sind umgesetzt: Tailwind v4 und shadcn/ui, Styling nur in `packages/ui`; etwa 200 Zeilen pro Datei als Richtwert im Review, Komplexität 15 bleibt die harte Grenze; keine Server-State-Bibliothek im Text (die Regel verweist auf `docs/tech-stack.md`). Zu #50 passend: „ein kleiner Store pro Anliegen" ohne Zustand beim Namen, Storybook und die offenen Paare (Formulare, i18n, Bundler) bleiben bei #50.
- Werkzeug statt Review, wo Biome 2.6.9 es kann (an Probedateien nachgeprüft): keine Barrel-Dateien außer `src/index.ts`, Dateinamen in kebab-case, keine Default-Exports, nur Funktionskomponenten, kein `fetch` in `.tsx`, und drei Tailwind-Regeln: keine Palettenfarben, außerhalb von `packages/ui` kein Umstylen von Komponenten und keine Farb-, Rahmen-, Radius-, Schatten- oder Schriftklassen. Die React-Hook-Regeln schaltet Biome selbst ein, sobald ein Workspace React nutzt. Der heutige Code besteht alles.
- Dazu: die Styling-Zeile in `docs/tech-stack.md`, die `hx-`-Zeile in `CLAUDE.md` und die Zeile zu `packages/ui` in `docs/architecture.md`.
- Deine Wahl: Q1 — die Tailwind-Regeln (Biome „nursery", also noch nicht stabil) jetzt einschalten oder erst mit `packages/ui` (#34)? Q2 — Constitution-Regel 6 („`hx-` component prefix") per K11 anpassen?
- Bitte prüfen: die Abweichungen von deinem Wortlaut in der Regel-Tabelle (vor allem Regel 11: auch `text-center` wäre außerhalb von `packages/ui` verboten).

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question             | Answer                                                                                                                                                                                                 | Source                                                          | Acceptance impact |
| --- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | ----------------- |
| 1   | Scope                | The 21 proposed rules of issue #49, one section "Structure" for all workspaces and sections for web, hub and daemon; the styling row of `docs/tech-stack.md` and the styling line of `CLAUDE.md`       | issue #49                                                       | criteria 1, 5     |
| 2   | Styling              | Tailwind v4 and shadcn/ui; styling only in `packages/ui`; `bundle.css` and the `hx-` classes are the reference                                                                                         | owner decision 2026-11-29 (issue #49, "In one minute")          | criteria 1, 3–5   |
| 3   | Size                 | About 200 lines per file and small functions as a guideline checked in the review; cognitive complexity 15 stays the hard limit; no line-count rule in Biome                                           | owner decision 2026-11-29 (issue #49); Current state 5          | criteria 1, 2     |
| 4   | Server-state library | Not chosen here; the text points to `docs/tech-stack.md`                                                                                                                                               | owner decision 2026-11-29 (issue #49); issue #50                | criterion 1       |
| 5   | Alignment with #50   | Global UI state lives in "one small store per concern" (Zustand, decided in #50, is not named until it is in `docs/tech-stack.md`); Storybook, the bundler and the open pairs of #50 are not mentioned | issue #50 (owner decisions 2026-11-29 on Zustand and Storybook) | criterion 1       |
| 6   | Tool or review       | A rule names its tool where Biome 2.6.9 or `bun run boundaries` checks it; one sentence makes the review the check for every other rule                                                                | issue #49, acceptance criteria                                  | criteria 1–3      |
| 7   | Tests                | No unit test: documentation and configuration; executable observations, with probe files red at `BASE` and green with the change (rule 9)                                                              | rule 9; rule 19 ("configuration")                               | criteria 2–3      |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | `docs/code-conventions.md` (rule 15): a section `## Structure` after `## Files and names` with the text of Appendix A1; the section `## UI` (lines 110–112) is replaced by the sections `## Web`, `## Hub` and `## Daemon` with the text of Appendix A2, before `## Git`; the line edits and the frontmatter of Appendix A3. All other text stays. Reason: the owner's rules, worded against the documents as they are (rule map below).                                                                                                                                                                  |
| P2  | `biome.json`: becomes exactly Appendix B. It adds at error level `noBarrelFile` (off for `**/src/index.ts`), `noDefaultExport`, `useFilenamingConvention` (`kebab-case`, ASCII), `useReactFunctionComponents`, `noTailwindRawColors`; for `**/*.tsx` `noRestrictedGlobals` with `fetch`; for `**/*.tsx` outside `packages/ui` `noTailwindRestyledComponents` and `noTailwindRestrictedClasses` with nine class patterns. Nothing existing changes. Q1 can move the three Tailwind rules out (variant B).                                                                                                  |
| P3  | `docs/tech-stack.md:69`, the row of "UI styling and components" becomes: Choice "Tailwind v4 and shadcn/ui in `packages/ui`, Geist and Geist Mono, pinned when added"; Purpose "Styling and components of the web UI: `packages/ui` implements the design system with them as React components and is the only workspace that styles ([code conventions](code-conventions.md#web)); the `hx-` components of [`design/bundle.css`](design/bundle.css) are the reference"; Status `planned`. Biome re-aligns the table.                                                                                     |
| P4  | `CLAUDE.md:75` becomes: "- The `hx-` components of `docs/design/bundle.css` are plain CSS and the reference. The web UI implements them as React components in `packages/ui` with Tailwind v4 and shadcn/ui, and only `packages/ui` styles (section Web of [docs/code-conventions.md](docs/code-conventions.md)). The theme switches through `data-theme`, the device through `data-device`."                                                                                                                                                                                                             |
| P5  | `docs/architecture.md:83` becomes: "Responsibility: the components of the design system as React components built with Tailwind v4 and shadcn/ui, the theme and the tokens. The `hx-` components of `docs/design/bundle.css` are their reference." (wrapped at 100 columns like the file). Reason: otherwise the document contradicts P3 (rule 12); a responsibility text, not a dependency rule, so no ADR. The "Must not" line stays.                                                                                                                                                                   |
| P6  | Only if Q2 is answered yes. K11, constitution rule 6 (line 56): "shadcn variable names, `hx-` component prefix," becomes "shadcn variable names, the `hx-` components of `docs/design/bundle.css` as the reference for the React components of `packages/ui`,"; the rest of the rule stays; its Source cell appends `; change 049`. Section 8 gets one row after K10, dated with the day of approval, approver Lorenz Hilpert: "K11: rule 6, `hx-` components as reference" — "`packages/ui` implements the `hx-` components with Tailwind v4 and shadcn/ui; `bundle.css` is the reference (change 049)". |

**Rule map** (issue #49 rule → where in P1 → check → deviation from the issue's wording):

| #   | Where     | Check                                                                                              | Deviation and reason                                                                                                                                                                                                                                                           |
| --- | --------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Structure | Biome `useFilenamingConvention` (name case); review                                                | Adds "an adapter" to the list.                                                                                                                                                                                                                                                 |
| 2   | Structure | review                                                                                             | "reach the logic as data or as a function passed in" says how I/O meets pure logic.                                                                                                                                                                                            |
| 3   | Structure | review                                                                                             | none                                                                                                                                                                                                                                                                           |
| 4   | Structure | Biome `noExcessiveCognitiveComplexity` (existing)                                                  | none                                                                                                                                                                                                                                                                           |
| 5   | Structure | Biome `noBarrelFile`, off for `**/src/index.ts`                                                    | "re-exports (`export … from`)" instead of "bundles": the tool reports every re-export outside `src/index.ts`, also in a file with other code (Current state 5).                                                                                                                |
| 6   | Structure | review                                                                                             | "module-level singleton that holds state or a connection", except the web UI's stores for global UI state: #50 decided Zustand, whose stores are module-level.                                                                                                                 |
| 7   | Structure | review                                                                                             | Names `src/index.ts` or `src/main.ts` and what wiring is.                                                                                                                                                                                                                      |
| 8   | Structure | review (owner decision 3)                                                                          | "a longer file needs a reason".                                                                                                                                                                                                                                                |
| 9   | Web       | Biome `noRestrictedGlobals` (`fetch` in `.tsx`); review                                            | "clients talk to the hub"; hooks reach them "through the server-state cache of `tech-stack.md`" without a library name (decisions 4, 5).                                                                                                                                       |
| 10  | Web       | `bun run boundaries` (imports of `packages/ui`); review                                            | The counterpart and section go into the component's doc comment; drift: "the review compares … until a tool catches the drift" (the issue leaves the tool to #34).                                                                                                             |
| 11  | Web       | Biome `noTailwindRestyledComponents`, `noTailwindRestrictedClasses`, `noTailwindRawColors`; review | "Other UI code" instead of "domain `*-ui` packages" (#48 is open). Also allows margins and sizes on components (what the tool allows; needed to place a component). Also forbids borders, rings and shadows. `text-*` also forbids alignment such as `text-center` (observed). |
| 12  | Web       | review                                                                                             | none                                                                                                                                                                                                                                                                           |
| 13  | Web       | Biome `useReactFunctionComponents`, `noDefaultExport`                                              | none                                                                                                                                                                                                                                                                           |
| 14  | Web       | review (Biome's React domain checks hook order and effect dependencies by itself)                  | Adds where server and global UI state live, with libraries from `tech-stack.md` (decisions 4, 5).                                                                                                                                                                              |
| 15  | Web       | review                                                                                             | "A page (the component that a route renders)" instead of "Pages in `*-ui` packages" (#48).                                                                                                                                                                                     |
| 16  | Web       | review                                                                                             | "find elements by role and visible text" without naming Testing Library, which is not in `docs/tech-stack.md`.                                                                                                                                                                 |
| 17  | Hub       | review                                                                                             | "the hub and every workspace that holds its routes, message handlers or storage" instead of "`*-api` packages" (#48).                                                                                                                                                          |
| 18  | Hub       | review                                                                                             | none                                                                                                                                                                                                                                                                           |
| 19  | Hub       | `bun run boundaries` (no `packages/db` in web UI and daemon); review                               | Names the better-auth exception of `docs/architecture.md` (section Data).                                                                                                                                                                                                      |
| 20  | Daemon    | review                                                                                             | "per agent" instead of "per harness", the term of `docs/architecture.md`.                                                                                                                                                                                                      |
| 21  | Daemon    | review                                                                                             | none                                                                                                                                                                                                                                                                           |

Also tool-checked after P1 and P2: "File names are kebab-case" and "Use named exports only" of the existing sections; the latter gains the override clause for files whose name or default export a tool prescribes (TanStack Router routes with a `$param`, configuration files, stories).

**Open questions:**

- **Q1 — Tailwind rules now or with `packages/ui`?** The three Tailwind rules are in Biome's nursery group: not yet stable, they can change or be renamed in a Biome release (a rename shows as a configuration error in `bun run check`, not silently). (A, recommended) Enable them now, as in Appendix B: the guard stands before the first line of Tailwind, the current code passes, the probes show they work; #34 tunes them against real shadcn/ui code (for example `tailwind.stylesheet`). (B) Leave them out of `biome.json` now; the Web rule then names "review" for styling until the change that adds Tailwind enables them, and Appendix B loses the third override and `nursery`.
- **Q2 — Amend constitution rule 6?** Rule 6 lists "`hx-` component prefix". After decision 2 the React components of `packages/ui` use Tailwind classes, not `hx-` classes; `hx-` names their reference. (A, recommended) Amend with K11 as in P6, so rule 6 says what is built. (B) Keep rule 6, read as "the `hx-` components are the reference"; then P6 is dropped.

**New policy answers and permanence:** P1 to P5 are permanent project documentation once approved (rule 15). If Q2 is answered A, K11 is permanent constitution text. No ADR (rule 14: no choice of `docs/tech-stack.md` is replaced or removed, no dependency rule changes, no gate is lowered; Biome only gains rules).

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `a25b236`, sections 3 to 7. Notably:
  - rule 5 and rule 7: changed files pass `bun run check`; hooks are not skipped;
  - rule 9: documentation and configuration, so executable observations replace tests;
  - rule 12: documentation is the final criterion;
  - rule 15: the documents change only as P1 to P5 (and P6 with Q2);
  - rule 17: the branch review follows `lorenzh:reviewing-changes`, saved as `review.md`;
  - rule 18: the frontmatter of `docs/code-conventions.md` changes as Appendix A3; the others stay;
  - rule 20: no trust boundary is touched.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Unexpected decisions:** a change to the wording of Appendix A or B, to another Biome rule, to `docs/design-system.md`, `docs/design/`, `package.json`, `lefthook.yml`, CI, or any file outside the list is not yours to decide: ask and wait.
- **Amendment number:** K11 assumes no other change is approved with an amendment first; otherwise the main session renumbers before the merge and records it as an execution decision (precedent: `f99facf`).
- **Overlap:** #50 changes `docs/tech-stack.md` (web UI rows, possibly the founding decisions) and may add rules for Zustand and Storybook to the conventions; #48 may rename `*-ui`/`*-api` workspaces in `docs/architecture.md`; #34 builds `packages/ui` and may tune the Biome rules of P2. Whichever change merges second merges `main` into its branch and keeps both edits.
- **Required human gate:** Spec approval by Lorenz Hilpert, with Q1 and Q2 answered.
- **Publication:**
  - A draft PR with `Closes #49` from `049-code-conventions`.
  - The verifier commits; a cold branch review follows (rule 17). The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** pending
**Gate state:** pending (Specify draft)
**Presented version:** —
**Publication evidence:** —
**Approved by:** —

## Execution decisions

None yet.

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
- `docs/CONSTITUTION.md`: rule 6, section 8 (only if Q2 is A)
- `docs/design-system.md` (section "Use it"), to confirm it stays true

## Files this task may change

- `docs/code-conventions.md`
- `biome.json`
- `docs/tech-stack.md`
- `CLAUDE.md`
- `docs/architecture.md`
- `docs/CONSTITUTION.md` (only if Q2 is A)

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
printf 'import { Button } from "@pulk/ui";\n\nexport function BotsPage() {\n\treturn (\n\t\t<div className="flex gap-2 p-4 text-muted-foreground">\n\t\t\t<Button className="mt-4 w-full rounded-none" />\n\t\t</div>\n\t);\n}\n' > apps/web/src/bots-page.tsx
printf 'export function Centered() {\n\treturn <div className="text-center" />;\n}\n' > apps/web/src/centered.tsx
printf 'export function Loader() {\n\tfetch("/api/bots");\n\treturn null;\n}\n' > apps/web/src/loader.tsx
printf 'export function BotAvatar() {\n\treturn null;\n}\n' > apps/web/src/BotAvatar.tsx
printf 'export default function page() {\n\treturn null;\n}\n' > apps/web/src/default-page.tsx
printf 'import { Component } from "react";\n\nexport class Old extends Component {\n\trender() {\n\t\treturn null;\n\t}\n}\n' > apps/web/src/old.tsx
```

1. **Conventions text.** In `docs/code-conventions.md` the sections run `Files and names`, `Structure`, `TypeScript`, …, `Security`, `Web`, `Hub`, `Daemon`, `Git` (`grep -n '^## '`), and `grep -c '^## UI$'` prints 0. The section `## Structure` (from its heading to the last line before the empty line that precedes `## TypeScript`) is byte-identical to Appendix A1, and the text from `## Web` to the last line before the empty line that precedes `## Git` is byte-identical to Appendix A2 (`diff` exit 0 each). Every line of Appendix A3 is in the file (`grep -Fx`), the replaced lines are gone, and `git diff -w BASE -- docs/code-conventions.md` has no other hunk.
2. **Biome configuration.** `jq -S . biome.json` equals `jq -S .` of Appendix B (`diff` exit 0). On the current code, `bun run check` exits 0.
3. **Red and green.** In `<R>` from `BASE` with the probe files: `./node_modules/.bin/biome lint packages/ui apps/web` reports none of the rules of P2 (red: exit 0, "Checked 12 files", no diagnostic). In `<R>` from the change: the same command exits 1 and reports exactly these ten diagnostics: `useFilenamingConvention` on `BotAvatar.tsx`; `noTailwindRestrictedClasses` on `bots-page.tsx` line 5 (`text-muted-foreground`) and line 6 (`rounded-none`); `noTailwindRestyledComponents` on `bots-page.tsx` line 6; `noTailwindRestrictedClasses` on `centered.tsx`; `noDefaultExport` on `default-page.tsx`; `noRestrictedGlobals` on `loader.tsx` with the message "A component never calls fetch (docs/code-conventions.md, Web)."; `useReactFunctionComponents` on `old.tsx`; `noTailwindRawColors` on `raw.tsx`; `noBarrelFile` on `re-export.ts`. Nothing is reported for `button.tsx`, `index.ts`, the layout classes `flex gap-2 p-4` or `mt-4 w-full`. With variant B of Q1, the five Tailwind diagnostics (`noTailwindRestrictedClasses` three times, `noTailwindRestyledComponents`, `noTailwindRawColors`) are absent at both revisions, and the other five hold.
4. **Styling documents.** `docs/tech-stack.md` has the row of P3 and `git diff -w BASE -- docs/tech-stack.md` touches only that table (Biome re-aligns its header and separator rows); `CLAUDE.md:75` reads as P4; `docs/architecture.md` reads as P5 and the rest of the section `packages/ui` is unchanged. With Q2 = A, rule 6, its Source cell and the K11 row read as P6, and `git diff -w --word-diff BASE -- docs/CONSTITUTION.md` changes no other word except Biome's re-alignment dashes; with Q2 = B, `docs/CONSTITUTION.md` is unchanged.
5. **Links and frontmatter.** Every relative link in the changed Markdown files resolves: each path exists relative to its file, and each `#anchor` matches a heading of its target (`#quality-gates`, `#web`, `#structure`, `#files-and-names`, `#typescript` in `docs/code-conventions.md`, `#data` in `docs/architecture.md`). The frontmatter of `docs/code-conventions.md` has 6 tags and 10 keywords as Appendix A3; the frontmatter of `docs/tech-stack.md` and `docs/architecture.md` is unchanged (rule 18).
6. **Surface.** `git diff --name-only BASE -- . ':!docs/specs/049-code-conventions'` lists only files from "Files this task may change", and `git status --porcelain` shows no untracked file outside the change folder. `git diff BASE` contains no `/home/`, `/root/`, `/tmp/`, `/Users/` or e-mail address.
7. **Documentation (rule 12).** `grep -rn "Components are plain CSS" CLAUDE.md docs --exclude-dir=specs` exits 1; `grep -rn "hx-. components" CLAUDE.md docs/architecture.md docs/tech-stack.md docs/code-conventions.md` finds only lines that call them the reference or the counterpart; `docs/design-system.md` and `docs/README.md` are unchanged and still true (the first describes `bundle.css`, the second calls the conventions "the rules for writing code in pulk").
8. **Gates.** `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck`, `bun test` and `bunx lefthook run pre-push --force` exit 0.
9. After the PR is marked ready (K7), the job `ci` of its head commit is `success`; observed by delivery.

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
apply to every workspace, the development tools included. A rule that names a tool is checked by
that tool; every other rule is checked in the task review and the branch review. A file written
before these rules is brought in line when a change edits it.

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
- An app's entry point (`src/index.ts` or `src/main.ts`) only wires: it reads the configuration,
  creates the parts, connects them and starts. It holds no logic.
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
  `noRestrictedGlobals` reports `fetch` in `.tsx` files).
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
  shadows or typography. Biome checks this in `.tsx` files outside `packages/ui` with
  `noTailwindRestyledComponents` and `noTailwindRestrictedClasses` (`bg-*`, `text-*`, `font-*`,
  `leading-*`, `tracking-*`, `rounded-*`, `border-*`, `ring-*`, `shadow-*`), and everywhere with
  `noTailwindRawColors`: colours come from the tokens, never from Tailwind's palette.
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

Line 19 becomes:

```markdown
- File names are kebab-case (Biome `useFilenamingConvention`).
```

Line 27 becomes these three lines:

```markdown
- Use named exports only (Biome `noDefaultExport`). A file whose name or default export a tool
  prescribes, such as a route or configuration file, gets an override in
  [`biome.json`](../biome.json) from the change that adds it.
```

After line 73 (the bullet on `bun run boundaries` in `## Quality gates`), this line is added:

```markdown
- Beyond Biome's recommended rules, [`biome.json`](../biome.json) enables at error level the rules named in [Structure](#structure), [Files and names](#files-and-names), [TypeScript](#typescript) and [Web](#web): `noBarrelFile`, `useFilenamingConvention`, `noDefaultExport`, `useReactFunctionComponents`, `noRestrictedGlobals` for `fetch` in `.tsx` files, and the Tailwind rules `noTailwindRawColors`, `noTailwindRestyledComponents` and `noTailwindRestrictedClasses`.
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
			"includes": ["**/*.tsx", "!packages/ui/**"],
			"linter": {
				"rules": {
					"nursery": {
						"noTailwindRestyledComponents": "error",
						"noTailwindRestrictedClasses": {
							"level": "error",
							"options": {
								"classes": {
									"bg-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"text-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"font-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"leading-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"tracking-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"rounded-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"border-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"ring-*": "Only packages/ui styles (docs/code-conventions.md, Web).",
									"shadow-*": "Only packages/ui styles (docs/code-conventions.md, Web)."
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
