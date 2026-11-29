# Task 01: Documentation

**Origin:** plan
**Path:** normal
**Status:** pending
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended through K10 (`aa13034`)
**Complexity:** medium — five documents, two tables that must match the spec and ADR 0005 cell for cell, one of them read by the boundary script; no code, no contract consumed by code (plan, "Execution routing")
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** one-task verifier, standard (Opus 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort; models as named in the tiers
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Terminal failure: the PR stays a draft marked incomplete.

## Goal

The project documents say what ADR 0005 decided: `docs/architecture.md` as B2, `CLAUDE.md` as B3, and `docs/tech-stack.md`, `docs/code-conventions.md` and `docs/README.md` as B4 fix it. This is the documentation task of rule 12 and the only task of the change; rule 15 makes it the task that applies the approved proposals.

## Execution decisions

None.

# Context packet

## Rules in force

| Source                    | Rule, verbatim or as it applies here                                                                                                                                                                                                                                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Constitution §3.1, §3.2   | Code comments, commit messages, branches, PR title, body and comments use English. SDD artifacts use English.                                                                                                                                                                                                                              |
| Constitution §3.3         | Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.                                                                                                                                                                                                                                                                      |
| Constitution §3.5         | Biome formats and lints every file it covers, including Markdown and YAML. Changed files pass `bun run check`.                                                                                                                                                                                                                             |
| Constitution §3.7         | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                                                                                                                     |
| Constitution §3.9         | Pure documentation and configuration changes are exempt and use an executable observation instead.                                                                                                                                                                                                                                         |
| Constitution §3.12        | The last task of every change is the documentation task. It updates the `README.md` of each affected package and the project documentation under `docs/` (not `docs/specs/` and not this file) wherever the change made them wrong or incomplete, and creates a missing README. If nothing needs an update, it records that with evidence. |
| Constitution §3.15        | The documentation task of that change updates the documents. A worker who finds that the documents must change in substance beyond the approved proposals asks the Spec approver.                                                                                                                                                          |
| Constitution §3.18        | Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10). The `managing-docs` skill is not installed in this environment (checked 2026-11-29); criterion 13 checks the frontmatter instead.         |
| Constitution §3.20        | No secret enters the repository, a log, or an SDD artifact.                                                                                                                                                                                                                                                                                |
| Spec, execution agreement | Anything that contradicts or goes beyond ADR 0005, B1 to B5, decisions 1 to 8 or P1 to P9 in substance (a package, a side, a matrix cell, a rule between domains, a constraint) is asked of the Spec approver: stop and report it, do not decide it. Wording inside the documents is technical: decide and name it in your report.         |
| Spec, B1                  | ADR 0005 is `accepted`; nothing in it changes after approval. Do not edit it, also not to fix a typo: report it instead.                                                                                                                                                                                                                   |
| Plan                      | No local paths in repository files. Do not commit, push or write to GitHub; leave the edits in the working tree.                                                                                                                                                                                                                           |

## Traps found while planning

- The boundary script reads the **first** Markdown table after `## Dependency rules` as the matrix (`packages/check-boundaries/src/matrix.ts`). The matrix of B2 must stay that first table; the role table, the domain rules and the check table come after it under `###` subsections. A `###` heading does not end the search, a `## ` heading does. A role table placed first fails `bun run check` with exit code 2.
- Criterion 5 counts `daemon-kit`, `<d>-daemon`, `<domain>-daemon` and `DaemonModule` in `docs/architecture.md` and expects `0`, also in a negation. Say what the daemon is ("one app, cut by responsibility; it has no domain packages"), never what it is not by those names. Do not copy the ADR's "Alternatives considered" into the document.
- Criterion 5 counts bullets that start with `- **C1 ·` … `- **C5 ·`: write C1 to C5 as in the ADR's Context, one bullet each, with the source "(source: owner, 2026-11-29)" once in the lead-in.
- The role table must equal the ADR's in content (criterion 4 normalizes spaces and dashes only). Copy it from the ADR, including the header cell `Row imports column`, the backticks and the em dashes.
- `docs/architecture.md`, `docs/tech-stack.md`, `docs/code-conventions.md` and `docs/README.md` already carry 10 keywords, the maximum. A new keyword replaces one.
- Criterion 6 greps for the file name `0005-cut-workspaces-by-domain`, so the four files link the ADR by its path (`docs/adr/0005-cut-workspaces-by-domain.md` from `CLAUDE.md`, `adr/0005-cut-workspaces-by-domain.md` from `docs/`), not by "ADR 0005" alone.
- B2 asks for a section "Domain packages" under "Components" and a subsection "Domain packages" under "Dependency rules". To keep the two anchors apart, the headings are fixed: under "Components" ``### Domain packages (`packages/<domain>-<side>`)``; under "Dependency rules" `### Domain packages` (the role table), `### Domain rules` (C1 to C5, the nine rules, then the check table) and `### Development tools`, in that order. Criterion 5 checks exactly these.
- Router: ADR 0005 (accepted, unchanged) names TanStack Router in its consequences, and change 050 proposes ADR 0007, which replaces those words. The text this task adds to `docs/architecture.md` names no router: it says "code-based route tree" (or "routes composed in code"). Criterion 8 checks it. Text that another change already merged into the document stays as it is.
- Other changes may reach `main` first (049: `CLAUDE.md`, `docs/code-conventions.md` "Files and names" and frontmatter, `docs/tech-stack.md`, the `packages/ui` section of `docs/architecture.md`; 050: rows in the founding decisions of `docs/tech-stack.md`, the `apps/web` section and the open points of `docs/architecture.md`, the `CLAUDE.md` Layout bullet). The main session merges `main` into the branch before this task starts; build on what is there, keep their text, and add B2 to B4 to it. Criteria compare with `HEAD`, the commit the task starts from.
- Nothing may say that a domain package or kit exists, or that the script checks C1 or C5 now. `Status: target state` stays at the top of `docs/architecture.md`.

## Spec text (verbatim copy of the approved contract, version `67ee9fe`)

#### B2 · `docs/architecture.md`

Proposed under rule 15 (see "Proposed changes to project documents"). The documentation task applies:

- **Overview:** one paragraph that the hub and web libraries are cut by domain around a layered kernel and the daemon stays one app, linking ADR 0005.
- **Components:** `apps/hub` and `apps/web` become composition roots: each passes its side's domain modules to its kit and holds no domain logic. `apps/daemon` stays one app, cut by responsibility (process start, the approval module, the hub connection), and imports the `-core` packages for message schemas; the adapters, one per harness, stay in `packages/acp` only. Every permission request goes from the adapter to the approval module of `apps/daemon`, and only that module answers the agent, after the hub has recorded the approval and sent it (`docs/security.md` rule 1). The "Must not" lines follow the matrix below. `packages/protocol` and `packages/db` lose what moves to the domains (ADR 0005, decision 3). New sections for `packages/hub-kit` and `packages/web-kit`, and one section "Domain packages" that names the three sides, the five domains with the data each owns, and the naming rule.
- **Dependency rules:** the first table after the heading, the same in content (Biome may realign the columns):

  |                             | protocol | db  | acp | ui  | shared | hub-kit | web-kit |
  | --------------------------- | -------- | --- | --- | --- | ------ | ------- | ------- |
  | `apps/hub`                  | no       | no  | no  | no  | yes    | yes     | no      |
  | `apps/web`                  | no       | no  | no  | yes | yes    | no      | yes     |
  | `apps/daemon`               | yes      | no  | yes | no  | yes    | no      | no      |
  | `packages/protocol`         | —        | no  | no  | no  | yes    | no      | no      |
  | `packages/db`               | no       | —   | no  | no  | yes    | no      | no      |
  | `packages/acp`              | no       | no  | —   | no  | yes    | no      | no      |
  | `packages/ui`               | no       | no  | no  | —   | yes    | no      | no      |
  | `packages/shared`           | no       | no  | no  | no  | —      | no      | no      |
  | `packages/hub-kit`          | yes      | yes | no  | no  | yes    | —       | no      |
  | `packages/web-kit`          | yes      | no  | no  | no  | yes    | no      | —       |
  | `packages/design-export`    | no       | no  | no  | no  | no     | no      | no      |
  | `packages/check-boundaries` | no       | no  | no  | no  | no     | no      | no      |

  Under it, a subsection "Domain packages" with the role table of ADR 0005, decision 6, identical in content; a subsection "Domain rules" with C1 to C5 (source: owner, 2026-11-29) and the nine rules of decision 5; and the check table of decision 7. The subsection "Development tools" says that the script does not know domain packages yet, that none can be added until the follow-up of B5 (named by its issue number) lands, and that review checks the domain rules until then.
- **Daemon–hub connection:** messages are envelopes from `packages/protocol` whose payload schemas come from the `-core` of the domain that owns the message type; the hub dispatches by type to the owning module, and a module sends to a daemon through the `send(machineId, message)` capability of `hub-kit` (ADR 0005, decision 4), which reports "not delivered" when the machine is not connected.
- **Live updates:** unchanged in substance: the browser uses HTTP for every request and action; the one WebSocket, held by `web-kit` and served by `hub-kit`, carries only live updates from the hub; modules publish to it.
- **Data:** each entity is listed under its owning domain; no foreign key and no join across domains; table names start with the domain name; migrations run at hub start in the order of registration, one ledger per module; a reference to a removed row of another domain fails closed.
- **Open points:** a new point "What happens to an event when the hub stops between the commit and the listener (future ADR); proposed default: an outbox row written in the same SQLite transaction as the change"; the RPC point names rule 9 of ADR 0005 (the HTTP contract is Zod schemas in `-core` with a small typed client; `hono/client` is not used).

#### B3 · `CLAUDE.md`

Proposed under rule 15. The section "Layout" gains one bullet: hub and web libraries are cut by domain into `packages/<domain>-<side>` (`core`, `api`, `ui`) around the kernel (`protocol`, `db`, `acp`, `ui`, `shared`, `hub-kit`, `web-kit`); the apps only compose; the daemon is one app; link to ADR 0005 and to the dependency rules of `docs/architecture.md`. The sentence "The repository is a monorepo skeleton with one development tool, the workspace `packages/design-export`" names both development tools, because it is wrong since change 010.

#### B4 · Other documents

Proposed under rule 15:

- `docs/tech-stack.md`, founding decisions: the row "Fine package cut" becomes "Domain packages around a layered kernel" with the reason "A feature lives in one domain; a domain stays extractable; the boundary script checks domains and sides once it reads the role table; see ADR 0005."
- `docs/code-conventions.md`, "Files and names": one bullet "A domain package is named `@pulk/<domain>-<side>`, with `<side>` one of `core`, `api`, `ui` (ADR 0005)."
- `docs/README.md`: one index line for ADR 0005, and the glossary terms "domain" and "kernel".

#### B5 · GitHub

Requests for the main session; this spec performs none of them:

- Before the documentation task, file the follow-up issue "Check domain packages against the role table" with the headings of the planned-work form: the script reads the role table, derives the rows and columns of every `<domain>-<side>` workspace and the apps' domain cells, rejects a `-core` cycle, keeps the ADR 0004 format for the other rows; it blocks the first domain package. Its number goes into `docs/architecture.md` (B2), as in change 006 (E2).
- At delivery, comment on #34 that `packages/ui` is a kernel library under ADR 0005, with its matrix row; on #50 that rule 9 of ADR 0005 drops `hono/client` (a small typed client on the `-core` Zod schemas takes its place) and that the `-ui` routes are composed in code with TanStack Router, not file-based across packages; on #49 that its rules for `*-api`, `*-ui` and the daemon match ADR 0005. With the follow-up issue for the closed #10, this meets the criterion of #48 that #10 and #34 name the packages they apply to.

#### Failure and boundary cases

- A role table placed as the first table under `## Dependency rules` fails `bun run check` with exit code 2 (its header cell `Row imports column` is not empty), so the role table never comes first. A label such as `` `packages/<d>-core` `` alone is accepted by the label pattern; the role table is still not read as the matrix.
- A role table in `docs/architecture.md` that differs in content from the one in ADR 0005 fails the change.
- An ADR that names any status other than `proposed` before approval, or that changes after approval except its status line, fails the change.
- A document that says domain packages exist, that the script checks C1 or C5 before the follow-up lands, or that names `<domain>-daemon` or `daemon-kit` as planned, fails the change.

#### Trust boundaries (rule 20)

- **Browser–hub.** Threat: a module mounts a route without authentication; one domain trusts another domain's ID without checking the owner; a browser sends a message over the WebSocket that no one validates. Considered: routes sit behind the authenticator unless marked public (decision 4); a query filters by the owner from the `Context` (rule 6, `docs/security.md` rule 2); a cross-domain owner check fails closed when the row is missing or the contract call fails (rule 7); CSRF and `Origin` checks are applied by `hub-kit` to every module; the browser WebSocket carries only hub-to-browser live updates, so no browser message reaches a handler.
- **Hub–daemon.** Threat: a message type handled by two modules, or a payload that reaches a handler unparsed. Considered: one owner per message type, a duplicate stops the hub at start; the owning `-core` schema parses the payload before the handler; the envelope keeps the size limit.
- **Command approval.** The gate of `docs/security.md` rule 1 stays whole: `approvals-api` records the approval and sends it with the `send` capability of `hub-kit`; the adapters in `packages/acp` hand every permission request to the approval module of `apps/daemon`, which alone answers the agent and answers "allow" only after that record has arrived. An undelivered message leaves the request unanswered.
- No fixed rule of `docs/security.md` changes.

#### Proposed changes to project documents (rule 15)

| Document                   | Change                                | Reason                                                                  | ADR        |
| -------------------------- | ------------------------------------- | ----------------------------------------------------------------------- | ---------- |
| `docs/architecture.md`     | B2                                    | The dependency rules and the components change                          | 0005       |
| `CLAUDE.md`                | B3                                    | The layout names the domain cut; the development-tool sentence is stale | 0005       |
| `docs/tech-stack.md`       | B4, the founding decision row         | "Fine package cut" is replaced by the domain cut                        | 0005       |
| `docs/code-conventions.md` | B4, one naming bullet                 | Package names of domain packages                                        | 0005       |
| `docs/README.md`           | B4, index line and two glossary terms | Index of ADRs; new terms                                                | not needed |

## Files to read

| Path                                                                             | Why                                                                                                                                                                                             |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/adr/0005-cut-workspaces-by-domain.md`                                      | The source of every statement: C1 to C5 (Context), decisions 1 to 7, the role table (decision 6), the nine rules (decision 5), the check table (decision 7), `HubModule`, `UiModule` and `send` |
| `docs/specs/048-domain-packages/spec.md`                                         | The approved contract; sections B2 to B5, failure cases, criteria 3 to 9, resolved decisions and P1 to P9                                                                                       |
| `docs/architecture.md`, `docs/security.md`                                       | The document to change, and the fixed rules (1, 2, 6, 8, 9) that its new text must keep whole; `docs/security.md` itself does not change                                                        |
| `CLAUDE.md`, `docs/tech-stack.md`, `docs/code-conventions.md`, `docs/README.md`  | The other documents to change                                                                                                                                                                   |
| `packages/check-boundaries/README.md`, `packages/check-boundaries/src/matrix.ts` | How the matrix is read; whether the README becomes wrong (rule 12)                                                                                                                              |
| `docs/specs/048-domain-packages/plan.md`                                         | Hand-off order and routes                                                                                                                                                                       |

## Files this task may change

- `docs/architecture.md`
- `CLAUDE.md`
- `docs/tech-stack.md`
- `docs/code-conventions.md`
- `docs/README.md`
- `packages/check-boundaries/README.md` and `packages/design-export/README.md`, only to correct a statement that this change made wrong (rule 12); otherwise unchanged, with the reason in the report

**Out of bounds:** every other file, in particular `docs/adr/0005-cut-workspaces-by-domain.md`, `docs/security.md`, `docs/CONSTITUTION.md`, `docs/specs/048-domain-packages/spec.md` and all code. The verifier writes the verify log and task review of this file; the main session writes `log.md`.
**Workspace:** the worktree of branch `048-domain-packages`. Run every command from its root. Do not commit; leave the edits in the working tree, so `HEAD` is the commit the task starts from. If the main session merges `main` into the branch between attempts, the verifier re-runs every criterion against the new `HEAD`.

## Acceptance criteria

Run `ADR=docs/adr/0005-cut-workspaces-by-domain.md` and `N=<the number on the line ISSUE-NUMBER below>` first. Each criterion is an executable observation (rule 9 exemption); a criterion marked READ is a reading of the named text against the spec, with the lines quoted in the report.

- [ ] 1. Spec criterion 3: the machine-read matrix is the one of B2, and the script reads it. `bun run boundaries` exits 0 and prints `boundaries: ok (2 workspaces, …)`, and this prints nothing:

  ```sh
  norm() { tr -s ' ' | sed 's/-\{3,\}/---/g'; }
  diff <(awk '/^## Dependency rules$/{f=1;next} f&&/^\|/{print;t=1;next} t{exit}' docs/architecture.md | norm) \
       <(awk '/^### B2 /{f=1;next} f&&/^  \|/{sub(/^  /,"");print;t=1;next} t{exit}' docs/specs/048-domain-packages/spec.md | norm)
  ```

- [ ] 2. Spec criterion 4: the role table is the same in both files; this prints nothing, and `role docs/architecture.md | wc -l` prints `8`:

  ```sh
  role() { awk '/^\| Row imports column/{f=1} f&&/^\|/{print;next} f{exit}' "$1" | tr -s ' ' | sed 's/-\{3,\}/---/g'; }
  diff <(role "$ADR") <(role docs/architecture.md)
  ```

- [ ] 3. The check table of ADR decision 7 is under "Dependency rules"; this prints `11` (header, separator, nine rows) and the `diff` prints nothing or only lines that add the follow-up's number to a cell:

  ```sh
  chk() { awk '/^\| Constraint or rule/{f=1} f&&/^\|/{print;next} f{exit}' "$1" | tr -s ' ' | sed 's/-\{3,\}/---/g'; }
  chk docs/architecture.md | wc -l; diff <(chk "$ADR") <(chk docs/architecture.md)
  ```

- [ ] 4. Spec criterion 5: `grep -c '^- \*\*C[1-5] ·' docs/architecture.md` prints `5`; `grep -c 'source: owner, 2026-11-29' docs/architecture.md` prints at least `1`; `grep -c 'between the commit and the listener' docs/architecture.md` prints at least `1`; `grep -c 'daemon-kit\|<d>-daemon\|<domain>-daemon\|DaemonModule' docs/architecture.md` prints `0`.
- [ ] 5. Order under "Dependency rules": the matrix comes first, then the subsections. `awk '/^## Dependency rules$/{f=1;next} f&&/^## /{exit} f&&/^###? /' docs/architecture.md` prints exactly the three lines `### Domain packages`, `### Domain rules`, `### Development tools`, in that order, and ``grep -c '^### Domain packages (`packages/<domain>-<side>`)$' docs/architecture.md`` prints `1` (the Components section). "Domain packages" holds the role table; "Domain rules" holds C1 to C5, the nine rules of ADR decision 5 (numbered 1 to 9, in substance the same as the ADR) and then the check table. READ: each of the nine rules says what the ADR's rule says.
- [ ] 6. The follow-up of B5: `grep -c "#$N" docs/architecture.md` prints at least `1`; the subsection "Development tools" says that the script does not know domain packages yet, that none can be added until `#$N` lands, and that review checks the domain rules until then (READ, quote the sentences). `grep -c 'not yet filed\|<n>' docs/architecture.md` prints `0`.
- [ ] 7. B2 "Overview" and "Components": `grep -c 'adr/0005-cut-workspaces-by-domain.md' docs/architecture.md` prints at least `1`; ``grep -c '^### `packages/hub-kit`$' docs/architecture.md`` and ``grep -c '^### `packages/web-kit`$' docs/architecture.md`` each print `1`. READ: the Overview paragraph; `apps/hub` and `apps/web` as composition roots without domain logic; `apps/daemon` as one app cut by responsibility, importing the `-core` packages for message schemas, the adapters only in `packages/acp`, and every permission request going from the adapter to the approval module of `apps/daemon`, which alone answers the agent after the hub has recorded and sent the approval (`docs/security.md` rule 1); each "Must not" line agrees with the matrix and the role table; `packages/protocol` and `packages/db` lose what ADR decision 3 moves out; the Components section "Domain packages" names the three sides, the five domains with the data each owns, and the naming rule.
- [ ] 8. B2 "Daemon–hub connection", "Live updates", "Data", "Open points": `grep -c 'send(machineId, message)' docs/architecture.md` prints at least `1`; `grep -c 'hono/client' docs/architecture.md` prints at least `1`; ``grep -c 'schemas in `packages/protocol`' docs/architecture.md`` prints `0`. READ: payload schemas from the owning `-core`, dispatch by type to the owning module, "not delivered" when the machine is not connected; the browser uses HTTP for every request and action and the one WebSocket (held by `web-kit`, served by `hub-kit`) carries only live updates; each entity under its owning domain, no foreign key and no join across domains, table names start with the domain name, migrations at hub start in registration order with one ledger per module, a reference to a removed row fails closed; the new open point with the outbox as proposed default; the RPC point names rule 9 of ADR 0005. Router: `git diff HEAD -- docs/architecture.md | grep '^+' | grep -c 'TanStack'` prints `0`.
- [ ] 9. B3: `git diff -w HEAD -- CLAUDE.md` shows one new bullet in "Layout" (domain cut into `packages/<domain>-<side>` with the sides `core`, `api`, `ui` around the kernel `protocol`, `db`, `acp`, `ui`, `shared`, `hub-kit`, `web-kit`; the apps only compose; the daemon is one app; links to ADR 0005 and to the dependency rules of `docs/architecture.md`) and the corrected sentence that names both development tools, `packages/design-export` and `packages/check-boundaries`; no other line changes.
- [ ] 10. B4: `grep -c 'Fine package cut' docs/tech-stack.md` prints `0` and `grep -c '^| Domain packages around a layered kernel' docs/tech-stack.md` prints `1`, with the reason of B4; `docs/code-conventions.md` has the one naming bullet of B4 under "Files and names"; `docs/README.md` has one index line for ADR 0005 under `adr/` after the line for 0004, and `grep -c '^- domain: \|^- kernel: ' docs/README.md` prints `2`. `git diff -w HEAD -- docs/tech-stack.md docs/code-conventions.md docs/README.md` shows nothing else, apart from Biome's realignment of a table and a frontmatter description or keyword that the new content needs.
- [ ] 11. Spec criterion 6: `grep -l '0005-cut-workspaces-by-domain' CLAUDE.md docs/tech-stack.md docs/code-conventions.md docs/README.md` lists all four files.
- [ ] 12. Spec criterion 7: every relative Markdown link in the changed files resolves; this prints nothing:

  ```sh
  for f in "$ADR" docs/architecture.md CLAUDE.md docs/tech-stack.md docs/code-conventions.md docs/README.md; do
    grep -o '](\([^)]*\))' "$f" | sed 's/^](//;s/)$//;s/#.*//' | grep -v '^https\?:' |
      while read -r l; do [ -z "$l" ] || [ -e "$(dirname "$f")/$l" ] || echo "$f: broken $l"; done
  done
  ```

- [ ] 13. Spec criterion 9: frontmatter (rule 18); this prints nothing:

  ```sh
  for f in "$ADR" docs/architecture.md docs/tech-stack.md docs/code-conventions.md docs/README.md; do
    t=$(grep -m1 '^tags:' "$f" | tr -cd , | wc -c); k=$(grep -m1 '^keywords:' "$f" | tr -cd , | wc -c)
    grep -q '^title:' "$f" && grep -q '^description:' "$f" && [ "$t" -ge 2 ] && [ "$t" -le 5 ] && [ "$k" -ge 4 ] && [ "$k" -le 9 ] || echo "$f: frontmatter"
  done
  ```

- [ ] 14. Failure cases: `grep -l 'daemon-kit\|<d>-daemon\|<domain>-daemon\|DaemonModule' CLAUDE.md docs/tech-stack.md docs/code-conventions.md docs/README.md` prints nothing. READ over the five changed documents: no sentence says that a domain package, `hub-kit` or `web-kit` exists, or that the script checks C1, C5 or rule 8 before the follow-up lands.
- [ ] 15. Untouched files: `git diff --exit-code HEAD -- docs/adr/0005-cut-workspaces-by-domain.md docs/security.md docs/CONSTITUTION.md` exits 0, and `git log --format=%h 0a2151d..HEAD -- docs/adr/0005-cut-workspaces-by-domain.md` prints nothing (the ADR is unchanged since its acceptance); `git status --short` lists only the files of "Files this task may change", this task file and `docs/specs/048-domain-packages/log.md`.
- [ ] 16. Rule 12: the report names, for `packages/check-boundaries/README.md` and `packages/design-export/README.md`, either the statement it corrected or the reason it stays right (quote the lines that mention the matrix or a workspace).
- [ ] 17. Spec criterion 8: `bun run fix` leaves `git diff` unchanged; `bun run check` exits 0; `bun run typecheck` exits 0; `bun test` gives the baseline result that Preparation recorded in `log.md` for the commit the task starts from (125 pass, 0 fail at `a25b236`; no code changed).

## Baseline commands for this surface

**Captured at:** `a25b236` (log row "Baseline"); `git diff --stat a25b236 0a2151d` touches only `docs/adr/0005-cut-workspaces-by-domain.md` and the change folder, so it holds at `0a2151d`. Preparation re-runs it at the packet commit, and again after any merge from `main`, and records the result in `log.md`; that record is the baseline of criterion 17.

| Command             | Can this task break it?                                       | Baseline result                                   |
| ------------------- | ------------------------------------------------------------- | ------------------------------------------------- |
| `bun run check`     | yes — Biome formats Markdown; the script reads the new matrix | exit 0, `boundaries: ok (2 workspaces, 37 files)` |
| `bun run typecheck` | no — no TypeScript file changes                               | exit 0                                            |
| `bun test`          | no                                                            | exit 0, 125 pass, 0 fail                          |

**Known-red:** none.

## On success

- **Commit:** the files above that changed, this task file, `docs/specs/048-domain-packages/log.md`
- **Message:** `048-domain-packages task 01: Documentation`

## Verify log

| Attempt | Criteria met | Baseline held | Notes |
| ------- | ------------ | ------------- | ----- |

**Verifier:** pending
**Verdict:** pending

## Task review

Pending.

## Note from the main session

The follow-up issue of B5 ("Check domain packages against the role table") is filed by the main session before this task starts, and its number is written on the line below.

ISSUE-NUMBER: pending
