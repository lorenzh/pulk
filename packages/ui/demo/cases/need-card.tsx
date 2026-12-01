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
import type { Case } from "../cases.ts";
import {
	approvalBodyParts,
	approvalErrorSample,
	approvalSample,
} from "./approval-card.tsx";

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

const deploy: Omit<NeedCardProps, "children"> = {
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

const reviewer: Omit<NeedCardProps, "children"> = {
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

const researcher: Omit<NeedCardProps, "children"> = {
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
): Omit<NeedCardProps, "children"> => ({
	"aria-label": label,
	who: { name: "release", media: { type: "team", letters: "Re" }, state, word },
	time,
	open: { label: "Open team release" },
});

const blocked = () => (
	<NeedCard data-part="need" {...deploy}>
		<NeedText>
			The deploy key for production expired yesterday. I cannot continue the
			release until it is replaced.
		</NeedText>
	</NeedCard>
);

const question = (defaultValue?: string) => (
	<NeedCard data-part="need" {...researcher}>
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
	</NeedCard>
);

const done = () => (
	<NeedDone data-part="done">
		You approved <InlineCode>git push</InlineCode> for Reviewer. It continues.
	</NeedDone>
);

/**
 * NeedCard cases: the cards of docs/screens/needs.md and section NeedCard of
 * docs/design-system.md, one per kind, the error of an approval, a typed answer, the done line
 * and the list.
 */
export const needCardCases: Record<string, Case> = {
	blocked: { parts, render: blocked },
	approval: {
		parts,
		render: () => (
			<NeedCard data-part="need" {...reviewer}>
				<NeedApproval {...approvalSample} />
			</NeedCard>
		),
	},
	"approval-error": {
		parts,
		render: () => (
			<NeedCard data-part="need" {...reviewer}>
				<NeedApproval
					{...approvalSample}
					labels={{ ...approvalSample.labels, approve: "Try again" }}
					error={approvalErrorSample}
				/>
			</NeedCard>
		),
	},
	question: { parts, render: () => question() },
	"question-answering": {
		parts,
		render: () => question("Include the paid ones, but mark them."),
	},
	"team-paused": {
		parts,
		render: () => (
			<NeedCard
				data-part="need"
				{...release("Team release is paused", "idle", "paused", "11:40")}
			>
				<NeedText>
					10 bot messages in a row without you. Builder and Reviewer wait until
					you answer or continue.
				</NeedText>
				<NeedActions actions={[{ label: "Continue", variant: "outline" }]} />
			</NeedCard>
		),
	},
	"team-mention": {
		parts,
		render: () => (
			<NeedCard
				data-part="need"
				{...release(
					"Builder mentions you in release",
					"waiting",
					"mentions you",
					"11:52",
				)}
			>
				<NeedSub>
					release · Builder: “@sam can you check the changelog before the
					release?”
				</NeedSub>
				<NeedActions
					actions={[{ label: "Reply", variant: "outline" }]}
					open={{ label: "Open team chat", variant: "ghost" }}
				/>
			</NeedCard>
		),
	},
	done: { parts, render: done },
	list: {
		parts,
		render: () => (
			<NeedList data-part="list">
				{blocked()}
				{done()}
			</NeedList>
		),
	},
};
