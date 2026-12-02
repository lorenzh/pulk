# Baseline

The staging branch starts at main `66ea9ac`. The two source exports were checked file by file against the SHA-256 values returned by the Claude Artifacts connector. The pre-change bundle in both projects and the repository has SHA-256 `49b9fcb1f92ee9bc27258343158c933924847fc11052c6272f18f6450bfe5a29`.

| Measurement                                  |     Before |
| -------------------------------------------- | ---------: |
| Screens project files / artboards            |  356 / 352 |
| Design System project files                  |         81 |
| Unclassed inline occurrences / patterns      | 2,459 / 91 |
| Differences in the local selector comparison |         22 |
| Exporter warnings across all artboards       |         78 |

The browser baseline covered 61,856 rendered elements. Injecting a margin in a negative-control fixture produced CSS and geometry failures. In a 60px chat frame, an uninterrupted identifier originally occupied 315px. In both management stylesheet families, error code computed to inline.
