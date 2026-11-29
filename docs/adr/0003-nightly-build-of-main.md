---

title: "0003 Nightly build of main"
description: "Every new state of main produces a nightly image and a nightly pre-release; a tagged release never changes."
tags: ["adr", "release", "nightly", "distribution"]
keywords: ["nightly", "main", "pre-release", "moving tag", "container image", "daemon binary", "traceability"]
---

# 0003. Nightly build of main

## Status

proposed

One of `proposed`, `accepted` or `superseded by NNNN`. Spec approval of change 009 sets it to `accepted`.

## Date

2026-11-29

## Context

Releases ([0001](0001-one-semver-version-and-changesets.md)) are cut by the owner. Between two releases, users who want the newest state need a build of `main`. The owner decided that the latest `main` is a nightly.

## Decision

Every new state of `main` produces a nightly. It consists of the image `ghcr.io/lorenzh/pulk-hub` with the moving tag `nightly`, and a GitHub pre-release named `nightly`. The pre-release is attached to a Git tag `nightly` that moves to the commit of each run; its binaries and `SHA256SUMS` (names as in [0002](0002-hub-image-and-daemon-binary.md)) are replaced on each run. Every nightly image also gets the immutable tag `sha-<commit>`. A nightly reports its version as `<latest release>-nightly.<short commit>`, for example `0.3.0-nightly.1a2b3c4`, so bug reports and the comparison of hub and daemon name an exact state.

A release tagged `vX.Y.Z` never changes. Only the tag `nightly` and the pre-release `nightly` move. A nightly is not stable and has no support promise.

## Consequences

- The `nightly` tag moves, so it must not be protected against updates. The release workflow of [0001](0001-one-semver-version-and-changesets.md) must not treat it as a release.
- A nightly build runs after every merge, so the build time and the registry space of images grow; old `sha-<commit>` images are pruned by a rule of the building change.
- The build runs on `push` to `main` with write permission to packages and releases; the rules for its actions and secrets are those of [0001](0001-one-semver-version-and-changesets.md).
- Building the workflow is a later change.

## Alternatives considered

- A nightly only on a schedule: fewer builds, but the newest `main` is up to a day old and a merged fix cannot be tried at once.
- No nightly: no moving artefacts, but users cannot try a change before the next release.
