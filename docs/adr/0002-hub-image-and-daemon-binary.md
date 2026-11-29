---

title: "0002 Hub image and daemon binary"
description: "The hub is distributed as a container image, the daemon as a single binary per platform attached to the GitHub release."
tags: ["adr", "release", "distribution", "deployment"]
keywords: ["container image", "ghcr", "single binary", "bun build compile", "linux", "macos", "arm64", "checksums", "daemon update"]
---

# 0002. Hub image and daemon binary

## Status

accepted

One of `proposed`, `accepted` or `superseded by NNNN`. Spec approval of change 009 sets it to `accepted`.

## Date

2026-11-29

## Context

`docs/architecture.md` lists "How the daemon is distributed and updated" as an open point. Self-hosters run the hub on a server and the daemon on each machine that runs agents. They should need neither Bun nor a clone of the repository. The versions come from [0001](0001-one-semver-version-and-changesets.md).

## Decision

**Hub.** The hub is an OCI container image, `ghcr.io/lorenzh/pulk-hub`. A release is tagged `X.Y.Z`, `X.Y` and `latest`. The image is built for `linux/amd64` and `linux/arm64`.

**Daemon.** The daemon is a single binary built with `bun build --compile`. Each release has these files, named `pulk-daemon-<os>-<arch>`: `pulk-daemon-linux-x64`, `pulk-daemon-linux-arm64`, `pulk-daemon-darwin-x64` and `pulk-daemon-darwin-arm64`. They are attached to the GitHub release together with the file `SHA256SUMS`. Windows is not built. If Windows is needed, it gets an issue of its own.

**Update.** The daemon is updated by downloading the binary of the new version from the GitHub release and replacing the old one. Nothing updates itself. How the hub learns the product version of a connected daemon, so that it could show an older daemon, is decided later, together with the pulk protocol; it is not decided here.

## Consequences

- The Linux binaries link against glibc, so hosts with musl (for example Alpine) are not supported unless the musl targets of Bun are added later.
- A binary downloaded with a browser on macOS is blocked by Gatekeeper while it is unsigned.
- Signing of binaries and images and the security of the update path are not decided here. They are an open point of `docs/security.md` that this change adds, decided in a future ADR.
- The owner `lorenzh` in the image name changes with a rename of the repository, and the name of the image and of the binaries is a contract for self-hosters. A rename is a breaking change for them and needs a changeset that says so.
- A package pushed to the registry for the first time is private by default; the image package is made public once, by the change that builds the workflow.
- Release builds start from the release of [0001](0001-one-semver-version-and-changesets.md); building the workflow is a later change.

## Alternatives considered

- npm packages (`bunx @pulk/hub`, `bunx @pulk/daemon`): simple, but every machine needs Bun, and the npm supply chain becomes part of the update path.
- Running from the Git repository (`git pull`, `bun install`): no release artefact and least effort, but not made for self-hosters without a development environment.
- A Windows binary: the agents the daemon starts and the signing of a Windows binary are further open questions.
