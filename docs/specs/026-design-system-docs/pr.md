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
- Constitution (Ergänzung K6):
  - Abschnitt 2 nennt `docs/design-system.md`, `docs/design/` und `docs/screens/` als Quelle für das UI-Design. Der Ablauf für Screens bleibt in `CLAUDE.md`. Die Artifacts sind nur noch der Ort der Design-Arbeit.
  - Regel 6 verweist auf `docs/design-system.md`.
  - Abschnitt 8 bekommt eine Zeile.
- `docs/code-conventions.md` verweist für UI-Code auf `docs/design-system.md` statt auf `CLAUDE.md`, und `docs/README.md` listet die beiden neuen Dokumente.
- Branch: Die Laufzeitumgebung schreibt den Branch `ccr-9773bbea-czu6mt` vor, nicht `026-design-system-docs`. Der Ordner heißt trotzdem `docs/specs/026-design-system-docs`; die Abweichung steht unter „Execution decisions“.
- Unverändert: Code, Workflows, die Artifacts selbst, `docs/architecture.md` (die sieben Bot-Zustände bleiben; `loading` ist nur eine Anzeige, kein Zustand).
- Bitte prüfen:
  - der Ablauf für Screens pro Feature (P5);
  - der K6-Text (P6);
  - dass Biome `docs/design/` auslässt (P2);
  - der Status „target state“ für `docs/design-system.md` (P3);
  - die Einordnung als „kleine Änderung“ (Kopf der Spec).

## Status

Delivered, ready for the owner's merge. The contract was approved by Lorenz Hilpert on 2026-11-28 at `2b77e52`.

- Contract: [docs/specs/026-design-system-docs/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/026-design-system-docs/task.md#minor-lane-approval-contract)
- Review: [docs/specs/026-design-system-docs/review.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/026-design-system-docs/review.md)
- Log: [docs/specs/026-design-system-docs/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/026-design-system-docs/log.md)

## What changes

- `docs/design-system.md` (new, English): principles, all 64 color tokens per theme, the bot states with English and German words, typography, sizes, language, logo, avatars, 28 icons, motion, and the 33 components with structure and an HTML example. Status: target state.
- `docs/design/` (new): `tokens.json` and `bundle.css`, byte-identical to Design System artifact version `1795899304-43e7`; `tokens.css`, generated from `tokens.json` in the format of proposal P1.
- `docs/screens/README.md` (new): the format of a feature's screen file. No screens yet.
- `CLAUDE.md`: the section "Design references" becomes "Design": build from `docs/`; screens enter per feature; the artifacts are where design work happens; the rules that shape the code.
- `docs/CONSTITUTION.md`: amendment K6 (section 2 row and sentence, rule 6, section 8 row).
- `docs/README.md` and `docs/code-conventions.md` point to the new documents.
- `biome.json`: `docs/design` is excluded, so the copies stay byte-identical.

## Tasks

Task 01, Put the design system into the repository: done in attempt 1 of 3 (commit `732af44`), verified by a separate verifier with its own scripts.

- Criteria 1 and 2: both copies `cmp`-equal to the snapshot; the verifier's own generator from the P1 text reproduces `tokens.css` byte for byte.
- Criterion 3: 33 component headings, 243 class selectors with 0 misses (token-aware match), 64 color rows, 8 state rows, 28 icons with path data, the `globals.css` block equal to the source; five components compared with their German guides.
- Criteria 4 to 10: Biome skips `docs/design`; `bun run check` exit 0; only the 10 allowed files changed; every "artifact" hit judged; 42 relative links resolve; frontmatter and findability checked.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` instead of `026-design-system-docs`, because the cloud session's harness allows pushes only to that branch. The change folder keeps the name `docs/specs/026-design-system-docs`.
2. The amendment is numbered K6, not K5: change 003 (#23) took K5 and reached `main` after the Spec approval. The content is unchanged.

## Review

Branch review cycle 1 of 3: **approve with suggestions**, 2 can-fix findings (collected in #32), 5 suspicions without proof discarded. Cross-family rule not met: every worker is an Anthropic model (implementer and verifier Opus 5.5, self-reported), in separate contexts.

- Head gates: `bun run check` exit 0; `bunx lefthook run pre-push --force` exit 0; `bun audit` exit 0.
- Cold spec challenge (requested Fable 5.2, unavailable; effective Opus 5.5 as the agreed fallback): not-ready at `7995d75`, all findings resolved; focused recheck at `2b515ce`, corrected.

Notes for the merge:

- The design system's `tokens.json` still carries three older notes that disagree with its README and stylesheet (chat line height 24 vs 22px, message gap 32 vs 22px, `idle` mark "cursor bar" vs "large grey dot"). The documents copy each source as written; the fix belongs in the artifact and a later copy.
- After "ready", delivery pushes one record-only commit (the Delivery row of `log.md`). It starts a new run; wait for it before merging.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
