import type { ReactNode } from "react";
import {
	InlineCode,
	NeedActions,
	NeedApproval,
	NeedCard,
	type NeedCardProps,
	NeedDone,
	NeedList,
	NeedQuestion,
	NeedSub,
	NeedText,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";
import {
	approvalBodyParts,
	approvalErrorSample,
	approvalSample,
} from "./approval-card.tsx";

type NeedCardArgs = { "aria-label": string; time: string };

type Entry = Omit<NeedCardProps, "children">;

// The card is marked through its props; its parts are rendered by the components.
const top = "[data-part='need'] > [data-slot='need-top']";
const parts = {
	[top]: "top",
	[`${top} > [data-slot='need-avatar']`]: "avatar",
	[`${top} > [data-slot='need-team']`]: "team",
	[`${top} > [data-slot='need-who']`]: "who",
	[`${top} > [data-slot='need-state']`]: "state",
	[`${top} > [data-slot='need-state'] > span`]: "state-mark",
	[`${top} > [data-slot='need-time']`]: "time",
	[`${top} > [data-slot='need-open']`]: "open",
	[`${top} > [data-slot='need-open'] > svg`]: "open-icon",
	"[data-slot='need-text']": "text",
	"[data-slot='need-sub']": "sub",
	"[data-slot='need-chips']": "chips",
	"[data-slot='need-chip']:nth-of-type(1)": "chip",
	"[data-slot='need-chip']:nth-of-type(2)": "chip-2",
	"[data-slot='need-reply']": "reply",
	"[data-slot='need-reply'] > input": "input",
	"[data-slot='need-send']": "send",
	"[data-slot='need-actions']": "actions",
	"[data-slot='need-action']": "action",
	"[data-slot='need-action-open']": "action-open",
	"[data-part='done'] > [data-slot='need-done-mark']": "done-mark",
	"[data-part='done'] > [data-slot='need-done-text']": "done-text",
	"[data-part='done'] code": "inline",
	...approvalBodyParts,
};

const deploy: Entry = {
	"aria-label": "Deploy is blocked",
	who: {
		name: "Deploy",
		media: { type: "avatar", accessory: "helm", color: "koralle" },
		state: "blocked",
		word: "blocked",
	},
	time: "08:12",
	open: { label: "Open chat with Deploy" },
};

const reviewer: Entry = {
	"aria-label": "Reviewer asks for approval",
	who: {
		name: "Reviewer",
		media: { type: "avatar", accessory: "brille", color: "violett" },
		state: "waiting",
		word: "needs approval",
	},
	time: "10:06",
	open: { label: "Open chat with Reviewer" },
};

const researcher: Entry = {
	"aria-label": "Researcher asks a question",
	who: {
		name: "Researcher",
		media: { type: "avatar", accessory: "schal", color: "gruen" },
		state: "waiting",
		word: "has a question",
	},
	time: "10:31",
	open: { label: "Open chat with Researcher" },
};

const release = (
	label: string,
	state: "idle" | "waiting",
	word: string,
	time: string,
): Entry => ({
	"aria-label": label,
	who: { name: "release", media: { type: "team", letters: "Re" }, state, word },
	time,
	open: { label: "Open team release" },
});

const blockedText = (
	<NeedText>
		The deploy key for production expired yesterday. I cannot continue the
		release until it is replaced.
	</NeedText>
);

const question = (defaultValue?: string) => (
	<NeedQuestion
		text="Should the comparison cover only open-source harnesses, or the paid ones too?"
		answers={{
			label: "Suggested answers",
			options: ["Only open-source", "Include the paid ones"],
		}}
		reply={{
			label: "Answer Researcher",
			placeholder: "Answer Researcher …",
			sendLabel: "Send",
			...(defaultValue !== undefined && { defaultValue }),
		}}
	/>
);

const done = ({ mark }: StoryContext) => (
	<NeedDone {...mark("done")}>
		You approved <InlineCode>git push</InlineCode> for Reviewer. It continues.
	</NeedDone>
);

// A card of one kind: the entry with its edited name and time, and the content of the kind.
const need =
	(entry: Entry, content: ReactNode) =>
	(args: NeedCardArgs, { mark }: StoryContext): NeedCardProps => ({
		...mark("need"),
		...entry,
		"aria-label": args["aria-label"],
		time: args.time,
		children: content,
	});

const preset = (entry: Entry, content: ReactNode) => ({
	parts,
	args: { "aria-label": entry["aria-label"], time: String(entry.time) },
	props: need(entry, content),
});

/**
 * The NeedCard story with NeedList, NeedApproval, NeedQuestion, NeedText, NeedSub, NeedActions
 * and NeedDone: the cards of docs/screens/needs.md and section NeedCard of
 * docs/design-system.md, one per kind, the error of an approval, a typed answer, the done line
 * and the list, as its presets.
 */
export const needCardStory = story(NeedCard)<NeedCardArgs>({
	slug: "need-card",
	title: "NeedCard",
	hx: ["hx-need"],
	anchor: "needcard",
	components: {
		NeedCard,
		NeedList,
		NeedApproval,
		NeedQuestion,
		NeedText,
		NeedSub,
		NeedActions,
		NeedDone,
		InlineCode,
	},
	controls: {
		"aria-label": { type: "text", required: true },
		time: { type: "text", required: true },
	},
	props: need(deploy, blockedText),
	render: (props) => <NeedCard {...props} />,
	presets: {
		blocked: preset(deploy, blockedText),
		approval: preset(reviewer, <NeedApproval {...approvalSample} />),
		"approval-error": preset(
			reviewer,
			<NeedApproval
				{...approvalSample}
				labels={{ ...approvalSample.labels, approve: "Try again" }}
				error={approvalErrorSample}
			/>,
		),
		question: preset(researcher, question()),
		"question-answering": preset(
			researcher,
			question("Include the paid ones, but mark them."),
		),
		"team-paused": preset(
			release("Team release is paused", "idle", "paused", "11:40"),
			<>
				<NeedText>
					10 bot messages in a row without you. Builder and Reviewer wait until
					you answer or continue.
				</NeedText>
				<NeedActions actions={[{ label: "Continue", variant: "outline" }]} />
			</>,
		),
		"team-mention": preset(
			release(
				"Builder mentions you in release",
				"waiting",
				"mentions you",
				"11:52",
			),
			<>
				<NeedSub>
					release · Builder: “@sam can you check the changelog before the
					release?”
				</NeedSub>
				<NeedActions
					actions={[{ label: "Reply", variant: "outline" }]}
					open={{ label: "Open team chat", variant: "ghost" }}
				/>
			</>,
		),
		done: {
			parts,
			args: { "aria-label": deploy["aria-label"], time: "08:12" },
			controls: [],
			render: (_props, context) => done(context),
		},
		list: {
			parts,
			args: { "aria-label": deploy["aria-label"], time: "08:12" },
			controls: [],
			render: (props, context) => (
				<NeedList {...context.mark("list")}>
					<NeedCard {...props} />
					{done(context)}
				</NeedList>
			),
		},
	},
});
