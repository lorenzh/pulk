# Put the design system into the repository and add the screens per feature

Closes #26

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
- Constitution (Ergänzung K5):
  - Abschnitt 2 nennt `docs/design-system.md`, `docs/design/` und `docs/screens/` als Quelle für das UI-Design. Der Ablauf für Screens bleibt in `CLAUDE.md`. Die Artifacts sind nur noch der Ort der Design-Arbeit.
  - Regel 6 verweist auf `docs/design-system.md`.
  - Abschnitt 8 bekommt eine Zeile.
- `docs/code-conventions.md` verweist für UI-Code auf `docs/design-system.md` statt auf `CLAUDE.md`, und `docs/README.md` listet die beiden neuen Dokumente.
- Branch: Die Laufzeitumgebung schreibt den Branch `ccr-9773bbea-czu6mt` vor, nicht `026-design-system-docs`. Der Ordner heißt trotzdem `docs/specs/026-design-system-docs`; die Abweichung steht unter „Execution decisions“.
- Unverändert: Code, Workflows, die Artifacts selbst, `docs/architecture.md` (die sieben Bot-Zustände bleiben; `loading` ist nur eine Anzeige, kein Zustand).
- Bitte prüfen:
  - der Ablauf für Screens pro Feature (P5);
  - der K5-Text (P6);
  - dass Biome `docs/design/` auslässt (P2);
  - der Status „target state“ für `docs/design-system.md` (P3);
  - die Einordnung als „kleine Änderung“ (Kopf der Spec).

## Status

Draft: the contract waits for Spec approval by Lorenz Hilpert. Nothing outside the change folder has changed yet.

- Contract: [docs/specs/026-design-system-docs/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/026-design-system-docs/task.md#minor-lane-approval-contract)
- Log: [docs/specs/026-design-system-docs/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/026-design-system-docs/log.md)

## Checks so far

- Cold spec challenge (requested Fable 5.2, unavailable because of its usage limit; effective Opus 5.5 as the agreed fallback): not-ready at `7995d75`, 5 blocking and 12 non-blocking findings, all resolved.
- Focused recheck at `2b515ce` (Opus 5.5): one blocking finding (a grep in criterion 3) and six non-blocking ones, all corrected.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` instead of `026-design-system-docs`, because the cloud session's harness allows pushes only to that branch. The change folder keeps the name `docs/specs/026-design-system-docs`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
