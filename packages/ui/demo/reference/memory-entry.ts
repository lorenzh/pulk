const code = (text: string, part = "") =>
	`<code class="hx-code-inline"${part && ` data-part="${part}"`}>${text}</code>`;

const state = `<span class="hx-state" data-state="waiting" data-part="state"><span class="hx-mark" data-state="waiting" aria-hidden="true" data-part="state-mark"></span>needs approval</span>`;

const decide = `<button type="button" class="hx-btn hx-btn--sm" data-part="approve">Approve</button><button type="button" class="hx-btn hx-btn--ghost hx-btn--sm" data-part="discard">Discard</button>`;

const historyButton = (open: boolean, id: string, part: string) =>
	`<button type="button" class="hx-btn hx-btn--ghost hx-btn--sm" aria-expanded="${open}" aria-controls="${id}" data-part="${part}">History</button>`;

const log = (id: string, inner: boolean) =>
	`<ul class="hx-memory-log" id="${id}"${inner ? ` data-part="log"` : ""}><li${inner ? ` data-part="log-line"` : ""}>28.11. 14:02 · Builder · created</li><li>28.11. 14:10 · Sam Example · approved</li><li>29.11. 10:31 · Reviewer · changed</li><li>29.11. 10:40 · Sam Example · approved</li></ul>`;

// `inner` marks the head, its key, the spacer and the text: the parts of the first entry of a case.
const memory = (
	part: string,
	key: string,
	head: string,
	text: string,
	after = "",
	inner = true,
) => {
	const p = (name: string) => (inner ? ` data-part="${name}"` : "");
	return `<article class="hx-memory" data-part="${part}"><div class="hx-memory-head"${p("head")}><span class="hx-memory-key"${p("key")}>${key}</span>${head}</div><p class="hx-memory-text"${p("text")}>${text}</p>${after}</article>`;
};

const grow = (inner = true) =>
	`<span class="hx-grow"${inner ? ` data-part="grow"` : ""}></span>`;

const pending = () =>
	memory(
		"memory",
		"repo/test-command",
		`${state}${grow()}${decide}${historyButton(false, "log-m1", "history")}`,
		`Tests run with ${code("npm test", "inline")}; the header tests need ${code("--filter limits")}.`,
	);

const rateLimit = (part: string, history: string, inner: boolean) =>
	memory(
		part,
		"api/rate-limit",
		`${grow(inner)}${historyButton(true, "log-m2", history)}`,
		`The public API allows 60 requests per minute per key. Internal services are exempt. Over the limit it answers ${code("429", inner ? "inline" : "")} with ${code("Retry-After")}.`,
		log("log-m2", inner),
		inner,
	);

const keyRotation = (part: string, history: string, inner: boolean) =>
	memory(
		part,
		"deploy/key-rotation",
		`${grow(inner)}${historyButton(false, "log-m3", history)}`,
		"The production deploy key is rotated every 90 days. Deploy asks for the new key in its chat.",
		"",
		inner,
	);

/**
 * Reference markup of the MemoryEntry cases, from the entries of docs/screens/bots.md, "Memory"
 * (the structure of the example in section MemoryEntry of docs/design-system.md): `pending` the
 * new entry `repo/test-command` with the `waiting` state, Approve, Discard and History,
 * `approved` the entry `deploy/key-rotation` with History only, `history-open` the entry
 * `api/rate-limit` with its history expanded, `list` the three entries below each other in the
 * screen's container, separated by a fine line.
 *
 * Deviations: only the first inline code and the first history line of an entry are marked
 * parts; in `list` only the entries and their buttons (the tab stops) are marked after the
 * first. The collapsed history is not rendered in the screen; the component keeps it in the page
 * with `hidden`, so that `aria-controls` names an element, which is not drawn.
 */
export const memoryEntryReference: Record<string, string> = {
	pending: pending(),
	approved: keyRotation("memory", "history", true),
	"history-open": rateLimit("memory", "history", true),
	list: `<div>${pending()}${rateLimit("memory-2", "history-2", false)}${keyRotation("memory-3", "history-3", false)}</div>`,
};
