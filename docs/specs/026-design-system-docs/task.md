# Task 01: Put the design system into the repository and add the screens per feature

**Origin:** minor-lane request (issue #26, https://github.com/lorenzh/pulk/issues/26)
**Path:** normal (minor lane, not fast). Five documents change and three design files and one Biome setting are added. Lane triage: no code, no protocol, no API, no data, no auth. The change moves the reference for UI work from three external artifacts into `docs/` and amends the constitution (K5). The Spec approver may demand the full lane; it would add a plan, an independent plan review and a separate branch review pass.
**Status:** spec pending approval
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by changes 004, 006, 007, 017 and 019 (`44cb59e`)
**Complexity:** medium. It spans several files and introduces a pattern: design files under `docs/design/` and screens per feature under `docs/screens/`. The main session rates it, because the minor lane has no plan.
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row of the role table, medium)
**Routes:** cold spec challenge: native Agent tool / Anthropic / Fable 5.2 (`fable`, the deep tier of the medium rating) / inherited effort. Implement and one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. Main session (author, preparation): Opus 5.5.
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
  - Rule 6 of the constitution names the design rules (shadcn variable names, `hx-` prefix, seven bot states, Geist and Geist Mono) with the source "established: `CLAUDE.md`".
- An implementing agent often has no access to the artifacts.
- On 2026-11-28 the Design System artifact was brought up to the state of the Screens artifact; issue #26 describes the change.
  - The current version of the artifact is `1795899304-43e7`, version 28. Its `project/` files were read on 2026-11-28 into the source snapshot named below.
  - Content of that version: primary blue for focus, switches and selection; the penguin logo and avatars; 27 stroke icons; and the components AppShell, CommandMenu, Page, OptionCard, Checkbox, Callout, GridList, NeedCard, Settings, AuthCard, SegmentedControl, Loader, Logo and Icons, next to the earlier ones. 33 components in total, plus the Cover preview.
- Not all screens are final. The Screens artifact has 339 artboards on 8 pages: sign-up and login, app shell, chat, bots, machines, needs you, settings, dark theme.
- `CLAUDE.md` says in "Design references" that the design system's copy is German. The Screens artifact is English with a German switch. The updated design system documents the state words in both languages.
- There is no `AGENTS.md`; `CLAUDE.md` is the repository's agent file.
- Biome (`biome.json`) checks every file it covers, including CSS and JSON. A Biome run over the copied `bundle.css` (experiment on 2026-11-28) gives 17 `noDescendingSpecificity` warnings and reformats the file. With `"files": {"includes": ["**", "!docs/design"]}` Biome 2.6.9 skips the folder; an explicit path run reports "Checked 0 files".
- `docs/README.md` lists every document under `docs/`; it does not list a design document.

**Source snapshot** (read-only input, not part of the repository): `<snapshot>/project/` (a folder outside the worktree; the main session gives each worker its path, and no file in the repository names it). It holds the artifact files of version `1795899304-43e7`:

- `README.md`
- `tokens.json` (sha256 `612e27f3e44331cf3fdda7def214949752aca88e796da35b2e183cc875949385`)
- `components/bundle.css` (sha256 `25bc16887e9e5e02cc591c7ce1c4e7f15fc4fbfc1fa08bcd073614fd88fe79c0`)
- `components/<Comp>/README.md` and `components/<Comp>/preview.html` for the 33 components.

The guides are German.

## In one minute

- Wer pulk umsetzt, hat oft keinen Zugriff auf die Claude-Artifacts. Darum kommt das Design ins Repo, und kein Dokument verweist Umsetzer mehr auf die Artifacts.
- Neu im Repo:
  - `docs/design-system.md` (Englisch): Regeln, Tokens je Theme, die Zustände mit Wörtern auf Englisch und Deutsch, Typografie, Maße, Sprache, Logo, Avatare, Icons, Bewegung und alle 33 Komponenten mit Markup-Beispiel.
  - `docs/design/` mit den Dateien aus dem Design System, Version 28: `tokens.json` und `bundle.css` Byte für Byte kopiert, dazu `tokens.css`, aus `tokens.json` erzeugt.
  - `docs/screens/README.md`: wie die Screens eines Features im Repo aussehen (eine Datei pro Bereich mit Zuständen, Übergängen, Texten auf Englisch und Deutsch und dem Markup je Zustand). Screens selbst kommen in dieser Änderung noch nicht dazu.
- Biome prüft `docs/design/` nicht mehr, damit die Kopien unverändert bleiben und sich gegen das Artifact vergleichen lassen. Markdown prüft Biome weiter.
- `CLAUDE.md` bekommt die neue Regel, wie von dir gewünscht, und keine `AGENTS.md`:
  - Wer das Issue eines Features anlegt, macht dessen Screens im Screens-Artifact fertig und legt sie nach `docs/screens/` ab, bevor jemand umsetzt.
  - Das Issue verlinkt die Datei und trägt nur die Abnahmekriterien.
  - Ohne Screens im Repo ist ein Feature nicht bereit zur Umsetzung.
- Constitution (Ergänzung K5): Abschnitt 2 nennt `docs/design-system.md`, `docs/design/` und `docs/screens/` als Quelle für das UI-Design. Die Artifacts sind nur noch der Ort der Design-Arbeit. Regel 6 verweist auf `docs/design-system.md`. Abschnitt 8 bekommt eine Zeile.
- Branch: Die Laufzeitumgebung schreibt den Branch `ccr-9773bbea-czu6mt` vor, nicht `026-design-system-docs`. Der Ordner heißt trotzdem `docs/specs/026-design-system-docs`; die Abweichung steht unter „Execution decisions“.
- Unverändert: Code, Workflows, die Artifacts selbst, `docs/architecture.md` (die sieben Bot-Zustände bleiben; `loading` ist nur eine Anzeige, kein Zustand).
- Bitte prüfen:
  - der Ablauf für Screens pro Feature (P5);
  - der K5-Text (P6);
  - dass Biome `docs/design/` auslässt (P2);
  - der Status „target state“ für `docs/design-system.md` (P3).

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

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | `docs/design/` holds three files.<br>(a) `tokens.json`: a byte-for-byte copy of the source snapshot's `tokens.json`.<br>(b) `bundle.css`: a byte-for-byte copy of the source snapshot's `components/bundle.css`.<br>(c) `tokens.css`, generated from `tokens.json`, in this layout:<br>• line 1 is `/* pulk Design System — generated from tokens.json */`;<br>• a block `:root, [data-theme="light"] { … }` with every color token (`--<name>: <light value>;`) and both shadow tokens (light values);<br>• a block `[data-theme="dark"], .dark { … }` with every color token and both shadows (dark values);<br>• a block `:root { … }` with every spacing and radius token, `--font-sans` and `--font-mono` (the two `type.families` values).<br>Every declaration comes from `tokens.json` in its order; nothing else.<br>The generating command is recorded in the task record, not committed. No other file goes into `docs/design/`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| P2  | `biome.json` gains `"includes": ["**", "!docs/design"]` in `files`, so Biome neither formats nor lints the copies, and they stay comparable with the artifact. Nothing else in `biome.json` changes. Markdown and every other path stay covered.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| P3  | `docs/design-system.md`, in English.<br>**Frontmatter:** `title` "Design system"; `description` one sentence; `tags` from `[design, ui, frontend, accessibility, conventions]` (3 to 6); `keywords` 5 to 10, including `design system`, `tokens`, `bot states` and `components`.<br>**After the title:** the line `Status: target state`.<br>**Sections:**<br>1. "Use it": where the files are, load order (`tokens.css`, the two Google Fonts, `bundle.css`), `data-theme`, `data-device`, behaviour is provided by the page, the Tailwind v4 / shadcn block for `app/globals.css` generated from `tokens.json` as in the artifact README.<br>2. "Principles".<br>3. "Color": the rules, the extension naming table, one table of all color tokens with name, light value, dark value and an English usage note.<br>4. "Bot states": a table with `data-state`, the English word, the German word and the mark, including `loading` marked as a display state, not a bot state.<br>5. "Typography", 6. "Spacing, radius and sizes", 7. "Language", 8. "Signs": logo, avatars with the 16 presets and 8 colors, team tiles, icons with the table of 27 icons and their path data.<br>9. "Motion".<br>10. "Components": one subsection per component of the source snapshot (33, without Cover), each with a one-sentence purpose, the classes and structure, what the page provides, do and don't, and one HTML example taken from its `preview.html` or guide.<br>11. "Changing the design": the design is changed in the Design System artifact first, then copied again; the commit names the artifact version.<br>**Content rules:** the content follows the source snapshot. The German guides are translated, not rewritten; values, class names and state words are kept exactly. UI copy is quoted in English, with the German form where the source gives one. |
| P4  | `docs/screens/README.md`, in English, with frontmatter (tags and keywords as rule 18 demands), describes the format of a screen file `docs/screens/<area>.md`. An area is one of `auth`, `shell`, `chat`, `bots`, `machines`, `needs`, `settings`, or a new one named in its issue. A screen file has:<br>• frontmatter;<br>• the artifact version it was exported from;<br>• purpose and entry points;<br>• one section per state, with what shows, the transitions (what a click leads to), the copy in English and German, and the markup of the state's main region in a fenced `html` block using `hx-` classes, with template values filled in;<br>• the devices where the layout differs.<br>Dark theme copies are not exported, because the theme switch covers them. The README also says:<br>• screens are added per feature, as `CLAUDE.md` describes;<br>• an implementer builds against them and `docs/design-system.md`;<br>• when a screen changes, the artifact is changed first, then the file is exported again.<br>No screen file is added by this change.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| P5  | `CLAUDE.md`: the section "Design references" is replaced by a section "Design" with this content.<br>(a) The design system is `docs/design-system.md` with its files in `docs/design/`; build UI against them.<br>(b) Screens are in `docs/screens/<area>.md` in the format of `docs/screens/README.md`. Not all screens are final, so screens enter the repository per feature. Whoever creates the GitHub issue for a feature makes that feature's screens final in the Screens artifact and adds them to `docs/screens/`, in a change of their own or in the Specify step of the feature's change. The issue links the file and carries only the acceptance criteria. A feature without its screens in `docs/screens/` is not ready to implement.<br>(c) The three artifacts, with their links, are where design work happens. Only the session that changes the design, or exports screens or design files, reads them with the Artifact tool; an implementer does not. A design change is made in the artifact first and then copied into `docs/`, with the artifact version in the commit message.<br>(d) The rules that shape the code, updated:<br>• shadcn names with `oklch()` plus `brand`, `state-*`, `code`, `terminal-*`, the generated block in `docs/design-system.md`;<br>• plain CSS components with the prefix `hx-`, `data-theme` and `data-device`;<br>• the seven bot states as mark plus fixed word, and `loading` as a display state;<br>• primary blue for the one primary action, focus, switches, selection, links and mentions, and amber (`brand`) only for the penguin;<br>• Geist and Geist Mono, mono for paths, commands, IDs and output;<br>• the UI in English and German, English the default.<br>Nothing else in `CLAUDE.md` changes.                                                                                              |
| P6  | Constitution, amendment K5.<br>(a) Section 2: a new row in the sources table, below `docs/security.md`: "`docs/design-system.md`, `docs/design/`, `docs/screens/` \| UI design: tokens, components, states, copy rules and the screens of a feature. Wins over `CLAUDE.md` for these topics."<br>(b) The sentence "**External references:** the three design artifacts listed in `CLAUDE.md` (Design System, Screens, Klick-Dummy), read with the Artifact tool before building UI." becomes "**External references:** the three design artifacts listed in `CLAUDE.md` (Design System, Screens, Klick-Dummy) are where design work happens. Implementers build from `docs/design-system.md`, `docs/design/` and `docs/screens/`; only a change that updates the design or exports screens reads the artifacts."<br>(c) Rule 6 becomes "UI work follows `docs/design-system.md` and the files in `docs/design/`: shadcn variable names, `hx-` component prefix, seven bot states shown as mark plus fixed word, Geist and Geist Mono. A feature's screens are in `docs/screens/` before it is implemented (`CLAUDE.md`, section Design)." Its Source cell becomes "established: `CLAUDE.md`; proposal approved with change 026".<br>(d) Section 8 gets one row: date 2026-11-28; change "K5: section 2 and rule 6, design sources"; reason "The design system and the screens of a feature are read from the repository, not from the artifacts (change 026)"; approver Lorenz Hilpert.<br>Nothing else in the constitution changes.                                                                                                                                                                                                                                                                                                                                    |
| P7  | `docs/README.md` lists `design-system.md` (one line: the design system, its tokens, components, bot states and copy rules, with the files in `design/`) and `screens/README.md` (one line: the format of a feature's screens and when they are added). They go after `security.md`, in the style of the other lines. The `description` and `keywords` in the frontmatter gain "design system" if needed to stay true; nothing else changes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| P8  | The source snapshot is not committed. The task record holds the sha256 of every file copied or read from it, so the copy can be checked later against the artifact version.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

**Open questions:** None.

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `44cb59e`, sections 3 to 7. All rules of section 3 apply, notably:
  - rule 2: SDD artifacts in English, the summary in German;
  - rule 5: Biome covers the Markdown;
  - rule 6: amended by K5;
  - rule 12: documentation is the final criterion;
  - rule 14: no ADR, because no choice of `docs/tech-stack.md`, no dependency rule and no fixed rule of `docs/security.md` changes, and Biome stays the linter;
  - rule 17: the review follows `lorenzh:reviewing-changes` where installed; the report is saved as `review.md` in the change folder;
  - rule 18: frontmatter on both new documents. The `managing-docs` skill is not installed in this session; the frontmatter is checked by reading it;
  - rule 19: documentation and configuration only, so executable observations replace tests;
  - rule 20: no trust boundary of `docs/security.md` is touched.
- **Surface:** native Agent tool, confirmed in changes 001 to 019 (models `sonnet`, `opus`, `fable`; fresh context per worker; shared worktree; effective model self-reported by the worker).
- **Limitation:** all workers are Anthropic models, so there is no cross-provider review. Author, challenger, implementer and verifier are separate contexts.
- **Inputs:** the implementer reads the source snapshot. It does not need the Artifact tool. If the snapshot is gone, the main session reads version `1795899304-43e7` again and checks the sha256 values of P8 before the task starts.
- **Unexpected decisions:** anything that changes a value, class name or state word of the design is product behaviour: ask the Spec approver and wait. The same holds for adding a component or screen, or changing the screen rule of P5 or the K5 text. English wording of the guides is technical.
- **Required human gate:** Spec approval by Lorenz Hilpert; no Plan.
- **Publication:**
  - A draft PR to `main` before the Spec gate, with `Closes #26`, from the branch the harness requires (see Execution decisions).
  - The one-task verifier delivers and marks the same PR ready after the job `ci` of the head commit is green. A red `audit` job is named in the delivery report and does not block.
  - The PR merges only with a green `ci` and an up-to-date branch. If `main` moved, the owner updates the branch and waits for the new run; the agent does not update it after "ready". The agent never merges.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts; terminal failure as in the header.

**New policy answers and permanence:** K5 (proposal P6) is permanent constitution text once approved.
**Cold spec verdict:** pending.
**Gate state:** pending
**Presented version:** pending
**Publication evidence:** pending
**Approved by:** pending

## Execution decisions

| #   | Decision                                                                                                                                 | Reason                                                                                                                                                                        | Impact                                                                                                        |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 1   | The branch is `ccr-9773bbea-czu6mt`, not `026-design-system-docs`; the change folder keeps the name `docs/specs/026-design-system-docs`. | The cloud session's harness allows pushes only to `ccr-9773bbea-czu6mt`. The constitution does not override harness instructions (section 2) and leaves conflicts to Specify. | Links in `pr.md` point to that branch. Criterion 8 compares against `origin/main`, not against a branch name. |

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
| `docs/ci.md`                              | An example of a document with frontmatter and a `Status:` line         |
| `biome.json`                              | The `files` block                                                      |

## Files this task may change

- `docs/design-system.md` (new)
- `docs/design/tokens.json`, `docs/design/tokens.css`, `docs/design/bundle.css` (new)
- `docs/screens/README.md` (new)
- `CLAUDE.md`
- `docs/CONSTITUTION.md`
- `docs/README.md`
- `biome.json`

**Out of bounds:** every other file, the artifacts, workflows, `package.json`, `lefthook.yml`.
**Workspace:** the repository root on branch `ccr-9773bbea-czu6mt`. Do not commit; leave edits in the working tree.

## Acceptance criteria

1. `docs/design/tokens.json` and `docs/design/bundle.css` are byte-identical to the source snapshot's `tokens.json` and `components/bundle.css`. Check: `cmp`, and sha256 equal to the values in "Current state".
2. `docs/design/tokens.css` follows P1. The verifier generates the expected file again from `docs/design/tokens.json` with its own short script and `cmp`s it. In addition, every `--` declaration in `tokens.css` matches the value of the same token and theme in `tokens.json`, and every color, shadow, spacing and radius token appears. Scripted comparison; output recorded.
3. `docs/design-system.md` has the frontmatter and sections of P3 and covers the source snapshot:
   - Every one of the 33 component names has a subsection.
   - Every `hx-` class defined in `docs/design/bundle.css` appears in the document. Scripted: extract the class names from the CSS, grep each one, list the misses. The pass condition is no miss, or only modifier or state classes listed with a judgment in the record.
   - The color table has every color token with its light and dark value. Scripted against `tokens.json`.
   - The bot-state table has the 8 rows with the words of the source README.
   - The icon table has the 27 icon names of the source `Icons` guide.
   - The CSS block for `app/globals.css` declares every color token of `tokens.json` in `:root` and in `.dark` with the matching value. Scripted.
   - No German guide sentence is left untranslated, apart from quoted German UI copy. The verifier samples 5 components against their source guide and records the comparison.
4. `biome.json` differs from `44cb59e` only by the `includes` line of P2. `bun run check` exits 0. Biome reports that it checks no file under `docs/design/`: `./node_modules/.bin/biome check docs/design` exits 0 with "Checked 0 files", or the equivalent message, recorded.
5. `docs/screens/README.md` exists with frontmatter and every element of P4. It contains no screen. `docs/screens/` holds only this file.
6. `CLAUDE.md`: the section "Design references" is replaced by the section "Design" with (a) to (d) of P5, and nothing else changes. Check: `git diff -w` shows hunks only in that section.
7. `docs/CONSTITUTION.md` carries (a) to (d) of P6 and nothing else. Every hunk of `git diff -w --word-diff 44cb59e -- docs/CONSTITUTION.md` maps to them or to Biome table re-alignment, and the frontmatter is unchanged.
8. Only the files of "Files this task may change" changed outside `docs/specs/026-design-system-docs/`. Check: after `git add -A`, `git diff --cached --name-status 44cb59e -- . ':!docs/specs/026-design-system-docs'` lists exactly `M CLAUDE.md`, `M biome.json`, `M docs/CONSTITUTION.md`, `M docs/README.md`, `A docs/design-system.md`, `A docs/design/bundle.css`, `A docs/design/tokens.css`, `A docs/design/tokens.json`, `A docs/screens/README.md`.
9. No document outside `docs/specs/` asks an implementer to read a Claude artifact. Check: `git grep -n -i -E 'artifact' -- . ':!docs/specs'`, with every hit listed and judged. Allowed are only the P5 (c) bullet in `CLAUDE.md`, the K5 sentence in the constitution, the "Changing the design" section of `docs/design-system.md`, the export note in `docs/screens/README.md`, and unrelated uses of the word (for example build artifacts).
10. Documentation, the final criterion (rule 12):
    - `docs/README.md` carries P7.
    - Every relative link in the changed and new Markdown files resolves. Shell loop; output recorded.
    - `bun run fix` leaves `git diff` unchanged.
    - Both new documents have `title`, `description`, 3 to 6 `tags` and 5 to 10 `keywords`.
    - `docs/architecture.md`, `docs/tech-stack.md` and `docs/security.md` are read for statements that the change makes wrong (for example a sentence that sends readers to the artifacts). Found sentences are listed; the record holds the judgment and the hits of `git grep -n -i -E 'design|artifact' -- docs/architecture.md docs/tech-stack.md docs/security.md`.
11. After the push, the job `ci` of the head commit of the pull request is `success` (`gh pr checks <n>`, or the GitHub MCP tools, which this session uses). Observed by the verifier or by delivery and recorded in `## Outcome`. A red `audit` job is named in the delivery report and does not block.

## Baseline commands for this surface

**Captured at:** `44cb59e` (Merge pull request #21)

| Command                                 | Can this task break it?                           | Baseline result                  |
| --------------------------------------- | ------------------------------------------------- | -------------------------------- |
| `bun run check`                         | yes: Biome formats Markdown, `biome.json` changes | to be captured in preparation    |
| `bunx lefthook run pre-push --force`    | no: no hook change; deferred to branch head       | to be captured in preparation    |
| `bun audit`                             | no: no dependency change; head gate               | to be captured in preparation    |
| `bun run typecheck`, `bun test` by hand | no                                                | known-red: TS18003, 0 test files |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

The verifier writes both verdicts after independent reports exist and appends the log row. It then commits the changed files, this task file with the observation record, `log.md`, `review.md` and `pr.md`, and delivers (one-task lane).

- **Message:** `026-design-system-docs task 01: Put the design system into the repository`

## Observation record

Filled by the implementer: the sha256 values and `cmp` output, the generating command for `tokens.css`, the scripted coverage checks, the Biome observation, and the greps.
