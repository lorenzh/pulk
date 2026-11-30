# Baseline

**Commit:** 87e4899, 034-packages-ui: Plan technically complete (code identical to `main` at `0d2ea41`; only docs under `docs/specs/034-packages-ui` and `docs/CONSTITUTION.md` differ)
**Captured:** 2026-11-30, before the first code edit
**Working tree:** clean apart from the log row of the Plan step; `bun install --frozen-lockfile` was run in this worktree (12 packages)

## Affected surface

| Surface                                                                                | From task | Added in cycle |
| -------------------------------------------------------------------------------------- | --------- | -------------- |
| `packages/ui/**` (new workspace)                                                       | 01–06     | initial        |
| `package.json`, `bun.lock`, `tsconfig.json`, `bunfig.toml`, `biome.json`, `.gitignore` | 01        | initial        |
| `packages/design-export/src/sandbox.ts` (one comment)                                  | 01        | initial        |
| `docs/tech-stack.md`, `docs/code-conventions.md`, `CLAUDE.md`                          | 06        | initial        |

## Commands and results

| Command              | Result                                | Notes                                      |
| -------------------- | ------------------------------------- | ------------------------------------------ |
| `bun run check`      | pass                                  | Biome on 189 files plus the boundary check |
| `bun run typecheck`  | pass                                  | `tsc --noEmit`                             |
| `bun test`           | pass (126 passed, 0 failed, 13 files) | coverage threshold met                     |
| `bun run boundaries` | pass                                  | 2 workspaces, 37 files                     |
| `bun audit`          | pass                                  | no vulnerabilities, 50 packages            |
| `bun run drift`      | not applicable                        | the script does not exist yet              |

## Known-red at baseline

None.

## Re-capture log

| Date | New commit | Reason |
| ---- | ---------- | ------ |
