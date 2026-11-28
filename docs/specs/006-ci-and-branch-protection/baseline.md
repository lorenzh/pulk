# Baseline: 006-ci-and-branch-protection

**Captured at:** 9c79e77 — Add architecture, tech stack, code conventions and documentation templates (#5). Commands were run on the change branch before task 01; it differs from 9c79e77 only under `docs/specs/`.

| Command                                              | Result                                                                | Relevant to |
| ---------------------------------------------------- | --------------------------------------------------------------------- | ----------- |
| `bun run check`                                      | exit 0                                                                | every task  |
| `bun install --frozen-lockfile`                      | exit 0, no lockfile change                                            | task 01     |
| `bunx lefthook run pre-push --force`                 | exit 0; typecheck skipped by condition, test passes with no test file | branch head |
| `bun run typecheck`                                  | exit 2, TS18003 (known-red)                                           | record only |
| `bun test`                                           | exit 1, 0 test files (known-red)                                      | record only |
| `bun audit`                                          | exit 0, no vulnerabilities, needs the network                         | task 01     |
| `gh run list --commit 9c79e77`                       | `[]` (no workflow exists)                                             | task 02     |
| `gh api repos/lorenzh/pulk/branches/main/protection` | HTTP 403, requires Pro or a public repository                         | task 04     |
