# Issue 61 branch review

Product head `882de296f77dabcfbf20ab5c262f161d8e0ab18b`. Baseline `062ac9ed8bd18af156b87d3c1af8d66ab356de35`. The [approved contract](https://github.com/lorenzh/pulk/blob/fae911f40715b77691eec4261ec6938bd340e2e5/docs/specs/061-navigation-page-data/spec.md) and [coverage map](coverage.md) cover six implementation packets.

## Independent review

In cycle one, Sonnet found the public behavior clear. Opus found one issue at `4276d135f38646611eababc71a6070f43329818a`. The catalog styled the breadcrumb link itself, so a plain link supplied to AppShell missed the 44 × 44px touch target. The shell now sizes links in its breadcrumb slot. The page example supplies an unstyled anchor and Chromium checks its target. The correction also covers repeated keyboard activation, the blocked bot label and the Settings focus fallback.

In cycle 2, Claude Sonnet reviewed comprehension and Claude Opus reviewed correctness independently. Both accepted the corrected branch. The task records document the source adaptations, including the phone footer in [task 04](tasks/04.md). The desktop device variant used in Settings is defined by the UI theme and tested in the style contract.

The reviewers also noted that the phone Settings Back control takes the opener position, the shell button sizes come from the composed controls, and tightly spaced interactive breadcrumbs can have overlapping touch targets. The public breadcrumb prop documents touch sizing. The Settings focus effect exits early when focus is intact. These observations were advisory.

## Verification

| Command or browser check                                   | Result at the product head                                                                                                                                                          |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bun install --frozen-lockfile`                            | Passed with CI Bun 1.4.5                                                                                                                                                            |
| `bun run check`, `bun run typecheck`, `bun run boundaries` | Passed                                                                                                                                                                              |
| `bun test`                                                 | 623 passed. All measured files exceeded or met the 80% function and line thresholds.                                                                                                |
| `bun audit`                                                | Passed                                                                                                                                                                              |
| `bun run drift`                                            | 1,296 cases, 10,384 parts, 8,328 reduced-motion parts, 990 focused parts and 42 focused menu rows. Zero differences and zero errors. The self-test detected the injected deviation. |
| Focused Chromium scripts                                   | Logo, AppShell, AuthCard, Page with ItemList, Settings, and GridList with DataTable passed.                                                                                         |
| Catalog routes                                             | The historical Button route, both isolated route forms and all eight new component pages passed.                                                                                    |

The baseline had 500 passing tests and 1,110 catalog cases. The added 31 presets run in both themes on all three devices. The shell and Page share responsibility for the head and scroll area. Settings composes that layout, and examples exercise the same device through preview, drift and copied source.

**Outcome** — Clean in cycle 2 of three. All six packets passed independent verification. Ready for handoff.
