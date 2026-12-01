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
