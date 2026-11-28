# Add the AGPL-3.0 license

Closes #7

## In one minute

- pulk bekommt eine Lizenz: die GNU Affero General Public License, Version 3 (AGPL-3.0). Du hast sie gewählt.
- Die Datei `LICENSE` im Wurzelverzeichnis enthält den offiziellen Text von gnu.org, Zeichen für Zeichen, ohne Änderung und ohne Copyright-Zeile.
- `package.json` bekommt eine einzige neue Zeile: `"license": "AGPL-3.0-only"`. „Only" heißt: nur Version 3. Eine spätere AGPL-Version gilt nur, wenn die Rechteinhaber es beschließen; bei fremden Beiträgen ohne Beitragslizenzvereinbarung (CLA) bräuchtest du deren Zustimmung.
- Kurz gesagt: Wer eine geänderte Fassung von pulk als Dienst anbietet, muss deren vollständigen Quelltext den Nutzern des Dienstes anbieten.
- Es gibt keine Datei-Kopfzeilen mit Lizenzhinweis; `LICENSE` und das Feld in `package.json` sind der Hinweis. Das kannst du später per Spec ändern.
- Die erlaubten Abhängigkeits-Lizenzen aus der Constitution (MIT, Apache-2.0, BSD, ISC, 0BSD) sind meiner Einschätzung nach mit der AGPL-3.0 vereinbar. Das ist keine Rechtsberatung und nicht geprüft.
- Offen: Die Lizenzen indirekter Abhängigkeiten prüft noch niemand (Hinweis in Issue #15).
- Unverändert: kein Code, keine Abhängigkeit, kein Dokument. Das Repo bleibt privat; die Veröffentlichung bereitet Issue #15 vor.
- Bitte prüfen: `AGPL-3.0-only` steht nur im Feld von `package.json`. Der Lizenztext selbst (§ 14) erlaubt jede Version, wenn das Programm keine nennt; ohne Datei-Kopfzeilen und ohne Copyright-Zeile ist das Feld der einzige Hinweis. Keine Datei-Kopfzeilen und kein Copyright-Name in `LICENSE`. Pakete in `apps/` und `packages/` entscheidest du, wenn das erste existiert.

## Status

Delivered, ready for the owner's merge. The minor contract was approved by Lorenz Hilpert on 2026-11-28 at `dd6357e`.

- Contract: [docs/specs/007-license/task.md](https://github.com/lorenzh/pulk/blob/007-license/docs/specs/007-license/task.md#minor-lane-approval-contract)
- Review: [docs/specs/007-license/review.md](https://github.com/lorenzh/pulk/blob/007-license/docs/specs/007-license/review.md)
- Log: [docs/specs/007-license/log.md](https://github.com/lorenzh/pulk/blob/007-license/docs/specs/007-license/log.md)

## What changes

- New `LICENSE` with the unmodified text of the GNU Affero General Public License, version 3, from gnu.org.
- One line in `package.json`: `"license": "AGPL-3.0-only"`, directly after `"private": true,`.
- Nothing else: no code, no dependency, no document.

## Tasks

Task 01, Choose the license: done in attempt 1 of 3, commit `26a2962`; verify met, task review clean.

| #   | Criterion                                            | Evidence                                                                                                                          |
| --- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `LICENSE` is the gnu.org text byte for byte          | fresh download, `cmp` exit 0; sha256 `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0`; 661 lines                |
| 2   | One added line in `package.json`                     | `git diff c1b10f0 -- package.json`: one `+` line, no `-` line; `bun -e` prints `AGPL-3.0-only`                                    |
| 3   | Lockfile unchanged                                   | `bun install --frozen-lockfile` exit 0; `bun.lock` not in the diff                                                                |
| 4   | Formatter leaves the change as it is                 | `bun run fix`: no fixes; `bun run check` exit 0                                                                                   |
| 5   | Only `LICENSE` and `package.json` outside the folder | `git diff --name-status c1b10f0 -- . ':!docs/specs/007-license'`: `A LICENSE`, `M package.json`                                   |
| 6   | Job `ci` green on the head                           | CI run 46131457240 on `26a2962`: job `ci` success (check, typecheck, test)                                                        |
| 7   | No document contradicts the license                  | `grep -rIn -i 'licen[cs]e' docs CLAUDE.md SECURITY.md .github` outside `docs/specs/`: only constitution rule 13; no update needed |

## Execution decisions

None.

## Review

- Outcome: clean, verdict `approve`, cycle 1 of 3, checked head `26a29628efd6e976e0891bddb8eae68577c68293`; 0 findings.
- CI on the checked head: CI run 46131457240, job `ci` success; Audit run 46131457228, job `audit` success.
- Head gates: `bun run check` exit 0; `bun install --frozen-lockfile` exit 0, no change; pre-push hook exit 0; `bun audit` exit 0, no vulnerabilities. `bun run typecheck` and `bun test` by hand are known-red (no TypeScript file, no test file yet), as in the baseline.
- `AGPL-3.0-only` is a valid, non-deprecated SPDX identifier and matches the version 3 text.
- Limits: all agents are Anthropic models, so there is no cross-provider review (author, challenger, implementer and verifier ran in separate contexts). The compatibility of the allowed dependency licenses is the author's inference, not legal advice. Publication preparation, including the license check of transitive dependencies, is issue #15. The `audit` job was green at the checked head; a red `audit` job on a later head would be named in the delivery record and does not block.

## Run it

From the repository root:

```sh
bun install
bun run check
```

Both exit 0. There is no app to start yet.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
