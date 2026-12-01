// The text logic of the composer field (D9, E1): which list the typed text opens, what choosing
// writes into the field, and what a key does. Pure functions, so the field's handlers stay small.

/** `bot`: only `/` opens a list; `team`: `/` and `@` (mentions exist only in a team chat). */
export type ComposerFieldVariant = "bot" | "team";

/** The sign that opens a list: `/` the commands and skills, `@` the bots of a team. */
export type ComposerTrigger = "/" | "@";

/** An open list: its sign, the index of the sign in the text and the text typed after it. */
export type ComposerQuery = {
	trigger: ComposerTrigger;
	start: number;
	query: string;
};

// A line break counts like a space (E1).
const breaks = /[ \n]/;

function lastBreak(text: string): number {
	for (let i = text.length - 1; i >= 0; i--) {
		if (breaks.test(text.charAt(i))) return i;
	}
	return -1;
}

/**
 * The list the text before the caret opens: a `/` (or, in a team, an `@`) at the start of the text,
 * after a space or after a line break, followed by the query up to the caret. `null` when the word
 * before the caret starts with no sign, the sign stands inside a word, or a space follows the query.
 */
export function findQuery(
	text: string,
	caret: number,
	variant: ComposerFieldVariant,
): ComposerQuery | null {
	const before = text.slice(0, caret);
	const start = lastBreak(before) + 1;
	const sign = before.charAt(start);
	const trigger =
		sign === "/" || (sign === "@" && variant === "team") ? sign : undefined;
	if (trigger === undefined) return null;
	return { trigger, start, query: before.slice(start + 1) };
}

/**
 * The text after choosing `choice` in the list of `query`: the typed sign and query replaced by
 * the choice plus one space, and the caret after that space. A space that already follows is that
 * one space.
 */
export function insertChoice(
	text: string,
	query: ComposerQuery,
	choice: string,
): { text: string; caret: number } {
	const head = `${text.slice(0, query.start)}${choice} `;
	const rest = text.slice(query.start + 1 + query.query.length);
	return {
		text: `${head}${rest.startsWith(" ") ? rest.slice(1) : rest}`,
		caret: head.length,
	};
}

/** What a key does in the field. `newline` and `none` leave the key to the textarea. */
export type ComposerKeyAction =
	| "send"
	| "newline"
	| "up"
	| "down"
	| "choose"
	| "close"
	| "none";

/** The key and its context: Shift held, an IME composition running, a list open with hits. */
export type ComposerKeyState = {
	key: string;
	shift: boolean;
	composing: boolean;
	open: boolean;
};

const listKeys: Record<string, ComposerKeyAction> = {
	ArrowUp: "up",
	ArrowDown: "down",
	Enter: "choose",
	Tab: "choose",
	Escape: "close",
};

/**
 * Maps a key to its action: Enter sends, Shift+Enter breaks the line; with a list open the arrows
 * move the selection, Enter and Tab choose, Escape closes. During an IME composition every key
 * belongs to the composition.
 */
export function resolveKey(state: ComposerKeyState): ComposerKeyAction {
	if (state.composing) return "none";
	if (state.key === "Enter" && state.shift) return "newline";
	if (state.open) return state.shift ? "none" : (listKeys[state.key] ?? "none");
	return state.key === "Enter" ? "send" : "none";
}
