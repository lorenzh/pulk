import { Button, Dialog } from "../../src/index.ts";
import type { Case } from "../cases.ts";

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

/**
 * Dialog cases: the examples of docs/design-system.md, section Dialog, with fixed sample text.
 * Both are overlay cases (demo/matrix.ts): the dialog opens into the case wrapper.
 */
export const dialogCases: Record<string, Case> = {
	default: {
		parts: withOverlay,
		render: ({ container }) => (
			<Dialog
				title="Connect a machine"
				description="Run the command on the computer where the daemon should run. The code is valid for 10 minutes."
				closeLabel="Close"
				footer={
					<>
						<Button data-part="cancel" variant="outline">
							Cancel
						</Button>
						<Button data-part="confirm">Done</Button>
					</>
				}
				defaultOpen
				container={container}
			>
				pulk pair 7KQ2-M9XD
			</Dialog>
		),
	},
	list: {
		parts: withOverlay,
		render: ({ container }) => (
			<Dialog
				title="Remove studio-mac?"
				description="These bots stop and move nowhere."
				closeLabel="Close"
				body="list"
				footer={
					<>
						<Button data-part="cancel" variant="outline">
							Cancel
						</Button>
						<Button data-part="confirm" variant="destructive">
							Remove
						</Button>
					</>
				}
				defaultOpen
				container={container}
			>
				Also delete the workspaces
			</Dialog>
		),
	},
};
