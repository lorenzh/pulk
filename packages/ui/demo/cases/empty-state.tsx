import { BotAvatar, Button, EmptyState } from "../../src/index.ts";
import type { Case } from "../cases.ts";

const parts = {
	"[data-part='empty'] > div:has(> h2)": "body",
	h2: "title",
	p: "text",
};

/**
 * EmptyState cases: the examples of docs/design-system.md, section EmptyState, with fixed sample
 * text.
 */
export const emptyStateCases: Record<string, Case> = {
	default: {
		parts: { ...parts, "[data-part='empty'] > div:last-child": "actions" },
		render: () => (
			<EmptyState
				data-part="empty"
				title="No machines yet"
				actions={<Button data-part="action">Connect a machine</Button>}
			>
				Connect a machine to run bots on it.
			</EmptyState>
		),
	},
	stack: {
		parts: {
			...parts,
			"[data-part='empty'] > div:first-child": "media",
			"[data-part='avatar'] > svg": "figure",
			"[data-part='avatar'] > svg g g": "eyes",
			"[data-part='empty'] > div:last-child": "actions",
		},
		render: () => (
			<EmptyState
				data-part="empty"
				media={
					<BotAvatar
						data-part="avatar"
						size="xl"
						accessory="brille"
						color="violett"
						state="idle"
						static
						bare
					/>
				}
				title="Reviewer"
				actions={
					<>
						<Button data-part="action" variant="outline">
							Review the open pull request
						</Button>
						<Button data-part="action-2" variant="outline">
							Check the last release for regressions
						</Button>
					</>
				}
				actionsLayout="stack"
			>
				Reviews pull requests and reports findings with proof.
			</EmptyState>
		),
	},
	center: {
		parts,
		render: () => (
			<EmptyState data-part="empty" title="Nothing needs you" align="center">
				Bots that wait for an approval or a question show up here.
			</EmptyState>
		),
	},
};
