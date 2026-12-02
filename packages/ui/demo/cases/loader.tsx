import { Loader, type LoaderProps, type LoaderSize } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type LoaderArgs = { size: LoaderSize; children: string };

const parts = { "[data-part='status'] > span": "loader" };

const loader = (args: LoaderArgs, { mark }: StoryContext): LoaderProps => ({
	...mark("status"),
	...(args.size !== "default" && { size: args.size }),
	children: args.children,
});

/** The Loader story: the examples of docs/design-system.md, section Loader, as its presets. */
export const loaderStory = story(Loader)<LoaderArgs>({
	slug: "loader",
	title: "Loader",
	hx: ["hx-loader"],
	anchor: "loader",
	components: { Loader },
	controls: {
		size: { type: "select", options: ["default", "md", "lg"] },
		children: { type: "text", required: true },
	},
	props: loader,
	render: (props) => <Loader {...props} />,
	presets: {
		default: {
			parts,
			args: { size: "default", children: "Loading history …" },
		},
		md: { parts, args: { size: "md", children: "Connecting …" } },
		lg: { parts, args: { size: "lg", children: "Loading bots …" } },
	},
});
