const keys = (...caps: string[]) =>
	`<span class="hx-keys" data-part="keys">${caps
		.map(
			(cap, i) =>
				`<kbd class="hx-kbd" data-part="${i === 0 ? "kbd" : `kbd-${i + 1}`}">${cap}</kbd>`,
		)
		.join("")}</span>`;

/**
 * Reference markup of the Keys cases, from the example of docs/design-system.md, section
 * KeyboardShortcuts (`span.hx-keys` with one `kbd.hx-kbd` per key): one key (`?`), two keys
 * (⌘ K) and a word key (`Esc`, the head of the command menu).
 */
export const keysReference: Record<string, string> = {
	single: keys("?"),
	combo: keys("⌘", "K"),
	word: keys("Esc"),
};
