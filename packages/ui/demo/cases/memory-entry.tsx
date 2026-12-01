import {
	InlineCode,
	MemoryEntry,
	type MemoryHistory,
	type MemoryPending,
} from "../../src/index.ts";
import type { Case } from "../cases.ts";

// Each entry is marked through its props; the parts of the first entry of a case are rendered by
// the component and marked here. The buttons are tab stops and are marked in every entry.
const first = "[data-part='memory']";
const head = `${first} > [data-slot='memory-head']`;
const parts = {
	[head]: "head",
	[`${head} > [data-slot='memory-key']`]: "key",
	[`${head} > [data-slot='memory-state']`]: "state",
	[`${head} > [data-slot='memory-state'] > [aria-hidden='true']`]: "state-mark",
	[`${head} > [data-slot='memory-grow']`]: "grow",
	[`${head} > [data-slot='memory-approve']`]: "approve",
	[`${head} > [data-slot='memory-discard']`]: "discard",
	[`${head} > [data-slot='memory-history']`]: "history",
	[`${first} > [data-slot='memory-text']`]: "text",
	[`${first} > [data-slot='memory-text'] > code`]: "inline",
	[`${first} > [data-slot='memory-log']:not([hidden])`]: "log",
	[`${first} > [data-slot='memory-log']:not([hidden]) > li`]: "log-line",
	"[data-part='memory-2'] [data-slot='memory-history']": "history-2",
	"[data-part='memory-3'] [data-slot='memory-history']": "history-3",
};

const pending: MemoryPending = {
	word: "needs approval",
	labels: { approve: "Approve", discard: "Discard" },
};

const history = (defaultOpen = false): MemoryHistory => ({
	label: "History",
	defaultOpen,
	lines: [
		{ date: "28.11. 14:02", who: "Builder", what: "created" },
		{ date: "28.11. 14:10", who: "Sam Example", what: "approved" },
		{ date: "29.11. 10:31", who: "Reviewer", what: "changed" },
		{ date: "29.11. 10:40", who: "Sam Example", what: "approved" },
	],
});

const testCommand = () => (
	<MemoryEntry
		data-part="memory"
		entryKey="repo/test-command"
		pending={pending}
		history={{ label: "History", lines: [] }}
	>
		Tests run with <InlineCode>npm test</InlineCode>; the header tests need{" "}
		<InlineCode>--filter limits</InlineCode>.
	</MemoryEntry>
);

const rateLimit = (part: string) => (
	<MemoryEntry
		data-part={part}
		entryKey="api/rate-limit"
		history={history(true)}
	>
		The public API allows 60 requests per minute per key. Internal services are
		exempt. Over the limit it answers <InlineCode>429</InlineCode> with{" "}
		<InlineCode>Retry-After</InlineCode>.
	</MemoryEntry>
);

const keyRotation = (part: string) => (
	<MemoryEntry
		data-part={part}
		entryKey="deploy/key-rotation"
		history={history()}
	>
		The production deploy key is rotated every 90 days. Deploy asks for the new
		key in its chat.
	</MemoryEntry>
);

/**
 * MemoryEntry cases: the entries of docs/screens/bots.md, "Memory", and section MemoryEntry of
 * docs/design-system.md.
 */
export const memoryEntryCases: Record<string, Case> = {
	pending: { parts, render: testCommand },
	approved: { parts, render: () => keyRotation("memory") },
	"history-open": { parts, render: () => rateLimit("memory") },
	list: {
		parts,
		render: () => (
			<div>
				{testCommand()}
				{rateLimit("memory-2")}
				{keyRotation("memory-3")}
			</div>
		),
	},
};
