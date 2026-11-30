# Plan competition

The judge received anonymous plans A and B, the same brief, and the approved Spec at `7c21518`. A won with 18 of 20 points. B scored 12 of 20.

| Criterion              | A                                                                                                                             | B                                                                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Acceptance coverage    | 5. Exercises bot and conversation ownership, both delivery paths, and the future remote-binding review.                       | 4. The resource fixture covers a bot only. The remote-binding review requirements are missing.                             |
| Correctness and tests  | 4. Measures domain effects and deliveries. The link between mounted routing and invocation context needed a precise contract. | 3. Has measurable dispatch denials. Its public route pipeline leaves the CSRF verdict for state-changing requests unclear. |
| Project standards      | 5. Retains the Hono-compatible boundary, high-task competitions, security review and branch-head drift check.                 | 2. Proposes a custom route boundary and defers the required drift check beyond branch head.                                |
| Quality and simplicity | 4. One workspace and four tasks. Requires a clearer route handoff.                                                            | 3. Good rejection observations. Adds a second workspace and a broader public-route rate limit.                             |

The judge's consolidated fix was to make the selected handler and authorized method and path explicit. The adopted plan requires handler and context assertions across two mounts with the same relative path, a method mismatch, public and private requests, and CSRF denial. It also requires zero handler calls and domain effects for unknown daemon types or invalid payloads.

The competition covered the proposed plans and their project constraints. Runtime compatibility, tests and CI follow later.
