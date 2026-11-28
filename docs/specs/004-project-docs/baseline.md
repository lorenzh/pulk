# Baseline: 004-project-docs

**Captured at:** f1f3240 — Merge pull request #2 from lorenzh/001-constitution. Commands were run on the branch before task 01; the branch differs from f1f3240 only under `docs/specs/`.

| Command                              | Result                                                                | Relevant to                            |
| ------------------------------------ | --------------------------------------------------------------------- | -------------------------------------- |
| `bun run check`                      | exit 0                                                                | every task                             |
| `bunx lefthook run pre-push --force` | exit 0; typecheck skipped by condition, test passes with no test file | task 02, branch head                   |
| `bun run typecheck`                  | exit 2, TS18003 (known-red)                                           | branch head, record only               |
| `bun test`                           | exit 1, 0 test files (known-red)                                      | branch head, record only               |
| `bun audit`                          | exit 0, no vulnerabilities, needs the network                         | record only; not a gate of this change |
