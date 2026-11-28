# Add architecture, tech stack, code conventions and documentation templates

Closes #4

## In one minute

- **Neu, alles englisch:** `docs/README.md` mit Glossar, `architecture.md`, `tech-stack.md`, `code-conventions.md`, `security.md`, ADR-Vorlage, README-Vorlage für Pakete, `SECURITY.md`, drei Issue-Formulare nach dem Vorbild von a reference repository.
- **Tech-Stack:** React-SPA mit Vite, Hub als ein Bun-Prozess mit Hono, SQLite mit Drizzle (Postgres bleibt möglich), better-auth, Zod, ACP-SDK, Playwright. SonarQube später; Sheriff erst mit TypeScript-7-Unterstützung; tRPC/oRPC offen bis zur ersten API-Änderung.
- **Architektur:** Der Daemon wählt sich per WebSocket beim Hub ein und meldet seine Protokollversion. Paketschnitt mit fester Import-Tabelle. Der Daemon beantwortet keine Freigabe-Anfrage eines Agenten mit „erlaubt", bevor der Hub die Freigabe gespeichert hat.
- **Sofort wirksame Grenzen:** `biome.json` macht Funktionen über Komplexität 15, nicht deklarierte Importe und relative Importe in andere Pakete zu Fehlern. `bunfig.toml` verlangt 80 % Abdeckung je Datei, die ein Test lädt.
- **Constitution, Regeln 13 bis 20:** npm-Pakete nach festen Kriterien; ADR-Pflicht bei Grundsatzänderungen; Specs dürfen Doku-Änderungen vorschlagen; Wettbewerb bei „high" (Opus gegen Fable, Verlierer gelöscht); Review nach `lorenzh:reviewing-changes`; Doku mit `managing-docs` und Kopfblock; sinnvoll statt viel testen; Security-Regeln mit eigenem Security-Review.
- **Unverändert:** kein Anwendungscode, keine Pakete, keine Abhängigkeiten, kein CI (Issues #6 bis #9). Die neuen Regeln gelten ab der nächsten Änderung; nur Review- und Doku-Regel gelten schon jetzt.
- **Bitte prüfen, Paket-Kriterien:** zwei Jahre alt, 100 000 Downloads pro Woche, Release in zwölf Monaten, freie Lizenz, keine schweren Lücken, exakt gepinnt. Ausnahmen nur ausdrücklich in der Spec; erste Ausnahme ist das ACP-SDK.
- **Bitte prüfen, Coverage:** Die Grenze gilt je Datei, nicht im Schnitt. Reine Verdrahtungs-Dateien dürfen mit Begründung im Task-Protokoll von der Messung ausgenommen werden; die Grenze selbst ändert nur ein ADR.
- **Bitte prüfen, Security:** Bedrohungsmodell, elf feste Regeln und die Sieben-Tage-Zusage in `SECURITY.md` sind mein Vorschlag. Bekannte Grenze: Die Freigabe greift nur, wenn der Agent überhaupt fragt.
- **Bitte prüfen, meine übrigen Vorschläge:** Liste P1 bis P24 in der Spec (z. B. Drizzle, TanStack, Code-Regeln, Datenobjekte, offene Punkte).
- **Dein Handgriff danach:** vertrauliche Sicherheitsmeldungen in den GitHub-Einstellungen einschalten.
- **Lücke:** Die Design-Artefakte konnte ich nicht lesen; zur UI steht nur, was `CLAUDE.md` sagt.

## Status

Delivered and ready for the owner's merge. The spec was approved by Lorenz Hilpert on 2026-11-28 at `013c959`. All five tasks passed independent verification; the branch review ended with `approve with suggestions` in cycle 3 of 3.

- Spec: [docs/specs/004-project-docs/spec.md](https://github.com/lorenzh/pulk/blob/004-project-docs/docs/specs/004-project-docs/spec.md#behaviour-after-the-change)
- Review: [review.md](https://github.com/lorenzh/pulk/blob/004-project-docs/docs/specs/004-project-docs/review.md)

## What changes

- New documents: `docs/README.md` with a glossary, `docs/architecture.md`, `docs/tech-stack.md`, `docs/code-conventions.md`, `docs/security.md`, `docs/adr/` (template and guide), `docs/templates/package-readme.md`, `SECURITY.md`.
- Three issue forms and `config.yml` under `.github/ISSUE_TEMPLATE/`.
- `biome.json`: cognitive complexity above 15, undeclared dependencies, and relative imports through `packages/` or `apps/` are errors. New `bunfig.toml`: 80 % coverage for each file that a test loads.
- `docs/CONSTITUTION.md`: amendments A1 to A12, rules 13 to 20, and a frontmatter block.
- `CLAUDE.md`: a documentation section and the corrected build-step sentence.
- No application code, package, dependency or CI.

## Tasks

| Task                                               | Result                                                             |
| -------------------------------------------------- | ------------------------------------------------------------------ |
| 01 Foundation documents                            | met, attempt 1/3, review clean                                     |
| 02 Conventions, templates, forms and quality gates | met, attempt 1/3, review clean                                     |
| 03 Constitution amendments                         | met, attempt 1/3, review clean                                     |
| 04 Documentation                                   | met, attempt 2/3 (one keyword too many in attempt 1), review clean |
| 05 Review cycle 1 fixes                            | met, attempt 1/3, review clean                                     |

## Execution decisions

Three decisions after approval; details in the [Execution decisions section of the spec](https://github.com/lorenzh/pulk/blob/004-project-docs/docs/specs/004-project-docs/spec.md#execution-decisions).

- **E1 (answered by the Spec approver):** the review proved that the approved Biome rule does not catch a relative import between two workspaces of the same folder. The documents now state exactly what the gate catches; the rule keeps its approved shape; a check script follows in #10.
- **E2 (agent):** two Reason cells in section 8 of the constitution were corrected.
- **E3 (agent):** wording clarifications from the comprehension review.

## Review

Branch review by `lorenzh:reviewing-changes` (constitution rule 17), three cycles: `fix first` (2 blocking), `fix first` (1 blocking, a link defect in a task packet), `approve with suggestions`. Open: one can-fix finding, tracked in #10. Comprehension review: unclear with ten findings; four fixed, the rest in a follow-up issue.

Head gates at the reviewed head: `bun run check` exit 0; `bunx lefthook run pre-push --force` exit 0; `bun audit` exit 0; link check 35 links, 0 missing; YAML parse of the four forms OK. `bun run typecheck` and `bun test` by hand stay red until the first package exists (TS18003, no test file); this is recorded in the constitution.

Limits: all workers were Anthropic models, so no cross-provider review exists. The Mermaid diagram was read, not rendered. GitHub renders issue forms only from the default branch, so the forms were checked by parsing only.

## Run it

`bun install`, then `bun run check`. Nothing to start: the change holds documents and configuration.

After the merge the owner enables "Private vulnerability reporting" in the repository settings; `SECURITY.md` relies on it.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
