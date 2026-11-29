Closes #49

## In one minute

- `docs/code-conventions.md` bekommt die 21 Regeln aus #49, gekürzt und an die heutigen Dokumente angepasst: ein Abschnitt „Structure" für alle Workspaces, dazu „Web", „Hub" und „Daemon". Der alte Abschnitt „UI" geht in „Web" auf.
- Deine Entscheidungen sind umgesetzt: Tailwind v4 und shadcn/ui, Styling nur in `packages/ui`; etwa 200 Zeilen pro Datei als Richtwert im Review, Komplexität 15 bleibt die harte Grenze; keine Server-State-Bibliothek im Text. Zu #50 passend: „ein kleiner Store pro Anliegen" ohne Zustand beim Namen; Storybook und die offenen Paare bleiben bei #50.
- Werkzeug, wo Biome 2.6.9 es kann (an Probedateien nachgeprüft): keine Barrel-Dateien außer `src/index.ts`, Dateinamen in kebab-case, keine Default-Exports, nur Funktionskomponenten, kein globales `fetch` in `.tsx`, und – wie von dir entschieden, schon jetzt – drei Tailwind-Regeln: keine Palettenfarben; außerhalb von `packages/ui` kein Umstylen von Komponenten und keine Farb-, Rahmen-, Radius-, Schatten-, Schriftgrößen- oder Schriftklassen. Ausrichtung wie `text-center` bleibt erlaubt. Den Rest jeder Regel prüft das Review. Der heutige Code besteht alles.
- Dazu: die Styling-Zeile in `docs/tech-stack.md` (die `hx-`-Komponenten bleiben dort, als Referenz markiert, daher kein ADR), die `hx-`-Zeile in `CLAUDE.md`, die Zeile zu `packages/ui` in `docs/architecture.md` und, wie entschieden, Constitution-Regel 6 per K11.
- Nach der Spec-Prüfung eingearbeitet: Overrides für generierte und werkzeugbenannte Dateien (Routen, Paraglide, Stories), bekannte Lücken der Werkzeuge (`window.fetch`, Klassen in reinen Strings, `style`, beliebige Werte) als Review-Sache; `tailwindDirectives` für Tailwind-CSS bleibt bei #34.
- Keine offenen Fragen.

- Hinweis aus der Prüfung: `font-mono` ist außerhalb von `packages/ui` gesperrt. Mono-Text (Pfade, Befehle, IDs) braucht deshalb eine Komponente in `packages/ui`, etwa `Code` oder `Mono`.

## Status

Draft: the contract waits for Spec approval by Lorenz Hilpert. Nothing outside the change folder has changed yet.

- Contract: [docs/specs/049-code-conventions/task.md](https://github.com/lorenzh/pulk/blob/049-code-conventions/docs/specs/049-code-conventions/task.md#minor-lane-approval-contract)
- Log: [docs/specs/049-code-conventions/log.md](https://github.com/lorenzh/pulk/blob/049-code-conventions/docs/specs/049-code-conventions/log.md)

## Checks so far

- Cold spec challenge (requested Fable 5.2, unavailable until 2026-12-01; effective Opus 5.5): not-ready at `fe51a6a`. Blocking: the tech-stack edit removed a listed choice, and the rules intro let reviewers skip partly tool-checked rules. Both resolved; the non-blocking notes and the owner's answers (Tailwind rules now, K11) worked in.
- Focused recheck at `563675b` (Opus 5.5): ready. The new `biome.json` keeps the current code green, the ten expected diagnostics fire, the negative probes (`text-center`, component margins, layout utilities) stay clean.
- Baseline at `a25b236`: check, typecheck and tests pass.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

None yet. Branch `049-code-conventions` by the owner's decision of 2026-11-29 (one branch per change).

Note for the merge: changes 048 and 050 edit some of the same documents (`docs/tech-stack.md`, `docs/architecture.md`, `CLAUDE.md`); whichever merges later merges `main` and keeps both edits.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
