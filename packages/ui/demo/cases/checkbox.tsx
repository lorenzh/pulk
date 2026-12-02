import { Checkbox, type CheckboxProps } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type CheckboxArgs = { children: string; defaultChecked: boolean };

const box = { "[role=checkbox] > span:first-child": "box" };

const rows = {
	"[role=checkbox]:first-child": "row-first",
	"[role=checkbox]:first-child > span:first-child": "box-checked",
	"[role=checkbox]:first-child > span:last-child": "hint",
	"[role=checkbox]:last-child": "row-last",
	"[role=checkbox]:last-child > span:first-child": "box",
};

const checkbox = (
	args: CheckboxArgs,
	{ mark }: StoryContext,
): CheckboxProps => ({
	...mark("check"),
	...(args.defaultChecked && { defaultChecked: true }),
	children: args.children,
});

// The first row of the list; the second row is fixed.
const row = (args: CheckboxArgs): CheckboxProps => ({
	variant: "row",
	hint: "Skill · reviews a diff and reports findings",
	...(args.defaultChecked && { defaultChecked: true }),
	children: args.children,
});

// The key of the edited checkbox: a new start value mounts it again, other edits keep its state.
const started = (props: CheckboxProps) => String(props.defaultChecked === true);

const consent = "I agree to the Terms of Service and the Privacy Policy.";

/**
 * The Checkbox story: the example of docs/design-system.md, section Checkbox, as its presets.
 * The rows stand in a frame with the rules of `hx-items` (ItemList, not a component of this
 * package), so that they are as wide as on the reference page.
 */
export const checkboxStory = story(Checkbox)<CheckboxArgs>({
	slug: "checkbox",
	title: "Checkbox",
	hx: ["hx-check", "hx-checkbox", "hx-check-row"],
	anchor: "checkbox",
	components: { Checkbox },
	controls: {
		children: { type: "text", required: true },
		defaultChecked: { type: "boolean" },
	},
	props: checkbox,
	render: (props) => <Checkbox key={started(props)} {...props} />,
	presets: {
		unchecked: {
			parts: box,
			args: { children: consent, defaultChecked: false },
		},
		checked: { parts: box, args: { children: consent, defaultChecked: true } },
		rows: {
			parts: rows,
			args: { children: "reviewing-changes", defaultChecked: true },
			props: row,
			render: (props) => (
				<div className="flex flex-col rounded-lg border border-solid border-border">
					<Checkbox key={started(props)} {...props} />
					<Checkbox variant="row" hint="MCP server · not connected">
						linear
					</Checkbox>
				</div>
			),
		},
	},
});
