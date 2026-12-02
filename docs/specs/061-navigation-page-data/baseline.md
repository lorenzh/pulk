# Pre-change checks

Product base `062ac9ed8bd18af156b87d3c1af8d66ab356de35`. Only the new specification documents existed when these commands ran.

| Gate               | Result                                                                                          | Relevance                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| bun run check      | Passed, 417 files                                                                               | UI source, stories and tests are linted.                        |
| bun run boundaries | Passed, 3 workspaces and 201 files                                                              | Story and component imports cross directories.                  |
| bun run typecheck  | Passed                                                                                          | The public component and story contracts are typed.             |
| bun test           | Passed with CI Bun 1.4.5, 500 tests, 3,445 assertions, 99.83% function and 99.76% line coverage | All component and catalog behaviour, including prior consumers. |
| bun audit          | Deferred to branch head                                                                         | The change adds no dependency.                                  |

The initial sandbox run could not start the browser server and the CI-Bun subprocess tests could not capture error output there. Run these checks in an environment permitting local subprocesses and a loopback listener.

Chromium drift passed at the same product base. It compared 1,110 cases, 8,922 parts, 7,050 reduced-motion parts, 990 focused parts and 42 focused menu rows. It reported zero differences and zero errors and detected its injected deviation.
