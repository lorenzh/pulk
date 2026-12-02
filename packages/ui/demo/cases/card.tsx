import { Button, Card, type CardProps, StateMark } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type CardArgs = { title: string; description: string; children: string };

const parts = {
	header: "header",
	h3: "title",
	"header p": "desc",
	"[data-part='card'] > div": "body",
	footer: "footer",
};

// A card with its header, a fixed state on the right and a fixed footer.
const withHeader = (args: CardArgs, { mark }: StoryContext): CardProps => ({
	...mark("card"),
	title: args.title,
	...(args.description !== "" && { description: args.description }),
	aside: (
		<StateMark {...mark("state")} state="done">
			online
		</StateMark>
	),
	footer: (
		<Button {...mark("button")} variant="outline">
			Remove machine
		</Button>
	),
	children: args.children,
});

const bodyOnly = (args: CardArgs, { mark }: StoryContext): CardProps => ({
	...mark("card"),
	children: args.children,
});

/** The Card story: the example of docs/design-system.md, section Card, as its presets. */
export const cardStory = story(Card)<CardArgs>({
	slug: "card",
	title: "Card",
	hx: ["hx-card"],
	anchor: "card",
	components: { Card, StateMark, Button },
	controls: {
		title: { type: "text", required: true },
		description: { type: "text" },
		children: { type: "text", required: true },
	},
	props: withHeader,
	render: (props) => <Card {...props} />,
	presets: {
		default: {
			parts,
			args: {
				title: "falke-vm",
				description: "Daemon 0.4.2 · connected since 09:14",
				children: "Address 10.0.4.17:7420",
			},
		},
		body: {
			parts,
			args: {
				title: "falke-vm",
				description: "",
				children: "Ubuntu 24.04 · 8 cores",
			},
			props: bodyOnly,
			controls: ["children"],
		},
	},
});
