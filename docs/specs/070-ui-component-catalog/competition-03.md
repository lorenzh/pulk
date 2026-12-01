# Task 03 implementation comparison

Two isolated workers implemented the same shell packet from `7cdca24`. A third worker reviewed the anonymous code, tests and Chromium observations.

| Candidate | Correctness and coverage | Simplicity | Maintainability | Test quality | Total |
| --------- | -----------------------: | ---------: | --------------: | -----------: | ----: |
| A         |                        3 |          3 |               4 |            3 |    13 |
| B         |                        4 |          4 |               3 |            4 |    15 |

The judge selected B. Both candidates kept the Dialog open through F6, live title editing and returning focus to the frame. Both retained the 1,110-case drift and markup baselines. B passed type checking and all 477 tests. Its remaining Biome finding concerned one validation function. A failed type checking on seven diagnostics and failed three tests about propagating edits. An immediate reload reproduced the loss of the newest label in A. Waiting for its delayed address write restored the correct label.

The judge required a simpler validation path, support for typing a fractional number without losing its trailing zero, and correct focus targets when entering the frame. It also asked for a tested or documented decision on address writes. The chosen candidate received those findings before independent verification. Task 03 records the outcome.
