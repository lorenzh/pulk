/**
 * Reference markup of the Checkbox cases, from the example of docs/design-system.md, section
 * Checkbox. Where the design system gives no example, the markup follows the rules of
 * docs/design/bundle.css: `checked` (`[aria-checked="true"] > .hx-checkbox`).
 */
export const checkboxReference: Record<string, string> = {
	unchecked: `<button class="hx-check" role="checkbox" aria-checked="false" data-part="check"><span class="hx-checkbox" aria-hidden="true" data-part="box"></span><span>I agree to the Terms of Service and the Privacy Policy.</span></button>`,
	checked: `<button class="hx-check" role="checkbox" aria-checked="true" data-part="check"><span class="hx-checkbox" aria-hidden="true" data-part="box"></span><span>I agree to the Terms of Service and the Privacy Policy.</span></button>`,
	rows: `<div class="hx-items"><button class="hx-item hx-check-row" role="checkbox" aria-checked="true" data-part="row-first"><span class="hx-checkbox" aria-hidden="true" data-part="box-checked"></span><span class="hx-grow">reviewing-changes</span><span class="hx-hint" data-part="hint">Skill · reviews a diff and reports findings</span></button><button class="hx-item hx-check-row" role="checkbox" aria-checked="false" data-part="row-last"><span class="hx-checkbox" aria-hidden="true" data-part="box"></span><span class="hx-grow">linear</span><span class="hx-hint">MCP server · not connected</span></button></div>`,
};
