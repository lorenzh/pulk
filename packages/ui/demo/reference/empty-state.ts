import { figure } from "./bot-avatar.ts";

const body = (title: string, text: string) =>
	`<div class="hx-empty-body" data-part="body"><h2 class="hx-empty-title" data-part="title">${title}</h2><p class="hx-empty-text" data-part="text">${text}</p></div>`;

/**
 * Reference markup of the EmptyState cases, from the examples of docs/design-system.md, section
 * EmptyState. Changes against the examples, recorded here: `stack` stands without the chat list
 * around it (`hx-chat-list--empty`, the chat's place) and shows the avatar as the BotAvatar
 * reference draws it (`hx-avatar--xl`, `data-state="static"`, `hx-avatar--bare`); `center` (no
 * example) is "Needs you" with `hx-empty--center` and without the mark in the media, which this
 * slice leaves out.
 */
export const emptyStateReference: Record<string, string> = {
	default: `<div class="hx-empty" data-part="empty">${body("No machines yet", "Connect a machine to run bots on it.")}<div class="hx-empty-actions" data-part="actions"><button type="button" class="hx-btn" data-part="action">Connect a machine</button></div></div>`,
	stack: `<div class="hx-empty" data-part="empty"><div class="hx-empty-media" data-part="media">${figure(
		"brille",
		"violett",
		{
			modifiers: " hx-avatar--xl hx-avatar--bare",
			tileState: "static",
			bare: true,
		},
	)}</div>${body("Reviewer", "Reviews pull requests and reports findings with proof.")}<div class="hx-empty-actions hx-empty-actions--stack" data-part="actions"><button type="button" class="hx-btn hx-btn--outline" data-part="action">Review the open pull request</button><button type="button" class="hx-btn hx-btn--outline" data-part="action-2">Check the last release for regressions</button></div></div>`,
	center: `<div class="hx-empty hx-empty--center" data-part="empty">${body("Nothing needs you", "Bots that wait for an approval or a question show up here.")}</div>`,
};
