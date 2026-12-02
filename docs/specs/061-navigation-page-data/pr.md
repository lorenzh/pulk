## In one minute

- Compose a signed-in shell, sign-in card, settings pages and three kinds of list from `@pulk/ui`.
- The caller supplies data, copy and destinations. The caller owns navigation, domain state and submissions.
- Each export has an interactive catalog story and independent references for light and dark on desktop, tablet and phone.

- First pass the selected device through the catalog and build the logo.
- Build the shell and sign-in frame, then page sections, settings and the three lists.
- Ship each piece with its own examples, reference HTML, public exports and verification.
- Run a composed responsive check and compare the entire catalog in Chromium before handoff.

Closes #61.

## What changes

Adds AppShell, Logo, AuthCard, Page, Settings, ItemList, GridList and DataTable to `@pulk/ui`. Desktop, tablet and phone examples cover keyboard and touch interactions, loading states and caller-controlled navigation. [Approved behavior contract](https://github.com/lorenzh/pulk/blob/fae911f40715b77691eec4261ec6938bd340e2e5/docs/specs/061-navigation-page-data/spec.md#3-acceptance-criteria)

## Implementation and review

All six packets passed independent verification. Branch review found a breadcrumb touch target that depended on example styling. AppShell now supplies it to bare links. The corrected product head `882de296f77dabcfbf20ab5c262f161d8e0ab18b` passed independent comprehension and correctness review in cycle 2. [Review and gate results](https://github.com/lorenzh/pulk/blob/061-navigation-page-data/docs/specs/061-navigation-page-data/review.md)

The [feedback delta](https://github.com/lorenzh/pulk/compare/e23068e...3a1fb54) addresses all six review findings, including the phone controls, consent sizing and reduced motion. An independent re-review cleared the corrections. [Feedback verification](https://github.com/lorenzh/pulk/blob/061-navigation-page-data/docs/specs/061-navigation-page-data/review.md#pr-feedback-on-e23068e)

The [second review](https://github.com/lorenzh/pulk/pull/73#pullrequestreview-6149970933) confirmed the first six fixes and reported that visiting Phone discarded desktop edits. The [round-trip fix](https://github.com/lorenzh/pulk/commit/d7725e9) preserves the edited URL values. The reviewer’s Chromium reproduction passed for panel width, footer note and title.

624 tests passed. Chromium compared 1,296 cases with zero differences or errors and detected the injected deviation. Lint, typecheck, workspace boundaries, coverage and dependency audit passed. [Baseline](https://github.com/lorenzh/pulk/blob/061-navigation-page-data/docs/specs/061-navigation-page-data/baseline.md)

The implementation shares layout internally between Page and Settings, composes the auth example from package parts, and runs catalog assertions per story. [Agent decisions after approval](https://github.com/lorenzh/pulk/blob/061-navigation-page-data/docs/specs/061-navigation-page-data/spec.md#agent-decisions-after-approval)

## Run it

From the repository root with Bun 1.4.5:

```sh
bun install --frozen-lockfile
bun run --cwd packages/ui demo
```

Open the catalog at `http://localhost:3000/#/app-shell`. The package guide links each component's presets and browser checks. [UI package guide](https://github.com/lorenzh/pulk/blob/061-navigation-page-data/packages/ui/README.md)
