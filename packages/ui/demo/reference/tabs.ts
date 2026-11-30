const panel = `<div role="tabpanel" tabindex="0" data-part="panel">Overview panel</div>`;

/**
 * Reference markup of the Tabs cases, from the examples of docs/design-system.md, section Tabs:
 * `segment` (`div.hx-tabs`) and `line` (`div.hx-tabs.hx-tabs--line`). Two additions that the
 * section leaves to the page and that carry no look: the unselected tabs have `tabindex="-1"`
 * (one tab stop per tab list, as the keyboard pattern of a tab list wants), and the panel of the
 * selected tab follows the list (`role="tabpanel"`, `tabindex="0"`), so that both pages have
 * the same tab stops for the focus comparison of the drift check.
 */
export const tabsReference: Record<string, string> = {
	segment: `<div class="hx-tabs" role="tablist" aria-label="View" data-part="tabs"><button class="hx-tab" role="tab" aria-selected="true" data-part="tab-selected">Overview</button><button class="hx-tab" role="tab" aria-selected="false" tabindex="-1" data-part="tab">Workspace</button></div>${panel}`,
	line: `<div class="hx-tabs hx-tabs--line" role="tablist" data-part="tabs"><button class="hx-tab" role="tab" aria-selected="true" data-part="tab-selected">Overview</button><button class="hx-tab" role="tab" aria-selected="false" tabindex="-1" data-part="tab">Workspace</button><button class="hx-tab" role="tab" aria-selected="false" tabindex="-1">Memory</button></div>${panel}`,
};
