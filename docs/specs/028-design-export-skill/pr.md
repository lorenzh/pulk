# Add a skill and a CLI for exporting the design

Closes #28

## In one minute

- Ziel: Wer ein Feature-Issue anlegt oder das Design ändert, folgt einem Skill und muss sich die Schritte nicht jedes Mal neu überlegen.
- Neu:
  - `.claude/skills/exporting-design/SKILL.md` mit zwei Abläufen: „Screens eines Bereichs exportieren“ und „Design System synchronisieren“.
  - Das Paket `packages/design-export` (`@pulk/design-export`), das erste Paket im Repo, mit Tests und README. Es ist ein Kommandozeilen-Werkzeug mit drei Befehlen:
    - `tokens-css` erzeugt `docs/design/tokens.css` aus `tokens.json`, genau im Format von #26.
    - `render` füllt die Template-Werte eines Screens und gibt das bereinigte Markup aus. Dabei übersetzt es die alten lokalen Klassen der Screens (`sh-main`, `mg-sec`, `ap-card` …) in die `hx-`-Klassen des Design Systems; dazu dient eine geprüfte Liste mit 114 Einträgen. Ein eigener kleiner HTML-Tokenizer erledigt das Parsen, ohne zusätzliche Abhängigkeit.
    - `copy` listet alle sichtbaren Texte eines gerenderten Screens als Tabelle für die Spalten Englisch und Deutsch.
- Sicherheit (deine Wahl): Der JavaScript-Code der Screens läuft nur in einem Headless-Chromium ohne Netz.
  - Die Prüfung hat gezeigt, dass das bloße Abbrechen von Anfragen WebSocket und WebRTC durchlässt. Die Spec nennt jetzt die Einstellungen, mit denen im Test 0 Pakete hinausgingen (Offline-Kontext, gesperrter Proxy, WebRTC-Regel, WebSocket-Sperre, Content-Security-Policy).
  - Ehrlich gesagt: Die Grenze ist die Seiten-Isolation ohne Netz, nicht die Sandbox des Betriebssystems.
  - Weil das dynamischen Code braucht, bekommt `docs/code-conventions.md` dafür eine eng gefasste Ausnahme.
- Deutsch (deine Wahl): Der Exporteur übersetzt nach den Sprachregeln aus `docs/design-system.md`; du bestätigst die Texte mit den Screens bei der Spec-Freigabe des Features.
- Datenschutz: Die Screens enthalten deinen echten Namen und Adressen mit `example.com`. Der Skill ersetzt sie vor dem Schreiben durch erfundene Namen („Sam Example“, `sam@example.com`).
- Ort (deine Wahl): der Code im Paket, damit Tests, Typecheck und Coverage automatisch in CI laufen. Der Skill ruft nur die Befehle auf.
- Probe (deine Wahl): Ein Probe-Export der Anmelde-Screens läuft in einen Arbeitsordner und wird nicht committet; die Befunde stehen im Änderungsprotokoll.
- Neue Abhängigkeiten nach Regel 13:
  - `zod` 4.6.7;
  - `playwright-core` 1.63.0: der Kern ohne Test-Runner, passend zum vorinstallierten Chromium.
- Folgen:
  - Mit dem ersten Paket laufen Typecheck und Tests jetzt wirklich.
  - `CLAUDE.md` korrigiert die zwei Sätze, die noch „kein Paket“ sagen, und nennt den Skill.
  - `docs/architecture.md` bekommt eine Zeile in der Import-Matrix und einen kurzen Abschnitt „Development tools“.
  - `docs/tech-stack.md` führt Zod und Playwright als „in use“.
  - `bunfig.toml` nimmt die Browser- und die Kommandozeilen-Verdrahtung von der Coverage aus (Regel 19).
  - `docs/design-system.md` und `docs/screens/README.md` verweisen auf den Befehl bzw. den Skill; der Teil von #32 zum `tokens.css`-Format wird damit erledigt.
- Unverändert: CI, Hooks, `tsconfig.json`, `biome.json`, das Design und die Screens im Artifact.
- Bitte prüfen:
  - die Sandbox (P6) und die Ausnahme für dynamischen Code (P12);
  - die beiden Abhängigkeiten (P5);
  - die Ersetzung der echten Namen (P7);
  - die Änderungen an `docs/architecture.md` (P8);
  - die Einordnung als „kleine Änderung“ (Kopf der Spec).

## Status

Draft: the contract waits for Spec approval by Lorenz Hilpert. Nothing outside the change folder has changed yet.

- Contract: [docs/specs/028-design-export-skill/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/028-design-export-skill/task.md#minor-lane-approval-contract)
- Log: [docs/specs/028-design-export-skill/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/028-design-export-skill/log.md)

## Checks so far

- Cold spec challenge (requested Fable 5.2, unavailable because of its usage limit; effective Opus 5.5 as the agreed fallback): not-ready at `733f425`, 5 blocking and 7 non-blocking findings, all resolved. Its experiments showed that route abort alone lets WebSocket and WebRTC traffic out; the contract now uses settings that blocked all of it.
- Focused recheck at `ac34947` (Opus 5.5): ready; the sandbox was run exactly as written with 0 network hits; seven non-blocking notes corrected.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` instead of `028-design-export-skill`, because the cloud session's harness allows pushes only to that branch. The change folder keeps the name `docs/specs/028-design-export-skill`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
