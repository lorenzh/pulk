# Plan: Project documentation

**Spec:** [spec.md](spec.md)
**Approved version:** `013c959`, approved by Lorenz Hilpert on 2026-11-28 (log row "Specify approval")
**Execution decisions considered:** None

## In one minute

- **Vorgehen:** Vier Aufgaben nacheinander. Jede schreibt ihre Dateien nach dem Wortlaut der Spec; nichts wird inhaltlich dazuerfunden.
- **Aufgabe 1:** die drei Grundlagen-Dokumente `tech-stack.md`, `architecture.md`, `security.md`.
- **Aufgabe 2:** Code-Regeln, ADR-Vorlage mit Anleitung, README-Vorlage, drei Issue-Formulare, `SECURITY.md` und die Qualitätsgrenzen in `biome.json` und `bunfig.toml`.
- **Aufgabe 3:** die zwölf Constitution-Ergänzungen, wörtlich aus der Spec.
- **Aufgabe 4 (Doku, zuletzt):** `docs/README.md` mit Glossar, Verweise in `CLAUDE.md`, Prüfung von Links und Auffindbarkeit aller Dokumente.
- **Berührt:** nur `docs/`, `.github/ISSUE_TEMPLATE/`, `SECURITY.md`, `CLAUDE.md`, `biome.json`, `bunfig.toml`. Kein Code, keine Abhängigkeiten.
- **Prüfung:** Jede Aufgabe prüft ein zweiter Agent, der die Begründung des ersten nicht kennt. Am Ende läuft das Review nach `lorenzh:reviewing-changes`.
- **Risiko:** Ein Dokument sagt mehr oder anderes als die Spec. Dagegen prüft der Verifizierer jede Liste („exactly these") Punkt für Punkt gegen die Spec.
- **Risiko:** Die neuen Biome-Regeln oder `bunfig.toml` brechen die bestehenden Hooks. Dagegen laufen `bun run check` und der pre-push-Hook nach Aufgabe 2 und am Branch-Kopf.

## Approach

The change is documentation and two configuration files. Each task writes its files from the
approved wording of the spec. Order: foundations first (task 01), because conventions,
templates and the constitution amendments cite them; configuration with the conventions that
name it (task 02); the constitution after the documents it cites exist (task 03, as B8
requires); the documentation task last (task 04, constitution rule 12 and B7).

Every Markdown document under `docs/` gets its frontmatter block in the task that writes it
(B9). Tags are seeded in task 01 and reused by later tasks; task 04 proves findability for
all of them with the `managing-docs` script; it fixes only its own files and reports a defect in a file of tasks 01 to 03 as a `fix` for the owning task.

Rule 17 applies to this change: the branch review follows `lorenzh:reviewing-changes` and
saves `review.md`. Rule 16 (competition) does not apply; no task is rated high, and the rule
binds later changes. Rule 20's security review does not apply to change 004 (later changes).

## Surface touched

| Component / file                                                                                                  | What changes                                                                | Existing tests covering it                            |
| ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------- |
| `docs/tech-stack.md`, `docs/architecture.md`, `docs/security.md`                                                  | new (task 01)                                                               | none; `bun run check`                                 |
| `docs/code-conventions.md`, `docs/adr/0000-template.md`, `docs/adr/README.md`, `docs/templates/package-readme.md` | new (task 02)                                                               | none; `bun run check`                                 |
| `.github/ISSUE_TEMPLATE/planned_work.yml`, `bug_report.yml`, `feedback.yml`, `config.yml`, `SECURITY.md`          | new (task 02)                                                               | none; YAML parse, `bun run check`                     |
| `biome.json`, `bunfig.toml`                                                                                       | three lint rules; new coverage settings (task 02)                           | `bun run check`, `bunx lefthook run pre-push --force` |
| `docs/CONSTITUTION.md`                                                                                            | amendments A1 to A12 and frontmatter (task 03)                              | none; `bun run check`                                 |
| `docs/README.md`, `CLAUDE.md`                                                                                     | new entry document; documentation section and build-step sentence (task 04) | none; link check, `docs.mjs`                          |

## Coverage

| Contract behaviour                                                                 | Task · criterion that settles it                                       |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| B1 tech stack (with the SonarQube row of B10)                                      | 01 · tech-stack criteria                                               |
| B2 architecture (with the B10 open point and the B11 links)                        | 01 · architecture criteria                                             |
| B11 `docs/security.md`                                                             | 01 · security criteria                                                 |
| B3 code conventions (with the B10 and B11 rules)                                   | 02 · conventions criteria                                              |
| B4 ADR template and guide                                                          | 02 · ADR criteria                                                      |
| B5 package README template                                                         | 02 · template criteria                                                 |
| B6 issue forms (with the second contact link of B11)                               | 02 · form criteria                                                     |
| B11 `SECURITY.md`                                                                  | 02 · policy criteria                                                   |
| B10 `biome.json`, `bunfig.toml` and their observations                             | 02 · gate criteria                                                     |
| B8 amendments A1 to A12                                                            | 03 · amendment criteria                                                |
| B9 frontmatter of each document                                                    | 01, 02, 03 · frontmatter criterion; 04 · findability criteria          |
| B7 `docs/README.md`, `CLAUDE.md`, links                                            | 04 · documentation criteria                                            |
| Delivery report names every tag (B9) and the owner's manual step (B11)             | delivery (main session), from the `list-tags` output of task 04        |
| "No other constitution text changes" (B8), section 8 rows, Source cells            | 03 · hunk mapping, section 8 and Source criteria                       |
| Failure cases (status line, links, forms, contradictions, nothing beyond the spec) | every task · "nothing beyond the spec"; 04 · link check; branch review |

**Unmatched rows:** None.

## Execution routing

| Task | Complexity | Why                                                                                                              | Implement                                                | Verify and task review |
| ---- | ---------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ---------------------- |
| 01   | medium     | three documents that introduce the project's binding structure                                                   | standard — Agent tool / Anthropic / Opus 5.5 / inherited | standard — Opus 5.5    |
| 02   | medium     | seven files of four kinds plus two configuration files                                                           | standard — Opus 5.5                                      | standard — Opus 5.5    |
| 03   | medium     | the text is applied verbatim, so no wording is left to decide, although it changes the contract of later changes | standard — Opus 5.5                                      | standard — Opus 5.5    |
| 04   | low        | bounded pattern: one index document, two small edits, mechanical checks                                          | quick — Sonnet 5.5                                       | quick — Sonnet 5.5     |

**Branch review:** two or more tasks: comprehension quick — Sonnet 5.5 · correctness standard — Opus 5.5, following `lorenzh:reviewing-changes` (rule 17), report in `review.md`.
**Allowed fallback:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure.

## Plan review

**Reviewer:** requested `fable`, effective Fable 5.2 (self-reported), native Agent tool
**Independent context:** cold context; same provider and model as the planner, no cross-provider route exists

| Question                                   | Finding                                                                                                                                                                                                | Resolution                                                                                                                                              |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Does the approach deliver every behaviour? | Yes, but the delivery report's tag list and manual step, "no other constitution text changes", and the section 8 rows and Source cells had no owner; task 04 could edit the constitution's frontmatter | Coverage rows added; task 03 maps every diff hunk and checks section 8 and Source cells; task 04 reports, not fixes, defects in files of tasks 01 to 03 |
| Are callers and consumers covered?         | Tasks 01 and 02 cite rules that exist only after task 03 and may link to later files; `list-tags` is red until task 03                                                                                 | Packets judge rule references against spec B8, allow links to later files, and keep the link and `list-tags` checks in task 04                          |
| Can commands settle the decomposition?     | Yes; criteria were only labels. Read-only criteria: Mermaid, "exactly these" lists, one sentence each, glossary and index lines. Issue forms render only from the default branch                       | Criteria written out in the packets; read criteria marked; the form limitation is recorded under Risks                                                  |
| Are the risks covered?                     | Missing: false positives of the approved `noRestrictedImports` patterns; the attempt budget of task 02; forms unverifiable before merge                                                                | Added under Risks; task 02 does configuration first and uses a neutral folder name; the false positives go to the Spec approver at delivery             |
| Does a simpler existing solution suffice?  | No; four tasks in this order. Routing is consistent                                                                                                                                                    | Task 03's reason for medium recorded; task 04's prose criteria marked "read against the spec" and rechecked by correctness                              |

## Risks

- A document says more than or something other than the spec. Covered by the per-task criterion "nothing beyond the spec" and item-by-item list checks by the verifier.
- The new Biome rules or `bunfig.toml` break the hooks. Covered by `bun run check` and `bunx lefthook run pre-push --force` in task 02 and at branch head.
- Biome reformats frontmatter. Covered by B9: write the block, run `bun run fix`, then check with `docs.mjs`.
- The constitution text drifts from the amendment wording. Covered by task 03 criteria that grep each quoted sentence.
- The approved `noRestrictedImports` patterns also reject a same-workspace import through a folder named `apps` or `packages` and npm specifiers with those segments (plan review experiment). No effect in change 004. The rule shape is approved verbatim and is not changed in a task; the point goes to the Spec approver in the delivery report.
- Task 02 has eleven files; a configuration failure would consume an attempt for the whole batch. Its packet orders configuration and observations first.
- GitHub renders issue forms only from the default branch; before the merge only keys, types and ids are checked.
- `bun audit` needs the network. It is not a gate of change 004.

## Technical completion

**Status:** done
**Owner:** main session (planner)
**Checked version:** plan at `cc21097` reviewed; corrections in the following commits
**Review disposition:** needs correction; all findings resolved as recorded above
**Next:** Preparation

## Human Plan approval

**Requirement:** Not required (constitution section 6).
