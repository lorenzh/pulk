// The overlay is `position: fixed`, which section Dialog allows instead of a `position: relative`
// frame; the catalog's dialog covers the viewport the same way.
const layer = (dialog: string) =>
	`<div class="hx-overlay" style="position: fixed" data-part="overlay">${dialog}</div>`;

const header = (title: string, description: string) =>
	`<div class="hx-dialog-header hx-dialog-header--close" data-part="header"><div class="hx-grow" data-part="heading"><h2 class="hx-dialog-title" data-part="title">${title}</h2><p class="hx-dialog-desc" data-part="desc">${description}</p></div><button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Close" data-part="close">×</button></div>`;

/**
 * Reference markup of the Dialog cases, from the examples of docs/design-system.md, section
 * Dialog. Changes against the examples, recorded here: the layer is `hx-overlay` with
 * `position: fixed` (the dialog of this package is not bound to the app shell, whose
 * `hx-shell-layer` the page provides); the header is always the form with the close button
 * (`hx-dialog-header--close`, as in the keyboard shortcuts overview), because the close label is
 * a required prop of the component; the body holds a plain line of text instead of a
 * `CodeBlock` or an `hx-items` list, which are not parts of this component.
 */
export const dialogReference: Record<string, string> = {
	default: layer(
		`<div class="hx-dialog" role="dialog" aria-modal="true" aria-label="Connect a machine" data-part="dialog">${header("Connect a machine", "Run the command on the computer where the daemon should run. The code is valid for 10 minutes.")}<div class="hx-dialog-body" data-part="body">pulk pair 7KQ2-M9XD</div><div class="hx-dialog-footer" data-part="footer"><button type="button" class="hx-btn hx-btn--outline" data-part="cancel">Cancel</button><button type="button" class="hx-btn" data-part="confirm">Done</button></div></div>`,
	),
	list: layer(
		`<div class="hx-dialog" role="dialog" aria-modal="true" aria-label="Remove studio-mac?" data-part="dialog">${header("Remove studio-mac?", "These bots stop and move nowhere.")}<div class="hx-dialog-body hx-dialog-body--list" data-part="body">Also delete the workspaces</div><div class="hx-dialog-footer" data-part="footer"><button type="button" class="hx-btn hx-btn--outline" data-part="cancel">Cancel</button><button type="button" class="hx-btn hx-btn--destructive" data-part="confirm">Remove</button></div></div>`,
	),
};
