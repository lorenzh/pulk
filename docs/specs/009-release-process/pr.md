## In one minute

- Das Issue #9 verlangt Entscheidungen, kein Werkzeug: Versionierung, Changelog und Verteilung von Hub und Daemon werden als ADRs festgehalten. Gebaut wird nichts davon; dafür gibt es später eigene Änderungen.
- Die drei ADRs liegen schon in diesem PR (Status „proposed") und werden mit dieser Freigabe zu „accepted". Du gibst also den Text der Entscheidungen frei, nicht nur ihre Überschriften.
- Version: eine SemVer-Version für das ganze Produkt (Hub, Daemon, UI), Tag `vX.Y.Z`, erstes Release `0.1.0`, vor 1.0 darf jede Minor-Version brechen, `1.0.0` setzt du bewusst. Das Protokoll behält seine eigene Versionsnummer.
- Changelog und Ablauf: `changesets`. Jede spürbare Änderung bringt eine Datei `.changeset/*.md` mit (Stufe plus Text), ein CI-Check meldet eine fehlende. Bei jedem Merge auf `main` hält eine Action eine Release-PR aktuell (Version plus `CHANGELOG.md` im Wurzelverzeichnis). Dein Merge der Release-PR setzt den Tag `vX.Y.Z` (ein Workflow-Schritt, nicht changesets) und löst das Release aus. Reine Werkzeug-Pakete wie `design-export` gehören nicht zur Produktversion.
- Bekannte Stolpersteine stehen als Folgen in den ADRs: die Release-PR startet mit dem Standard-Token kein CI und bräuchte ein Token einer GitHub-App (ein Secret); die Action wird per Commit-SHA festgelegt; Mechanik wird beim Bauen gegen das Werkzeug geprüft.
- Verteilung: Hub als Container-Image in der GitHub Container Registry (Linux amd64 und arm64), Daemon als Einzel-Binary (`bun build --compile`) für Linux und macOS, x64 und arm64, als Anhang des GitHub-Releases mit Prüfsummen. Windows ist nicht dabei. Update: Binary neu laden. Wie der Hub einen veralteten Daemon erkennt, wird erst mit dem Protokoll entschieden.
- Nightly: Jeder Stand von `main` erzeugt ein Nightly (Image-Tag `nightly` und `sha-<commit>`, Vorab-Release `nightly`); es meldet `<letztes Release>-nightly.<Commit>`. Ein Release `vX.Y.Z` ändert sich nie.
- Der Umsetzungs-Task ändert vier Dokumente: `docs/architecture.md` (offener Punkt entschieden, Verweis auf die ADRs), `docs/tech-stack.md` (Abschnitt „Releases", geplant), `docs/security.md` (neuer offener Punkt: Signierung und Update-Pfad) und den Index in `docs/README.md`.
- Nicht dabei: Constitution, Workflows, Abhängigkeiten, Windows, Signierung, Protokoll-Kompatibilität.
- Bitte prüfen: die ADR-Texte, vor allem Version pro Produkt, Release-PR mit changesets, Plattformen und Nightly.

## Status

Delivered and marked ready after the local gates and the review (constitution K7). The contract and the three ADRs were approved by Lorenz Hilpert on 2026-11-29 at `d919d2a`; the approval commit set the ADRs to `accepted`. After ready, CI and Audit passed on `88b5c5b` (runs 46250073606 and 46250073626). The record commit that follows starts them again; the job `ci` must be green on the final head before the merge.

- Contract: [docs/specs/009-release-process/task.md](https://github.com/lorenzh/pulk/blob/009-release-process/docs/specs/009-release-process/task.md#minor-lane-approval-contract)
- Review: [docs/specs/009-release-process/review.md](https://github.com/lorenzh/pulk/blob/009-release-process/docs/specs/009-release-process/review.md)
- Log: [docs/specs/009-release-process/log.md](https://github.com/lorenzh/pulk/blob/009-release-process/docs/specs/009-release-process/log.md)

## What changes

- `docs/adr/0001-one-semver-version-and-changesets.md`, `0002-hub-image-and-daemon-binary.md`, `0003-nightly-build-of-main.md`: three new ADRs, status `accepted` (written in Specify, approved with the spec).
- `docs/architecture.md`: the open point "How the daemon is distributed and updated" is removed; a short section "Distribution" links the three ADRs.
- `docs/tech-stack.md`: a section "Releases" with five rows, each `planned` and linked to its ADR.
- `docs/security.md`: a new open point, the signing of release artifacts and the security of the update path of the daemon.
- `docs/README.md`: one index line per ADR.

Nothing is built: no workflow, dependency, constitution or `CLAUDE.md` change.

## Tasks

Task 01: done in attempt 1 of 3, verified by a separate verifier with its own commands.

- Criterion 1: the ADRs differ from the presented version `d919d2a` only in the status lines; template sections in order; found by the documentation script.
- Criteria 2–5: each document diff holds exactly the lines of P3 to P6.
- Criterion 6: Windows only as "not built" or as an alternative; only the tag pattern `vX.Y.Z`; no image or binary name outside the ADRs.
- Criteria 7–8: every relative link resolves; check and pre-push green; only the allowed files changed.
- Criterion 9: the npm registry, the downloads API and the advisory database re-read on 2026-11-29; no difference to ADR 0001.

## Review

Branch review cycle 1 of 3: **approve with suggestions**, 0 needs fix, 0 should fix, 1 can fix. Two suspicions without proof discarded. Cross-family rule not met: implementer Sonnet 5.5, verifier and reviewer Opus 5.5 (self-reported), in separate contexts.

- Can fix, for the owner: two nightlies of the same day sort by commit hash, not by build order (ADR 0003). The ADR is accepted and is not edited; a later ADR can add a time or run number if ordering between nightlies matters.
- The technical claims of the ADRs were checked against the tools: changesets `fixed`, `ignore` and `privatePackages`, the default changelog generator, the `GITHUB_TOKEN` limit, and the SemVer order of a nightly against its releases.
- Head gates: `bun run check`, `bunx lefthook run pre-push --force` (54 tests) and `bun audit`, all exit 0.

## Execution decisions

1. E1: `main` moved (PRs #42 and #43) after the branch started. The branch is a draft, so the verifier merged `main` into it with a normal merge; the two sides share no file.

Closes #9

🤖 Generated with [Claude Code](https://claude.com/claude-code)
