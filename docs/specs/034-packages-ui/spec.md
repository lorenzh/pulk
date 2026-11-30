# Spec: packages/ui with the design-system components (first slice)

**Change request:** Issue #34, "Create packages/ui with the design-system components": every design-system component as a reusable React component, so that domain UIs compose the same components and look like the screens without restyling anything.
**Lane:** full — `packages/ui` is a shared contract that every domain UI builds on (cross-component impact); it also adds the first runtime dependencies and a new head gate.

## In one minute

- **Neu:** Das Paket `packages/ui` entsteht. Es enthält 18 Basiskomponenten des Design Systems als React-Komponenten: Button, Eingabefelder, Auswahl, Checkbox, Schalter, Tabs, Badge, Karte, Dialog, Menü, Zustandszeichen, Avatar und weitere (Liste unten). Das sind 16 der 36 Abschnitte des Design Systems.
- **Umfang:** Nur diese erste Scheibe. Die übrigen 20 Abschnitte (AppShell, Composer, ChatMessage, ApprovalCard, DataTable, Logo, Icons …) folgen in zwei neuen Folge-Issues, die der Abschluss anlegt.
- **Aussehen:** Tailwind v4 und die Design-Tokens. `bundle.css` mit den `hx-`-Klassen bleibt die Referenz, nicht die Laufzeit-CSS. Varianten sind typisierte Props.
- **Verhalten:** Tastatur und Bedienung sind getestet (Dialog fängt den Fokus, Menü und Tabs laufen mit Pfeiltasten), jede Komponente hat einen zugänglichen Namen. Ein Bot-Zustand zeigt immer Zeichen plus festes Wort.
- **Texte:** Komponenten enthalten keinen sichtbaren Text. Feste Texte sind Pflicht-Props. Paraglide kommt nicht ins Paket.
- **Katalog:** Eine Seite `demo/` zeigt jede Komponente in allen Varianten, beiden Themes und den drei Geräten. Sie läuft ohne React Compiler (ADR 0007).
- **Drift-Check:** `bun run drift` vergleicht im Browser die berechneten Styles des Katalogs mit `bundle.css` und prüft sich selbst mit einer absichtlichen Abweichung. Er läuft als Gate am Ende, nicht in CI und nicht in den Hooks. Dafür gibt es eine Ergänzung der Constitution (Amendment K12).
- **Abhängigkeiten:** 13 neue npm-Pakete, alle exakt gepinnt und gegen Regel 13 geprüft (Tabelle unten). Playwright ist schon da (`playwright-core` in `design-export`) und wird wiederverwendet.
- **Außerdem:** Biome lernt Tailwind-Direktiven, im Root ändern sich `tsconfig.json` (DOM-Typen) und `bunfig.toml` (Test-Preload). Dokumente: `tech-stack.md`, `code-conventions.md`, `CLAUDE.md` und die README des Pakets.
- **Unverändert:** Keine App, kein Routing, keine Datenzugriffe, kein Storybook. #57 und #58 bleiben außen vor.
- **Bitte prüfen:** den Zuschnitt der Scheibe und des Avatars (ohne Presets und Teamkachel), Amendment K12 und die Abhängigkeitsliste.

## Problem

Without a shared component package each domain UI would rebuild buttons, menus and dialogs, and the UI would drift from the screens. The first product workspace is also still missing: `apps/` and `packages/` hold only the two dev tools `design-export` and `check-boundaries`, so no browser code, no component tests and no styling pipeline exist yet.

## Current behaviour

**Read at:** `0d2ea41` (`main`).

- `packages/ui` does not exist (`ls packages`: `check-boundaries`, `design-export`). Issue #34 is open; its blockers #47, #49 and #50 are closed. #57 and #58 are open and not blockers.
- `docs/design-system.md` describes 36 components (frontmatter, line 4), `AppShell` to `ToolCall` (lines 579–1805), and `docs/design/bundle.css` implements them as plain CSS with the prefix `hx-`. `tokens.css` and `tokens.json` hold the tokens; the `app/globals.css` block for a shadcn/ui project is in `docs/design-system.md` (lines 30–260).
- The stack is chosen: React 19 (the React Compiler runs in `apps/web`, not in the catalog), Tailwind v4 through `@tailwindcss/cli`, `radix-ui`, `tailwind-merge`, `bun:test` with happy-dom and Testing Library, Playwright (`docs/tech-stack.md` rows at lines 57, 87, 93, 99; ADR 0007; ADR 0006). Instead of Storybook, `packages/ui` has a catalog page `demo/` served by `bun ./demo/index.html`, which is also the target of the drift check (ADR 0007, Decision).
- `docs/code-conventions.md` section Web (lines 137–170): `packages/ui` is presentational, imports no workspace but `packages/shared`, variants are typed props, each component's doc comment names its `hx-` counterpart and its design-system section; only `packages/ui` sets the look with Tailwind classes. Section UI texts (line 114): component code contains no user-visible text.
- `docs/architecture.md` line 106 (section `packages/ui`) and the import matrix (line 191) already describe `packages/ui` as a kernel library.
- `tsconfig.json` has `lib: ["esnext"]` without `dom` and `include: ["apps", "packages"]`. `biome.json` already enables `noDefaultExport`, `noBarrelFile` (off for `**/src/index.ts`), `useReactFunctionComponents`, `noTailwindRawColors`, with an override for `*.tsx`. It has no `css.parser.tailwindDirectives` setting (issue #34). ADR 0007 line 39 settles that the catalog runs without the React Compiler, so no plugin file and no `noDefaultExport` override are needed here.
- `bunfig.toml` `[test]`: coverage on, threshold 80 % lines and functions, two ignore patterns for `design-export`.
- `packages/design-export` already pins `playwright-core` 1.63.0 (`package.json:9`; `docs/tech-stack.md:135`, "in use"). The repository has no `bun run e2e` script. CI (`.github/workflows/ci.yml`) runs `check`, `typecheck` and `test` only. Constitution section 4 lists end-to-end tests as a head gate, "the script and the dependency arrive with the first app" (the dependency already exists).
- Constitution rule 10 asks for Playwright end-to-end tests only for user-visible paths of the web UI and the hub–daemon interplay; "pure library changes need unit tests only".

Already shipped: nothing of the request. The request is unchanged.

## Behaviour after the change

The numbers are the acceptance criteria AC1–AC12.

### The package

1. **AC1, workspace.** `packages/ui` is a Bun workspace named `@pulk/ui` under `packages/*` with `src/index.ts` as its only public code entry and one stylesheet export (AC8). It declares no dependency on another workspace (no `@pulk/shared` exists yet). `bun run boundaries` passes with the row of `packages/ui` in `docs/architecture.md` unchanged. The package has a developer `README.md` with frontmatter (rules 11, 18).
2. **AC2, component list.** `@pulk/ui` exports exactly these components, each with the `hx-` counterpart and design-system section named in its doc comment (code conventions, Web):

   | Component                    | `hx-` counterpart                         | Design-system section |
   | ---------------------------- | ----------------------------------------- | --------------------- |
   | `Button`                     | `hx-btn` and its variants                 | Button                |
   | `Input`, `Textarea`          | `hx-input`, `hx-textarea`                 | Input, Textarea       |
   | `Field` (label, hint, error) | `hx-field`, `hx-label`, `hx-hint`         | Input                 |
   | `Select`                     | `hx-select`                               | Select                |
   | `Checkbox`                   | `hx-check`, `hx-checkbox`, `hx-check-row` | Checkbox              |
   | `Switch`                     | `hx-switch`, `hx-switch-row`              | Switch                |
   | `Tabs`                       | `hx-tabs`, `hx-tab`                       | Tabs                  |
   | `SegmentedControl`           | `hx-seg`                                  | SegmentedControl      |
   | `Badge`                      | `hx-badge` and its variants               | Badge                 |
   | `Card`                       | `hx-card` and its parts                   | Card                  |
   | `Callout`                    | `hx-callout` and its variants             | Callout               |
   | `Dialog`                     | `hx-dialog`, `hx-overlay`                 | Dialog                |
   | `Menu`                       | `hx-menu` and its parts                   | Menu                  |
   | `Loader`                     | `hx-loader`                               | Loader                |
   | `EmptyState`                 | `hx-empty` and its parts                  | EmptyState            |
   | `StateMark`                  | `hx-state`, `hx-mark`                     | Bot states            |
   | `BotAvatar`                  | `hx-avatar` and its variants (AC6)        | BotAvatar, Avatars    |

   If the plan finds that a counterpart class of this table is named differently in `bundle.css`, it corrects the cell; adding or removing a component needs a new decision. The 18 components cover 16 sections of the design system (Input holds `Field`; `StateMark` follows the section Bot states, which is not a component section).
3. **AC3, typed variants.** A variant, size or state is a typed prop with a closed set of values; no component takes a free class string for the look. `className` is accepted only where it carries layout (code conventions, Web, Styling) and is merged with `tailwind-merge`.
4. **AC4, no visible text.** No component code contains a user-visible text or an accessible name. Every text, including the close label of `Dialog`, the label of `Loader`, the placeholder of `Select` and the fixed word of each bot state in `StateMark`, is a required prop or `children`. A component without its required text does not typecheck. The package has no dependency on Paraglide and no i18n code.

### Behaviour of the components

5. **AC5, keyboard and names.** Every interactive component works with the keyboard and has an accessible name (code conventions, Accessibility): `Dialog` traps focus, closes with Escape and returns focus to its opener; `Menu` and `Tabs` and `SegmentedControl` move with the arrow keys; `Switch`, `Checkbox` and `Button` act on Space or Enter as natively; `Select` opens and chooses by keyboard. Tests prove this through the public interface with Testing Library. The focus ring (2 px `ring` outline, 2 px offset) is proven by the drift check (AC10), because happy-dom computes no styles.
6. **AC6, bot states and avatar.** `StateMark` takes one of the seven states `idle`, `thinking`, `working`, `waiting`, `blocked`, `done`, `offline` and shows a mark plus the fixed word given as a prop, never colour alone. `loading` is not a state value: `StateMark` and `BotAvatar` take a separate boolean `loading` that sets the display state `data-state="loading"` of `bundle.css`. `BotAvatar` covers: the four sizes (`sm`, default, `lg`, `xl`), the penguin figure with one accessory and one colour (typed props with the 8 accessories and 8 colours of the design system), the photo variant, the human variant, the offline look, `static`, `bare` and the `StateMark` at the bottom right. Out of the component: the 16 presets and the derivation of a preset from the name (they belong to the avatar editor), `hx-avatar-stack` and `hx-team-tile`.
7. **AC7, theme and device.** The look switches through `data-theme` on an ancestor and the touch rules through `data-device` on an ancestor, as `bundle.css` does; the components follow rule G1 of `docs/design-system.md` (section Touch sizes) as a whole, including the refinements for the switch, `hx-check`, `hx-switch-row` and the 16 px fields on tablet and mobile. The components set no theme or device themselves. The proof is the drift check on all three devices (AC10).
8. **AC8, tokens.** The package ships one stylesheet with the Tailwind v4 theme from the tokens block of `docs/design-system.md`, in the shadcn variable names with `oklch()` values, plus `brand`, `state-*`, `code` and `terminal-*`. The stylesheet is exported next to `src/index.ts` as `@pulk/ui/styles.css`. A unit test proves that every token of `docs/design/tokens.json` is present in it. A component uses theme utilities only; Biome `noTailwindRawColors` and the other rules of code conventions pass. Primary blue and amber follow the usage rules of the design system.

### Catalog and drift check

9. **AC9, catalog.** `bun run demo` in `packages/ui` serves `demo/index.html` with Bun's dev server. The page shows every exported component in all variants and states, in both themes and on the three devices, each case with a stable `data-case` id (ADR 0007). Its text is fixed English sample text; the catalog is a development page, not component code.
10. **AC10, drift check.** `bun run drift` (root script, runs the workspace script) starts the catalog, opens it in Chromium with Playwright and, for every `data-case`, compares the computed styles of the React component with those of the reference markup rendered with `docs/design/bundle.css` for the same case. It compares at least height, padding, border, radius, font (family, size, weight, line height), colours and the focus ring. It exits with 0 when no value differs and with a non-zero code, naming case, element and property, when one differs. The failing direction is proven inside `bun run drift`: after the clean pass it applies one known deviation to one element in the page and requires the comparison to name exactly that case, element and property; the comparison function is also unit-tested without a browser, so `bun test` and CI start no Chromium. It launches Chromium like `packages/design-export` does (`playwright-core`; the executable from `PLAYWRIGHT_CHROMIUM_EXECUTABLE` or the installed Chromium). Reference markup comes from the examples of `docs/design-system.md`; where the design system gives none, the plan records the markup used.
11. **AC11, gates.** On the branch head `bun run check`, `bun run typecheck`, `bun test` (coverage threshold of `bunfig.toml` unchanged), `bun run boundaries`, `bun audit` and `bun run drift` pass; the job `ci` of the pull request is green. The unit tests of AC4, AC5, AC6 and the token test of AC8 are written before the code (rule 9); for AC7, AC8 and AC10 the failing-first evidence is a drift case that fails before its component exists. The tests of `design-export` still pass.
12. **AC12, tooling.** Biome handles Tailwind directives (`css.parser.tailwindDirectives`) and the package's CSS passes `bun run check`. The root `tsconfig.json` gains the DOM libraries and the root `bunfig.toml` a test preload that registers happy-dom (`@happy-dom/global-registrator`); both apply to every workspace and the tests of `design-export` still pass. The dependencies are pinned exactly (rule 4). Chromium for `bun run drift` is installed like for `design-export`.

### Boundaries and failures

- A component that is added to the package without an `hx-` counterpart, without a case in the catalog or without a test fails review (AC2, AC9, AC11).
- A change of a token or of a `bundle.css` class makes `bun run drift` fail until the component or the reference is updated: a drift is never silent.
- The package renders in a page without JavaScript errors in the console on all catalog cases (checked by the drift run).

## Out of scope

- All other 20 components of `docs/design-system.md`: `AppShell`, `ApprovalCard`, `AuthCard`, `ChatMessage`, `CodeBlock`, `CommandMenu`, `Composer`, `DataTable`, `GridList`, `Icons`, `ItemList`, `KeyboardShortcuts`, `Logo`, `MemoryEntry`, `NeedCard`, `OptionCard`, `Page`, `Settings`, `SidebarItem`, `ToolCall`. The delivery step files two follow-up issues: composed and chat components (`ApprovalCard`, `ChatMessage`, `Composer`, `ToolCall`, `NeedCard`, `CodeBlock`, `MemoryEntry`, `OptionCard`, `CommandMenu`, `KeyboardShortcuts`) and navigation, page and data components (`AppShell`, `AuthCard`, `Page`, `Settings`, `SidebarItem`, `ItemList`, `GridList`, `DataTable`, `Logo`, `Icons`); both are linked from the pull request.
- The 16 avatar presets, `hx-avatar-stack`, `hx-team-tile` and the React Compiler plugin.
- `apps/web`, domain `-ui` packages, routing, data fetching, Paraglide and its coverage exclusion (#57), the remaining inline styles of the screens (#58), Storybook, an icon set, animation packages.
- A CI step for the drift check (decided with Q2).

## Resolved decisions

| Question                                                           | Answer                                                                                                                                                                                  | Source                                                            | Acceptance impact      |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ---------------------- |
| Scope: all 36 components or a first slice?                         | First slice: the foundation (package, theme, catalog, drift check) plus the base components. Composed and chat components follow in separate issues.                                    | Lorenz Hilpert, 2026-11-30                                        | AC2, Out of scope      |
| Where does the drift check run?                                    | A script `bun run drift`, a head gate like the end-to-end tests: not in CI and not in the git hooks. It uses the already pinned `playwright-core` (no new browser package).             | Lorenz Hilpert, 2026-11-30                                        | AC10, AC11, K12        |
| Where do the fixed texts of the components come from?              | Required props; `packages/ui` has no Paraglide and no i18n. The catalog uses fixed English sample text. #57 stays out of this change and belongs to the first workspace with Paraglide. | Lorenz Hilpert, 2026-11-30                                        | AC4, AC9, Out of scope |
| How is the drift check compared against `bundle.css`?              | By computed styles of the React component against the reference markup rendered with `bundle.css`, per case.                                                                            | Issue #34 (Proposal), ADR 0007                                    | AC10                   |
| Is a Playwright end-to-end test needed (rule 10)?                  | No. `packages/ui` is a library; rule 10 exempts pure library changes. The drift check is the browser-level evidence.                                                                    | Constitution rule 10; repository evidence                         | AC11                   |
| Which texts does the catalog page contain, given the no-text rule? | Fixed English sample text; the catalog is a development page and not component code.                                                                                                    | Agent proposal in this spec, approved with it                     | AC9                    |
| Does the catalog use the React Compiler (and a plugin file)?       | No, per ADR 0007 line 39; the Babel dependencies and the `noDefaultExport` override of the #50 note are dropped.                                                                        | ADR 0007; cold challenge finding 1                                | AC9, AC12              |
| Which Playwright package?                                          | The already pinned `playwright-core` 1.63.0 of `design-export`; no new browser package.                                                                                                 | `packages/design-export/package.json:9`; cold challenge finding 6 | AC10                   |
| Scope of `BotAvatar` and the loading display                       | As in AC6: no presets, no stack, no team tile; `loading` is a separate boolean.                                                                                                         | Agent proposal, approved with this spec (finding 4, 8)            | AC6                    |
| Where does the failing-direction proof of the drift check run?     | Inside `bun run drift`; the comparison function has a browser-free unit test.                                                                                                           | Agent proposal, approved with this spec (finding 3)               | AC10, AC11             |

**Open questions:** None.

## New dependencies (rule 13)

Facts from the npm registry and the GitHub Advisory Database (reviewed advisories of severity high and critical for the exact version), read on 2026-11-30. Threshold check: first release at least two years old, at least 100,000 weekly downloads, a release within twelve months, an allowed licence, no unpatched high or critical advisory. All 13 packages pass. Versions are exact pins (rule 4); the plan may take a newer patch only after repeating this check. After Spec approval no worker adds a package that is not named here.

| Package (pin)                                                                                                               | Purpose                                                                                                                       | Built-in or alternative considered                                                           | First release / latest release                                            | Weekly downloads        | Licence    | High/critical advisories |
| --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------- | ---------- | ------------------------ |
| `react` 19.3.1, `react-dom` 19.3.1                                                                                          | Component runtime (fixed by `docs/tech-stack.md`)                                                                             | None                                                                                         | 2011-10-26 / 2026-10-14; 2014-05-06 / 2026-10-14                          | 252.9 M; 238.8 M        | MIT        | 0                        |
| `radix-ui` 1.8.1                                                                                                            | Accessible primitives for Dialog, Menu, Select, Tabs, Switch, Checkbox                                                        | Hand-written focus traps and menus: more code, more accessibility risk                       | 2022-08-01 / 2026-10-12                                                   | 26.2 M                  | MIT        | 0                        |
| `tailwind-merge` 3.7.1                                                                                                      | Merges a layout `className` into component classes                                                                            | A hand-written merge: wrong for conflicting utilities                                        | 2021-07-18 / 2026-11-19                                                   | 106.5 M                 | MIT        | 0                        |
| `tailwindcss` 4.3.5, `@tailwindcss/cli` 4.3.5                                                                               | Utility classes and the compiled stylesheet (the version of the ADR 0007 trial)                                               | Plain CSS: would repeat `bundle.css` as runtime, which ADR 0007 and code conventions exclude | 2017-10-06 / 2026-11-06; 2020-11-20 / 2026-11-06                          | 173.0 M; 4.0 M          | MIT        | 0                        |
| `happy-dom` 21.0.4, `@happy-dom/global-registrator` 21.0.4                                                                  | DOM for `bun:test`, registered by the test preload                                                                            | Testing without a DOM: cannot prove keyboard behaviour and accessible names                  | 2019-09-15 / 2026-10-20; 2021-04-28 / 2026-10-20                          | 35.5 M; 6.0 M           | MIT        | 0                        |
| `@testing-library/react` 16.3.3, `@testing-library/dom` 10.4.2 (its peer dependency), `@testing-library/user-event` 14.6.13 | Rendering, queries by accessible role and name, keyboard events                                                               | Hand-written DOM queries and event dispatch                                                  | 2019-05-30 / 2026-08-27; 2019-05-30 / 2026-09-13; 2019-06-06 / 2026-11-18 | 92.6 M; 115.6 M; 86.2 M | MIT        | 0                        |
| `@types/react` 19.3.3, `@types/react-dom` 19.3.0                                                                            | Types                                                                                                                         | None                                                                                         | 2016-05-17 / 2026-11-25; 2016-05-17 / 2026-09-09                          | 229.9 M; 192.6 M        | MIT        | 0                        |
| `playwright-core` 1.63.0                                                                                                    | Drift check in Chromium; **already pinned** in `packages/design-export`, now also declared in `packages/ui` with the same pin | Comparing source CSS text: does not prove computed values                                    | Already in use (`docs/tech-stack.md:135`)                                 | —                       | Apache-2.0 | Unchanged (job `audit`)  |

## Proposals to the project documents

- **Constitution, Amendment K12 (sections 4, 6 and 8):**
  1. Section 4 table: a new row _Drift check — `bun run drift` (Playwright via `playwright-core` on the catalog of `packages/ui`; needs Chromium) — runtime: not measurable yet — interview 2026-11-30, change 034_.
  2. Section 4 table, row End-to-end: "the script and the dependency arrive with the first app" becomes "the script arrives with the first app" (`playwright-core` is already in use).
  3. Section 4 bullets: "End-to-end tests run at branch head as a head gate" gains "The drift check is a head gate too; it is not in CI and not in the git hooks."
  4. Section 6, row Install/run checks: gains "Chromium for the head gates, installed as described in the README of `@pulk/design-export`".
  5. Section 8: a new row K12 with date, reason and the approver.
     Reason: the drift check is browser-based and needs Chromium, which the CI job `ci` does not have; the owner chose the head gate over a CI step (Q2). Permanent.
- **`docs/tech-stack.md`:** the rows for Tailwind, `radix-ui`, `tailwind-merge`, React, the test libraries and the component catalog change from `planned` to the pinned versions, and the Playwright row names the drift check as a second use of `playwright-core`. Rule 15 and the documentation task cover this.
- **`docs/code-conventions.md`:** the Web section's sentence "the review compares a changed component with that counterpart until a tool catches the drift" is replaced by a pointer to `bun run drift`; the generated-files override stays untouched (#57 is not in this change).
- **`CLAUDE.md`:** the command table gains `bun run drift` and the sentence on the layout names `packages/ui`.
- No ADR is needed: no choice of `docs/tech-stack.md` is replaced (rule 14); ADR 0007 already covers the catalog and settles that it runs without the React Compiler.

## Security (rule 20)

No trust boundary of `docs/security.md` is touched: `packages/ui` is presentational, reads no secrets, calls no network and runs no commands. The only new surface is the supply chain of the new dependencies; `bun audit` runs at branch head and rule 13 vets each package. No change to authentication, pairing, command approval, the pulk protocol or the stored files is made, so no security review is required.

## Execution agreement

**Inherited policy:** `docs/CONSTITUTION.md`, sections 6 and 7, amended through K11 (change 049, `main` at `0d2ea41`). No new execution policy was asked or given; the amendment K12 is the only constitution change proposed.
**New policy answers and permanence:** none. The three interview answers above are product decisions, not execution policy.

**Change rating:** high. A new shared contract is built that dependent packages (`apps/web`, `-ui` domain packages) rely on, and a dependent contract (Constitution section 4) changes. Plan rates each task: a task rated high is a competition (rule 16).

| Surface / provider            | Model / effort                          | Status and evidence                                                                                                          | Access and isolation                                                                       |
| ----------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Native Agent tool / Anthropic | Fable 5.2 (`fable`), inherited effort   | Documented: the `model` enum of the Agent tool lists `fable`, `opus`, `sonnet`; confirmed at dispatch from the worker record | Fresh context, read access to the worktree; implementers write only their packet's surface |
| Native Agent tool / Anthropic | Opus 5.5 (`opus`), inherited effort     | Same                                                                                                                         | Same                                                                                       |
| Native Agent tool / Anthropic | Sonnet 5.5 (`sonnet`), inherited effort | Same                                                                                                                         | Same                                                                                       |

| Rule                           | Agreed value                                                                                                                                                                                                                                                                                                                                                                         | Source                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| Role bindings and ceiling      | Constitution section 7 role tiers; rating high: cold spec challenge deep (Fable), plan review deep (Fable), implement per task rating, verify and task review standard (Opus), correctness deep (Fable), competition judge deep (Fable), comprehension quick (Sonnet, only with two or more tasks), plan competition planners Fable and Opus (rule 16), security review not required | Constitution section 7             |
| Requested/effective evidence   | Each worker record states the requested and the effective model                                                                                                                                                                                                                                                                                                                      | Constitution section 7             |
| Ordered fallbacks              | Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded                                                                                                                                                                                                                                                                                                               | Constitution section 7             |
| Unexpected decisions           | Technical decisions: decide within scope and document under `## Execution decisions`. Questions about observable product behaviour: stop the affected work, ask the Spec approver and wait; the PR stays a draft meanwhile                                                                                                                                                           | Constitution section 7 (permanent) |
| Task attempts / branch cycles  | 3 / 3, counters persist                                                                                                                                                                                                                                                                                                                                                              | Constitution section 7             |
| Packet/dispatch recovery bound | One packet repair and one unusable-output retry per task before the fallback route                                                                                                                                                                                                                                                                                                   | Constitution section 7             |
| Terminal failure disposition   | The PR stays a draft marked incomplete with the unmet checks; local branch and failure report if publication is impossible                                                                                                                                                                                                                                                           | Constitution section 7             |
| Required human gates           | Spec (approver Lorenz Hilpert, including K12). No human Plan gate                                                                                                                                                                                                                                                                                                                    | Constitution section 6             |
| Publication                    | Draft PR before the Spec gate; the same PR is marked ready at delivery; target `main`; the agent never merges; the agent updates a draft's branch from `main` with a normal merge                                                                                                                                                                                                    | Constitution section 6             |
| Publication attempts           | 3 per checkpoint                                                                                                                                                                                                                                                                                                                                                                     | Constitution section 7             |
| Commit/push cadence            | The table "Commit cadence" of the constitution; push at each human gate and at delivery                                                                                                                                                                                                                                                                                              | Constitution section 6             |

## Cold spec challenge

**Reviewer:** requested Fable 5.2 (`fable`, deep tier, fresh context); the dispatch failed with the Fable usage limit (resets 2026-12-01 06:00 Europe/Berlin). Fallback per Constitution section 7: Opus 5.5 (`opus`, fresh context), requested and effective model `opus` as reported by the Agent tool; limitation recorded: the deep-tier challenge ran on the standard tier.
**Verdict:** ready after one focused recheck. Round 1: not-ready (14 findings: 4 blocking, 10 non-blocking), all resolved. Recheck by the same reviewer: all 14 resolved, four regressions (one blocking: the `playwright` sentence of a resolved decision; three non-blocking: ADR sentence, table split, "30 components") fixed in the revision presented below; no restart of the broad review.
**Focused recheck:** used

| Finding                                 | Evidence                       | Resolution                                                                                         |
| --------------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------- |
| 1 Compiler plugin contradicts ADR 0007  | ADR 0007 line 39               | Plugin, Babel deps and override dropped (AC12, dependencies)                                       |
| 2 Rule 13 facts missing                 | Rule 13 text                   | Facts and date per package added; `@testing-library/dom` and `@happy-dom/global-registrator` named |
| 3 Failing-direction test location       | CI `bun test` has no Chromium  | Proof inside `bun run drift`, browser-free comparison unit test (AC10)                             |
| 4 BotAvatar variants undefined          | design-system lines 755–775    | Scope fixed in AC6; presets, stack and team tile out                                               |
| 5 "30 components", "502 selectors"      | design-system line 4           | 36 components; selector count removed                                                              |
| 6 "No Playwright package" false         | `design-export/package.json:9` | Claim corrected; `playwright-core` reused                                                          |
| 7 Checkbox cell lacks `hx-check`        | `bundle.css:560`               | Cell corrected                                                                                     |
| 8 Loading display                       | `bundle.css:419-423`           | Separate boolean `loading` (AC6)                                                                   |
| 9 AC7 oversimplified                    | G1                             | G1 as a whole, proof by drift (AC7)                                                                |
| 10 happy-dom computes no styles         | AC5, AC11                      | Focus ring to AC10; failing-first evidence named (AC11)                                            |
| 11 Stylesheet export, tsconfig, preload | `tsconfig.json`, `bunfig.toml` | AC1 and AC12 name them                                                                             |
| 12 K12 incoherent                       | Constitution sections 4, 6, 8  | K12 rewritten in five parts                                                                        |
| 13 Roles omitted                        | Section 7 tier table           | Added to the execution agreement                                                                   |
| 14 Summary incomplete                   | Spec lines 8–17                | Summary rewritten                                                                                  |

## Approval

- Gate state: approved
- Presented version: commit `e2061085ac402873a0e1888910b00c6cdbc94ff1` (spec.md and pr.md at that commit)
- Publication evidence: draft https://github.com/lorenzh/pulk/pull/59, head `e2061085ac402873a0e1888910b00c6cdbc94ff1`, target `main`, draft; attempts 1/3; log.md row Spec publication
- Approved by: Lorenz Hilpert on 2026-11-30
- Approved version: commit `$V` (presented version, unchanged); the approval commit records it, applies the amendment K12 to `docs/CONSTITUTION.md` and changes only the Approval block of this file
- Scope: behaviour, resolved decisions, execution agreement and the constitution amendment K12.
- Rework rounds: 0

## Execution decisions

None.
