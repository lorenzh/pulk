---

title: "0001 One SemVer version and changesets"
description: "pulk has one SemVer version for hub, daemon and web UI, and releases through changesets and a release pull request."
tags: ["adr", "release", "versioning", "changelog"]
keywords: ["semver", "changesets", "release pull request", "changelog", "git tag", "fixed group", "private workspaces", "branch protection"]
---

# 0001. One SemVer version and changesets

## Status

accepted

One of `proposed`, `accepted` or `superseded by NNNN`. Spec approval of change 009 sets it to `accepted`.

## Date

2026-11-29

## Context

pulk has no version, no changelog and no release procedure (issue #9). Hub, daemon and web UI are built in one repository and the hub and the daemon must fit each other. A self-hoster needs to know what an update changes. The owner wants the release flow automated: a pull request prepares each release, and a nightly build covers `main` (see [0003](0003-nightly-build-of-main.md)).

## Decision

**Version.** pulk has one version for the whole product, written `MAJOR.MINOR.PATCH` (SemVer). Hub, daemon and web UI always carry the same version. The Git tag of a release is `vX.Y.Z`; it is the only tag pattern of releases. The first release is `0.1.0`. Before `1.0.0` a minor version may break; the owner cuts `1.0.0` by an explicit decision. The pulk protocol keeps its own version, which the daemon sends when it connects; the product version does not replace it.

**Changelog.** The product has one changelog, `CHANGELOG.md` in the repository root, with one section per version. The GitHub release of a version shows the section of that version. Entries come from changesets.

**Changesets.** `@changesets/cli` is a development dependency. The workspaces of the product (the apps and the libraries they use) form one `fixed` group, so they get the same version. Workspaces that are tools only, such as `packages/design-export`, are listed in the `ignore` option and take no part in releases. The apps are private workspaces, so their versions are tracked with `privatePackages: { version: true, tag: false }`, and every versioned workspace has a `version` field. Every change that a user of hub or daemon can notice brings a file `.changeset/*.md` with the bump level and the text. A CI check reports a missing file. A change that only touches documentation, tests, or tools needs none. The generator of the entries is the default `@changesets/changelog-git`; the GitHub variant would be another dependency and is not chosen.

**Release pull request.** On every merge to `main`, a workflow with the changesets action creates or updates one release pull request. It carries the next version and the changelog. The owner's merge of this pull request releases the version: a step of the release workflow creates the tag `vX.Y.Z` and the GitHub release, and then the build of [0002](0002-hub-image-and-daemon-binary.md) runs. Changesets does not create this tag itself: in a workspace repository it tags per package as `<name>@<version>`, so its own tags stay off and the tag `vX.Y.Z` comes from the workflow.

**Facts on `@changesets/cli`** (npm registry, 2026-11-29): first release 2019-05-06; 8,437,340 downloads in the week 2026-11-22 to 2026-11-28; version 3.1.0 released 2026-11-27; license MIT; no high or critical advisory in the GitHub Advisory Database. All thresholds of rule 13 are met. The change that adds the package records the facts again with its date.

## Consequences

- No constitution text changes now. The rule that a change brings a changeset enters the constitution with the change that introduces changesets (rule 15, section 8).
- The release workflow needs write permission (`contents: write`, `pull-requests: write`) and the repository setting that lets GitHub Actions create pull requests. This is the first workflow that writes to the repository. The actions of the release workflow are pinned by full commit SHA and are checked like a dependency (age, downloads, license, advisories) by the change that builds it. The existing workflows keep their version tags; this decision does not change them.
- A release pull request that the action opens with the default `GITHUB_TOKEN` does not start the workflows `CI` and `Audit`, so the required check `ci` would never run on it and branch protection would block its merge. The building change must solve this, for example with a token of a GitHub App or a fine-grained token. Either is a secret under rule 20 and is kept as a repository secret.
- The exact configuration of changesets, the mechanics of the tag and the generation of the root changelog are checked against the tool by the change that builds them. Changesets writes a changelog file into every versioned workspace; the building change removes or ignores those files so that the root `CHANGELOG.md` is the one changelog. If a mechanic differs from this text, a new ADR supersedes this one.
- Documentation-only changes need no changeset, so a bump decision never blocks the documentation process.

## Alternatives considered

- One version per app: hub and daemon would need a compatibility matrix, and a self-hoster could not name one version of "pulk".
- CalVer: it is simple to cut, but it says nothing about a breaking change.
- Conventional Commits with the pull request title as the changelog line: no file per change, but the bump level comes from a title format and not from the author.
- release-please: it reads commits on `main`; with merge commits the commit lines of branches are free text, so it needs squash merges or a format on every commit, which changes the commit rules.
- A tag by the owner that triggers the release without a release pull request: simpler, but version and changelog would be edited by hand.
