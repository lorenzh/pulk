/**
 * Reference markup of the Switch cases, from the examples of docs/design-system.md, section
 * Switch. Where the design system gives no example, the markup follows the rules of
 * docs/design/bundle.css: `off` (`aria-checked="false"` without the state word), `on-state`
 * (`hx-switch-state` "on") and `disabled`, `disabled-on` (`.hx-switch:disabled`).
 */
export const switchReference: Record<string, string> = {
	on: `<div class="hx-switch-row" data-part="row"><span>Edit files in the workspace</span><button class="hx-switch" role="switch" aria-checked="true" aria-label="Edit files in the workspace" data-part="switch"></button></div>`,
	off: `<div class="hx-switch-row" data-part="row"><span>Edit files in the workspace</span><button class="hx-switch" role="switch" aria-checked="false" aria-label="Edit files in the workspace" data-part="switch"></button></div>`,
	"off-state": `<div class="hx-switch-row" data-part="row"><span>Run shell commands without asking</span><span class="hx-switch-state" data-part="state">off</span><button class="hx-switch" role="switch" aria-checked="false" aria-label="Run shell commands without asking" data-part="switch"></button></div>`,
	"on-state": `<div class="hx-switch-row" data-part="row"><span>Run shell commands without asking</span><span class="hx-switch-state" data-part="state">on</span><button class="hx-switch" role="switch" aria-checked="true" aria-label="Run shell commands without asking" data-part="switch"></button></div>`,
	disabled: `<div class="hx-switch-row" data-part="row"><span>Edit files in the workspace</span><button class="hx-switch" role="switch" aria-checked="false" aria-label="Edit files in the workspace" data-part="switch" disabled></button></div>`,
	"disabled-on": `<div class="hx-switch-row" data-part="row"><span>Edit files in the workspace</span><button class="hx-switch" role="switch" aria-checked="true" aria-label="Edit files in the workspace" data-part="switch" disabled></button></div>`,
};
