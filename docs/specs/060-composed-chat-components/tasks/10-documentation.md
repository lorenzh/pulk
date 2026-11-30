# Task 10: Documentation

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
**Complexity:** low — Documentation of what was built
**Implement tier:** quick (Sonnet 5.5, `sonnet`) · **Verify and task review tier:** quick (Sonnet 5.5, `sonnet`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

Documentation: the behaviour of AC12; rule 12, rule 18 of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC12; rule 12, rule 18. Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- packages/ui/README.md (all sections)
- docs/tech-stack.md (row of `radix-ui`, line 93)
- spec.md sections "New dependencies (rule 13)" and "Proposals to the project documents (rule 15)"
- the components added by Tasks 01–09 (`packages/ui/src/index.ts`)

## Files this task may change

- packages/ui/README.md
- docs/tech-stack.md
- docs/ files that the change made wrong or incomplete (not `docs/specs/`, not `docs/CONSTITUTION.md`, not `docs/design-system.md` or `docs/design/`)

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [ ] The README of `packages/ui` lists every new export (with its `hx-` counterpart and section) and the new `Menu` and `Dialog` options in its Components section, keeps its frontmatter (title, description, 3–6 tags, 5–10 keywords) and names `cmdk` among the dependencies (AC12, rules 11 and 18). — diff review; `bun run check`.
- [ ] `docs/tech-stack.md` names `cmdk` 1.1.1 for the command menu of `packages/ui` with the rule 13 exception D6 (a description of what was built, rule 15). — diff review.
- [ ] Every other `docs/` statement that the change made wrong or incomplete is updated, or the task records with evidence (a grep) that nothing else needs an update (rule 12). — grep output in the verify log.
- [ ] Gates: `bun run check` passes; branch head: `bun test`, `bun run typecheck`, `bun audit`, `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` pass.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
