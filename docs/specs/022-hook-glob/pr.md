Closes #22

## In one minute

- Der `pre-commit`-Hook prüft heute nur `js, jsx, ts, tsx, json, jsonc, css`. Biome prüft in `bun run check` (und damit in CI) auch `.mts`, `.cts`, `.mjs`, `.cjs`, Markdown und YAML. Eine schlecht formatierte `.mts`-, `.md`- oder `.yml`-Datei kommt deshalb durch den Commit und fällt erst in CI auf (nachgestellt).
- Deine Entscheidung: Markdown und YAML kommen dazu, der Hook prüft, was `bun run check` prüft.
- Vorschlag: Der Hook verliert seine Dateiliste (`glob`) und gibt alle gestagten Dateien an Biome. Biome wählt selbst aus (seine Sprachen, `files.includes`, `.gitignore`) und überspringt den Rest. So kann die Liste nicht wieder auseinanderlaufen. `docs/design/` bleibt ausgenommen und byteweise gleich (nachgeprüft).
- Dokumente: `CLAUDE.md` und die Constitution (Regel 5, Abschnitt 4) sagen nicht mehr „ohne Markdown“. Neue Constitution-Ergänzung K10 (K9 ist von Change 010 vorgemerkt; wird 022 zuerst freigegeben, heißt sie K9).
- Bitte prüfen: das Weglassen der Liste statt einer längeren Liste (P1), der neue Text von Regel 5 und die Nummer K10.
- Unverändert: CI, `bun run check`, `biome.json`, `pre-push`, Abhängigkeiten.

## Status

Draft: the contract waits for Spec approval by Lorenz Hilpert. Nothing outside the change folder has changed yet.

- Contract: [docs/specs/022-hook-glob/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/022-hook-glob/task.md#minor-lane-approval-contract)
- Log: [docs/specs/022-hook-glob/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/022-hook-glob/log.md)

## Checks so far

- Cold spec challenge (Opus 5.5): not-ready at `c658011`. Blocking: the `.cjs` probe used `export`, a parse error in CommonJS. Resolved with a valid CommonJS probe; five non-blocking notes worked in. The challenger tried P1 in a scratch repo: every probe fixed, `docs/design/` unchanged, unknown and binary files skipped, partial staging, renames and paths with spaces handled, 3000 Markdown files in 2.1 s.
- Focused recheck at `0baaa79` (Opus 5.5): ready; the criteria run as written, red at the base and green with P1.
- Baseline at `026440f`: check, typecheck, 55 tests and pre-push pass.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/022-hook-glob`.

Note for the merge: change 010 (`010-package-boundary-script`, not yet approved) also edits `lefthook.yml`, `CLAUDE.md` and the Lefthook paragraph of constitution section 4; whichever merges second resolves a conflict there.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
