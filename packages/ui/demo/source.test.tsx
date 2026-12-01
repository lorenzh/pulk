import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { buttonStory } from "./cases/button.tsx";
import { dialogStory } from "./cases/dialog.tsx";
import { fieldStory } from "./cases/field.tsx";
import { stories } from "./cases.ts";
import { edit, startEdit } from "./edit.ts";
import { toJsx } from "./source.ts";
import { Meter, meterStory } from "./story.fixture.tsx";
import { resolve, type Story, story } from "./story.ts";

function code(
	entry: Story,
	preset: string,
	overrides: Record<string, string> = {},
) {
	const selection = resolve(entry, preset, overrides);
	return entry.code(selection.preset, selection.args);
}

describe("the JSX of a selection", () => {
	test("an edited open Dialog has its trigger and both footer buttons", () => {
		const start = startEdit(resolve(dialogStory, "default", {}));
		const edited = edit(dialogStory, start, "title", "Pair a laptop");
		expect(dialogStory.code(edited.preset, edited.args)).toBe(`<Dialog
	trigger={<Button variant="outline">Open dialog</Button>}
	title="Pair a laptop"
	description="Run the command on the computer where the daemon should run. The code is valid for 10 minutes."
	closeLabel="Close"
	footer={
		<>
			<Button variant="outline">Cancel</Button>
			<Button>Done</Button>
		</>
	}
	defaultOpen
>
	pulk pair 7KQ2-M9XD
</Dialog>`);
	});

	test("the list Dialog keeps its body and its destructive button", () => {
		const list = code(dialogStory, "list");
		expect(list).toContain('\tbody="list"\n');
		expect(list).toContain('<Button variant="destructive">Remove</Button>');
	});

	test("a Button shows the props that differ from the defaults", () => {
		expect(code(buttonStory, "default")).toBe("<Button>Create bot</Button>");
		expect(code(buttonStory, "icon-sm")).toBe(
			'<Button variant="ghost" size="sm" icon aria-label="Details">i</Button>',
		);
		expect(code(buttonStory, "ghost-pressed")).toBe(
			'<Button variant="ghost" aria-pressed>Details</Button>',
		);
		expect(code(buttonStory, "default", { disabled: "true", size: "lg" })).toBe(
			'<Button size="lg" disabled>Create bot</Button>',
		);
	});

	test("a Field shows its nested control", () => {
		expect(
			code(fieldStory, "input"),
		).toBe(`<Field label="Name" hint="How the bot appears in chats.">
	<Input defaultValue="Triage" />
</Field>`);
		expect(code(fieldStory, "textarea-mono")).toBe(`<Field label="AGENTS.md">
	<Textarea mono rows={3} defaultValue="# Role" />
</Field>`);
		expect(code(fieldStory, "textarea")).toContain(
			`hint={${JSON.stringify('Written into AGENTS.md as the section "Role".')}}`,
		);
		expect(code(meterStory, "wide")).toBe(
			'<Meter unit="px" value={4} compact={false} label="Width" />',
		);
	});

	test("text from the user is data, never markup or an expression", () => {
		const text = '</Button>{alert(1)} & "x"';
		expect(code(buttonStory, "default", { children: text })).toBe(
			`<Button>{${JSON.stringify(text)}}</Button>`,
		);
		expect(code(dialogStory, "default", { title: text })).toContain(
			`\ttitle={${JSON.stringify(text)}}\n`,
		);
	});

	test("every preset gives parseable TSX without drift or portal plumbing", () => {
		const transpiler = new Bun.Transpiler({ loader: "tsx" });
		for (const entry of [...stories, meterStory]) {
			for (const preset of entry.presets) {
				const jsx = entry.code(preset.name, preset.args);
				expect(jsx).not.toMatch(/data-part|data-case|container/);
				expect(() =>
					transpiler.transformSync(`export default (${jsx});`),
				).not.toThrow();
			}
		}
	});
});

describe("what the printer cannot reproduce", () => {
	test("a handler needs an explicit story source", () => {
		const input = createElement("input", { onChange: () => {} });
		expect(() => toJsx(input, new Map())).toThrow(/explicit story source/);
	});

	test("a component needs a public name", () => {
		const meter = <Meter unit="px" value={1} label="x" />;
		expect(() => toJsx(meter, new Map())).toThrow(/public component name/);
	});

	test("an explicit source formatter gets the resolved args", () => {
		const explicit = story(Meter)<{ label: string }>({
			slug: "explicit",
			title: "Explicit",
			components: { Meter },
			controls: { label: { type: "text" } },
			props: (args) => ({ unit: "px", value: 1, label: args.label }),
			render: (props) => <Meter {...props} />,
			presets: { default: { args: { label: "x" } } },
			source: (args, preset) => `${preset}: <Meter label=${args.label} />`,
		});
		expect(code(explicit, "default", { label: "y" })).toBe(
			"default: <Meter label=y />",
		);
	});
});
