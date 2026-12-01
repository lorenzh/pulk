import {
	InlineCode,
	MemoryEntry,
	type MemoryEntryProps,
	type MemoryHistory,
	type MemoryPending,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type MemoryEntryArgs = { entryKey: string };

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

// The three entries of docs/screens/bots.md, "Memory": a key, the marker of the entry in its case
// and the props that make up its content.
const testCommand =
	(part: string) =>
	(args: MemoryEntryArgs, { mark }: StoryContext): MemoryEntryProps => ({
		...mark(part),
		entryKey: args.entryKey,
		pending,
		history: { label: "History", lines: [] },
		children: (
			<>
				Tests run with <InlineCode>npm test</InlineCode>; the header tests need{" "}
				<InlineCode>--filter limits</InlineCode>.
			</>
		),
	});

const rateLimit =
	(part: string) =>
	(args: MemoryEntryArgs, { mark }: StoryContext): MemoryEntryProps => ({
		...mark(part),
		entryKey: args.entryKey,
		history: history(true),
		children: (
			<>
				The public API allows 60 requests per minute per key. Internal services
				are exempt. Over the limit it answers <InlineCode>429</InlineCode> with{" "}
				<InlineCode>Retry-After</InlineCode>.
			</>
		),
	});

const keyRotation =
	(part: string) =>
	(args: MemoryEntryArgs, { mark }: StoryContext): MemoryEntryProps => ({
		...mark(part),
		entryKey: args.entryKey,
		history: history(),
		children:
			"The production deploy key is rotated every 90 days. Deploy asks for the new key in its chat.",
	});

/**
 * The MemoryEntry story: the entries of docs/screens/bots.md, "Memory", and section MemoryEntry
 * of docs/design-system.md, as its presets.
 */
export const memoryEntryStory = story(MemoryEntry)<MemoryEntryArgs>({
	slug: "memory-entry",
	title: "MemoryEntry",
	hx: ["hx-memory"],
	anchor: "memoryentry",
	components: { MemoryEntry, InlineCode },
	controls: { entryKey: { type: "text", required: true } },
	props: testCommand("memory"),
	render: (props) => <MemoryEntry {...props} />,
	presets: {
		pending: { parts, args: { entryKey: "repo/test-command" } },
		approved: {
			parts,
			args: { entryKey: "deploy/key-rotation" },
			props: keyRotation("memory"),
		},
		"history-open": {
			parts,
			args: { entryKey: "api/rate-limit" },
			props: rateLimit("memory"),
		},
		list: {
			parts,
			args: { entryKey: "repo/test-command" },
			controls: [],
			render: (props, context) => (
				<div>
					<MemoryEntry {...props} />
					<MemoryEntry
						{...rateLimit("memory-2")({ entryKey: "api/rate-limit" }, context)}
					/>
					<MemoryEntry
						{...keyRotation("memory-3")(
							{ entryKey: "deploy/key-rotation" },
							context,
						)}
					/>
				</div>
			),
		},
	},
});
