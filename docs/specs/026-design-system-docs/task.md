# Task 01: Put the design system into the repository and add the screens per feature

**Origin:** minor-lane request (issue #26, https://github.com/lorenzh/pulk/issues/26)
**Path:** normal (minor lane, not fast). Six documents change; three design files and one Biome setting are added.

Lane triage: constitution section 5 forces the full lane for "public or shared contracts" and "cross-component impact". This change is kept on the minor lane, for these reasons:

- It adds no code, protocol, API, data or auth.
- The design files are copied unchanged from a source that already exists, so no contract changes. They become readable in the repository.
- No component of pulk exists yet that could be affected.
- The amendment K6 only moves where implementers read the design.

The Spec approver may demand the full lane; it would add a plan, an independent plan review and a separate branch review pass.

**Status:** approved, in implementation
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by changes 004, 006, 007, 017 and 019 (`44cb59e`)
**Complexity:** medium. It spans several files and introduces a pattern: design files under `docs/design/` and screens per feature under `docs/screens/`. The main session rates it, because the minor lane has no plan.
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row of the role table, medium)
**Routes:**

- Cold spec challenge: requested Fable 5.2 (`fable`, the deep tier of the medium rating). Fable 5.2 was unavailable (usage limit until 2026-12-01), so the agreed fallback applied: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. The limitation is recorded here and in `log.md`.
- Implement and one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort.
- Main session (author, preparation): Opus 5.5.

**Fallbacks and limits:** Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 task attempts, 3 branch cycles, 3 publication attempts per checkpoint. Terminal failure: the PR stays a draft marked incomplete; local branch and failure report if publication is impossible.

## Goal

An implementing agent finds everything it needs for UI work in the repository:

- the design system in `docs/design-system.md`;
- its files in `docs/design/`;
- the format for screens in `docs/screens/README.md`.

`CLAUDE.md` says when screens enter the repository. No document asks an implementer to read a Claude artifact.

## Current state at `44cb59e`

- The design lives in three Claude artifacts: Design System, Screens and Klick-Dummy.
  - `CLAUDE.md` ("Design references") tells agents to read them with the Artifact tool before building UI.
  - The constitution names them as external references (section 2, below the sources table).
  - Rule 6 names the design rules with the source "established: `CLAUDE.md`".
  - `docs/code-conventions.md` (section UI) says "UI code follows the design rules in [`CLAUDE.md`]".
- An implementing agent often has no access to the artifacts.
- On 2026-11-28 the Design System artifact was brought up to the state of the Screens artifact; issue #26 describes this. Its current version is `1795899304-43e7` (version 28), and it contains:
  - primary blue for focus, switches and selection;
  - the penguin logo and avatars;
  - 28 stroke icons;
  - 33 components, plus the Cover preview: AppShell, ApprovalCard, AuthCard, Badge, BotAvatar, Button, Callout, Card, ChatMessage, Checkbox, CodeBlock, CommandMenu, Composer, DataTable, Dialog, GridList, Icons, Input, ItemList, Loader, Logo, MemoryEntry, NeedCard, OptionCard, Page, SegmentedControl, Select, Settings, SidebarItem, Switch, Tabs, Textarea, ToolCall.
- Not all screens are final. The Screens artifact has 339 artboards on 8 pages: sign-up and login, app shell, chat, bots, machines, needs you, settings, dark theme.
- `CLAUDE.md` says the design system's copy is German. The Screens artifact is English with a German switch; the updated design system documents the state words in both languages.
- There is no `AGENTS.md`; `CLAUDE.md` is the repository's agent file.
- Biome checks CSS and JSON. Tried on 2026-11-28 in a scratch copy:
  - A run over the copied `bundle.css` gives 17 `noDescendingSpecificity` warnings and reformats the file.
  - With `"files": {"includes": ["**", "!docs/design"]}`, Biome 2.6.9 skips the folder.
  - `biome check --no-errors-on-unmatched docs/design` then prints "Checked 0 files" and exits 0.
  - Without `--no-errors-on-unmatched` it exits 1 with "No files were processed".
- `docs/README.md` lists every document under `docs/`; it does not list a design document.
- The frontmatter tags in use are `sdd`, `process`, `quality-gates`, `testing`, `dependencies`, `security`, `architecture`, `code-conventions`, `adr`, `hub`, `daemon`, `protocol`, `tooling`, `threat-model` and `tech-stack`.

**Source snapshot** (read-only input, not part of the repository): `<snapshot>/project/`. It is a folder outside the worktree; the main session gives each worker its path, and no file in the repository names it. It holds these files of artifact version `1795899304-43e7`:

- `README.md`
- `tokens.json` (sha256 `612e27f3e44331cf3fdda7def214949752aca88e796da35b2e183cc875949385`)
- `components/bundle.css` (sha256 `25bc16887e9e5e02cc591c7ce1c4e7f15fc4fbfc1fa08bcd073614fd88fe79c0`)
- `components/<Comp>/README.md` and `components/<Comp>/preview.html` for the 33 components
- `components/Cover/preview.html`

The guides are German.

**Out of scope of the copy:**

- the artifact's `design-system.json`, an index of the artifact page;
- its `archived/` folder, which holds two retired reference screens;
- the Cover, a showcase graphic.

## In one minute

- Wer pulk umsetzt, hat oft keinen Zugriff auf die Claude-Artifacts. Darum kommt das Design ins Repo, und kein Dokument verweist Umsetzer mehr auf die Artifacts.
- Neu im Repo:
  - `docs/design-system.md` (Englisch): Regeln, alle Farb-Tokens je Theme, die Zustände mit Wörtern auf Englisch und Deutsch, Typografie, Maße, Sprache, Logo, Avatare, 28 Icons, Bewegung und alle 33 Komponenten mit Markup-Beispiel.
  - `docs/design/` mit den Dateien aus dem Design System, Version 28: `tokens.json` und `bundle.css` Byte für Byte kopiert, dazu `tokens.css`, aus `tokens.json` erzeugt (genaues Format in P1).
  - `docs/screens/README.md`: wie die Screens eines Features im Repo aussehen. Eine Datei pro Bereich, darin je Zustand die Artifact-Version, was zu sehen ist, die Übergänge, die Texte auf Englisch und Deutsch und das Markup. Screens selbst kommen in dieser Änderung noch nicht dazu.
- Biome prüft `docs/design/` nicht mehr, damit die Kopien unverändert bleiben und sich gegen das Artifact vergleichen lassen. Das ist eine Ausnahme zu Regel 5 nur für diesen Ordner; Markdown und alles andere prüft Biome weiter.
- `CLAUDE.md` bekommt die neue Regel, wie von dir gewünscht, und keine `AGENTS.md`:
  - Wer das Issue eines Features anlegt, legt dessen Screens nach `docs/screens/`, als eigene kleine Änderung oder spätestens im Specify-Schritt der Feature-Änderung.
  - Das Issue nennt die Bereichsdatei, statt die Screens zu beschreiben, und verlinkt sie, sobald sie existiert; die übrigen Abschnitte des Issue-Formulars bleiben.
  - Bei der Spec-Freigabe bestätigst du, dass die Screens final sind.
  - Bereit zur Umsetzung ist ein Feature erst, wenn seine Screens auf `main` liegen oder auf dem Branch seiner Änderung im freigegebenen Stand der Spec.
- Constitution (Ergänzung K6):
  - Abschnitt 2 nennt `docs/design-system.md`, `docs/design/` und `docs/screens/` als Quelle für das UI-Design. Der Ablauf für Screens bleibt in `CLAUDE.md`. Die Artifacts sind nur noch der Ort der Design-Arbeit.
  - Regel 6 verweist auf `docs/design-system.md`.
  - Abschnitt 8 bekommt eine Zeile.
- `docs/code-conventions.md` verweist für UI-Code auf `docs/design-system.md` statt auf `CLAUDE.md`, und `docs/README.md` listet die beiden neuen Dokumente.
- Branch: Die Laufzeitumgebung schreibt den Branch `ccr-9773bbea-czu6mt` vor, nicht `026-design-system-docs`. Der Ordner heißt trotzdem `docs/specs/026-design-system-docs`; die Abweichung steht unter „Execution decisions“.
- Unverändert: Code, Workflows, die Artifacts selbst, `docs/architecture.md` (die sieben Bot-Zustände bleiben; `loading` ist nur eine Anzeige, kein Zustand).
- Bitte prüfen:
  - der Ablauf für Screens pro Feature (P5);
  - der K6-Text (P6);
  - dass Biome `docs/design/` auslässt (P2);
  - der Status „target state“ für `docs/design-system.md` (P3);
  - die Einordnung als „kleine Änderung“ (Kopf der Spec).

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                                  | Answer                                                                                                          | Source                                                                                               | Acceptance impact |
| --- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------- |
| 1   | What enters the repository now            | The design system, once, as of artifact version `1795899304-43e7`                                               | user message 2026-11-28 ("ein design-system.md anlegen in docs")                                     | criteria 1–4      |
| 2   | Screens                                   | Not now. Screens enter per feature, when the issue of the feature is created, because not all screens are final | user message 2026-11-28 ("nicht alle screens sind final … wenn das issue zu einem Feature entsteht") | criteria 5, 6     |
| 3   | Where the screen rule is recorded         | `CLAUDE.md`; no `AGENTS.md`                                                                                     | user answer 2026-11-28 ("Ja in die claude.md")                                                       | criterion 6       |
| 4   | Which source wins when artifacts disagree | The Screens artifact; the Design System artifact was updated to its state before this change                    | user message 2026-11-28 ("Die screens sind aktueller")                                               | criterion 3       |
| 5   | Process                                   | Constitution, minor lane, with Spec approval                                                                    | user answer 2026-11-28 ("Ja")                                                                        | all               |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | `docs/design/` holds three files, and no other file goes into it.<br>(a) `tokens.json`: a byte-for-byte copy of the snapshot's `tokens.json`.<br>(b) `bundle.css`: a byte-for-byte copy of the snapshot's `components/bundle.css`.<br>(c) `tokens.css`, generated from `tokens.json`. Exact format:<br>• UTF-8, `\n` line ends, two-space indent, one blank line between blocks, one final newline, no trailing spaces.<br>• Line 1: `/* pulk Design System — generated from tokens.json */`, then a blank line.<br>• Block 1 opens with `:root, [data-theme="light"] {`. One line `  --<name>: <value>;` per entry of `color.tokens` in file order, with its `light` value. Then the same for `shadow.tokens` in file order. Then `}`.<br>• Block 2 opens with `[data-theme="dark"], .dark {`, with the same lines and `dark` values. Then `}`.<br>• Block 3 opens with `:root {`, then:<br>&nbsp;&nbsp;– one line per entry of `spacing.tokens`, in file order;<br>&nbsp;&nbsp;– one line per entry of `radius.tokens`, in file order (the first is `--radius: 0.5rem;`);<br>&nbsp;&nbsp;– `  --font-sans: <type.families.sans>;` and `  --font-mono: <type.families.mono>;`.<br>&nbsp;&nbsp;Then `}`.<br>• Values are written raw as they appear in `tokens.json`, with JSON escapes decoded, so `\"Geist Mono\"` becomes `"Geist Mono"`.<br>• Example of the first lines: `/* pulk Design System — generated from tokens.json */` / (blank) / `:root, [data-theme="light"] {` / `  --background: oklch(1 0 0);` / `  --foreground: oklch(0.21 0.04 255);`.<br>The generating script is recorded in the task record, not committed.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| P2  | `biome.json` gains `"includes": ["**", "!docs/design"]` in `files`. Biome then neither formats nor lints the copies, and they stay comparable with the artifact. This is a narrow exception to rule 5 for copied files; Markdown and every other path stay covered. Nothing else in `biome.json` changes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| P3  | `docs/design-system.md`, in English.<br>**Frontmatter:** `title` "Design system"; `description` one sentence; `tags` `[design-system, ui, code-conventions, accessibility]`; `keywords` 5 to 10, including `design system`, `tokens`, `bot states` and `components`.<br>**After the title:** the line `Status: target state`. The design is fixed, but no UI built from it exists yet.<br>**Sections:**<br>1. "Use it": where the files are; load order (`tokens.css`, the two Google Fonts, `bundle.css`); `data-theme`; `data-device`; behaviour is provided by the page; the CSS block for `app/globals.css` under Tailwind v4 / shadcn. The block is copied verbatim from the fenced `css` block of the snapshot's `README.md`.<br>2. "Principles".<br>3. "Color": the rules, the extension naming table, and one table of all 64 color tokens with name, light value, dark value and an English usage note.<br>4. "Bot states": a table with `data-state`, the English word, the German word and the mark. It includes `loading`, marked as a display state, not a bot state.<br>5. "Typography".<br>6. "Spacing, radius and sizes".<br>7. "Language".<br>8. "Signs": the logo, the avatars with the 16 presets and 8 colors, team tiles, and the icons with the table of 28 icons and their path data.<br>9. "Motion".<br>10. "Components": one subsection per component of the snapshot (33, without Cover). Each has a one-sentence purpose, the classes and structure, what the page provides, do and don't, and one HTML example taken from its `preview.html` or guide.<br>11. "Changing the design": the design is changed in the Design System artifact first, then copied again; the commit names the artifact version.<br>**Content rules:** the content follows the snapshot. The German guides are translated, not rewritten. Values, class names and state words are kept exactly. UI copy is quoted in English, with the German form where the source gives one.                                                                                                      |
| P4  | `docs/screens/README.md`, in English. Frontmatter: `tags` `[design-system, ui, process]`, `keywords` 5 to 10, including `screens` and `feature`.<br>It describes the format of a screen file `docs/screens/<area>.md`. An area is one of `auth`, `shell`, `chat`, `bots`, `machines`, `needs`, `settings`, or a new one named in its issue. Several features can add states to the same area file.<br>A screen file has:<br>• frontmatter;<br>• purpose and entry points of the area;<br>• one section per state. Each state section has the artifact version it was exported from, the issue that added it, what shows, the transitions (what a click leads to), the copy in English and German, and the markup of the state's main region in a fenced `html` block using `hx-` classes, with template values filled in;<br>• the devices where the layout differs.<br>Dark theme copies are not exported, because the theme switch covers them.<br>The README also says:<br>• screens are added per feature, as `CLAUDE.md` describes;<br>• an implementer builds against them and `docs/design-system.md`;<br>• when a screen changes, the artifact is changed first, then the state section is exported again with the new version.<br>No screen file is added by this change.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| P5  | `CLAUDE.md`: the section "Design references" is replaced by a section "Design" with this content.<br>(a) The design system is `docs/design-system.md`, with its files in `docs/design/`. Build UI against them.<br>(b) Screens are in `docs/screens/<area>.md`, in the format of `docs/screens/README.md`. Not all screens are final, so screens enter the repository per feature:<br>• Whoever creates the GitHub issue for a feature exports that feature's screens from the Screens artifact to `docs/screens/`. This happens in a change of its own, or at the latest in the Specify step of the feature's change, before Spec approval.<br>• The issue keeps the fields of its form. Its proposal names the area file instead of describing the screens, and links it once the file exists.<br>• The Spec approver confirms at Spec approval that the screens are final.<br>• A feature is ready to implement only when its screens are on `main`, or committed under `docs/screens/` on the change's branch at the approved spec version.<br>(c) The three artifacts, with their links, are where design work happens. Only the session that changes the design, or exports screens or design files, reads them with the Artifact tool; an implementer does not. A design change is made in the artifact first and then copied into `docs/`, with the artifact version in the commit message.<br>(d) The rules that shape the code:<br>• shadcn names with `oklch()`, plus `brand`, `state-*`, `code` and `terminal-*`; the generated block is in `docs/design-system.md`;<br>• plain CSS components with the prefix `hx-`, `data-theme` and `data-device`;<br>• the seven bot states as mark plus fixed word, and `loading` as a display state;<br>• primary blue for the one primary action, focus, switches, selection, links and mentions; amber (`brand`) only for the penguin figure and the logo;<br>• Geist and Geist Mono, with mono for paths, commands, IDs and output;<br>• the UI in English and German, English the default.<br>Nothing else in `CLAUDE.md` changes. |
| P6  | Constitution, amendment K6.<br>(a) Section 2: a new row in the sources table, below `docs/security.md`: "`docs/design-system.md`, `docs/design/`, `docs/screens/` \| UI design: tokens, components, states, copy rules and the screens of a feature. Wins over `CLAUDE.md` for these topics; the workflow for adding screens stays in `CLAUDE.md`."<br>(b) The sentence "**External references:** the three design artifacts listed in `CLAUDE.md` (Design System, Screens, Klick-Dummy), read with the Artifact tool before building UI." becomes "**External references:** the three design artifacts listed in `CLAUDE.md` (Design System, Screens, Klick-Dummy) are where design work happens. Implementers build from `docs/design-system.md`, `docs/design/` and `docs/screens/`; only a change that updates the design or exports screens reads the artifacts."<br>(c) Rule 6 becomes "UI work follows `docs/design-system.md` and the files in `docs/design/`: shadcn variable names, `hx-` component prefix, seven bot states shown as mark plus fixed word, Geist and Geist Mono. A feature's screens are in `docs/screens/` before it is implemented (`CLAUDE.md`, section Design)." Its Source cell becomes "established: `CLAUDE.md`; proposal approved with change 026".<br>(d) Section 8 gets one row: date 2026-11-28; change "K6: section 2 and rule 6, design sources"; reason "The design system and the screens of a feature are read from the repository, not from the artifacts (change 026)"; approver Lorenz Hilpert.<br>Nothing else in the constitution changes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| P7  | `docs/README.md` lists two documents after `security.md`, in the style of the other lines:<br>• `design-system.md`: the design system, its tokens, components, bot states and copy rules, with the files in `design/`;<br>• `screens/README.md`: the format of a feature's screens and when they are added.<br>The `description` and `keywords` in the frontmatter gain "design system" only if needed to stay true; nothing else changes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| P8  | The source snapshot is not committed. The task record holds the sha256 of every file copied or read from it, so the copy can be checked later against the artifact version.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| P9  | `docs/code-conventions.md`, section UI: the sentence becomes "UI code follows the design system in [`design-system.md`](design-system.md) and the screens in [`screens/`](screens/README.md)." Nothing else changes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

**Open questions:** None.

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `44cb59e`, sections 3 to 7. All rules of section 3 apply, notably:
  - rule 2: SDD artifacts in English, the summary in German;
  - rule 5: Biome covers the Markdown; `docs/design/` is excluded by P2;
  - rule 6: amended by K6;
  - rule 8: issues keep their form;
  - rule 12: documentation is the final criterion;
  - rule 14: no ADR. No choice of `docs/tech-stack.md`, no dependency rule and no fixed rule of `docs/security.md` changes, and Biome stays the linter;
  - rule 17: the review follows `lorenzh:reviewing-changes` where installed; the report is saved as `review.md` in the change folder;
  - rule 18: frontmatter on both new documents. The `managing-docs` skill is not installed in this session, so findability is checked with a grep on the frontmatter (criterion 10);
  - rule 19: documentation and configuration only, so executable observations replace tests;
  - rule 20: no trust boundary of `docs/security.md` is touched.
- **Surface:** native Agent tool, confirmed in changes 001 to 019 (models `sonnet`, `opus`, `fable`; fresh context per worker; shared worktree; effective model self-reported by the worker).
- **Limitation:** all workers are Anthropic models, so there is no cross-provider review. Author, challenger, implementer and verifier are separate contexts.
- **Inputs:** the implementer reads the source snapshot and does not need the Artifact tool. If the snapshot is gone, the main session reads version `1795899304-43e7` again and checks the sha256 values before the task starts.
- **Unexpected decisions:** anything that changes a value, class name or state word of the design is product behaviour: ask the Spec approver and wait. The same holds for adding a component or screen, or changing the screen rule of P5 or the K6 text. English wording of the guides is technical.
- **Required human gate:** Spec approval by Lorenz Hilpert; no Plan.
- **Publication:**
  - A draft PR to `main` before the Spec gate, with `Closes #26`, from the branch the harness requires (see Execution decisions).
  - The one-task verifier delivers and marks the same PR ready after the job `ci` of the head commit is green. A red `audit` job is named in the delivery report and does not block.
  - The PR merges only with a green `ci` and an up-to-date branch. If `main` moved, the owner updates the branch and waits for the new run; the agent does not update it after "ready". The agent never merges.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts; terminal failure as in the header.

**New policy answers and permanence:** K6 (proposal P6) is permanent constitution text once approved.
**Cold spec verdict:** not-ready at `7995d75`. Requested Fable 5.2, which was unavailable because of its usage limit; effective Opus 5.5, native Agent tool, cold context. 5 blocking and 12 non-blocking findings. The two sha256 values, all 64 color tokens and both shadows of the README block, the 8 state rows and the need for no ADR were confirmed. Resolutions:

| #   | Finding                                                           | Resolution                                                                                                                                                                                |
| --- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Snapshot missing `ToolCall` (32 of 33 components)                 | `ToolCall` added to the snapshot (sha256 in the task record). The 33 names are listed in "Current state".                                                                                 |
| 2   | 28 icons, not 27                                                  | 28 everywhere                                                                                                                                                                             |
| 3   | Criterion 4 Biome command exits 1                                 | `--no-errors-on-unmatched` added; behaviour recorded in "Current state"                                                                                                                   |
| 4   | `tokens.css` not byte-defined                                     | P1 gives indent, separators, order, raw values, decoded escapes and an example                                                                                                            |
| 5   | Screen workflow vs. rule 8; who confirms final; ready not defined | P5(b) rewritten: the issue keeps its form and links the file; the Spec approver confirms; ready means on `main` or in the approved spec; export at the latest in Specify, before approval |
| 6   | Criterion 6 had no base                                           | Base is the merge base                                                                                                                                                                    |
| 7   | Execution decision vs. criterion 8 base                           | Both use `$(git merge-base HEAD origin/main)`                                                                                                                                             |
| 8   | `docs/code-conventions.md` points to `CLAUDE.md`                  | P9, file allowed, criterion 8                                                                                                                                                             |
| 9   | Precedence overlap                                                | P6(a): the screen workflow stays in `CLAUDE.md`                                                                                                                                           |
| 10  | globals block "generated" was ambiguous                           | P3 §1: copied verbatim from the snapshot README                                                                                                                                           |
| 11  | Lane triage and routes thinner than 019                           | Header gives the triage reasons and records the fallback                                                                                                                                  |
| 12  | Findability not checked; tag off-vocabulary                       | Criterion 10 greps tag and keyword; tags use `code-conventions`                                                                                                                           |
| 13  | Artifact scope unstated                                           | "Out of scope of the copy" in "Current state"                                                                                                                                             |
| 14  | One version line per file breaks per-feature additions            | Version and issue on each state section (P4)                                                                                                                                              |
| 15  | Criterion 3 coverage loose                                        | Whole-token match, non-`hx-` classes included, scripted German-word scan                                                                                                                  |
| 16  | Amber only for the penguin                                        | P5(d): the penguin figure and the logo                                                                                                                                                    |
| 17  | Summary count and omissions                                       | Summary corrected                                                                                                                                                                         |

**Focused spec recheck:** at `2b515ce` (Opus 5.5, the same fallback): not-ready on one blocking finding (criterion 3 prescribed `grep -wF`, which treats `-` as a word boundary) and six non-blocking ones (`pg-fig` is not a selector; criterion 6 context lines; criterion 9 missed the P5 (b) export bullet; P5 (b) link timing and "approved spec" location; summary missed P7; log said P1–P8). All corrected afterwards. The one permitted recheck is used.
**Gate state:** approved
**Presented version:** `a63f0c4`
**Publication evidence:** draft https://github.com/lorenzh/pulk/pull/27, head `a63f0c4`, target `main`, draft; created with the GitHub MCP tool; 0/3 failed attempts
**Approved by:** Lorenz Hilpert on 2026-11-28 ("Spec freigegeben, setz #26 um"), version `2b77e52`; the contract text equals the presented version `a63f0c4` apart from the publication records.

## Execution decisions

| #   | Decision                                                                                                                                 | Reason                                                                                                                                                                        | Impact                                                                                                       |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1   | The branch is `ccr-9773bbea-czu6mt`, not `026-design-system-docs`; the change folder keeps the name `docs/specs/026-design-system-docs`. | The cloud session's harness allows pushes only to `ccr-9773bbea-czu6mt`. The constitution does not override harness instructions (section 2) and leaves conflicts to Specify. | Links in `pr.md` point to that branch. Criteria 6 to 8 compare against `$(git merge-base HEAD origin/main)`. |
| 2   | The amendment is numbered K6, not K5. Its content is unchanged.                                                                          | Change 003 (pull request #23) took K5 for the typecheck skip condition and reached `main` after the Spec approval; `main` was merged into this branch at `aaf257f`.           | Proposal P6, criterion 7 and the summary say K6; the section 8 row follows the K5 row of change 003.         |

# Context packet

## Rules in force

| Source             | Rule, verbatim                                                                                                                                                                                                                                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.1  | Code comments, commit messages, branches, PR title, body and comments use English.                                                                                                                                                                                                                              |
| Constitution §3.3  | Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.                                                                                                                                                                                                                                           |
| Constitution §3.5  | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files.                                                                                                            |
| Constitution §3.7  | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                                                                                          |
| Constitution §3.18 | Project documents are found and written with the `managing-docs` skill where it is installed. Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10).                  |
| Contract           | Change no value, class name or state word of the design; translate, do not redesign. Anything beyond the files and sentences named in this contract is not yours to decide: stop and report it. Never write a local machine path, a person's email address or a company name into a file outside `docs/specs/`. |

## Files to read

| Path                                      | Why                                                                    |
| ----------------------------------------- | ---------------------------------------------------------------------- |
| the source snapshot (see "Current state") | The content of `docs/design-system.md` and the files of `docs/design/` |
| `CLAUDE.md`                               | The section "Design references"                                        |
| `docs/CONSTITUTION.md`                    | Section 2, rule 6, section 8                                           |
| `docs/README.md`                          | The list of documents and the style of its lines                       |
| `docs/code-conventions.md`                | The section UI                                                         |
| `docs/ci.md`                              | An example of a document with frontmatter and a `Status:` line         |
| `biome.json`                              | The `files` block                                                      |

## Files this task may change

- `docs/design-system.md` (new)
- `docs/design/tokens.json`, `docs/design/tokens.css`, `docs/design/bundle.css` (new)
- `docs/screens/README.md` (new)
- `CLAUDE.md`
- `docs/CONSTITUTION.md`
- `docs/README.md`
- `docs/code-conventions.md`
- `biome.json`

**Out of bounds:** every other file, the artifacts, workflows, `package.json`, `lefthook.yml`.
**Workspace:** the repository root on branch `ccr-9773bbea-czu6mt`. Do not commit; leave edits in the working tree.

## Acceptance criteria

In the checks, `BASE` is `$(git merge-base HEAD origin/main)`.

1. `docs/design/tokens.json` and `docs/design/bundle.css` are byte-identical to the snapshot's `tokens.json` and `components/bundle.css`. Check: `cmp`, and sha256 equal to the values in "Current state".
2. `docs/design/tokens.css` follows P1. The verifier writes its own generator from the P1 text, runs it on `docs/design/tokens.json` and `cmp`s the result with the file. Every color, shadow, spacing and radius token, `--font-sans` and `--font-mono` appear exactly once per block in which P1 places them. Script and output recorded.
3. `docs/design-system.md` has the frontmatter and sections of P3 and covers the snapshot:
   - Each of the 33 component names of "Current state" has a heading of its own.
   - Every class selector in `docs/design/bundle.css` appears in the document as a whole token, matched as a token in which `-` belongs to the word: `grep -E -- "(^|[^A-Za-z0-9_-])<class>(\$|[^A-Za-z0-9_-])"` or an equivalent script, so `hx-btn` is not found inside `hx-btn--sm` and `pg` not inside `pg-eyes`. `grep -w` is not enough, because it treats `-` as a boundary. This covers `hx-` classes, their `--` modifiers, and the classes `pg`, `pg-eyes`, `t-prompt`, `t-muted`, `t-ok`, `t-err` and `num`. The script and the list of misses are recorded; the pass condition is no miss.
   - The color table has all 64 color tokens of `tokens.json`, each with its light and dark value. Scripted.
   - The bot-state table has 8 rows with the English and German words of the snapshot README.
   - The icon table has the 28 icon names of the snapshot `Icons` guide, each with its path data. Scripted.
   - The fenced `css` block for `app/globals.css` equals the fenced `css` block of the snapshot README character for character. Extract both and `cmp`.
   - No German prose is left. A script lists every line that contains one of the words `der`, `die`, `das`, `und`, `nicht`, `mit`, `für`, `wird`, `eine`, `ist`, `auf`, `oder`. Every hit must be quoted German UI copy (inside quotes or backticks) or a German column of a table. The list and the judgment are recorded.
4. `git diff BASE -- biome.json` shows only the `includes` line of P2 (plus a comma, if JSON requires one). `bun run check` exits 0. `./node_modules/.bin/biome check --no-errors-on-unmatched docs/design` prints "Checked 0 files" and exits 0. Output recorded.
5. `docs/screens/README.md` exists with frontmatter and every element of P4. It contains no screen, and `docs/screens/` holds only this file.
6. `CLAUDE.md`: the section "Design references" is replaced by the section "Design" with (a) to (d) of P5, and nothing else changes. Check: `git diff -w BASE -- CLAUDE.md` with `-U0` shows added or removed lines only at or after the heading line `## Design references` (the last section of the file at `44cb59e`).
7. `docs/CONSTITUTION.md` carries (a) to (d) of P6 and nothing else. Every hunk of `git diff -w --word-diff BASE -- docs/CONSTITUTION.md` maps to them or to Biome table re-alignment, and the frontmatter is unchanged.
8. Only the files of "Files this task may change" changed outside `docs/specs/026-design-system-docs/`. Check: after `git add -A`, `git diff --cached --name-status BASE -- . ':!docs/specs/026-design-system-docs'` lists exactly these files:
   - `M CLAUDE.md`
   - `M biome.json`
   - `M docs/CONSTITUTION.md`
   - `M docs/README.md`
   - `M docs/code-conventions.md`
   - `A docs/design-system.md`
   - `A docs/design/bundle.css`
   - `A docs/design/tokens.css`
   - `A docs/design/tokens.json`
   - `A docs/screens/README.md`
9. No document outside `docs/specs/` asks an implementer to read a Claude artifact. Check: `git grep -n -i 'artifact' -- . ':!docs/specs'`, with every hit listed and judged. Allowed hits:
   - the first bullet of P5 (b) and the P5 (c) bullet in `CLAUDE.md`;
   - the K6 sentence and the K6 row in the constitution;
   - the "Changing the design" section of `docs/design-system.md`, and its mentions of the artifact version;
   - the export notes and the version field in `docs/screens/README.md`;
   - unrelated uses of the word, for example build artifacts or `docs/specs` paths.
10. Documentation, the final criterion (rule 12):
    - `docs/README.md` carries P7, and `docs/code-conventions.md` carries P9.
    - Every relative link in the changed and new Markdown files resolves. Shell loop; output recorded.
    - `bun run fix` leaves `git diff` unchanged.
    - Both new documents have `title`, `description`, 3 to 6 `tags` and 5 to 10 `keywords`.
    - Each new document is found by one tag and one keyword: `grep -l '^tags:.*design-system' docs/*.md docs/screens/*.md` and `grep -l '^keywords:.*design system' docs/*.md docs/screens/*.md` (respectively `screens` for the screens README) list it.
    - `docs/architecture.md`, `docs/tech-stack.md`, `docs/security.md` and `docs/ci.md` are read for statements that the change makes wrong, for example a sentence that sends readers to the artifacts. The record holds the hits of `git grep -n -i -E 'design|artifact' -- docs/architecture.md docs/tech-stack.md docs/security.md docs/ci.md` and a judgment for each.
11. After the push, the job `ci` of the head commit of the pull request is `success`. Use the GitHub MCP tools, which this session uses, or `gh pr checks <n>`. Observed by the verifier or by delivery and recorded in `## Outcome`. A red `audit` job is named in the delivery report and does not block.

## Baseline commands for this surface

**Captured at:** `2b77e52`, whose tree differs from `44cb59e` only in `docs/specs/026-design-system-docs/`

| Command                                 | Can this task break it?                           | Baseline result                          |
| --------------------------------------- | ------------------------------------------------- | ---------------------------------------- |
| `bun run check`                         | yes: Biome formats Markdown, `biome.json` changes | exit 0, "Checked 61 files", no fixes     |
| `bunx lefthook run pre-push --force`    | no: no hook change; deferred to branch head       | exit 0                                   |
| `bun audit`                             | no: no dependency change; head gate               | exit 0, no vulnerabilities (48 packages) |
| `bun run typecheck`, `bun test` by hand | no                                                | known-red: TS18003, 0 test files         |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

The verifier writes both verdicts after independent reports exist and appends the log row. It then commits the changed files, this task file with the observation record, `log.md`, `review.md` and `pr.md`, and delivers (one-task lane).

- **Message:** `026-design-system-docs task 01: Put the design system into the repository`

## Observation record

Filled by the implementer: the sha256 values of every snapshot file used and the `cmp` output, the generating script for `tokens.css`, the scripted coverage checks, the Biome observation, and the greps.
