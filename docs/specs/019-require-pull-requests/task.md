# Task 01: Require pull requests for main (draft, Specify in progress)

**Origin:** minor-lane request (issue #19, https://github.com/lorenzh/pulk/issues/19)
**Status:** open

## Goal

`main` accepts changes only through a pull request, `ci` is mandatory for everyone, and nobody has to review.

## Current state at `e5cbf88`

- The protection of `main` reads back: required check `ci` (app 15368), `strict` true, `enforce_admins` true, force pushes and deletion blocked, `required_pull_request_reviews` absent, no restrictions; `gh api repos/lorenzh/pulk/rulesets` returns `[]`. `docs/ci.md` and the constitution say that a commit with a green `ci` can still be pushed directly (change 017).
- The repository is owned by a user account, not by an organization. The token of the session has the scopes `repo`, `workflow`, `read:org`, `project`, `gist` and belongs to the owner, who has admin rights; there is no second account.

## Research (2026-11-28, on a throwaway branch `protection-test` of this repository; every artifact is deleted again)

| #   | Experiment                                                                                                                                                 | Result                                                                                                                                                                                                                                                                                                            |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Classic protection with `required_pull_request_reviews: {required_approving_review_count: 0}` and `enforce_admins: true`                                   | Accepted. A direct commit by the admin owner through the contents API is rejected: "Changes must be made through a pull request. Required status check "ci" is expected."                                                                                                                                         |
| 2   | Classic protection with `bypass_pull_request_allowances: {users: ["lorenzh"]}`                                                                             | Rejected by GitHub: "Only organization repositories can have users and team restrictions" (HTTP 422). A bypass list is not available on this repository.                                                                                                                                                          |
| 3   | A repository ruleset on `protection-test` with the rule `pull_request` (0 approvals) and no bypass actor, next to the classic protection without a PR rule | Created. A direct push of a commit that has a green `ci` (the head of a pull request) as the admin owner: rejected, "Changes must be made through a pull request" (push declined due to repository rule violations).                                                                                              |
| 4   | The same ruleset with the bypass actor `{actor_type: RepositoryRole, actor_id: 5, bypass_mode: always}` (the admin role)                                   | Accepted. A direct commit without a green `ci`: rejected by the classic protection ("Required status check "ci" is expected"), so `ci` stays mandatory for the owner. A direct push of the commit with a green `ci`: accepted (the output still prints the notice "Changes must be made through a pull request"). |
| 5   | Who the bypass covers                                                                                                                                      | Experiment 4 was run with the owner's token, the same credentials that agents use in this setup; so an agent that runs with this token has the owner's exemption. The behaviour of other users cannot be tested: there is no second account.                                                                      |

Not tested: a ruleset on `main` itself, the merge button with 0 approvals, other roles, a machine user, a GitHub App.

## Resolved decisions

| #   | Question | Answer | Source | Acceptance impact |
| --- | -------- | ------ | ------ | ----------------- |
