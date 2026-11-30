const segments = `<button class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false" tabindex="-1" data-part="segment">Light</button><button class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false" tabindex="-1">Dark</button><button class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true" data-part="segment-selected">System</button>`;

/**
 * Reference markup of the SegmentedControl cases, from the example of docs/design-system.md,
 * section SegmentedControl (`default`), and `fill` with `hx-seg--fill` as in the example of
 * section Menu. The group is named by `aria-label` instead of a visible `hx-label` (the label is
 * the page's, not part of the control). The unselected segments have `tabindex="-1"`: one tab
 * stop per group, as the component's arrow-key navigation has it, so that both pages have the
 * same tab stops for the focus comparison; it carries no look.
 */
export const segmentedControlReference: Record<string, string> = {
	default: `<div class="hx-seg" role="group" aria-label="Theme" data-part="seg">${segments}</div>`,
	fill: `<div class="hx-seg hx-seg--fill" role="group" aria-label="Theme" data-part="seg">${segments}</div>`,
};
