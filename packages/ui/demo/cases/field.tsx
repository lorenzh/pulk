import { Field, Input, Textarea } from "../../src/index.ts";
import type { Case } from "../cases.ts";

// The label is the first span of the field, the hint or the error the last one.
const withHint = {
	"label > span:first-child": "label",
	"label > span:last-child": "hint",
};
const withError = {
	"label > span:first-child": "label",
	"label > span:last-child": "error",
};
const labelOnly = { "label > span:first-child": "label" };

/**
 * Field, Input and Textarea cases: the examples of docs/design-system.md, sections Input and
 * Textarea, with fixed sample text.
 */
export const fieldCases: Record<string, Case> = {
	input: {
		parts: withHint,
		render: () => (
			<Field
				data-part="field"
				label="Name"
				hint="How the bot appears in chats."
			>
				<Input data-part="input" defaultValue="Triage" />
			</Field>
		),
	},
	"input-mono": {
		parts: labelOnly,
		render: () => (
			<Field data-part="field" label="Workspace">
				<Input data-part="input" mono placeholder="~/bots/triage" />
			</Field>
		),
	},
	"input-invalid": {
		parts: withError,
		render: () => (
			<Field
				data-part="field"
				label="Password"
				error="5 more characters. The password needs at least 12."
			>
				<Input data-part="input" type="password" />
			</Field>
		),
	},
	"input-disabled": {
		parts: labelOnly,
		render: () => (
			<Field data-part="field" label="Name">
				<Input data-part="input" defaultValue="Triage" disabled />
			</Field>
		),
	},
	textarea: {
		parts: withHint,
		render: () => (
			<Field
				data-part="field"
				label="Role"
				hint='Written into AGENTS.md as the section "Role".'
			>
				<Textarea
					data-part="textarea"
					rows={3}
					defaultValue="You look after the repository pulk. Keep changes small and ask for approval before every push."
				/>
			</Field>
		),
	},
	"textarea-mono": {
		parts: labelOnly,
		render: () => (
			<Field data-part="field" label="AGENTS.md">
				<Textarea data-part="textarea" mono rows={3} defaultValue="# Role" />
			</Field>
		),
	},
	"textarea-invalid": {
		parts: withError,
		render: () => (
			<Field
				data-part="field"
				label="Role"
				error="Write at least one sentence. The bot needs a role."
			>
				<Textarea data-part="textarea" rows={3} />
			</Field>
		),
	},
	"textarea-disabled": {
		parts: labelOnly,
		render: () => (
			<Field data-part="field" label="Role">
				<Textarea
					data-part="textarea"
					rows={3}
					defaultValue="You look after the repository pulk."
					disabled
				/>
			</Field>
		),
	},
};
