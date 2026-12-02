# Branch review

## Cycle 1

The two cold Taube reviewers received independent briefs at `67a75a8`, based on `aad8aeb`. The comprehension reviewer saw the product diff and criteria. The correctness reviewer also received the approved contract, coverage, baseline, carry notes and measured checks.

Comprehension rated the change clear. Correctness requested fixes. The coordinator confirmed the reported live-state issue with Chromium and checked all generated examples against the repository TypeScript configuration.

| Finding                                                          | Evidence at the reviewed commit                                                                                                                                                                                                     | Destination                                  |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Four live controls updated the URL and JSX before the preview.   | Switch and Checkbox stayed unchecked, SegmentedControl stayed on System and ToolCall stayed expanded. Reloading the edited URL showed the expected state in all four cases.                                                         | Task 03 preview and task 02 stateful stories |
| A picker offered values its preset rejected.                     | Both the machine and harness OptionCard pickers offered the same six values. Each group only accepts its own values.                                                                                                                | Task 02 preset choices                       |
| Copied Composer callbacks did not type-check.                    | Compiled all 185 copied examples, including 25 standalone modules, against the public package. Nine Composer presets failed with `exactOptionalPropertyTypes`. A supplied callback was typed as possibly undefined.                 | Task 02 source examples                      |
| Numeric Icon preset order and README wording were ambiguous.     | JavaScript enumerates these integer-like keys as 10, 12, 14 and 16. The original source literal listed them in reverse. The README also described a nonblank title without distinguishing author guidance from registration checks. | Tasks 02 and 04                              |
| Two permanent sidebar assertions were tied to the baseline size. | Both compared the registry size to the literal 29. A new component would fail a valid catalog.                                                                                                                                      | Task 03 sidebar tests                        |
| The execution-policy change needs context in the PR.             | The requester permanently approved all Taube targets while approving and extending the execution policy for this issue. The approval, amendments K14/K15 and rationale are in the Spec and Constitution.                            | Delivery description                         |

At this commit `bun run check`, `bun run typecheck`, `bun test` (491 pass), `bun run boundaries` and `bun audit` all passed. Chromium drift was clean for 1,110 cases and 8,922 parts, its self-test detected the injected difference, and the full markup comparison reported zero mismatches. Remote workflows skipped the draft as configured.

### Corrections

Changing an initial value resets the affected preview instance. Editing unrelated fields preserves the instance. Chromium verified that the four live states now agree with reloading the same address. Each OptionCard picker offers only its three accepted values. All 185 generated examples, including 25 complete modules, compile against the public package under the project TypeScript settings. The nine Composer presets now require a defined callback when they pass one.

The Icon declaration follows its existing numeric enumeration order. The author guide documents that order and distinguishes the title guidance from registration checks. Sidebar tests derive the expected count from the registry.

## Cycle 2

The independent Taube comprehension and correctness reviewers assessed the correction at `0d7bdf3` against `67a75a8`. Comprehension rated the delta clear. Correctness returned clean after tracing reset keys, per-preset choices, callback imports, the Icon order and documentation. Its combined verdict required confirmation of browser and markup compatibility.

The comprehension reviewer questioned whether the Checkbox row test changed its starting value. The rows preset starts checked. The same test failed on the previous code (expected false, received true) and passed on the corrected code. The baseline count comes from the independently measured registry and browser traversal. The permanent sidebar tests compare the navigation against the registry as it grows. The strict compilation below covers the optional-callback question across the whole catalog. Invalid incoming options keep their documented fallback.

| Verification at `0d7bdf3`                           | Result                                                                                                                                                                                                                    |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frozen Bun 1.4.5 installation and real demo startup | Verified on this branch with the same dependency inputs                                                                                                                                                                   |
| `bun run check` and `bun run boundaries`            | 415 files checked, boundaries passed across three workspaces and 201 source files                                                                                                                                         |
| `bun run typecheck` and `bun test`                  | Typecheck passed, 500 tests passed across 62 files                                                                                                                                                                        |
| `bun audit`                                         | 220 packages checked, zero vulnerabilities                                                                                                                                                                                |
| Generated example compilation                       | All 185 examples compiled against the public package under the project TypeScript settings, including 25 standalone modules. All 14 examples of the four corrected stateful stories omit React's reset key from the copy. |
| Chromium on the running demo                        | Visited all 29 destinations, checked presets, clipboard, viewports, keyboard editing in an open dialog, Back/Forward, invalid links, all four live state changes and both sets of OptionCard choices                      |
| `bun run drift`                                     | 1,110 cases, 8,922 parts, 7,050 reduced-motion parts, 990 focused parts and 42 focused menu rows. Zero differences or errors. The positive self-test detected the injected difference.                                    |
| Ordered DOM comparison with the pre-change baseline | All 1,110 cases matched after normalization of generated React IDs.                                                                                                                                                       |

**Outcome.** Clean after two cycles. All four tasks passed verification. The final PR explains the separately approved execution-policy amendments. The remaining delivery checks are the hosted PR state and workflows, recorded in the change log.
