# Task 01 implementation comparison

Two cold workers implemented the same packet at `cb83965`. A third worker reviewed the anonymous implementations, fixtures and measured results. Scores are out of five per criterion.

| Candidate | Correctness and coverage | Simplicity | Maintainability | Test quality | Total |
| --------- | -----------------------: | ---------: | --------------: | -----------: | ----: |
| A         |                        2 |          3 |               3 |            4 |    12 |
| B         |                        4 |          4 |               4 |            4 |    16 |

The judge selected B. It binds the actual component props before the editable args, passes the positive asymmetric-union fixture and enforces a complete props object. A failed type checking on three diagnostics, including widened string literals in its props builder. Both passed the unit suite, workspace boundaries, the 1,110-case drift check and the original markup comparison. Both initially failed Biome.

The judge requested four changes before verification: split the complex story-definition closure and clear Biome findings, prove the type fixtures with mutations, exercise simultaneous constraint failures and assert that clearing a required label preserves the last valid URL. The selected candidate received these requests. Task 01 records verification at the resulting revision.
