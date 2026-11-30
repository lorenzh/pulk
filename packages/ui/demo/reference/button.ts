/**
 * Reference markup of the Button cases, from the examples of docs/design-system.md, section
 * Button. Where the design system gives no example, the markup follows the rules of
 * docs/design/bundle.css: `outline-disabled`, `ghost-disabled` (`.hx-btn--outline:disabled`,
 * `.hx-btn--ghost:disabled`), `ghost-pressed` (`.hx-btn--ghost[aria-pressed="true"]`) and
 * `icon-sm` (`.hx-btn--icon.hx-btn--sm`).
 */
export const buttonReference: Record<string, string> = {
	default: `<button type="button" class="hx-btn" data-part="button">Create bot</button>`,
	secondary: `<button type="button" class="hx-btn hx-btn--secondary" data-part="button">Approve</button>`,
	outline: `<button type="button" class="hx-btn hx-btn--outline" data-part="button">Deny</button>`,
	ghost: `<button type="button" class="hx-btn hx-btn--ghost" data-part="button">Cancel</button>`,
	destructive: `<button type="button" class="hx-btn hx-btn--destructive" data-part="button">Revoke access</button>`,
	sm: `<button type="button" class="hx-btn hx-btn--sm" data-part="button">Send</button>`,
	lg: `<button type="button" class="hx-btn hx-btn--lg" data-part="button">Connect a machine</button>`,
	disabled: `<button type="button" class="hx-btn" data-part="button" disabled>Create bot</button>`,
	"outline-disabled": `<button type="button" class="hx-btn hx-btn--outline" data-part="button" disabled>Deny</button>`,
	"ghost-disabled": `<button type="button" class="hx-btn hx-btn--ghost" data-part="button" disabled>Cancel</button>`,
	"ghost-pressed": `<button type="button" class="hx-btn hx-btn--ghost" data-part="button" aria-pressed="true">Details</button>`,
	icon: `<button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" data-part="button" aria-label="Details">i</button>`,
	"icon-sm": `<button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" data-part="button" aria-label="Details">i</button>`,
};
