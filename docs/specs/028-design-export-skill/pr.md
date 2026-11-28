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

Delivered and marked ready after the local gates and the review (constitution K7). The contract was approved by Lorenz Hilpert on 2026-11-28 at `28910cc`. CI runs now; the job `ci` must be green before the merge.

- Contract: [docs/specs/028-design-export-skill/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/028-design-export-skill/task.md#minor-lane-approval-contract)
- Review: [docs/specs/028-design-export-skill/review.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/028-design-export-skill/review.md)
- Log: [docs/specs/028-design-export-skill/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/028-design-export-skill/log.md)

## What changes

- `packages/design-export` (`@pulk/design-export`, new, the first workspace): a CLI with `tokens-css`, `render` and `copy`, a hand-written HTML tokenizer, the class map of 114 entries, the offline browser sandbox, 44 unit tests (functions 100 %, lines 99.39 %), and a README.
- `.claude/skills/exporting-design/SKILL.md` (new): the workflows "Export screens" and "Sync the design system".
- Dependencies: `zod` 4.6.7 and `playwright-core` 1.63.0, pinned exactly; `bun audit` clean.
- `bunfig.toml`: `src/sandbox.ts` and `src/cli.ts` left out of coverage (wiring, rule 19).
- `CLAUDE.md`: the two sentences about "no package" and the typecheck, and the skill sentence in the section Design.
- `docs/architecture.md` (a matrix row and "Development tools"), `docs/tech-stack.md` (Zod and Playwright in use), `docs/code-conventions.md` (the scoped exception for dynamic code), `docs/screens/README.md` and `docs/design-system.md` (pointers; the first gap of #32 is closed).

## Tasks

Task 01: done in attempt 1 of 3 (commit `375bd51`), verified by a separate verifier with its own scripts.

- Criteria 1, 2, 5 and 13: unit tests written first (red runs recorded); `tokens-css` output `cmp`-equal to `docs/design/tokens.css`; the class map equals the approved input.
- Criterion 3: the verifier rendered 7 further desktop screens from all areas: no template remains, every class is defined in `bundle.css`, every selector returned a region.
- Criterion 4: the verifier's own TCP and UDP listeners got 0 hits from fetch, WebSocket, beacon, EventSource, WebRTC, image, XHR, iframe, popup, worker and navigation; the endless loop ended with the timeout error after 11.9 s.
- Criterion 7: the trial export of three sign-in screens worked; four gaps it found went into the skill.
- Criteria 8 to 11: pins, lockfile, audit, gates and documentation checked; typecheck now runs.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` instead of `028-design-export-skill` (harness).
2. Delivery follows K7 (change 029, merged into `main` after the Spec approval): ready after local gates and review; CI then.
3. The skill does not spell the owner's real name: it names the replacements by role and points to P7 of the contract for the exact strings; the order is full name, address, handle, first name, so the address does not become `Sam@example.com`. Please confirm.

## Review

Branch review cycle 1 of 3: **approve with suggestions**, 3 can-fix findings in error messages plus one record note (collected in #37), 8 suspicions without proof discarded, no sandbox escape found. Cross-family rule not met: every worker is an Anthropic model (implementer and verifier Opus 5.5, self-reported), in separate contexts.

- Head gates: `bun run check`, `bun run typecheck`, `bun test` (44 pass), `bunx lefthook run pre-push --force` (typecheck ran) and `bun audit`, all exit 0.
- Cold spec challenge (requested Fable 5.2, unavailable; effective Opus 5.5 as the agreed fallback): not-ready at `733f425`, all findings resolved; focused recheck at `ac34947`: ready.

Notes for the merge:

- This is the first workspace: from now on CI runs the typecheck instead of skipping it.
- After "ready", delivery pushes one record-only commit (the Delivery row of `log.md`); wait for its `ci` run before merging.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
