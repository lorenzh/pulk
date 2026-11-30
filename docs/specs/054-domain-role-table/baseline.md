# Baseline

**Commit:** `4542e525d6a19dbf3297f88c86fbd7874b76c3ec` — 054-domain-role-table: Plan review complete
**Captured:** 2026-11-30, before the first implementation edit
**Working tree:** clean (only prior SDD artifact commits; `packages/check-boundaries` identical to `origin/main` behaviour)

## Affected surface

| Surface                                                                          | From task | Added in cycle |
| -------------------------------------------------------------------------------- | --------- | -------------- |
| `packages/check-boundaries/src/{matrix,check,errors,fixture,index}.ts` and tests | 01        | initial        |
| `packages/check-boundaries/README.md`                                            | 02        | initial        |
| `docs/architecture.md` (Development tools; domain-rules check table)             | 02        | initial        |
| `docs/CONSTITUTION.md` (§7 Allowed surfaces, Stable bindings, amendments)        | 02        | initial        |

## Commands and results

| Command                              | Result                 | Notes                                                  |
| ------------------------------------ | ---------------------- | ------------------------------------------------------ |
| `bun run check`                      | pass                   | Biome clean; `boundaries: ok (2 workspaces, 37 files)` |
| `bun run typecheck`                  | pass                   | `tsc --noEmit`                                         |
| `bun test packages/check-boundaries` | pass (70 pass, 0 fail) | coverage ~99.72% lines                                 |
| `bun run boundaries`                 | pass                   | `boundaries: ok (2 workspaces, 37 files)`              |
| `bun test` (full)                    | pass (126 pass)        | last pre-push on this commit                           |

## Known-red at baseline

None.

## Re-capture log

| Date | New commit | Reason |
| ---- | ---------- | ------ |
