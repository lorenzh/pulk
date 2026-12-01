import {
	Callout,
	type CalloutProps,
	type CalloutVariant,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type CalloutArgs = { variant: CalloutVariant; title: string; children: string };

const parts = { "[data-part='callout'] > div": "text", b: "title" };

const callout = (args: CalloutArgs, { mark }: StoryContext): CalloutProps => ({
	...mark("callout"),
	variant: args.variant,
	title: args.title,
	children: args.children,
});

/** The Callout story: the examples of docs/design-system.md, section Callout, as its presets. */
export const calloutStory = story(Callout)<CalloutArgs>({
	slug: "callout",
	title: "Callout",
	hx: ["hx-callout"],
	anchor: "callout",
	components: { Callout },
	controls: {
		variant: { type: "select", options: ["info", "ok", "warn"] },
		title: { type: "text", required: true },
		children: { type: "text", required: true },
	},
	props: callout,
	render: (props) => <Callout {...props} />,
	presets: {
		info: {
			parts,
			args: {
				variant: "info",
				title: "Bots run on your machines.",
				children: "The hub only shows them and passes on your approvals.",
			},
		},
		ok: {
			parts,
			args: {
				variant: "ok",
				title: "studio-mac answered.",
				children: "Check the name and connect it.",
			},
		},
		warn: {
			parts,
			args: {
				variant: "warn",
				title: "laptop is offline since 09:40.",
				children:
					"You can create the bot now. It starts as soon as the machine is back.",
			},
		},
	},
});
