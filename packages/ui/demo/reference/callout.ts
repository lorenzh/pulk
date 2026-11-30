const callout = (modifier: string, title: string, text: string) =>
	`<div class="hx-callout ${modifier}" role="status" data-part="callout"><div data-part="text"><b data-part="title">${title}</b> ${text}</div></div>`;

/**
 * Reference markup of the Callout cases, from the examples of docs/design-system.md, section
 * Callout. `warn` uses the sentence of the class list without the `hx-code` block of the example
 * (CodeBlock is not part of this component); `info` (no example) has the same structure.
 */
export const calloutReference: Record<string, string> = {
	info: callout(
		"hx-callout--info",
		"Bots run on your machines.",
		"The hub only shows them and passes on your approvals.",
	),
	ok: callout(
		"hx-callout--ok",
		"studio-mac answered.",
		"Check the name and connect it.",
	),
	warn: callout(
		"hx-callout--warn",
		"laptop is offline since 09:40.",
		"You can create the bot now. It starts as soon as the machine is back.",
	),
};
