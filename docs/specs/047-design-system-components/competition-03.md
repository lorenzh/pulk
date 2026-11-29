# Competition 03: Screens artifact, new version

Task 03 of change 047 as a rule-16 competition (procedure of `lorenzh:competing-implementations`, plan "Competitions").

| Item                | Value                                                                                                                                                                                                                                                                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Competitors         | Two cold contexts, requested Fable 5.2 and Opus 5.5, effective Opus 5.5 twice (Fable unavailable until 2026-12-01); byte-identical packet; own git folder each made from `<snapshot>` (`1795806652-dbb4`) with a `base` commit and tag (E13); `<repo>` at the head of task 02 shared read only; Artifact tool held under the no-call rule (E4) |
| Open items          | Both competitors reported the same items outside E0–E6 and R1 and the same three K-checks that could not pass as written; the Spec approver decided them on 2026-11-29 (E18: rows E7–E11 of `expected-e18.json`, `k-e18.json`, R1 exception for criterion 6's copy check)                                                                      |
| Main-session checks | Criteria 1–9 on both entries: green under E18 (both 339 renders exit 0, `checks 100, failed 0`, `differences 0`, touch `rows 0, elements 0`, `tools/apply` byte-identical); unclassed inline styles 2,302 and 2,170 (snapshot 11,952)                                                                                                          |
| Blind packets       | Node-less export (E16) for both entries: `diff.txt` (29 MB each), `checks.txt`, the 24 sample diffs of plan E6, anonymised copies of `project/` and `tools/` without `.git`; no binary patch; deny literals absent                                                                                                                             |
| Judge               | Cold, deep, requested Fable 5.2, effective Opus 5.5                                                                                                                                                                                                                                                                                            |
| Verdict             | B wins 16:15; no correctness blocker; 6 findings; loser deleted after the verdict                                                                                                                                                                                                                                                              |
| Fix round           | 7 new commits (script changes, `tools/apply` re-run each time; no amend, no rebase); gates: ancestor ok, clean tree; main-session re-run green under E18 (unclassed 2,389 after finding 6)                                                                                                                                                     |
| Re-review           | APPROVE                                                                                                                                                                                                                                                                                                                                        |

The judge's review and re-review follow verbatim.

# Task 03 competition: blind judge review

Basis: `task-03.md`, `spec/*`, `expected-e18.json`, `k-e18.json`, both `tools/` folders read in full, both `table-i.tsv`, the 24 sample diffs, and read-only comparisons of `A/project` and `B/project` against each other and against the snapshot. Throwaway scripts: `judge03-out/ab.py` (tag-level A-vs-B diff over all 339 artboards), `css.py` (local `<style>` rules A vs B) and `seg.py`.

## What both entries share

Both entries meet the criteria the checkers measure. `checks.txt` for both: criterion 1 (339 files, `cmp 0`, only `ds/horst` → `ds/pulk`), 2 `violations 0 patterns 0`, 3 `PASS`, 4 and 5 empty, 6 fails only on the R1 copy check for `signup-*-avatar`, 7 `checks 100, failed 0` with `k-e18.json`, 8 `differences 0` with `expected-e18.json` and `rows 0, elements 0`, and 9 `diff done` with no output. Both `apply` scripts are the same five steps: copy two files, run `tokens-css`, delete `ds/horst`, then one Python pass. Both use the trap regex `data-dev(?![\w-])` over the whole file, including local CSS and scripts (A `transform.py:471`, B `screens.py:565`). Both remove the `--ring` and switch overrides and the four `.sh[...]` 44px and padding rules. Both bring `.sh-head`, the tablet `.st-nav` item, `.lg-link` and `.ch-ctx-s` to the bundle values. Both turn `mg-3` into `hx-grid-2`, rename `span.hx-code-inline` to `code` together with its end tag, and remove the holes `{{cmd.style.*}}` and `{{r.style}}` along with the matching script code.

The two `table-i.tsv` files have the same 133 rows and the same file column. A lists every class the element ends up with; B lists only the classes the row adds. Both forms pass the criterion-2 grep. `css.py` finds only three local rules that differ between the entries, in 46 chat artboards each (below). `ab.py` finds tag-level differences in all 339 files, almost all of them from the placement question.

## Differences between the entries (evidence)

| #   | Topic                                              | A                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | B                                                                                                                                                                                                               | Spec yardstick                                                                                                                                                                                                                          |
| --- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Inline placement repeated by a table-U class       | Removed: `transform.py:194-196` "the row's declarations become the class, placement of the row included", and `el.drop \|= {d.split(":", 1)[0] for d in U_SET[rid]}`. Diff `<div class="hx-menu-sep" role="separator">` (1,095×), `<svg class="hx-logo" ...>` without `flex: none` (339×), `<div class="hx-sidebar-foot">` (219×), `<div class="hx-auth-tools" style="top: 16px; right: 16px">` (120×), meter parts `style="left: 60%"` with no `position/top/bottom` | Kept: `style="margin: 4px 0"`, `style="flex: none"`, `style="position: relative; flex: none"`, `style="position: absolute; top: 16px; right: 16px"`, `style="position: absolute; top: 0; bottom: 0; left: 60%"` | task trap "**Placement stays inline** (B5 'Allowed declarations'); only non-placement declarations move to classes" (`task-03.md:61`); B2 step 3 "keep only placement" (`spec/173-219-B2.md:10`)                                        |
| D2  | I25 switch `margin-right`                          | Kept, `style="margin-right: 4px"` on 60 switches                                                                                                                                                                                                                                                                                                                                                                                                                      | Dropped: `screens.py:360-361` `el.drop.add('margin-right')  # I25: G1 sets the margin`                                                                                                                          | I25 "G1 (switch); `margin-right` goes with it" (`spec/244-456-B5.md:47`)                                                                                                                                                                |
| D3  | C11 phone meter tag                                | `div.ch-ctx-s.hx-composer-ctx.hx-composer-ctx--inline` (`transform.py:406-410`, 11 elements)                                                                                                                                                                                                                                                                                                                                                                          | still `span` (11 elements, `<span class="ch-ctx-s hx-composer-ctx hx-composer-ctx--inline" role="meter" ...>`)                                                                                                  | C11 "New `div.hx-composer-ctx.hx-composer-ctx--inline[role=meter]`" (`spec/105-172-B1.md:57`)                                                                                                                                           |
| D4  | C10 media tag (U33g)                               | `div.hx-empty-media` (`transform.py:205-206` `el.rename = "div"`)                                                                                                                                                                                                                                                                                                                                                                                                     | `<span class="hx-empty-media">` in `needs-{desktop,tablet,mobile}-empty`, `shell-{desktop,tablet,mobile}-loading`                                                                                               | C10 "optional `div.hx-empty-media`" (`spec/105-172-B1.md:56`)                                                                                                                                                                           |
| D5  | Local `.ch-ctx`                                    | Brought to bundle: `...white-space:nowrap;font:400 12px/16px var(--font-mono);color:var(--muted-foreground)}` (`local_css.py:71-72`)                                                                                                                                                                                                                                                                                                                                  | Unchanged: `.ch-ctx{display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:8px 4px 0;white-space:nowrap}`                                                                                    | B2 step 4 "`.st-body`, `.lg-link`, `.ch-ctx-s` and `.ch-ctx` → the values of `bundle.css`" (`spec/173-219-B2.md:16`)                                                                                                                    |
| D6  | Local rules edited beyond B1                       | `.ch-body{...;overflow-wrap:anywhere}` and `.ch-in::placeholder{...;opacity:1}` (`local_css.py:82, 85-86`). `ch-body` has no dual class, so this changes how long words wrap in every live chat message. B1 does not name the change (`overflow-wrap` is absent from C11), and B7 sees it only where today's copy happens to wrap. The placeholder edit does nothing, because `ch-in` already carries `hx-composer-input`.                                            | Not edited                                                                                                                                                                                                      | B2 step 4 asks only for "a property which a **B1** rule now sets"; execution "Unexpected decisions" (`spec/674-732-execution.md:41`)                                                                                                    |
| D7  | `mg-row--head`                                     | `mg-row mg-row--head hx-grid-row`                                                                                                                                                                                                                                                                                                                                                                                                                                     | `mg-row hx-grid-row mg-row--head hx-grid-row--head` (`screens.py:210`)                                                                                                                                          | B2 step 4(b): the map target is a compound part of the X6/G1 selector `.hx-grid-row:not(.hx-grid-row--head)` (`bundle.css:731`). Only desktop has head rows, so nothing visible changes today                                           |
| D8  | Theme segment `class="{{t.cls}}"` (219)            | Drops only `height` (`transform.py:213-215`). `justify-content: center; width: auto` stay                                                                                                                                                                                                                                                                                                                                                                             | Drops `justify-content`, `width`, `height` (`screens.py:364-366`)                                                                                                                                               | Out of scope: "Inline styles on unclassed elements that table U does not name stay" (task "Rules in force"). S3 needs only `height` to go. `check_inline --unclassed` counts the element: A 2,302 vs B 2,170 = −87 `pre` + 219 segments |
| D9  | `<pre style="overflow-x: auto">` in `hx-code` (87) | Dropped (`transform.py:218-221`, G8)                                                                                                                                                                                                                                                                                                                                                                                                                                  | Kept                                                                                                                                                                                                            | G8 "Replaces inline on `pre` (87×)" (`spec/105-172-B1.md:24`) against the out-of-scope rule for unclassed elements. Ambiguous; neither choice is wrong                                                                                  |
| D10 | Live differences without E18                       | `differences 370`                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `differences 270`                                                                                                                                                                                               | The extra 100 in A almost certainly come from its D5 `.ch-ctx` font and colour (E11 lists `hx-composer-ctx` font). All are accepted under E18                                                                                           |

How visible the risk is: I checked every local rule that targets bare tags or `>` children (`.mg-stack > *`, `.st-conn-head > div`, `.mg-danger > div`, `.ch-quote span`, …). None of them reaches an element where A removed placement. Each bundle class repeats the removed value (`.hx-menu-sep{margin:4px 0}`, `svg.hx-logo{flex:none}`, `.hx-sidebar-foot{position:relative;flex:none}`, `.hx-auth-tools{position:absolute}`, `.hx-meter-fill{position:absolute;left:0;top:0;bottom:0}`). So D1 changes nothing visible today. Still, it covers about 4,500 elements, most of which (separators, logos, meter parts) have no text, so B7 cannot see them (execution line 53: B7 measures "only elements with text or an `aria-label`"). And it contradicts an explicit trap. D6 is the one edit in either entry that changes live behaviour without a spec row behind it.

## Scores

| Criterion           | A score (1–5) | A reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | B score (1–5) | B reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Acceptance criteria | 4             | Criteria 1–5 and 9 green; 6 fails only on R1; 7 `checks 100, failed 0` and 8 `differences 0` under E18 (`checks.txt`). The criterion-2 grep passes. Spec rows the checks miss: I25 `margin-right` kept on 60 switches (D2), and the placement trap broken about 4,500 times (`transform.py:195` "placement of the row included")                                                                                                                                                                                                 | 4             | Same checker results (`differences 270` before E18, 0 after). Spec rows the checks miss: C11 `div` and C10 `div.hx-empty-media` are still `span` (D3, D4, 17 elements), and the named B2 step 4 case `.ch-ctx` is left unchanged (D5, 46 artboards)                                                                                                                                                                                                                                                                                                                      |
| Correctness/tests   | 4             | Structures C3–C15 correct, including the renames `el.rename = "div"` for U33g and `ch-ctx-s`. Empty states use `hx-empty-body` and `hx-empty-actions` (`transform.py:354-369`). `.ch-ctx` follows the spec. Wrong: I25 `margin-right` kept; `mg-row--head` has no `hx-grid-row--head`; placement removed against the trap                                                                                                                                                                                                        | 4             | Table I, table U and the traps are correct, and placement stays inline (`<div class="hx-sidebar-foot" style="position: relative; flex: none">`). I25 is right (`screens.py:361`), and `'mg-row--head': 'hx-grid-row--head'` is added. Wrong: `span.hx-empty-media` and `span.ch-ctx-s` (C10, C11 say `div`); `.ch-ctx` not brought to the bundle values                                                                                                                                                                                                                  |
| Project standards   | 4             | Every edit comes from a script, re-run proven by criterion 9. `python3 -I -B`. Python instead of Bun (constitution rule 3), the same as B and as the spec's own checkers. No unit tests (neither entry has any)                                                                                                                                                                                                                                                                                                                  | 4             | Every edit comes from a script, criterion 9 green. `apply` checks its argument count (`[ $# -eq 3 ] \|\| { echo "usage: ...`). Python as in A. `table_i.py` rebuilds the table from `check_inline.py --devices` and the spec at `f1c20a8`, with `assert len(used) == 133`                                                                                                                                                                                                                                                                                                |
| Quality             | 3             | Strong guards: `GUARD` re-checks `--ring` and the removed rule heads (`local_css.py:93-109`); the script edits must agree per file (`if not (a == b == c) or a > 1 or d > 1: raise`); exactly 2 `ds/horst` links per file; the layout is checked. Risk: local-rule edits beyond B2 step 4 (`.ch-body` `overflow-wrap:anywhere`, a live behaviour change no spec row names), and placement removed on about 4,500 mostly textless elements that B7 cannot see. Rows are hard to trace: `table_i_rule` cites C numbers, not I rows | 4             | Every rule is commented with its spec row (`add.append('hx-sidebar-item--muted')  # I3, I12`, `# I104-I106, I114`), so a reviewer can trace each change. Each CSS and script rule must hit at least one artboard (`raise SystemExit(f'rule changed no artboard: {rule}')`), 339 files are required, and overlapping edits fail. Local CSS is edited only where B2 step 4 asks. Weaker spots: a removal works only when the rule ends with `'\n'` (`css.replace(r + '\n', '')`); there is no leftover check for `--ring`; script edits are counted globally, not per file |

## Totals and winner

- A: 4 + 4 + 4 + 3 = **15**
- B: 4 + 4 + 4 + 4 = **16**

**Winner: B.** Both entries are equally green on the checkers. B keeps inline placement, as the trap and B2 step 3 require. It follows table I to the letter (I25, and the dual class for `hx-grid-row--head`), and it edits local rules only where B2 step 4 asks. So it carries less risk on the parts B7 cannot see. Its rules can be traced row by row. B's gaps are two tag names and one missing local-rule edit; none of them is visible, and each can be fixed with a few script lines. A's gaps are a policy (placement removal) applied across about 4,500 elements, plus a behaviour change to `.ch-body` that no spec row names.

**Unresolved correctness blocker in the winner:** none. The findings below are spec-conformance fixes and do not block publishing. Finding 3 must be re-run against `expected-e18.json`; the differences it adds fall under E11.

---

# Fix review for entry B

Each finding is fixed in `tools/screens.py`, then `tools/apply` is re-run on a fresh copy of `base`. Afterwards re-run criteria 2, 5, 6, 7, 8 (with `expected-e18.json`) and 9.

1. **C11: the phone meter must be a `div`.**
   - Location: `screens.py:511-514` (only `hx-code-inline` is renamed). Artboards: the 11 `chat-mobile-*` files with `<span class="ch-ctx-s hx-composer-ctx hx-composer-ctx--inline" role="meter" ...>`.
   - What is wrong: the element stays a `span`.
   - Spec: `spec/105-172-B1.md:57` (C11, "New `div.hx-composer-ctx.hx-composer-ctx--inline[role=meter]` as the last child of `hx-composer-bar`").
   - Fix: replace lines 511–514 with a rename table:

     ```python
     RENAME = [('hx-code-inline', 'span', 'code'),            # C15
               ('hx-composer-ctx--inline', 'span', 'div'),   # C11
               ('hx-empty-media', 'span', 'div')]            # C10 (finding 2)
     ...
     name = el.name
     for cls, frm, to in RENAME:
         if name == frm and cls in el.final:
             name = to
             edits.append((el.cs, el.ce, f'</{to}>'))
             break
     ```

     Then check that `grep -l '<span class="ch-ctx-s' "$P"/*.dc.html` prints nothing.

2. **C10: `hx-empty-media` must be a `div`.**
   - Location: `screens.py:169` (U33g gets the class but keeps its tag) and the rename block of finding 1. Artboards: `needs-{desktop,tablet,mobile}-empty` and `shell-{desktop,tablet,mobile}-loading` (`<span class="hx-empty-media">`).
   - Spec: `spec/105-172-B1.md:56` (C10, "optional `div.hx-empty-media`"); table U row U33g (`spec/244-456-B5.md:201`).
   - Fix: the `('hx-empty-media', 'span', 'div')` entry of finding 1. The chat media at line 537 is already wrapped in a new `div`, so it is not affected.
   - Check: `grep -l '<span class="hx-empty-media' "$P"/*.dc.html` prints nothing.

3. **B2 step 4: local `.ch-ctx` is a named case and is unchanged.**
   - Location: `screens.py:403-427` (`CSS_REPLACE` has no `.ch-ctx` entry). Artboards: all 46 chat artboards with `.ch-ctx{display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:8px 4px 0;white-space:nowrap}`.
   - Spec: `spec/173-219-B2.md:16` ("`.st-body`, `.lg-link`, `.ch-ctx-s` and `.ch-ctx` → the values of `bundle.css`"). The bundle value is `.hx-composer-ctx { ...; white-space: nowrap; font: 400 12px/16px var(--font-mono); color: var(--muted-foreground); }`.
   - Fix: append to `CSS_REPLACE`:

     ```python
     ('.ch-ctx{display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:8px 4px 0;white-space:nowrap}',
      '.ch-ctx{display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:8px 4px 0;white-space:nowrap;'
      'font:400 12px/16px var(--font-mono);color:var(--muted-foreground)}'),
     ```
   - Then: re-run criterion 8. Without E18 the live diff will rise by about 100 font and colour differences on the meter element. Confirm that `live_diff.py ... expected-e18.json` still prints `differences 0` (E11 covers `^(dark-)?chat-` font-family, font-size, line-height and color), and that `compare.py` now reports `.ch-ctx` as `same`.

4. **Local-CSS guard: a removal can silently miss, and nothing checks for a leftover `--ring`.**
   - Location: `screens.py:437-444`. `css.replace(r + '\n', '')` removes a rule only when a newline follows it, and the `HITS` check at `screens.py:589-591` only proves that each rule hit at least one artboard.
   - Spec: task trap "Ring and switch overrides … afterwards `grep -c -- '--ring\|--sidebar-ring'` is 0 in every file" (`task-03.md:58`); B2 step 1 (`spec/173-219-B2.md:5`).
   - Fix: at the end of `edit_css`, before `return css`, add:

     ```python
     left = re.search(r'--ring|--sidebar-ring|\.hx-switch\[aria-checked|\.sh\[data-device="(?:tablet|mobile)"\] \.mg-col\{'
                      r'|\.mg-foot \.hx-btn,|\.nd-tabs \.hx-tab,', css)
     if left:
         raise SystemExit(f'local rule left in an unexpected form: {left.group(0)}')
     ```

     Also make the removal match with or without the newline: `css = re.sub(re.escape(r) + r'\n?', '', css)`.

5. **Script edits are checked globally, not per artboard.**
   - Location: `screens.py:576-578`. The four `SCRIPT_EDITS` are counted only into `HITS`. An artboard where `style = {}` is removed but the `style[x.id] = …` assignment does not match keeps a reference to an undefined `style`, and the global check passes anyway.
   - Spec: C7 "The screen script sets only `aria-selected`, no `style`" (`spec/105-172-B1.md:53`); B2 step 3 (`spec/173-219-B2.md:12`).
   - Fix: inside `process()`, collect the four counts `n0..n3` and require `n0 == n1 == n2 <= 1` and `n3 <= 1`. After the edits, fail when `re.search(r"\bstyle\[x\.id\]|style: style|\{\{cmd\.style|\{\{r\.style", src)` matches.

6. **Theme segments: two page-content declarations dropped beyond S3.**
   - Location: `screens.py:364-366` `el.drop |= {'justify-content', 'width', 'height'}` on the 219 `class="{{t.cls}}"` buttons. `check_inline --unclassed` counts these as unclassed: B 2,170 vs A 2,302.
   - Spec: the "Out of scope" rule in the task's "Rules in force" ("Inline styles on unclassed elements that table U does not name stay"). S3 (`spec/173-219-B2.md`, step 5 table) needs only the 40px height to go.
   - Fix: `el.drop |= {'height'}`, and keep the comment. If you think the two extra drops are right because the hole always resolves to `hx-btn`, list them as a judgement call ("open: Spec approver") instead.

## Strengths of the loser to adopt

- The tag renames for C10 and C11 (A `transform.py:205-206` `el.rename = "div"` for U33g, and `ctx_inline_rule` at `transform.py:406-410`). Findings 1 and 2 take these over.
- The `.ch-ctx` edit to the bundle values (A `local_css.py:71-72`). Finding 3 takes it over.
- A's leftover guard (`GUARD` in `local_css.py:93-109`, raising "unexpected rule left") and its removal that works with or without a trailing newline (`head.replace(old + "\n", "", 1) if (old + "\n") in head else head.replace(old, "")`). Finding 4 takes these over.
- A's per-file script consistency check (`if not (a == b == c) or a > 1 or d > 1: raise ValueError(...)`). Finding 5 takes it over.
- A's structural guards per artboard: exactly two `href="ds/horst/` links (`transform.py:467-469`) and the order `</helmet>` < `</x-dc>` < `<script type="text/x-dc"` (`transform.py:472-476`). B's `src.find(...)` would quietly accept a missing script tag (`-1`).
- Do **not** adopt A's removal of placement that a class repeats (it breaks the trap at `task-03.md:61`), A's `.ch-body` `overflow-wrap:anywhere` (a behaviour change no spec row names), or A's dropping of `<pre style="overflow-x: auto">`. G8 and the out-of-scope rule pull in opposite directions on the `pre`, so keep B's current choice unless the main session decides otherwise.

## Re-review

Material: `packet-B-fix/` (fix deltas, checks, 24 samples) and `B-fix/`. I compared `B-fix/project` with the first-round `B/project` tag by tag (`judge03-out/bb.py`). Of the tools, only `screens.py` changed; `apply`, `table_i.py`, `table-i.tsv` and `ds/pulk/` are byte-identical to round 1. 219 artboards differ, and every difference belongs to one of the findings:

| Changed tags          | Count |
| --------------------- | ----- |
| theme-segment buttons | 219   |
| `.ch-ctx` rules       | 46    |
| `ch-ctx-s` start tags | 11    |
| `ch-ctx-s` end tags   | 17    |
| `hx-empty-media` tags | 6     |

The main session's checks at the new head are green:

- c2: `violations 0 patterns 0`
- c3: `PASS`, `violations 2389 patterns 90`
- c7: `checks 100, failed 0`
- c8: `[] []`, `differences 0`, `rows 0, elements 0`
- c9: `diff done`
- c6: only the R1 avatar copy differences

**Findings:**

1. **C11 phone meter as `div`: resolved.**
   - Script: `RENAME = [... ('hx-composer-ctx--inline', 'span', 'div'), ...]`; the loop rewrites the end tag with `edits.append((el.cs, el.ce, f'</{to}>'))`.
   - Artboards: 11 files carry `<div class="ch-ctx-s hx-composer-ctx hx-composer-ctx--inline" role="meter" ...>`, and no `<span class="ch-ctx-s` is left.
2. **C10 `hx-empty-media` as `div`: resolved.**
   - Script: `('hx-empty-media', 'span', 'div')  # C10: div.hx-empty-media (U33g)`.
   - Artboards: the six span-to-div changes are in needs-_-empty and shell-_-loading, and `grep '<span class="hx-empty-media'` finds nothing.
3. **Local `.ch-ctx` at the bundle values: resolved.**
   - Script: a new `CSS_REPLACE` entry ending in `white-space:nowrap;font:400 12px/16px var(--font-mono);color:var(--muted-foreground)}`, changed in 46 chat artboards.
   - c8: `.ch-ctx` no longer appears among the non-`same` entries, and live_diff still prints `differences 0` under expected-e18 (E11).
4. **Removal with or without a trailing newline, plus a leftover guard: resolved.**
   - Removal: `css = re.sub(re.escape(r) + r'\n?', '', css)`.
   - Guard: `CSS_LEFT = re.compile(r'--ring|--sidebar-ring|\.hx-switch\[aria-checked|...')` with `raise SystemExit(f'local rule left in an unexpected form: ...')`.
   - `grep -l -- '--ring\|--sidebar-ring'` finds 0 files.
5. **Per-artboard script checks: resolved.**
   - `if not (ns[0] == ns[1] == ns[2] <= 1 and ns[3] <= 1): raise SystemExit(...)`.
   - Then a check for leftovers: `re.search(r"\bstyle\[x\.id\]|style: style|\{\{cmd\.style|\{\{r\.style", src)`.
6. **Theme segments drop only `height`: resolved.**
   - Script: `el.drop.add('height')`, with the comment rewritten to call the other declarations page content.
   - Artboards: all 219 buttons now read `style="justify-content: center; width: auto"`.
   - Checks: touch audit `rows 0, elements 0`, so S3 is still met. Unclassed rose 2170 → 2389 (+219, exactly these buttons), still under 11,952.
7. **Adopted strengths: present.**
   - `process()` now raises on a count other than two `href="ds/horst/` links, and on a file where `</helmet>` < `</x-dc>` < `<script type="text/x-dc"` does not hold.
   - None of A's rejected choices (placement removal, `.ch-body` `overflow-wrap`, the `pre` drop) was taken over.

**Regressions and scope:** I found nothing beyond the spec.

- The local-CSS delta is only the `.ch-ctx` rule.
- Each markup delta is a tag rename or the two segment declarations restored.
- Placement, I25 and `hx-grid-row--head` are unchanged from round 1.
- Criterion 9 shows `tools/apply` still reproduces the copy byte for byte.

**Verdict: APPROVE**
