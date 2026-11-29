# Plan competition — 047-design-system-components

Constitution rule 16 (rated high). Two cold planners wrote independent plans from the approved spec at `9df9f4b`; a cold judge scored them blind as X and Y. Fable 5.2 is unavailable until 2026-12-01, so all three roles ran on Opus 5.5 (`claude-opus-5-5`, self-reported) in separate contexts; the limitation is recorded. The main session anonymised the plans and kept the key; plan A was X, plan B was Y. The adopted plan is A; plan B is deleted.

## Scores (1–5)

| Dimension        | X (A) | Y (B) |
| ---------------- | ----- | ----- |
| Coverage         | 5     | 4     |
| Executability    | 5     | 3     |
| Artifact safety  | 4     | 5     |
| Constitution fit | 4     | 4     |
| Simplicity       | 3     | 4     |
| Total            | 21    | 20    |

**Winner:** X (plan A).

## Decisive reasons

- Y hard-coded a wrong class-map digest (`ee7a37c1…afed85`; the judge recomputed `54d36830…3d83b` with the test's own method), so its test-first step and criterion 2 of task 02 could not pass; X computes the digest from the intended map.
- Y let task 01 change `preview.html` of 17 existing components, against spec B1 ("nothing else in the artifact changes"); X forbids it.
- Y missed the replacement trap `data-dev` → `data-device` (a plain replace corrupts the 120 existing `data-device` attributes into `data-deviceice`); X names and checks it.
- Y treated a second Design System version (32) as a technical execution decision, departing from criteria 10–11; X asks the Spec approver.
- X's commands held up in the judge's spot checks (approved-blob line ranges, the 73-class list, the `jq` fields, the `compare.py` edit, the checker output lines, the section placements, the 196/143 batch counts).

## Carried from Y into X as plan-review findings

1. A pre-publish probe: run `computed.ts` on the baseline renders with `data-dev="` → `data-device="` against the candidate stylesheet; 38 checks find their element and all 38 must pass before the irreversible Design System publish.
2. Read before publishing: `list` with `scope: "files"` and `read` with `url`, then compare the listing with the base; the Artifact tool refuses a publish to an artifact the session has not read.
3. The judge procedure of the `lorenzh:competing-implementations` skill for the task competitions (score table, one winner fix review naming loser strengths to adopt, `blind-packet.mjs` for task 02), as rule 16 asks.
4. Optional: account for all 133 table-I patterns in task 03 instead of 20 spot checks; competitor folders as local git repositories with a `base` commit as the rollback source.

## Blocking gaps of the winner

- Publish without a read (finding 2).
- No stylesheet check before the first publish (finding 1).
- A fallback publisher for task 03 (X E4) departs from spec B2 step 6 ("the worker that wrote the artboards publishes them"): this needs the Spec approver's decision.
- The judge rubric (finding 3).

Simplicity note: X's `tools/apply` reproducibility criterion, a rollback for task 01 and ten execution decisions are acceptable; the plan review may trim them.
