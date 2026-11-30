const options =
	"<option>claude-sonnet-4-5</option><option>claude-opus-4-5</option><option>claude-haiku-4-5</option>";

/**
 * Reference markup of the Select cases, from the example of docs/design-system.md, section
 * Select. Where the design system gives no example, the markup follows the rules of
 * docs/design/bundle.css: `placeholder` (a hidden first option, the native form of a
 * placeholder), `narrow` (`.hx-select--narrow`), `disabled` (`.hx-select:disabled`). `open` shows
 * the list of the open select, which the native select of the design system leaves to the
 * browser: a listbox as section Menu describes it (`div.hx-popover.hx-menu[role=listbox]` with
 * `hx-sidebar-item[role=option]` rows, the selected one `aria-selected="true"` with
 * `hx-menu-check`), as wide as the narrow select (a 280px column around it).
 */
export const selectReference: Record<string, string> = {
	default: `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Model</span><select class="hx-select" data-part="select">${options}</select><span class="hx-hint" data-part="hint">Depends on the harness.</span></label>`,
	placeholder: `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Model</span><select class="hx-select" data-part="select"><option value="" disabled selected hidden>Choose a model</option>${options}</select></label>`,
	narrow: `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Model</span><select class="hx-select hx-select--narrow" data-part="select">${options}</select></label>`,
	disabled: `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Model</span><select class="hx-select" data-part="select" disabled>${options}</select></label>`,
	open: `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Model</span><select class="hx-select hx-select--narrow" data-part="select">${options}</select></label><div style="max-width: 280px"><div class="hx-popover hx-menu" role="listbox" data-part="menu"><div class="hx-sidebar-item" role="option" aria-selected="true" data-part="option-selected"><span class="hx-sidebar-item-name">claude-sonnet-4-5</span><span class="hx-menu-check" aria-hidden="true">✓</span></div><div class="hx-sidebar-item" role="option" aria-selected="false" data-part="option"><span class="hx-sidebar-item-name">claude-opus-4-5</span></div><div class="hx-sidebar-item" role="option" aria-selected="false"><span class="hx-sidebar-item-name">claude-haiku-4-5</span></div></div></div>`,
};
