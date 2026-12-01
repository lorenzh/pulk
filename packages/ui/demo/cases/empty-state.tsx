import {
	BotAvatar,
	Button,
	EmptyState,
	type EmptyStateProps,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type EmptyStateArgs = { title: string; children: string };

const parts = {
	"[data-part='empty'] > div:has(> h2)": "body",
	h2: "title",
	p: "text",
};

const empty = (
	args: EmptyStateArgs,
	{ mark }: StoryContext,
): EmptyStateProps => ({
	...mark("empty"),
	title: args.title,
	actions: <Button {...mark("action")}>Connect a machine</Button>,
	children: args.children,
});

// The empty chat: the avatar as media and the suggestions below each other.
const stack = (
	args: EmptyStateArgs,
	{ mark }: StoryContext,
): EmptyStateProps => ({
	...mark("empty"),
	media: (
		<BotAvatar
			{...mark("avatar")}
			size="xl"
			accessory="brille"
			color="violett"
			state="idle"
			static
			bare
		/>
	),
	title: args.title,
	actions: (
		<>
			<Button {...mark("action")} variant="outline">
				Review the open pull request
			</Button>
			<Button {...mark("action-2")} variant="outline">
				Check the last release for regressions
			</Button>
		</>
	),
	actionsLayout: "stack",
	children: args.children,
});

const center = (
	args: EmptyStateArgs,
	{ mark }: StoryContext,
): EmptyStateProps => ({
	...mark("empty"),
	title: args.title,
	align: "center",
	children: args.children,
});

/**
 * The EmptyState story: the examples of docs/design-system.md, section EmptyState, as its
 * presets.
 */
export const emptyStateStory = story(EmptyState)<EmptyStateArgs>({
	slug: "empty-state",
	title: "EmptyState",
	hx: ["hx-empty"],
	anchor: "emptystate",
	components: { EmptyState, BotAvatar, Button },
	controls: {
		title: { type: "text", required: true },
		children: { type: "text", required: true },
	},
	props: empty,
	render: (props) => <EmptyState {...props} />,
	presets: {
		default: {
			parts: { ...parts, "[data-part='empty'] > div:last-child": "actions" },
			args: {
				title: "No machines yet",
				children: "Connect a machine to run bots on it.",
			},
		},
		stack: {
			parts: {
				...parts,
				"[data-part='empty'] > div:first-child": "media",
				"[data-part='avatar'] > svg": "figure",
				"[data-part='avatar'] > svg g g": "eyes",
				"[data-part='empty'] > div:last-child": "actions",
			},
			args: {
				title: "Reviewer",
				children: "Reviews pull requests and reports findings with proof.",
			},
			props: stack,
		},
		center: {
			parts,
			args: {
				title: "Nothing needs you",
				children: "Bots that wait for an approval or a question show up here.",
			},
			props: center,
		},
	},
});
