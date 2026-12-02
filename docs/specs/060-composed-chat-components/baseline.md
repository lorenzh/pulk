# Baseline

**Commit:** f2f7f35, 060-composed-chat-components: Draft the plan (code identical to `main` at `20f7a64`; only `docs/specs/060-composed-chat-components` differs)
**Captured:** 2026-11-30, before the first code edit
**Working tree:** clean; `bun install` was run in this worktree before the first push (the pre-push typecheck needs the dependencies)

## Affected surface

| Surface                                                          | From task | Added in cycle |
| ---------------------------------------------------------------- | --------- | -------------- |
| `packages/ui/src/components/**` (new files; `menu.tsx` extended) | 01–07     | initial        |
| `packages/ui/src/index.ts`, `packages/ui/src/styles.css`         | 01–07     | initial        |
| `packages/ui/demo/**` (cases, matrix, reference)                 | 01–07     | initial        |
| `packages/ui/package.json`, `bun.lock`                           | 07        | initial        |
| `packages/ui/README.md`, `docs/tech-stack.md`                    | 08        | initial        |

## Commands and results

| Command                                                          | Result                                | Notes                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bun run check`                                                  | pass                                  | Biome on 306 files plus the boundary check                                                                                                                                                                                                       |
| `bun run typecheck`                                              | pass                                  | `tsc --noEmit`                                                                                                                                                                                                                                   |
| `bun test`                                                       | pass (243 passed, 0 failed, 36 files) | coverage threshold met                                                                                                                                                                                                                           |
| `bun run boundaries`                                             | pass                                  | 3 workspaces, 119 files                                                                                                                                                                                                                          |
| `bun audit`                                                      | pass                                  | no vulnerabilities, 219 packages                                                                                                                                                                                                                 |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` | pass                                  | 564 cases, 1992 parts, 0 differences, 0 errors; self-test named the injected deviation. Without the variable the run fails to launch: the cached Playwright browser is `chromium_headless_shell-1223`, `playwright-core` 1.63.0 wants build 1243 |

## Known-red at baseline

None. Environment note for every worker: run the drift check with `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium`.

## Re-capture log

| Date | New commit | Reason |
| ---- | ---------- | ------ |
