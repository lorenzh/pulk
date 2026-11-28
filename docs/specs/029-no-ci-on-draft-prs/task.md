# Task 01: Do not run CI on draft pull requests (draft, Specify in progress)

**Origin:** minor-lane request (issue #29, https://github.com/lorenzh/pulk/issues/29)
**Status:** open

## Goal

No job that does work runs while a pull request is a draft; the runs start when the pull request is marked ready; the documents describe the new delivery order.

## Current state at `6138629`

- `.github/workflows/ci.yml` and `.github/workflows/audit.yml` run on `pull_request` without a filter, so every push to a draft pull request starts a run of `ci` and of `audit`. `ci.yml` also runs on `push` to `main`; `audit.yml` also runs daily.
- The constitution (section 6, row "PR requirements", amendments K2 to K4) says: "The job `ci` of the head commit is green before the PR is marked ready"; the cadence row "Publication verified" records the conclusion of each CI job; "PR mode": "Draft before the Spec gate; the same PR is marked ready at successful handover". `docs/ci.md` lists the triggers and the delivery notes. The review method of rule 17 quotes the CI result of the reviewed head. Every verifier of changes 003 to 019 waited for the runs of a draft pull request before marking it ready.
- Another session works on issue #26 in parallel (branch `ccr-9773bbea-czu6mt`, draft pull request #27, change folder `docs/specs/026-design-system-docs/`, constitution amendment K6). Both changes edit the constitution; the later one must update its branch and keep both rows.

## Research (2026-11-28, on a throwaway branch `029-proof-draft` with modified copies of both workflows; branch and pull request #30 are deleted/closed again)

The modification: `on.pull_request.types: [opened, synchronize, reopened, ready_for_review]` and, on the job, `if: ${{ github.event_name != 'pull_request' || !github.event.pull_request.draft }}`.

| #   | Step                                                                                                                              | Observed                                                                                                                                                                                                                                                              |
| --- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | A draft pull request is opened                                                                                                    | The workflow runs conclude `skipped`; `gh pr checks` shows `ci` and `audit` as "skipping"; `mergeStateStatus` is CLEAN. A job skipped by its own condition counts as success for a required check; a draft cannot be merged anyway                                    |
| 2   | The pull request is marked ready                                                                                                  | A new run of both workflows starts at once (event `pull_request`, action `ready_for_review`) and concludes `success` on the same head commit                                                                                                                          |
| 3   | The pull request is converted back to draft and a commit is pushed                                                                | The new runs conclude `skipped` on the new head commit                                                                                                                                                                                                                |
| 4   | A manually dispatched run (`workflow_dispatch` added to the throwaway `ci.yml`, started with `gh workflow run CI --ref <branch>`) | It concludes `success` on the head commit of the draft branch, although the default branch's `ci.yml` has no such trigger (the file of the ref is used). The pull request's check list still shows the skipped `ci` of the pull request event, not the dispatched run |

Not tested: a ready pull request that receives a new push (standard `synchronize` behaviour), a merge in the short window between marking ready and the start of the run, the effect on pull request #27.

## Resolved decisions

| #   | Question | Answer | Source | Acceptance impact |
| --- | -------- | ------ | ------ | ----------------- |
