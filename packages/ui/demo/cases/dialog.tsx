import type { ComponentProps, ReactElement } from "react";
import { Button, Dialog } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type DialogProps = ComponentProps<typeof Dialog>;

type DialogArgs = {
	title: string;
	description: string;
	closeLabel: string;
	body: "default" | "list";
	children: string;
};

// The parts the dialog renders itself; the footer buttons are marked through their props.
const parts = {
	"[role=dialog]": "dialog",
	"[role=dialog] > :first-child": "header",
	"[role=dialog] > :first-child > :first-child": "heading",
	"[role=dialog] h2": "title",
	"[role=dialog] p": "desc",
	"[role=dialog] > :first-child > button": "close",
	"[role=dialog] > :nth-child(2)": "body",
	"[role=dialog] > :nth-child(3)": "footer",
};

// The overlay is the dialog's parent; it is marked once the dialog exists.
const withOverlay = { ...parts, ":has(> [role=dialog])": "overlay" };

// Opens the dialog again in the preview and in the copied JSX; a drift case has none.
const trigger = <Button variant="outline">Open dialog</Button>;

// A dialog with its fixed footer: cancel left of the confirming button of the preset. The
// drift case opens into the case wrapper exactly as before; the preview and the code get the
// trigger, and the code leaves out the portal target.
const dialog =
	(confirm: (context: StoryContext) => ReactElement) =>
	(args: DialogArgs, context: StoryContext): DialogProps => ({
		...(context.mode !== "drift" && { trigger }),
		title: args.title,
		...(args.description !== "" && { description: args.description }),
		closeLabel: args.closeLabel,
		...(args.body !== "default" && { body: args.body }),
		footer: (
			<>
				<Button {...context.mark("cancel")} variant="outline">
					Cancel
				</Button>
				{confirm(context)}
			</>
		),
		defaultOpen: true,
		...(context.container && { container: context.container }),
		children: args.children,
	});

const done = dialog(({ mark }) => <Button {...mark("confirm")}>Done</Button>);

const remove = dialog(({ mark }) => (
	<Button {...mark("confirm")} variant="destructive">
		Remove
	</Button>
));

/**
 * The Dialog story: the examples of docs/design-system.md, section Dialog, as its presets.
 * Both are overlay cases (demo/matrix.ts): the dialog opens into the case wrapper.
 */
export const dialogStory = story(Dialog)<DialogArgs>({
	slug: "dialog",
	title: "Dialog",
	hx: ["hx-dialog", "hx-overlay"],
	anchor: "dialog",
	components: { Dialog, Button },
	controls: {
		title: { type: "text", required: true },
		description: { type: "text" },
		closeLabel: { type: "text", required: true },
		body: { type: "select", options: ["default", "list"] },
		children: { type: "text" },
	},
	props: done,
	render: (props) => <Dialog {...props} />,
	// F6 from the open dialog goes to its title, which the developer edits while it stays open.
	focus: "title",
	presets: {
		default: {
			parts: withOverlay,
			args: {
				title: "Connect a machine",
				description:
					"Run the command on the computer where the daemon should run. The code is valid for 10 minutes.",
				closeLabel: "Close",
				body: "default",
				children: "pulk pair 7KQ2-M9XD",
			},
		},
		list: {
			parts: withOverlay,
			props: remove,
			args: {
				title: "Remove studio-mac?",
				description: "These bots stop and move nowhere.",
				closeLabel: "Close",
				body: "list",
				children: "Also delete the workspaces",
			},
		},
	},
});
