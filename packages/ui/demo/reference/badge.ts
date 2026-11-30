const badge = (modifiers: string, text: string) =>
	`<span class="hx-badge${modifiers}" data-part="badge">${text}</span>`;

/**
 * Reference markup of the Badge cases, from the examples of docs/design-system.md, section Badge.
 * The filled variants `primary`, `destructive`, `success`, `warning` and `info` have no example;
 * their markup follows the class list of the section.
 */
export const badgeReference: Record<string, string> = {
	default: badge("", "3 bots"),
	primary: badge(" hx-badge--primary", "New"),
	outline: badge(" hx-badge--outline", "Claude Code"),
	"outline-mono": badge(
		" hx-badge--outline hx-badge--mono",
		"claude-sonnet-4-5",
	),
	destructive: badge(" hx-badge--destructive", "Failed"),
	success: badge(" hx-badge--success", "Connected"),
	warning: badge(" hx-badge--warning", "Expires soon"),
	info: badge(" hx-badge--info", "Beta"),
	"warn-soft": badge(" hx-badge--warn-soft", "Codex · not signed in"),
	"info-soft": badge(" hx-badge--info-soft", "Update"),
	"ok-soft": badge(" hx-badge--ok-soft", "Signed in"),
};
