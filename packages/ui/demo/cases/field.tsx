import type { ComponentProps, ReactElement } from "react";
import { Field, Input, Textarea } from "../../src/index.ts";
import { type StoryContext, story, storyCases } from "../story.ts";

type FieldProps = ComponentProps<typeof Field>;

type FieldArgs = { label: string; hint: string; error: string };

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

// A field around the fixed control of its preset; a blank hint or error is left out.
const field =
	(control: (context: StoryContext) => ReactElement) =>
	(args: FieldArgs, context: StoryContext): FieldProps => ({
		...context.mark("field"),
		label: args.label,
		...(args.hint !== "" && { hint: args.hint }),
		...(args.error !== "" && { error: args.error }),
		children: control(context),
	});

const input = field(({ mark }) => (
	<Input {...mark("input")} defaultValue="Triage" />
));

const none = { hint: "", error: "" };

/**
 * The Field story with Input and Textarea: the examples of docs/design-system.md, sections
 * Input and Textarea, as its presets. It has no `default` preset; the first one stands in.
 */
export const fieldStory = story(Field)<FieldArgs>({
	slug: "field",
	title: "Field",
	components: { Field, Input, Textarea },
	controls: {
		label: { type: "text", required: true },
		hint: { type: "text" },
		error: { type: "text" },
	},
	props: input,
	render: (props) => <Field {...props} />,
	presets: {
		input: {
			parts: withHint,
			args: { ...none, label: "Name", hint: "How the bot appears in chats." },
		},
		"input-mono": {
			parts: labelOnly,
			args: { ...none, label: "Workspace" },
			props: field(({ mark }) => (
				<Input {...mark("input")} mono placeholder="~/bots/triage" />
			)),
		},
		"input-invalid": {
			parts: withError,
			args: {
				...none,
				label: "Password",
				error: "5 more characters. The password needs at least 12.",
			},
			props: field(({ mark }) => <Input {...mark("input")} type="password" />),
		},
		"input-disabled": {
			parts: labelOnly,
			args: { ...none, label: "Name" },
			props: field(({ mark }) => (
				<Input {...mark("input")} defaultValue="Triage" disabled />
			)),
		},
		textarea: {
			parts: withHint,
			args: {
				...none,
				label: "Role",
				hint: 'Written into AGENTS.md as the section "Role".',
			},
			props: field(({ mark }) => (
				<Textarea
					{...mark("textarea")}
					rows={3}
					defaultValue="You look after the repository pulk. Keep changes small and ask for approval before every push."
				/>
			)),
		},
		"textarea-mono": {
			parts: labelOnly,
			args: { ...none, label: "AGENTS.md" },
			props: field(({ mark }) => (
				<Textarea {...mark("textarea")} mono rows={3} defaultValue="# Role" />
			)),
		},
		"textarea-invalid": {
			parts: withError,
			args: {
				...none,
				label: "Role",
				error: "Write at least one sentence. The bot needs a role.",
			},
			props: field(({ mark }) => <Textarea {...mark("textarea")} rows={3} />),
		},
		"textarea-disabled": {
			parts: labelOnly,
			args: { ...none, label: "Role" },
			props: field(({ mark }) => (
				<Textarea
					{...mark("textarea")}
					rows={3}
					defaultValue="You look after the repository pulk."
					disabled
				/>
			)),
		},
	},
});

/** Field cases: the presets of the story, as the drift check renders them. */
export const fieldCases = storyCases(fieldStory);
