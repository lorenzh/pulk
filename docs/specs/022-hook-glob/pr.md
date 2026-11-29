Closes #22

## In one minute

- Der `pre-commit`-Hook prüft heute nur `js, jsx, ts, tsx, json, jsonc, css`. Biome prüft in `bun run check` (und damit in CI) auch `.mts`, `.cts`, `.mjs`, `.cjs`, Markdown und YAML. Eine schlecht formatierte `.mts`-, `.md`- oder `.yml`-Datei kommt deshalb durch den Commit und fällt erst in CI auf (nachgestellt).
- Deine Entscheidung: Markdown und YAML kommen dazu, der Hook prüft, was `bun run check` prüft.
- Vorschlag: Der Hook verliert seine Dateiliste (`glob`) und gibt alle gestagten Dateien an Biome. Biome wählt selbst aus (seine Sprachen, `files.includes`, `.gitignore`) und überspringt den Rest. So kann die Liste nicht wieder auseinanderlaufen. `docs/design/` bleibt ausgenommen und byteweise gleich (nachgeprüft).
- Dokumente: `CLAUDE.md` und die Constitution (Regel 5, Abschnitt 4) sagen nicht mehr „ohne Markdown“. Neue Constitution-Ergänzung K10 (K9 gehört Change 010, der vorher freigegeben wurde).
- Bitte prüfen: das Weglassen der Liste statt einer längeren Liste (P1), der neue Text von Regel 5 und die Nummer K10.
- Unverändert: CI, `bun run check`, `biome.json`, `pre-push`, Abhängigkeiten.

## Status

Delivered and marked ready after the local gates and the review (constitution K7). The contract was approved by Lorenz Hilpert on 2026-11-29 at `11c9fa4`. CI runs now; the job `ci` must be green before the merge.

- Contract: [docs/specs/022-hook-glob/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/022-hook-glob/task.md#minor-lane-approval-contract)
- Review: [docs/specs/022-hook-glob/review.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/022-hook-glob/review.md)
- Log: [docs/specs/022-hook-glob/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/022-hook-glob/log.md)

## What changes

- `lefthook.yml`: the `glob:` line of the `pre-commit` job is gone, with a two-line comment why; `run:`, `stage_fixed` and `pre-push` are unchanged. Biome picks the staged files it checks by `biome.json` and its languages.
- `CLAUDE.md`: the hook bullet describes the new coverage; the sentence "does not cover Markdown" is gone.
- `docs/CONSTITUTION.md`: amendment K10, rule 5 (the hook fixes what Biome can and rejects the commit when an error remains), the Lefthook sentence of section 4, and the section 8 row.

## Tasks

Task 01: done in attempt 1 of 3 (commit `7f759d0`), verified by a separate verifier with its own scratch repos.

- Criterion 1: at the base seven badly formatted probes (`.mts`, `.cts`, `.mjs`, `.cjs`, `.md`, `.yml`, `.yaml`) went in unformatted and a `.cjs` parse error was committed; with the change all seven are fixed and the parse error is rejected.
- Criteria 2 and 3: `docs/design/` byte-identical; unknown and binary files skipped; deletions, partial staging, renames and paths with spaces work.
- Criteria 4–7: the `lefthook.yml` diff is the glob line and the comment; only the three files; the documents read as P2–P5; check, typecheck, 55 tests, pre-push green. The commit itself ran the new hook on 5 Markdown and 1 YAML file.

## Review

Branch review cycle 1 of 3: **approve with suggestions**, 0 findings; the "with suggestions" only marks that CI could not run on the draft. The reviewer also committed 2,500 Markdown files (split into two Biome calls), unusual Markdown, a deletion next to an addition, and `Dockerfile`/`.sh`/`.toml` files. Legacy note, not blocking: Biome 2.6.9 turns a one-key frontmatter into a heading; it did so before in `bun run fix` and CI, and rule 18's four-key frontmatter is not affected. Four suspicions without proof discarded. Cross-family rule not met: implementer Sonnet 5.5, verifier and reviewer Opus 5.5 (self-reported).

- Head gates: `bun run check`, `bun run typecheck`, `bun test` (55 pass), `bunx lefthook run pre-push --force` and `bun audit`, all exit 0.
- K10 is right whichever merges first: change 010 was approved as K9 before 022.

Note for the merge: change 010 (`010-package-boundary-script`) also edits `lefthook.yml`, `CLAUDE.md` and the Lefthook paragraph of constitution section 4; whichever merges second resolves a conflict there. The head CI tests is the delivery commit with the review records; no further commit follows.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/022-hook-glob`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
