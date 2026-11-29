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

Delivered and marked ready after the local gates and the review (constitution K7). The contract was approved by Lorenz Hilpert on 2026-11-29 at `5debfbd`. CI runs now; the job `ci` must be green before the merge.

- Contract: [docs/specs/049-code-conventions/task.md](https://github.com/lorenzh/pulk/blob/049-code-conventions/docs/specs/049-code-conventions/task.md#minor-lane-approval-contract)
- Review: [docs/specs/049-code-conventions/review.md](https://github.com/lorenzh/pulk/blob/049-code-conventions/docs/specs/049-code-conventions/review.md)
- Log: [docs/specs/049-code-conventions/log.md](https://github.com/lorenzh/pulk/blob/049-code-conventions/docs/specs/049-code-conventions/log.md)

## What changes

- `docs/code-conventions.md`: new section "Structure" for all workspaces; "UI" becomes "Web", plus "Hub" and "Daemon"; an overrides bullet for tool-named and generated files.
- `biome.json`: rules that check part of the conventions (no barrel files except `src/index.ts`, kebab-case file names, no default exports, function components, no global `fetch` in `.tsx`) and three Tailwind rules (no palette colours; outside `packages/ui` no restyling of components and no colour, border, radius, shadow, font-size or font classes, including the plain `rounded`, `border`, `shadow`, `ring`, `outline`).
- `docs/tech-stack.md`: the styling row names Tailwind v4 and shadcn/ui as the implementation in `packages/ui` and keeps the `hx-` components as the reference.
- `CLAUDE.md`, `docs/architecture.md`: the styling and `packages/ui` lines.
- `docs/CONSTITUTION.md`: amendment K11 to rule 6.

## Tasks

Task 01: done in attempt 1 of 3 (commit `a28e5bc`), verified by a separate verifier with its own probes (red at the base, green with the change, negative probes clean).

## Review

- Branch review cycle 1: **fix first**, 1 should-fix: the plain classes `rounded`, `border`, `shadow`, `ring`, `outline` passed Biome outside `packages/ui`.
- Branch review cycle 2 (commit `3523b37`): **approve with suggestions**. The fix adds the five classes; it is recorded as execution decision E1 and the approved contract text is unchanged. The "with suggestions" only marks that CI could not run on the draft.
- Head gates: `bun run check`, `bun run typecheck`, `bun test` (125 pass), `bunx lefthook run pre-push --force` and `bun audit`, all exit 0.
- Cross-family rule not met: implementer, verifier and reviewers are Opus 5.5 (self-reported), in separate contexts.

Note for the merge: changes 048 and 050 edit some of the same documents; whichever merges later merges `main` and keeps both edits. The head CI tests is the delivery commit; no further commit follows.

## Execution decisions

1. Branch `049-code-conventions` by the owner's decision of 2026-11-29 (one branch per change).
2. E1 (branch cycle 2): the five plain classes `rounded`, `border`, `shadow`, `ring`, `outline` are restricted outside `packages/ui` in addition to Appendix B (92 instead of 87 patterns).

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
