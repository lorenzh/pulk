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

Pending Spec approval. Nothing here is approved yet.

- Contract: [docs/specs/001-constitution/task.md](https://github.com/lorenzh/pulk/blob/001-constitution/docs/specs/001-constitution/task.md#minor-lane-approval-contract)
- Proposed constitution: [docs/CONSTITUTION.md](https://github.com/lorenzh/pulk/blob/001-constitution/docs/CONSTITUTION.md)
- Presented version: the head commit of this PR at the time of the approval request; see `log.md`.

## What changes

- New `docs/CONSTITUTION.md` with the rules for spec-driven changes (ratification pending).
- `lefthook.yml`: the `pre-push` typecheck is skipped while git tracks no `.ts` or `.tsx` file. Without this, no branch can be pushed.
- After approval: `CLAUDE.md` gains a section that points to the constitution and the issue rule.

## Tasks

Not started. One task: [task.md](https://github.com/lorenzh/pulk/blob/001-constitution/docs/specs/001-constitution/task.md).

## Execution decisions

None.

## Review

Cold spec challenge (Opus 5.5, separate context): not-ready at `c1e4c74` with 3 blocking and 6 non-blocking findings; ready after the focused recheck at `c2b7a34`. Resolutions are in the contract.

## Run it

Pending technical work.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
