# Add a project constitution for spec-driven changes

Closes #1

## In one minute

- pulk bekommt eine Constitution: `docs/CONSTITUTION.md`. Sie regelt, wie Änderungen per Spec geplant, gebaut und ausgeliefert werden.
- Jede Arbeit braucht ein GitHub-Issue. Gibt es keins, wird zuerst eins angelegt. Die Issue-Nummer ist die Nummer der Änderung (mindestens dreistellig, z. B. 001).
- Artefakte liegen in `docs/specs/<Nummer>-<name>/`, der Branch heißt genauso, Ziel ist `main`.
- Artefakte, Code-Kommentare, Commits und PRs sind englisch. Diese Zusammenfassung und das Gespräch bleiben deutsch.
- Du gibst nur die Spec frei. Den Plan prüft ein unabhängiger Agent. Der PR ist erst ein Draft, am Ende "ready". Mergen tust immer du.
- Nach der Freigabe entscheiden Agenten technische Fragen selbst und schreiben sie auf. Fragen zum sichtbaren Verhalten gehen an dich; die Arbeit wartet ohne Frist und ohne einen Versuch zu verbrauchen.
- Grenzen: 3 Versuche je Task, 3 Review-Runden je Branch. Danach bleibt der PR ein unvollständig markierter Draft. Geht kein Push, bleibt der Stand lokal mit Fehlerbericht.
- Modelle: Sonnet 5.5 für einfache Aufgaben, Opus 5.5 als Standard, Fable 5.2 für Schwieriges. Grok ist gestrichen, weil es hier nicht nutzbar ist. Ein Review durch einen anderen Anbieter gibt es damit nicht.
- TDD ist Pflicht: erst ein fehlschlagender Unit-Test mit `bun:test`, dann die Korrektur; ohne diesen Nachweis gilt ein Task nicht als erfüllt. Ausnahme: reine Doku und Konfiguration.
- E2E mit Playwright ist Pflicht für jeden sichtbaren Nutzerpfad der Web-UI und für das Zusammenspiel Hub–Daemon. Es läuft am Branch-Kopf, nicht bei jedem Push. Reine Bibliotheks-Änderungen brauchen nur Unit-Tests.
- Jedes Paket (`apps/*` und `packages/*`) bekommt eine README für Entwickler, die die Nutzung dokumentiert.
- Der letzte Task jeder Änderung ist Dokumentation, vor dem Review: betroffene READMEs und `docs/` werden aktualisiert. Bei Mini-Änderungen mit nur einem Task ist Doku dessen letztes Kriterium.
- Immer volle Spur (Spec, Plan, mehrere Prüfungen): Daemon-Hub-Protokoll, Pairing, Befehlsfreigabe, alles, was Agent-Prozesse startet oder steuert.
- `lefthook.yml`: Der Typecheck vor dem Push wird übersprungen, solange git keine `.ts`/`.tsx`-Datei kennt. Bisher blockiert er jeden Push. Diese Änderung ist schon im Branch, damit der Draft-PR überhaupt möglich ist.
- `CLAUDE.md` bekommt einen Abschnitt, der auf die Constitution und die Issue-Regel zeigt, und wird von Biome formatiert (nur Tabellen-Abstände). Sonst ändert sich nichts: kein Anwendungscode, kein CI, keine Abhängigkeiten.
- Bitte prüfen: die mit "default" markierten Regeln der Constitution (Liste unten). Die hast du nicht einzeln beantwortet; sie gelten dauerhaft mit deiner Freigabe.

## Status

Delivered, ready for the owner's merge. The contract and the constitution were approved by Lorenz Hilpert on 2026-11-27 at `3ba2f75`.

- Contract: [docs/specs/001-constitution/task.md](https://github.com/lorenzh/pulk/blob/001-constitution/docs/specs/001-constitution/task.md#minor-lane-approval-contract)
- Constitution: [docs/CONSTITUTION.md](https://github.com/lorenzh/pulk/blob/001-constitution/docs/CONSTITUTION.md)
- Log: [docs/specs/001-constitution/log.md](https://github.com/lorenzh/pulk/blob/001-constitution/docs/specs/001-constitution/log.md)

## What changes

- New `docs/CONSTITUTION.md`, ratified on 2026-11-27 by Lorenz Hilpert. It sets the rules for spec-driven changes: issue-numbered change folders and branches, English artifacts, the Spec gate, retry limits, model tiers, test-driven development with `bun:test`, Playwright end-to-end tests for user paths, package READMEs, and a final documentation task.
- `lefthook.yml`: the `pre-push` typecheck is skipped while git tracks no `.ts` or `.tsx` file. Before, every push failed.
- `CLAUDE.md`: new section `## Constitution and issues` that points to the constitution, the change folder and the issue rule; the hook sentences now describe the skip; Biome table padding.
- SDD records under `docs/specs/001-constitution/`. No application code, CI or dependency changes.

## Tasks

- Task 01, Ratify the project constitution ([task.md](https://github.com/lorenzh/pulk/blob/001-constitution/docs/specs/001-constitution/task.md#verify-log)): done, verify attempt 1/3, criteria 10/10 met, task review clean. Evidence: `grep` checks for the Ratified line and the §8 row; `git diff 3ba2f75` shows no rule-text change and no `lefthook.yml` change; `bun run check` exit 0; `bunx lefthook run pre-push` exit 0 with the typecheck skipped, and with a tracked `.ts` file the typecheck runs; `git diff --name-only origin/main` lists only `CLAUDE.md`, `lefthook.yml` and paths under `docs/`.

## Execution decisions

None.

## Review

- Outcome: clean, cycle 1 of 3. A one-task verifier (Opus 5.5, separate cold context, self-reported model) answered verify, task review, comprehension and correctness. Decisions 1–15 are in the constitution; `CLAUDE.md`, `lefthook.yml` and the constitution agree.
- Checked head: `d9db3dd` plus the implementation diff, committed unchanged as `3dc0709`.
- Gates: `bun run check` exit 0; `bunx lefthook run pre-push` exit 0; `git push` passes the `pre-push` hook.
- `bun run typecheck` (TS18003, no inputs) and `bun test` (0 test files), run by hand, stay red until the first package exists. This is known and expected.
- Limitation: all workers are Anthropic models, so there was no cross-provider review.

## Run it

From the repository root:

```sh
bun install
bun run check
```

No app exists yet, so there is no run command.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
