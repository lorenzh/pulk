# Task 01: Put the design system into the repository and add the screens per feature

**Origin:** minor-lane request (issue #26, https://github.com/lorenzh/pulk/issues/26)
**Path:** normal (minor lane, not fast). Six documents change; three design files and one Biome setting are added.

Lane triage: constitution section 5 forces the full lane for "public or shared contracts" and "cross-component impact". This change is kept on the minor lane, for these reasons:

- It adds no code, protocol, API, data or auth.
- The design files are copied unchanged from a source that already exists, so no contract changes. They become readable in the repository.
- No component of pulk exists yet that could be affected.
- The amendment K6 only moves where implementers read the design.

The Spec approver may demand the full lane; it would add a plan, an independent plan review and a separate branch review pass.

**Status:** done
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

Recorded by the implementer (Opus 5.5, native Agent tool) on 2026-11-28. `<snapshot>` is the read-only source folder named in "Current state"; `BASE` is `6138629` (`git merge-base HEAD origin/main` after `git fetch origin main`).

### Snapshot files used (P8)

`sha256sum`, run in `<snapshot>/project/`. `design-system.json`, `archived/` and `components/Cover/preview.html` were not used.

```text
ddec07f598632e89f6400a41bb2709d6fc1c583265678db775875f98068d9c8e  README.md
612e27f3e44331cf3fdda7def214949752aca88e796da35b2e183cc875949385  tokens.json
25bc16887e9e5e02cc591c7ce1c4e7f15fc4fbfc1fa08bcd073614fd88fe79c0  components/bundle.css
87ee38d61cdc31d6abe63018701138db8a770b59a0e0b5aaa1935b3ee4994f2a  components/AppShell/README.md
38dfd98c50d3cf2d97994a34c497fbcb6eb60bfbbddda8a75878df28e90c81c4  components/AppShell/preview.html
86e16c6f0fe3ca026f6cf22c754becc3a5d2e041535c21dffb94ad992be9baf6  components/ApprovalCard/README.md
50e8593209da319c3f4f8e5164961c0cd3f8ba0d402e316ce85128c644845ed4  components/ApprovalCard/preview.html
1a8c4cd01f80d1e5284fc4ebe63629ee34fe24acdba89d339a1fa1c487f3cb13  components/AuthCard/README.md
c630acd1c869c283fd47fc8a2d25f43eced2fe8b10fb7b9b293cf10c25c01d55  components/AuthCard/preview.html
2c8ac720710690a00b3ce02bc3212448655fb88ac18908e2cc0192fe81c8a5ce  components/Badge/README.md
0afc06c6aa7083f4e6ee4d7fa19ea3935e24f0ed1013b9b07b3c62174107d0a3  components/Badge/preview.html
ea2beb5e8b85f32662ae1f2a6acb4d7c6c0f4f018d41c9e43836f0e96d841f03  components/BotAvatar/README.md
9b8ad8979b3972994438337683545b6390a3fb95b12a5c1d5cc258e7b5775473  components/BotAvatar/preview.html
aa9d56d54a90d993b09606088202981718b342e01ac6f8be54141c70260a25a5  components/Button/README.md
f02d765df7bd448181d24791b75c6116cd722d3f5b5e8d34d0d96b457c402515  components/Button/preview.html
05d4d53100e9c03c0c86b88a3c29aca4b5c31709fb095e8516a10cf5e00ec0dc  components/Callout/README.md
7143c54e69d5c01dabf4624023e4254871dfdcbd135acd0c393a0923abdb1c1d  components/Callout/preview.html
ec29a329ae38f8eb3c185b19bab1132dace1632b673d6bc364a07cd173562a3b  components/Card/README.md
b755669f7454cbca8fc1459af80b08cc77bfc288cc366515090cdee6efdcfec0  components/Card/preview.html
90652ac00ef7b435fbf227f5ce995097b6d263046f21cb8a58e17d4ce69142a2  components/ChatMessage/README.md
b90a38af1d31f7c34cd23be496c8896d8dac7142aa60d2df677a6aa42e4cf3d7  components/ChatMessage/preview.html
1705d0964e482aaf89a1234f2a7580ad8b1ea9e24c41fdc6d7b75a97f4bafc27  components/Checkbox/README.md
ac733b5a0bff5815cab3e4a8d5346beb4ab3a6970e1e4d461956c779a2f2beca  components/Checkbox/preview.html
ab3d0f8d4bef57bc4214f803ba644c09486aed0cfb1d151a48eb4494da30bef8  components/CodeBlock/README.md
073dcb99bdc09820387b56a43f709cfaf8a97bb3801869dd3fe0a6edd057b293  components/CodeBlock/preview.html
92d30937017e9c87525b1d576d87ddcbb9eabb6958e7d0e49d5043d32109b5e0  components/CommandMenu/README.md
a340da7c0311bfb9a5f1886c26c8633dd95836c55be5321579eaeb4d7f397c2c  components/CommandMenu/preview.html
facba4304d29ee500b9d8cfa119814ff3bc524a1bea736d58b1fa35bda9f8259  components/Composer/README.md
256a007d38d0824178318ad2852d7cb6e346bb6b85c4b0a08b182dec9c7ea1aa  components/Composer/preview.html
c5512a101ccbc7baeba17dcae001b0f210a59a0240a2bb34d6fc925a17c5663c  components/DataTable/README.md
b3dad9f1a8d54fbdf0255379387aa655cb12e8be9035b7f8c34756f773ebd439  components/DataTable/preview.html
a6b7878da2d52d21877e3b45640fed53330be10f80f31a37535acc17903e8b11  components/Dialog/README.md
07593a022eafe0430658ceacc328a1cfe732777c0226a9dde919d9938134cfeb  components/Dialog/preview.html
c93fd5f209d584a09ec2638eb6f35fd6ee28c61dcc4d730097c9e263dbb6dc49  components/GridList/README.md
24681074439d0afb5fe801a8db6424aa793ac1e7a82f780ad3e96144af038e7a  components/GridList/preview.html
480df6632a6d3ae1ad925907bc0fff14d0318727d6721415707fab95b2b5f4f4  components/Icons/README.md
43d50897d0751dc20a932f2137f221a27261f7b847c86ecec79fc065c5c98802  components/Icons/preview.html
f4ef5b435868a7bc0e826b619459e39e7557be569d8c1ebc70834f608ebcb745  components/Input/README.md
8d973ba027fcf66bbf70092b7375127f7db14a9c08d629f3a4c0e28332d2aa80  components/Input/preview.html
014ddd1a4fbbbe8ef9ddcf521d52f8f90c27551ef7664fdaffcfce7276f4efcd  components/ItemList/README.md
47d65e155abb3732e069a7ce61537206df7d9d784bace3f473cc58159b27ce44  components/ItemList/preview.html
38c60a52e4cd80e13b50cd331de3f6170b5046d80f69f60b0ef66d4ae5793b34  components/Loader/README.md
f94f29e3af076a3a70f05fef3db371e5f7087a9e181a9945c77e0981bb250d98  components/Loader/preview.html
865999c4cac6620b90429d490a263d4d46bea93ec0082b63496aa7f00cbc5f9d  components/Logo/README.md
0e34045874dc0d788748d2cd5f0d412ac2ef41519b21dce6c13383effad1bda7  components/Logo/preview.html
aa38e750f23bcf81d5ce9d58d57aa45584130351c71783e596f1b5833c1a6a40  components/MemoryEntry/README.md
a8199a67b9b8a1959fd32811619be5b23b8481022dd97042bf847e80006ab853  components/MemoryEntry/preview.html
abc2c451920c9c01695c756e0eddcc6755c8b9e709eeae39d4ab0825b70e40cb  components/NeedCard/README.md
992603dc16ae52d3abc5ff9aa4bc7b4e5c12c01c6d8ad9cec90060d377cb38ca  components/NeedCard/preview.html
1dd03d168dae8bf579bd3cf89adc9d6395e3b0f927c63a1a07502e49e2ceb15a  components/OptionCard/README.md
a429d200aa9c6dd03517b6318041c8cd4d52b051c3b14d733e3b04e83a4609f5  components/OptionCard/preview.html
3060762a0ba8c08ce6bb52608e1808bf48d7fd71fca1052aaff5a7cf647c8020  components/Page/README.md
8b37a4d1c8efc53d3c12f55367ef8e125397aa6e4bc3e0e695cca666f2c8a2ed  components/Page/preview.html
da9c1e2b3bce1bee12eaabe16f071dbe07b07d79efa8d397a46ecef6197589a4  components/SegmentedControl/README.md
e8c6e3b4386db8a824154b003b685b485278d83e44f6659f2fb9e9918a17adcb  components/SegmentedControl/preview.html
b32e6a8d359282bb88290dae5d54bf2be6fb3725c4cb5b643044ecd89abe3d1c  components/Select/README.md
e2ffac0d756861e91f8120b5819b0aa644713d3af10f4d32179b4636b6463e72  components/Select/preview.html
9cf0f957cb42535e444c6f67b3e5c1b150fdda16a06554081babd63b5e70d59d  components/Settings/README.md
36940468935aefcc31c13e65d7ee1015b988aafae12062ea4a173dc915d5303e  components/Settings/preview.html
1be2b8f550a91263a04d31b80c27da5c7dfa1c4abe6282854f9c65e61359783c  components/SidebarItem/README.md
2c61d7717e6ca7c1365857960e2b8d2a3f25d36d44a065c51ab96551af6b2429  components/SidebarItem/preview.html
8de5691202f510f6eb1313dcc82dd0a7ca83051f0d33d71938b9e6a97f63ee50  components/Switch/README.md
d65fe94f747144e533e9dc1d7d8980cf3c30e43c6ed81ff81d5f1697b1cc2672  components/Switch/preview.html
37bf72aaec53a66710858e01e70331968be4c781f3fd7222c99c375172b5a922  components/Tabs/README.md
3429a8e5c531319d38ac58b07f87322db622b7c0150784f16754573aa621b711  components/Tabs/preview.html
f1bcfe5fc590066b6b4c69ff9820b7084b5e6e068ada8aa8b43e8121207e537c  components/Textarea/README.md
bab200d2155a86fe551fc835ab4435da730179dcd3f3252f60cb230504a52738  components/Textarea/preview.html
9632f5f59f640c0570b48f20eb77ffe6aafe5c888c764c3c8046a5d926d5412c  components/ToolCall/README.md
d0b89c51d875044812ad94a373ff8a04fce26f257c989285532bbde5f3302bbc  components/ToolCall/preview.html
```

### Criterion 1

```text
$ cmp <snapshot>/project/tokens.json docs/design/tokens.json   -> no output, exit 0
$ cmp <snapshot>/project/components/bundle.css docs/design/bundle.css   -> no output, exit 0
612e27f3e44331cf3fdda7def214949752aca88e796da35b2e183cc875949385  docs/design/tokens.json
25bc16887e9e5e02cc591c7ce1c4e7f15fc4fbfc1fa08bcd073614fd88fe79c0  docs/design/bundle.css
```

Both values equal those in "Current state". Both files were copied with `cp`.

### Criterion 2: generator of `tokens.css` (not committed)

Run as `python3 -I gen-tokens-css.py docs/design/tokens.json > docs/design/tokens.css`. Re-running it and piping into `cmp - docs/design/tokens.css` gives no output (identical). `sha256` of the result: `b9ecec2090fcc5e809a5618f41593eaaedc44443294971b63730e903b974348b`. The file has no trailing spaces. `--font-sans` is written raw as in `tokens.json` (`Geist, ui-sans-serif, system-ui, sans-serif`, without quotes around Geist, unlike the README block).

```python
#!/usr/bin/env python3
"""Generate tokens.css from tokens.json per proposal P1. Usage: gen-tokens-css.py <tokens.json>"""
import json
import sys

with open(sys.argv[1], encoding="utf-8") as f:
    d = json.load(f)

lines = ["/* pulk Design System — generated from tokens.json */", ""]
for opener, theme in ((':root, [data-theme="light"] {', "light"), ('[data-theme="dark"], .dark {', "dark")):
    lines.append(opener)
    for t in d["color"]["tokens"] + d["shadow"]["tokens"]:
        lines.append(f"  --{t['name']}: {t['value'][theme]};")
    lines.append("}")
    lines.append("")
lines.append(":root {")
for t in d["spacing"]["tokens"] + d["radius"]["tokens"]:
    lines.append(f"  --{t['name']}: {t['value']};")
lines.append(f"  --font-sans: {d['type']['families']['sans']};")
lines.append(f"  --font-mono: {d['type']['families']['mono']};")
lines.append("}")
sys.stdout.write("\n".join(lines) + "\n")
```

### Criterion 3: coverage script and output

`docs/design-system.md` was assembled from a hand-written English translation of the guides plus generated tables (colors, shadows, type styles, spacing, radius, icons, avatar accessories) taken from `tokens.json`, the Icons guide and the BotAvatar preview; the `css` block was copied by script from the snapshot README. The check script, run as `python3 -I check-c3.py docs/design-system.md docs/design/bundle.css docs/design/tokens.json <snapshot>/project/README.md <snapshot>/project/components/Icons/README.md`:

````python
#!/usr/bin/env python3
"""Criterion 3 checks. Usage: check-c3.py <design-system.md> <bundle.css> <tokens.json> <snapshot README.md> <snapshot Icons README.md>"""
import json, re, subprocess, sys
doc_p, css_p, tok_p, rd_p, ic_p = sys.argv[1:6]
doc = open(doc_p, encoding="utf-8").read()
lines = doc.split("\n")
comps = "AppShell ApprovalCard AuthCard Badge BotAvatar Button Callout Card ChatMessage Checkbox CodeBlock CommandMenu Composer DataTable Dialog GridList Icons Input ItemList Loader Logo MemoryEntry NeedCard OptionCard Page SegmentedControl Select Settings SidebarItem Switch Tabs Textarea ToolCall".split()
heads = [l[4:] for l in lines if l.startswith("### ")]
miss = [c for c in comps if c not in heads]
print("components:", len(comps), "missing headings:", miss)
sections = ["Use it", "Principles", "Color", "Bot states", "Typography", "Spacing, radius and sizes", "Language", "Signs", "Motion", "Components", "Changing the design"]
h2 = [l[3:] for l in lines if l.startswith("## ")]
print("sections in order:", h2 == sections, h2)
# classes
css = re.sub(r"/\*.*?\*/", "", open(css_p, encoding="utf-8").read(), flags=re.S)
sel = re.sub(r"\{[^{}]*\}", "\n", css)
classes = sorted(set(re.findall(r"\.(-?[A-Za-z_][A-Za-z0-9_-]*)", sel)))
cmiss = [c for c in classes if not re.search(r"(^|[^A-Za-z0-9_-])" + re.escape(c) + r"($|[^A-Za-z0-9_-])", doc, flags=re.M)]
print("class selectors:", len(classes), "misses:", cmiss)
# colors
d = json.load(open(tok_p, encoding="utf-8"))
bad = []
ci = lines.index("### Color tokens")
cj = next(k for k in range(ci + 1, len(lines)) if lines[k].startswith("#"))
ctab = lines[ci:cj]
for t in d["color"]["tokens"]:
    row = [l for l in ctab if l.startswith(f"| `{t['name']}` ")]
    if len(row) != 1 or f"`{t['value']['light']}`" not in row[0] or f"`{t['value']['dark']}`" not in row[0]:
        bad.append(t["name"])
print("color tokens:", len(d["color"]["tokens"]), "bad rows:", bad)
# states
rd = open(rd_p, encoding="utf-8").read()
src_states = re.findall(r"^\| `(\w+)` \| ([^|]+) \| ([^|]+) \| [^|]+ \|$", rd, flags=re.M)
i = lines.index("## Bot states")
j = next(k for k in range(i + 1, len(lines)) if lines[k].startswith("## "))
st_rows = [l for l in lines[i:j] if re.match(r"^\| `\w+`", l)]
ok = len(st_rows) == 8 and all(any(r.startswith(f"| `{s}`") and f"| {en.strip()} " in r.replace("  ", " ") or (r.startswith(f"| `{s}`") and en.strip() in r and de.strip() in r) for r in st_rows) for s, en, de in src_states)
print("state rows:", len(st_rows), "source rows:", len(src_states), "all words match:", ok)
# icons
ic = open(ic_p, encoding="utf-8").read()
paths = dict(re.findall(r"^([a-z-]+): (<.*)$", ic, flags=re.M))
imiss = [n for n, p in paths.items() if not any(l.startswith(f"| `{n}` ") and f"`{p}`" in l for l in lines)]
print("icons:", len(paths), "missing with path:", imiss)
# globals block
def block(text):
    m = re.findall(r"^```css\n.*?^```$", text, flags=re.S | re.M)
    return m
a, b = block(rd), block(doc)
print("css blocks: source", len(a), "doc", len(b), "equal:", len(a) == 1 and len(b) == 1 and a[0] == b[0])
# German words
words = ["der", "die", "das", "und", "nicht", "mit", "für", "wird", "eine", "ist", "auf", "oder"]
pat = re.compile(r"(?<![\wäöüß])(" + "|".join(words) + r")(?![\wäöüß])", re.I)
for n, l in enumerate(lines, 1):
    if pat.search(l):
        print(f"german-scan {n}: {l.strip()[:200]}")
````

Output (lines cut at 220 characters):

```text
components: 33 missing headings: []
sections in order: True ['Use it', 'Principles', 'Color', 'Bot states', 'Typography', 'Spacing, radius and sizes', 'Language', 'Signs', 'Motion', 'Components', 'Changing the design']
class selectors: 243 misses: []
color tokens: 64 bad rows: []
state rows: 8 source rows: 8 all words match: True
icons: 28 missing with path: []
css blocks: source 1 doc 1 equal: True
german-scan 355: | `state-waiting`              | `oklch(0.6 0.16 45)`     | `oklch(0.78 0.15 50)`    | Mark for waiting, "needs approval" / "wartet auf Freigabe" (shape: diamond), pulsing avatar frame. Lightest state
german-scan 392: | `waiting`    | needs approval · has a question | wartet auf Freigabe · hat eine Frage | diamond                                                |
german-scan 452: - Errors name the cause and the next step: "Codex is not signed in on build-box. Sign in there once." / "Codex ist auf build-box nicht angemeldet. Melde dich dort einmal an."
german-scan 685: - Fixed words (English · German): "ready" · "bereit", "thinking" · "denkt nach", "working" · "arbeitet", "needs approval" · "wartet auf Freigabe", "has a question" · "hat eine Frage", "blocked" · "blo
german-scan 730: | `waiting`  | needs approval · has a question | wartet auf Freigabe · hat eine Frage | diamond                                 |
german-scan 1212: - A new entry of a bot is in "needs approval" ("wartet auf Freigabe") and shows "Approve" / "Discard" ("Freigeben" / "Verwerfen"); only after that do all bots read it.
```

The class match uses `(^|[^A-Za-z0-9_-])<class>($|[^A-Za-z0-9_-])`, as the criterion prescribes; 243 class selectors, no miss. German-word scan, judgment per hit:

- line of `state-waiting` in the color table: "wartet auf Freigabe" is quoted German UI copy;
- the `waiting` rows of the two state tables: German column;
- the Language error example: quoted German UI copy;
- the Badge list of fixed words: every German word is quoted;
- the MemoryEntry bullet: "wartet auf Freigabe", "Freigeben", "Verwerfen" are quoted German UI copy.

No German prose is left.

### Criterion 4: Biome

```text
$ git diff BASE -- biome.json
-		"ignoreUnknown": false
+		"ignoreUnknown": false,
+		"includes": ["**", "!docs/design"]
$ bun run check
Checked 67 files in 35ms. No fixes applied.   (exit 0)
$ ./node_modules/.bin/biome check --no-errors-on-unmatched docs/design
Checked 0 files in 22ms. No fixes applied.   (exit 0)
```

### Criterion 8

```text
$ git add -A && git diff --cached --name-status BASE -- . ':!docs/specs/026-design-system-docs'
M	CLAUDE.md
M	biome.json
M	docs/CONSTITUTION.md
M	docs/README.md
M	docs/code-conventions.md
A	docs/design-system.md
A	docs/design/bundle.css
A	docs/design/tokens.css
A	docs/design/tokens.json
A	docs/screens/README.md
```

The index was reset afterwards (`git reset`); nothing is committed.

### Criterion 9

`git grep --untracked -n -i 'artifact' -- . ':!docs/specs'` (`--untracked` so that the new files are included; lines cut at 160 characters):

```text
CLAUDE.md:47:- Artifacts live in `docs/specs/<NNN>-<slug>/`. The branch has the same name.
CLAUDE.md:62:- Whoever creates the GitHub issue for a feature exports that feature's screens from the Screens artifact to `docs/screens/`. This happens in a cha
CLAUDE.md:67:Design work happens in three Claude artifacts. Only the session that changes the design, or exports screens or design files, reads them with the Ar
CLAUDE.md:69:- pulk Design System: https://claude.ai/artifact/QHmsH3Q5BhkuyGP6uUCcv5
CLAUDE.md:70:- pulk Web UI – Screens: https://claude.ai/artifact/NKRLvdFYxW9ZRFiPCAY589
CLAUDE.md:71:- pulk Web UI – Klick-Dummy: https://claude.ai/artifact/Jt5e1nM7xQ2uWxv916XA6x
docs/CONSTITUTION.md:26:| SDD artifacts    | `docs/specs/<NNN>-<slug>/`, where `<NNN>` is the GitHub issue number, zero-padded to at least three digits and neve
docs/CONSTITUTION.md:36:| `docs/CONSTITUTION.md`                                        | SDD process: artifacts, gates, delivery, execution.                   
docs/CONSTITUTION.md:45:**External references:** the three design artifacts listed in `CLAUDE.md` (Design System, Screens, Klick-Dummy) are where design work ha
docs/CONSTITUTION.md:52:| 2   | SDD artifacts use English. The `In one minute` summary and the conversation use the user's language.                            
docs/CONSTITUTION.md:58:| 8   | Every change requires a GitHub issue in `lorenzh/pulk`. If none exists, Specify creates one before any artifact is written. The 
docs/CONSTITUTION.md:70:| 20  | No secret enters the repository, a log, or an SDD artifact. A spec that touches a trust boundary of `docs/security.md` names the
docs/CONSTITUTION.md:134:| Required human gate pending  | Reviewable artifacts, cold review result, pending-gate `pr.md`, log; push and verify draft            
docs/CONSTITUTION.md:241:| 2026-11-28 | K6: section 2 and rule 6, design sources                          | The design system and the screens of a feature are r
docs/ci.md:26:default read-only one, no dependency cache and no artifact. The Bun binary cache that
docs/design-system.md:1533:The design is changed in the Design System artifact ("pulk Design System") first, and then copied into the repository again:
docs/design-system.md:1535:1. Change the artifact and note its new version.
docs/design-system.md:1536:2. Copy `tokens.json` and `components/bundle.css` of the artifact byte for byte to `docs/design/`, and generate `docs/design/tokens.c
docs/design-system.md:1537:3. Update this document from the artifact's guides.
docs/design-system.md:1538:4. Name the artifact version in the commit message.
docs/design-system.md:1540:This document follows artifact version `1795899304-43e7` (version 28). Biome does not check `docs/design/`, so that the copies stay c
docs/screens/README.md:13:This folder holds the screens of pulk features, exported from the Screens artifact ("pulk Web UI – Screens"). Screens are added per 
docs/screens/README.md:43:- **Artifact version:** the version of the Screens artifact the state was exported from, in the form the artifact shows it (for exampl
docs/screens/README.md:57:- **Artifact version:** `<version>`
docs/screens/README.md:77:The artifact is changed first. Then the state section is exported again, with the new artifact version and the issue of the change. A 
```

Judgment:

- `CLAUDE.md:47`: SDD artifacts in `docs/specs`, unrelated.
- `CLAUDE.md:62`: the first bullet of P5 (b), allowed.
- `CLAUDE.md:67` and `:69` to `:71`: the P5 (c) paragraph and its three links, allowed.
- `docs/CONSTITUTION.md:26, 36, 52, 58, 70, 134`: SDD artifacts, unrelated.
- `docs/CONSTITUTION.md:45`: the K6 sentence; `:241`: the K6 row; allowed.
- `docs/ci.md:26`: GitHub Actions artifacts, unrelated.
- `docs/design-system.md:1533` to `:1540`: the section "Changing the design" and its artifact version, allowed.
- `docs/screens/README.md:13, 43, 57, 77`: the export notes and the version field, allowed. Line 13 says that an implementer does not read the artifact.

No document asks an implementer to read a Claude artifact.

### Criterion 10

- P7 and P9: `docs/README.md` lists `design-system.md` and `screens/README.md` after `security.md`; `docs/code-conventions.md` section UI has the P9 sentence. The frontmatter of `docs/README.md` is unchanged; its description ("one line for every document under docs") stays true.
- Links: a shell loop over `CLAUDE.md`, `docs/README.md`, `docs/code-conventions.md`, `docs/CONSTITUTION.md`, `docs/design-system.md` and `docs/screens/README.md` extracts every relative `](…)` target outside fenced blocks and tests it with `[ -e "$dir/$target" ]`: 39 links, all `ok`, no `MISS`. The in-page anchors of `docs/design-system.md` are `#avatars`, `#icons` and `#logo`; the first `### Icons` and `### Logo` headings are those under Signs, which the links mean.
- `bun run fix`, run twice: the second run reports "No fixes applied", and `git diff --cached` before and after it is byte-identical.
- Frontmatter: both new documents have `title`, `description`, 4 and 3 `tags`, 10 and 8 `keywords`.
- Findability: `grep -l '^tags:.*design-system' docs/*.md docs/screens/*.md` lists `docs/design-system.md` and `docs/screens/README.md`; `grep -l '^keywords:.*design system'` lists `docs/design-system.md`; `grep -l '^keywords:.*screens'` lists `docs/screens/README.md`.
- `git grep -n -i -E 'design|artifact' -- docs/architecture.md docs/tech-stack.md docs/security.md docs/ci.md`:
  - `docs/ci.md:26` "no dependency cache and no artifact": GitHub Actions artifacts, unrelated, still true.
  - `docs/tech-stack.md:68` "Tailwind v4, shadcn/ui theme, `hx-` components, Geist and Geist Mono … after the design system": still true; the design system is now `docs/design-system.md`.
  - No other hit. Nothing in these documents sends readers to the artifacts.

### Observations for the verifier

- The sources disagree in two places, and both are copied as they are: the chat line height is 14/22 in the README and in `bundle.css`, but the `body` style of `tokens.json` says 24px; the README gives 22px between chat messages, while the `space-8` usage note says 32px between messages. `state-idle` names the shape "cursor bar" in `tokens.json`, while the README and the BotAvatar guide say "large grey dot". No value was changed.
- `bundle.css` keeps an older frame (`hx-app`, `hx-main`, `hx-topbar*`, `hx-scroll`, `hx-column`, `hx-thread`, `hx-page-title`, `hx-page-desc`, `hx-panel*`, `hx-file*`) that no guide or preview uses. The document names these classes under AppShell from their CSS, so that every selector is covered.
- German UI copy of the previews (Card, DataTable, Dialog, MemoryEntry, Tabs, Select, Textarea, ToolCall) is given in English in the examples; class names and structure are unchanged. Long inline SVGs in examples are replaced by comments; the full logo and avatar figure are under Signs.

## Verify log

Attempt 1, 2026-11-28. Checked head `f99facf658c16f6ab955ebc0038d02343ea8bcf5` plus the uncommitted implementation; blobs `CLAUDE.md` `d2b86838f6e1`, `biome.json` `560a57d7c5d9`, `docs/CONSTITUTION.md` `85b7b46d868e`, `docs/README.md` `82581c1d2cb1`, `docs/code-conventions.md` `187ff001a0b1`, `docs/design-system.md` `e8dcdd86330d`, `docs/design/bundle.css` `2c99daadb782`, `docs/design/tokens.css` `7282d1989176`, `docs/design/tokens.json` `756341421cab`, `docs/screens/README.md` `d447b642dbc0`. `BASE` is `613862926e1430ec0d816dabaff5a74a77c4d873` after `git fetch origin main`. All checks were run by the verifier with its own scripts (Bun, kept outside the repository); the Observation record was not used as evidence.

| #   | Met | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --- | --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | yes | `cmp <snapshot>/project/tokens.json docs/design/tokens.json` and `cmp <snapshot>/project/components/bundle.css docs/design/bundle.css`: exit 0, no output. `sha256sum`: `612e27f3…949385` and `25bc1688…fe79c0`, equal to "Current state". `sha256sum -c` over the 69 values of the Observation record, run in `<snapshot>/project/`: every line `OK`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2   | yes | Own generator (JavaScript, written from the P1 text, below) on `docs/design/tokens.json`, then `cmp` with `docs/design/tokens.css`: exit 0. Counts: 64 color and 2 shadow tokens exactly once in block 1 and in block 2 and never in block 3; 9 spacing and 5 radius tokens (first `--radius: 0.5rem`), `--font-sans` and `--font-mono` exactly once in block 3 and never in block 1; mismatch list `[]`. `grep -c ' $'` → 0. `--font-mono` line reads `"Geist Mono", ui-monospace, …` (escapes decoded).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 3   | yes | Own script: frontmatter `title` "Design system", 4 tags `[design-system, ui, code-conventions, accessibility]`, 10 keywords incl. `design system`, `tokens`, `bot states`, `components`; `Status: target state` after the title; the 11 `##` sections in P3 order. 33 `###` headings under Components, missing `[]`, extra `[]`. Class selectors parsed from `bundle.css` (comments stripped, at-rule preludes skipped): 243; token match `(^\|[^A-Za-z0-9_-])<class>($\|[^A-Za-z0-9_-])` over the document: misses `[]`; `pg`, `pg-eyes`, `t-prompt`, `t-muted`, `t-ok`, `t-err`, `num` are among the 243. Color table: each of the 64 tokens has a row starting with its name that holds its light and its dark value: failures `[]`. Bot-state table: 8 rows; English and German words equal the 8 rows of the snapshot README (`idle` ready/bereit … `loading` loading/lädt). Icons: 28 `name: <svg…>` lines of the Icons guide, each with a table row holding name and identical path data: missing `[]`. Fenced `css` block: one in the snapshot README, one in the document, extracted and `cmp` → exit 0 (226 lines). German-word scan (Unicode-aware word boundaries): 6 hits, lines 355, 392, 452, 685, 730, 1212; each is quoted German UI copy or the German column of a state table; no German prose. Extra checks: spacing, radius and shadow tables and the 8 text styles of `tokens.json` (family, size, line height, weight, letter spacing) match. Translation compared against the German guides for Button, Badge, Switch, ApprovalCard and BotAvatar (plus the README sections Grundsätze, Farbe, Typografie, Abstände, Sprache, Zeichen, Bewegung, Einbinden): every value, size, color, class name and state word kept; `--x` modifiers are written out as full `hx-…--x` names; additions (`hx-code-inline` in the result line, `hx-avatar-stack` with `role="img"`, the example copy) come from the components' `preview.html` or from other guides of the snapshot; no invented rule found. |
| 4   | yes | `git diff BASE -- biome.json`: only `"ignoreUnknown": false` gains a comma and `"includes": ["**", "!docs/design"]` is added. `bun run check` → exit 0, "Checked 67 files … No fixes applied". `./node_modules/.bin/biome check --no-errors-on-unmatched docs/design` → "Checked 0 files in 28ms. No fixes applied.", exit 0.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 5   | yes | `docs/screens/README.md` has frontmatter (`tags` `[design-system, ui, process]`, 8 keywords incl. `screens`, `feature`), the seven areas plus "a new area named in the issue", several features per area file, the file layout (frontmatter, purpose and entry points, one section per state, devices), per state the artifact version, issue, what shows, transitions, copy EN/DE and `html` markup with `hx-` classes and filled template values, no dark theme export, the per-feature rule with a link to `CLAUDE.md`, "an implementer builds against the screen files and `design-system.md`", and the re-export rule. `ls docs/screens` → only `README.md`; "No screen file exists yet."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 6   | yes | `git diff -w -U0 BASE -- CLAUDE.md`: hunks at `-56`, `-58`, `-60,3`, `-66,3`, `-70`; `git show BASE:CLAUDE.md` has `## Design references` at line 56, so every change is at or after it. The new section "Design" holds (a) the design system and `docs/design/`, (b) the four screen bullets of P5 verbatim, (c) the artifacts as the place of design work with the three links, (d) the six rules of P5 (d).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 7   | yes | `git diff -w --word-diff BASE -- docs/CONSTITUTION.md`: hunk 1 is Biome re-alignment of the sources table's separator; hunk 2 adds the P6 (a) row below `docs/security.md` and turns the external-references sentence into the P6 (b) text; hunk 3 is rule 6 with the P6 (c) text and Source cell; hunk 4 adds the K6 row of P6 (d) after the K5 row. Frontmatter lines unchanged (no hunk before line 31).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 8   | yes | `git add -A; git diff --cached --name-status BASE -- . ':!docs/specs/026-design-system-docs'` lists exactly the 10 paths of the criterion (5 `M`, 5 `A`); index reset afterwards.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 9   | yes | `git grep --untracked -n -i 'artifact' -- . ':!docs/specs'`: 26 hits. Allowed: `CLAUDE.md:62` (P5 (b) first bullet), `:67`, `:69`–`:71` (P5 (c) and its links), `docs/CONSTITUTION.md:45` (K6 sentence), `:241` (K6 row), `docs/design-system.md:1533`–`:1540` (Changing the design, artifact version), `docs/screens/README.md:13, 43, 57, 77` (export notes, version field; line 13 says an implementer does not read the artifact). Unrelated: `CLAUDE.md:47`, `docs/CONSTITUTION.md:26, 36, 52, 58, 70, 134` (SDD artifacts), `docs/ci.md:26` (GitHub Actions artifacts). None asks an implementer to read a Claude artifact.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 10  | yes | `docs/README.md` lists `design-system.md` and `screens/README.md` after `security.md` (P7; frontmatter unchanged, its description stays true); `docs/code-conventions.md` UI sentence is the P9 text verbatim. Own link loop over the six changed or new Markdown files (fenced blocks skipped, anchors checked against heading slugs): 42 relative links, 0 misses. `bun run fix` → "No fixes applied"; `git diff` byte-equal before and after, both new files unchanged (`md5sum -c` OK). Frontmatter: `docs/design-system.md` 4 tags, 10 keywords; `docs/screens/README.md` 3 tags, 8 keywords; both with `title` and `description`. Findability: `grep -l '^tags:.*design-system'` → both files; `grep -l '^keywords:.*design system'` → `docs/design-system.md`; `grep -l '^keywords:.*screens'` → `docs/screens/README.md`. `git grep -n -i -E 'design\|artifact' -- docs/architecture.md docs/tech-stack.md docs/security.md docs/ci.md`: `docs/ci.md:26` (GitHub Actions artifact, unrelated, true) and `docs/tech-stack.md:68` ("after the design system", still true); nothing sends readers to the artifacts.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 11  | met | `ci` success (run 46194350656) and `audit` success (run 46194350652) on `732af44`, observed by delivery.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

Generator used for criterion 2 (run as `bun gen.mjs docs/design/tokens.json`; the count check writes to stderr):

```js
import { readFileSync } from "node:fs";
const d = JSON.parse(readFileSync(process.argv[2], "utf8"));
let out = "/* pulk Design System — generated from tokens.json */\n\n";
const themed = (opener, key) => {
	out += opener + "\n";
	for (const t of d.color.tokens) out += `  --${t.name}: ${t.value[key]};\n`;
	for (const t of d.shadow.tokens) out += `  --${t.name}: ${t.value[key]};\n`;
	out += "}\n";
};
themed(':root, [data-theme="light"] {', "light");
out += "\n";
themed('[data-theme="dark"], .dark {', "dark");
out += "\n:root {\n";
for (const t of d.spacing.tokens) out += `  --${t.name}: ${t.value};\n`;
for (const t of d.radius.tokens) out += `  --${t.name}: ${t.value};\n`;
out += `  --font-sans: ${d.type.families.sans};\n  --font-mono: ${d.type.families.mono};\n}\n`;
process.stdout.write(out);
```

Class coverage for criterion 3 (core of the script):

```js
let css = readFileSync(cssP, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const sels = [];
let buf = "";
for (const ch of css) {
	if (ch === "{") {
		sels.push(buf);
		buf = "";
	} else if (ch === "}") buf = "";
	else buf += ch;
}
const classes = new Set();
for (const s of sels) {
	if (/^\s*@/.test(s)) continue;
	for (const m of s.matchAll(/\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g))
		classes.add(m[1]);
}
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const miss = [...classes].filter(
	(c) =>
		!new RegExp("(^|[^A-Za-z0-9_-])" + esc(c) + "($|[^A-Za-z0-9_-])", "m").test(
			doc,
		),
);
// output: classes 243 misses []
```

Proposals carried out as written: P1 (three files only, (a)–(c)), P2 (one `includes` line), P3 (frontmatter, status line, 11 sections, content rules), P4, P5 (a)–(d), P6 (a)–(d) with the K6 row after the K5 row, P7, P8 (69 sha256 values in the Observation record; snapshot not committed; no snapshot path in any file: grep for `/tmp/`, `/home/`, `/root/`, `scratchpad`, `ds-source` over the repository changes and the change folder → no hit), P9.

Head gates: `bun run check` exit 0 (67 files); `bunx lefthook run pre-push --force` exit 0 ("typecheck (skip) by condition", test passes with no tests); `bun audit` exit 0, "No vulnerabilities found (checked 48 packages)". Known-red by hand: `bun run typecheck`, `bun test` (baseline).

**Verifier:** requested `opus` (native Agent tool, Anthropic, inherited effort); effective Opus 5.5 (`claude-opus-5-5`), self-reported
**Verdict:** met (criteria 1–10; 11 pending at delivery)

## Task review

| #   | Question                               | Answer | Evidence                                                                                                                                                                                                                                                                                                                                                                      |
| --- | -------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Rules in force obeyed?                 | yes    | §3.1 and §3.2 English documents; §3.3 only Bun used; §3.5 `bun run check` exit 0 and `bun run fix` leaves the diff unchanged; §3.7 no hook skipped; §3.18 frontmatter on both new documents; contract rule: no value, class name or state word changed (criterion 3 scripts and five-guide comparison), no machine path or email address outside `docs/specs/` (grep: no hit) |
| 2   | Stayed inside the surface?             | yes    | criterion 8: exactly the ten allowed paths outside the change folder; `docs/design/` holds three files                                                                                                                                                                                                                                                                        |
| 3   | Work finished?                         | yes    | criteria 1–10 met; 11 is observed after the push by contract                                                                                                                                                                                                                                                                                                                  |
| 4   | Diff legible without author reasoning? | yes    | each hunk maps to one of P1–P9; `docs/design-system.md` follows the section order of P3 and the source guides one by one                                                                                                                                                                                                                                                      |

**Verdict:** clean

| Note                                                                                                                                 | Mark    | Why                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------ |
| `docs/design-system.md` "Changing the design" says to generate `tokens.css` again but does not say where its format is defined       | can-fix | P1 keeps the format and generator in this task record by contract; see review.md finding 1 |
| The example state section in `docs/screens/README.md` omits the labels **Copy:** and **Markup:** that its own format list prescribes | can-fix | see review.md finding 2                                                                    |

## Outcome

Branch review cycle 1, full report in [review.md](review.md).

**Verdict:** clean (review verdict `approve with suggestions`: 0 needs fix, 0 should fix, 2 can fix)
**Cycle count:** 1 of 3
**Checked state:** head `f99facf658c16f6ab955ebc0038d02343ea8bcf5` plus the uncommitted implementation (blobs in the Verify log); committed afterwards as the task commit
**Passes:** criteria 1–10 met in attempt 1 of 3
**Head gates:** `bun run check` exit 0; `bunx lefthook run pre-push --force` exit 0; `bun audit` exit 0 (48 packages, no vulnerabilities)
**Criterion 11:** met. On head `732af44`, job `ci` success (run 46194350656) and job `audit` success (run 46194350652), read with the GitHub MCP tool `pull_request_read` (`get_check_runs`) on pull request #27
**Delivery disposition:** ready (main session; pull request #27 marked ready after the green `ci`)
