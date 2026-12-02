# Change 061 log

- Specify opened from 062ac9e after #72 merged. Feature screen exports verified in docs/screens. User authorized automatic review-based approval, publication and handoff, with Codex primary and all Taube surfaces available. Next step is independent specification review.
- Specify review complete. Nine distinct analyses (Codex Astra and Sol, Claude Sonnet and Opus, Grok 4.7) and a fresh Astra cross-check covered 56 findings. Codex Sol integrated them. Opus independently confirmed all ten high findings addressed; its focused recheck returned READY with no regressions after the two final clarifications. Presented spec blob: `6388c5bdbb3ffe0a29e03bfabcd3e4505c1f3997`. Next: publish the reviewed draft checkpoint.
- 2026-12-01 · Specify approved by the Codex coordinator under the requester's explicit delegated authority, after cross-family READY. Verified [draft PR 73](https://github.com/lorenzh/pulk/pull/73) targets main at `fae911f40715b77691eec4261ec6938bd340e2e5`. Approved spec blob `173e555755ee09e86ba35a8e5fe074eaf48e9121` differs from the verified input only in Markdown formatting. Confirmed final feature screens and copy for auth, bots, machines, settings and shell on main at `062ac9e`. Approval covers D01–D11 and the session-only execution agreement. Next: two independent plan proposals followed by blind judging and a cold review. No implementation competitions.
- Plan and preparation complete. The Opus judge chose the six-packet plan by 19–18. A separate Opus review approved it with corrections, now in the plan and task packets. All baseline checks and the bidirectional coverage map are present. Next: packet 01, one Codex implementer followed by cold verification.

- Packet 01 accepted on attempt 1/3 by independent Opus verification and task review. 512 pass; drift: 1122 cases, 8946 parts, 7074 parts with reduced motion, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors. See [packet](tasks/01.md).

- Packet 02 accepted on attempt 3/3 by independent Opus verification and task review. 523 pass; drift: 1158 cases, 9280 parts, 7278 parts with reduced motion, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors. See [packet](tasks/02.md).

- Packet 03 accepted on attempt 2/3 by independent Opus verification and task review. 530 pass; drift: 1182 cases, 9466 parts, 7410 parts with reduced motion, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors. See [packet](tasks/03.md).

- Packet 04 accepted on attempt 1/3 by independent Opus verification and task review. 541 pass; drift: 1242 cases, 9942 parts, 7886 parts with reduced motion, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors. See [packet](tasks/04.md).

- Packet 05 accepted on attempt 2/3 by independent Opus verification and task review. 549 pass; drift: 1266 cases, 10224 parts, 8168 parts with reduced motion, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors. See [packet](tasks/05.md).

- Packet 06 accepted on attempt 1/3 by independent Opus verification and task review. 623 pass; drift: 1296 cases, 10384 parts, 8328 parts with reduced motion, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors. See [packet](tasks/06.md).

- All six packets have passing independent verification and task review. The sixth packet completes the product at `d12e3ff`. The current spec records the original approval and post-approval technical decisions. Next: branch comprehension and correctness checks.

- Branch review cycle 1 examined `4276d135f38646611eababc71a6070f43329818a`. Comprehension passed. Correctness found that the example owned the breadcrumb touch area. All gates had passed, including `bun run drift` with 1,296 cases, zero differences and zero errors. The correction moves touch sizing into AppShell and adds a Chromium probe with a bare caller anchor. It also covers keyboard repeat and the blocked bot label and documents Settings focus recovery. Next: independent review and branch gates on the corrected head.

- Branch review cycle 2 passed at `882de296f77dabcfbf20ab5c262f161d8e0ab18b`. Both independent verdicts are clear. Locked install, static checks, 623 tests, audit and browser gates passed. `bun run drift` compared 1,296 cases with zero differences or errors. [Branch review](review.md). Next: publish the reviewed handoff.

- Handoff verified. [PR 73](https://github.com/lorenzh/pulk/pull/73) was open and ready for review against `main` at publication head `9f5a64fadb40d79ee392cb837e1d38ef83aee325`. Its body matched the committed handoff. [CI](https://github.com/lorenzh/pulk/actions/runs/46796905106) and [audit](https://github.com/lorenzh/pulk/actions/runs/46796905047) passed. The product checks apply to `882de29`. This record-only successor preserves that tested product.

- Addressed all six findings from the PR review of `e23068e` in product commit `3a1fb54`. Independent delta review closed the remaining consent question with a Chromium check of single-line and wrapped labels. All 624 tests and six focused browser scripts passed. `bun run drift` reported 1,296 cases with zero differences or errors. [Feedback review](review.md#pr-feedback-on-e23068e)

- Addressed review finding 7 in `d7725e9`. The catalog retains hidden editor values across device changes and reloads. Independent re-review passed, as did the original Chromium reproduction, 624 tests and the full catalog comparison. [Feedback evidence](review.md#device-round-trip-feedback)
