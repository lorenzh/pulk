---

title: Architecture decision records
description: When pulk needs an architecture decision record, how ADR files are named, when they are written and approved, and why an accepted ADR is only superseded, never edited.
tags: [adr, architecture, tech-stack, security]
keywords: [architecture decision record, adr template, numbering, supersede, specify, spec approval, decision record]
---

# Architecture decision records

An architecture decision record (ADR) records one decision, its context and its consequences.

## When an ADR is required

Constitution rule 14 says:

> An ADR under `docs/adr/`, written during Specify and approved with the spec, is needed for:
> replacing or removing a choice listed in `docs/tech-stack.md`; changing a dependency rule,
> the design of the pulk protocol, pairing, authentication, command approval, or an open point
> of `docs/architecture.md` or `docs/security.md`; changing a fixed rule of `docs/security.md`; and lowering the
> coverage threshold, raising the complexity limit, or disabling a boundary rule of section 4.
> Adding a library under rule 13 needs no ADR.

## File names

- An ADR file is named `NNNN-kebab-title.md`, with a number of four digits.
- Numbers count from `0001`.
- [`0000-template.md`](0000-template.md) is the template; copy it to start a new ADR.
- Every ADR opens with the frontmatter block of constitution rule 18. The template carries a placeholder block, and the `managing-docs` skill finds an ADR by its tags and keywords.

## Writing and approval

- An ADR is written during Specify, in the same change as its spec.
- The ADR is approved together with its spec.
- Spec approval sets the status of the ADR to `accepted`.

## Changing a decision

- An accepted ADR is never edited.
- To change an accepted decision, write a new ADR that supersedes it.
- When a later ADR supersedes it, only the Status line of the old ADR changes, to `superseded by NNNN`; nothing else in it is edited.
