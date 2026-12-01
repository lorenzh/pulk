# Catalog implementation coverage

Each packet criterion maps to the contract below. The packet carries the runnable check and the concrete expected result. The Plan and baseline are committed at `0fd3e2b` and `0f4bc75` respectively.

| Contract / decision                                                                  | Packet criterion                                                                                  |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Story declarations and type safety                                                   | [01.1](tasks/01-story-contract.md#criteria-and-verification)                                      |
| Single registry and pilot migration                                                  | [01.2](tasks/01-story-contract.md#criteria-and-verification)                                      |
| Shareable URLs and invalid combined props                                            | [01.3](tasks/01-story-contract.md#criteria-and-verification)                                      |
| Live validity and source JSX                                                         | [01.4](tasks/01-story-contract.md#criteria-and-verification)                                      |
| Registry coverage and documentation metadata                                         | [02.1](tasks/02-catalog-migration.md#criteria-and-verification)                                   |
| Bulk and isolated drift compatibility                                                | [02.2](tasks/02-catalog-migration.md#criteria-and-verification)                                   |
| Drift caller boundary                                                                | [02.3](tasks/02-catalog-migration.md#criteria-and-verification)                                   |
| Sidebar, presets, controls and JSX                                                   | [03.1](tasks/03-interactive-shell.md#criteria-and-verification)                                   |
| Canvas and device isolation                                                          | [03.2](tasks/03-interactive-shell.md#criteria-and-verification)                                   |
| Dialog and keyboard                                                                  | [03.3](tasks/03-interactive-shell.md#criteria-and-verification)                                   |
| Style and startup                                                                    | [03.4](tasks/03-interactive-shell.md#criteria-and-verification)                                   |
| Catalog and Adding a component                                                       | [04.1](tasks/04-documentation.md#criteria-and-verification)                                       |
| Full delivery checks                                                                 | [04.2](tasks/04-documentation.md#criteria-and-verification)                                       |
| K15, isolated routing and reviewed change rating                                     | All four packets, section “Checks and execution agreement”; tasks 01 and 03 require competitions. |
| Post-approval live validity and F6/device defaults                                   | 01.3, 01.4, 03.1–03.3                                                                             |
| Frozen public components, Bun toolchain, no external browser suite, no #61 migration | Rules and write boundaries of all four packets                                                    |

Every numbered criterion above appears in exactly one packet. Verify the complete migration against the frozen baseline before allowing the new registry to serve as an expectation. Final correctness checks combined behavior at branch head.

Task 02 also closes the task 01 numeric round-trip carry. The edit and route fixtures check plain-decimal formatting. See the [execution decision](spec.md#execution-decisions).
