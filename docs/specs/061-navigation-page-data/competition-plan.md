# Planning decision

Two isolated Codex planners (Astra and Sol, high effort) received the same approved spec and source excerpts. A fresh Opus judge scored the proposals blind.

| Criterion   | A      | B      |
| ----------- | ------ | ------ |
| Correctness | 4      | 3      |
| Simplicity  | 3      | 4      |
| Coverage    | 5      | 4      |
| Feasibility | 4      | 3      |
| Clarity     | 3      | 4      |
| **Total**   | **19** | **18** |

## Why A wins

1. **A builds things before they are used; B does not.**
   - A's order is Logo, AppShell, AuthCard, Page with ItemList, Settings, then GridList with DataTable. Each packet uses only parts that already exist:
     - AppShell's brand and AuthCard's brand can use the real Logo.
     - Settings can use Page and AppShell, and the compact ItemList rows that §3.6 ties to the Settings screens.
     - The combined desktop → mobile test of AppShell, Settings and GridList runs last, when all three exist.
   - B builds AppShell, which needs the brand and the drift part "navigation and brand", before Logo. It builds Settings in packet 3, before ItemList in packet 4. Its stories would need placeholders that later have to be redone, or would use real parts that don't exist yet.
2. **A proves the risky catalog change on the smallest component.**
   - Passing the device through the catalog changes `story.ts`, `frame.tsx`, `all.tsx` and `cases.ts`. A tests that change first on Logo.
   - B puts the same change in one packet with AppShell, the largest and most interaction-heavy component. Given the three-attempts-per-task limit, that packet is the most likely to fail.
3. **A states more of the spec as checks you can test.**
   - Geometry: rail padding, the 56px heads, and 24/20/16px head padding.
   - Behaviour: what happens to the separator's ARIA values when a resize request is rejected; that the phone grip is out of sight and out of the tab order.
   - It keeps `num` out of the story's `hx` array, as DataTable reference metadata.
   - It uses the route device to decide which Settings controls apply, both on edit and on reload.
   - It checks barrel compatibility against a list of the existing public names, and its arithmetic is right: 1,110 + 186 = 1,296.
   - B mostly says "apply the spec's … rules" where A lists the checks.
4. **B's strengths** are brevity and a case count per packet, which adds up correctly to 186. It also has two good ideas that A lacks:
   - an explicit split between `example` and `source` for copied code;
   - re-running the existing Menu cases if Menu's API changes.

## Corrections incorporated in the adopted plan

1. **Copied code:** use `example` with the existing printer when it can print a complete example. Use `source` for compositions that need state, refs or handlers. Both should take the same preset data, values and device. (From B.)
2. **Menu:** if packet 3 adds the optional Menu sizing prop, re-run all existing Menu cases and confirm their drift is unchanged.
3. **Case counts:** give each packet its expected count: 12, 36, 24, 60, 24 and 30, for 186 in total. The packet's verifier checks that count.
4. **Use existing parts in stories:**
   - AppShell's sidebar brand uses the Logo from packet 1 at 16px.
   - The Settings compact rows use the ItemList from packet 4.
   - The plan should say so, so no placeholders appear.
5. **Logo props:** use one prop for size by usage (sidebar or auth). The 64px tablet auth size then follows from the device. A should not also accept a free pixel size that could contradict the device.
6. **Trim the governance steps.** The competition and its record in `competition-plan.md` happen before this plan is adopted, so remove them from the plan's tasks. Keep:
   - the sign-off and the screen-export commit as preconditions for starting;
   - the model and route records;
   - the attempt counters.
7. **The 1,296 total:** derive it from the matrix: the baseline 1,110 plus the new inventory. Hard-code only the baseline list of names and IDs, not the total.
8. **README:** add each packet's README entries in that packet, as A says. The last task still checks the whole README and `docs/` against all eight exports, as the project instructions require.
