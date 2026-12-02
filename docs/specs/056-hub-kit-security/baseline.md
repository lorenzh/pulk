# Baseline

**Commit:** `1c6ac1acb6ace0b952d099b7b864ccfb732e4326` (Merge pull request #59).
**Captured:** 2026-11-30 in a clean detached checkout before any implementation.
**Toolchain:** Bun 1.4.5, installed with the existing frozen workspace lockfile.

## Affected surface

| Surface                                                         | Tasks |
| --------------------------------------------------------------- | ----- |
| Workspace registration, public kit exports and HTTP composition | 01    |
| Daemon authentication, message dispatch and sending             | 02    |
| Browser live admission, fan-out and local event listeners       | 03    |
| Workspace README and existing architecture documentation        | 04    |

## Commands and results

| Command                         | Relevance                                                                            | Result                                                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `bun install --frozen-lockfile` | Workspace registration and reproducible installation                                 | Passed, 145 packages installed.                                                                             |
| `bun run check`                 | Scans TypeScript, Markdown, naming and workspace boundaries                          | Passed, 283 files checked by Biome and 118 source files across 3 workspaces checked by the boundary script. |
| `bun run typecheck`             | The root TypeScript project will include the new workspace                           | Passed.                                                                                                     |
| `bun test --pass-with-no-tests` | Existing suite and coverage floor. New kit tests become available with each task.    | Passed, 221 tests in 35 files with no failures.                                                             |
| `bun audit`                     | Required branch-head dependency gate. No dependency changes in the baseline capture. | Deferred to branch head.                                                                                    |
| `bun run drift`                 | Required branch-head gate. The catalogue inputs are outside this change.             | Deferred to branch head. Requires Chromium.                                                                 |
| `bun run e2e`                   | No end-to-end command or deployable app at this base. This change adds a library.    | Inapplicable.                                                                                               |

No known-red baseline checks. Raw command output is in the preparation session evidence.
