# Component catalog baseline

**Commit:** `0fd3e2b8ffd42eedacd51a09d5c4b77a9432eb32` (reviewed implementation plan). This point includes the approved contract, routing amendment and plan. Only documentation changed since the observed product base `aad8aeb`. The workspace had no implementation edits when the commands started. Bun 1.4.5 matches CI. The drift runner used the installed Playwright Chromium with its normal launch path.

| Command from the repository root | Why it runs now                                                          | Observed baseline                                                                                                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bun run check`                  | Story code, tests, styles and docs affect lint and formatting            | Passed. Biome checked 382 files and made no fixes.                                                                                                                                   |
| `bun run typecheck`              | Story definitions and fixtures affect TypeScript inference and consumers | Passed, tsc exited 0.                                                                                                                                                                |
| `bun test`                       | The catalog adds pure functions and component checks                     | Passed, 367 tests in 52 files, zero failures, 1,090 assertions. Aggregate coverage was 99.83% functions and 99.76% lines.                                                            |
| `bun run boundaries`             | New imports can cross workspace boundaries                               | Passed, 3 workspaces and 177 files.                                                                                                                                                  |
| `bun run drift`                  | Both the derived registry and the drift page address change              | Passed: 1,110 cases, 8,922 parts, 7,050 reduced-motion parts, 990 focused parts, 42 focused menu rows, zero differences and zero errors. The self-test named its injected deviation. |
| `bun audit`                      | The plan adds no dependency or lockfile change                           | Deferred to branch head. If it fails there, run it against the original baseline and record the advisory delta.                                                                      |

No known red result among the captured gates. As a separate read-only inventory check, enumerating `Object.keys(catalog)`, the case keys per group and `overlayCaseIds()` yielded 29 groups, 185 presets and 120 isolated IDs. The other 990 IDs belong to the bulk page. The manual catalog and F6 checks exercise new behavior and run after the shell is implemented. Task 01 captures complete base markup before changing any case.

## Raw command evidence

The coordinator retained three local command logs. The SHA-256 digests identify the originals.

| Log                                                | SHA-256                                                            |
| -------------------------------------------------- | ------------------------------------------------------------------ |
| baseline-static.log (check, typecheck, boundaries) | `dec85e84248dd27adaedd0528e2dee0f767c91414a62bf5f562a8f80443cecc9` |
| baseline-unit.log                                  | `9b32f7ce7fb11b048e07f79fa1639ea565c5e76f6ba0dc9ca52056c4175f2dc4` |
| baseline-drift.log                                 | `6e90f4066d379df586aade4432a945c49d67e01d4ae18f30a8bfc9b7272eb798` |
