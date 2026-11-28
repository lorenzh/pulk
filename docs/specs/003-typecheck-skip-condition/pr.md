# Fix the condition that skips the typecheck

Closes #3

## In one minute

- Der Typecheck wird in `pre-push` und in CI übersprungen, solange Git keine TypeScript-Datei kennt. Die Bedingung hat zwei Fehler: Eine `.mts`- oder `.cts`-Datei mit Typfehler wird übersprungen (Fehler aus Issue #3). Und eine einzelne `.ts`-Datei im Wurzelverzeichnis, etwa `vite.config.ts`, startet den Typecheck, der dann mit TS18003 scheitert, weil `tsconfig.json` nur `apps` und `packages` einbezieht.
- Neu: Der Typecheck läuft genau dann, wenn Git unter `apps/` oder `packages/` eine `.ts`-, `.tsx`-, `.mts`- oder `.cts`-Datei kennt. Das ist dieselbe Menge, die `tsc` prüft. Dateien außerhalb von `apps/` und `packages/` (etwa `vite.config.ts` im Wurzelverzeichnis) prüft der Typecheck weiterhin nicht; das folgt aus `include` und bleibt so. Die Bedingung steht wörtlich gleich in `lefthook.yml` und in `.github/workflows/ci.yml`.
- Die Bedingung gehört zu `include` in `tsconfig.json`: Ändert sich `include`, muss sie mit. Das steht im Kommentar beider Dateien und in `docs/ci.md`.
- Nachweis: Die vier Fälle A bis D der Recherche laufen in einem Wegwerf-Verzeichnis mit dem echten Hook. Danach laufen zwei Wegwerf-PRs in CI: einer mit einer `.mts`-Datei mit Typfehler (der Schritt `typecheck` muss rot werden) und einer mit einer `.ts`-Datei im Wurzelverzeichnis (der Schritt muss überspringen und grün bleiben). Beide PRs werden danach geschlossen, ihre Branches gelöscht.
- Dokumente: `docs/ci.md` (zwei Stellen), `CLAUDE.md` (ein Satz) und die Constitution (Abschnitt 4, Ergänzung K5 mit einer Zeile in Abschnitt 8) nennen die neue Bedingung.
- Aus Issue #3: Befund 2 ist durch Änderung 004 schon erledigt. Befund 3 (falsche Zeilennummern in einem alten Prüfprotokoll) bleibt unverändert, weil das Protokoll Geschichte ist. Der PR schließt Issue #3, und ein Kommentar am Issue hält fest, wie die drei Befunde behandelt wurden. Ein Folge-Issue (#22) hält fest, dass das pre-commit-Muster von Biome `.mts` und `.cts` nicht abdeckt; das gehört nicht in diese Änderung.
- Unverändert: alle anderen Workflows und Hooks, `tsconfig.json`, Code.
- Bitte prüfen: der neue Constitution-Satz (K5), dass Befund 3 nicht geändert wird, und dass der Nachweis zwei Wegwerf-PRs braucht.

## Status

Pending Spec approval. Nothing here is approved yet.

- Contract: [docs/specs/003-typecheck-skip-condition/task.md](https://github.com/lorenzh/pulk/blob/003-typecheck-skip-condition/docs/specs/003-typecheck-skip-condition/task.md#minor-lane-approval-contract)
- Presented version: see `log.md`.

## What changes

- `lefthook.yml` and `.github/workflows/ci.yml`: the typecheck runs exactly when git tracks a `.ts`, `.tsx`, `.mts` or `.cts` file under `apps/` or `packages/` (the same set that `tsc` checks through `include` in `tsconfig.json`), with the same condition in both files.
- `docs/ci.md`, `CLAUDE.md` and the constitution (section 4, amendment K5 and one row in section 8) describe the new condition.
- Proof: the four cases of the research with the real hook in a throwaway copy, then two throwaway pull requests in CI.
- No other hook, workflow step or code.

## Tasks

Not started.

## Execution decisions

None.

## Review

Cold spec challenge (Opus 5.5, separate context; Fable 5.2 was unavailable): not-ready at `27fca30` with 1 blocking and 9 non-blocking findings; all resolved; focused recheck at `1d1cfe3`: ready.

## Run it

Pending technical work.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
