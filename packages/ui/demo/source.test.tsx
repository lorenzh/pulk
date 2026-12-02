import { afterEach, describe, expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
	type ComponentType,
	createElement,
	Fragment,
	useId,
	useState,
} from "react";
import * as ui from "../src/index.ts";
import { buttonStory } from "./cases/button.tsx";
import { composerStory } from "./cases/composer.tsx";
import { dialogStory } from "./cases/dialog.tsx";
import { fieldStory } from "./cases/field.tsx";
import { logoStory } from "./cases/logo.tsx";
import { optionCardStory } from "./cases/option-card.tsx";
import { stories } from "./cases.ts";
import { edit, startEdit } from "./edit.ts";
import { devices } from "./matrix.ts";
import { toJsx, toModule } from "./source.ts";
import { Meter, meterStory } from "./story.fixture.tsx";
import {
	type ArgValue,
	type Control,
	controlsFor,
	resolve,
	type Story,
	story,
} from "./story.ts";

// A stateful example is a module that declares `function Example`; any other code is one JSX
// expression.
const isExample = (source: string) => /^function Example\(/m.test(source);

const classic = new Bun.Transpiler({
	loader: "tsx",
	tsconfig: {
		compilerOptions: {
			jsx: "react",
			jsxFactory: "h",
			jsxFragmentFactory: "Fragment",
		},
	},
});

// Runs the copied code of a stateful example with the public components and React's hooks in
// scope, as a page that imports them would, and returns its component.
function evaluate(source: string): ComponentType {
	const body = classic
		.transformSync(
			`${source.replace(/^import .*$/gm, "")}\nexport default Example;`,
		)
		.replace(/export default Example;?/, "return Example;");
	const scope: Record<string, unknown> = {
		...ui,
		h: createElement,
		Fragment,
		useId,
		useState,
	};
	return new Function(...Object.keys(scope), body)(...Object.values(scope));
}

// Valid raw inputs for a control that differ from its current value, most telling first.
function alternatives(control: Control, current: ArgValue | undefined) {
	switch (control.type) {
		case "select":
			return control.options.filter((option) => option !== current);
		case "boolean":
			return [String(current !== true)];
		case "number":
			return [control.max, control.min, (control.min + control.max) / 2]
				.filter((value) => value !== current)
				.map(String);
		case "text":
			return ["Edited text", "Other text", ""].filter(
				(value) => value !== current,
			);
	}
}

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
		// The standalone compositions own their local menu targets.
		const ownTarget: Record<string, string> = {
			"app-shell": "container={drawer}",
			"auth-card": "container={menuHost}",
			settings: "container={menuHost}",
		};
		for (const entry of [...stories, meterStory]) {
			for (const preset of entry.presets) {
				const jsx = entry.code(preset.name, preset.args);
				const target = ownTarget[entry.slug];
				const checked = target ? jsx.replace(target, "") : jsx;
				expect(checked).not.toMatch(/data-part|data-case|container/);
				expect(() =>
					transpiler.transformSync(
						isExample(jsx) ? jsx : `export default (${jsx});`,
					),
				).not.toThrow();
			}
		}
	});

	test.each(devices)(
		"every applicable control changes the code of every preset on %s",
		(device) => {
			for (const entry of stories) {
				for (const preset of entry.presets) {
					const start = startEdit(resolve(entry, preset.name, {}, device));
					const before = entry.code(start.preset, start.args, device);
					for (const key of controlsFor(preset, device)) {
						const control = entry.controls[key];
						if (!control) throw new Error(`${entry.slug}: no control ${key}`);
						const edited = alternatives(control, start.args[key])
							.map((raw) => edit(entry, start, key, raw, device))
							.find(
								(next) =>
									next.drafts[key] === undefined &&
									next.args[key] !== start.args[key],
							);
						const where = `${entry.slug}/${preset.name}/${device}/${key}`;
						const changed =
							edited !== undefined &&
							entry.code(edited.preset, edited.args, device) !== before;
						expect({ where, changed }).toEqual({ where, changed: true });
					}
				}
			}
		},
	);
});

describe("the stateful OptionCard example", () => {
	afterEach(cleanup);

	test("keeps its options and the binding of its state", () => {
		const source = code(optionCardStory, "machine");
		expect(isExample(source)).toBe(true);
		expect(source).toContain('useState("studio-mac")');
		expect(source).toContain("value={value}");
		expect(source).toContain("onValueChange={setValue}");
		expect(source).toContain('"build-box"');
		expect(source).toContain('"macOS · offline since 09:40"');
		// No no-op handler, no drift marker and no generated id written as a literal.
		expect(source).not.toMatch(/=>\s*\{\s*\}|data-part|aria-labelledby="/);
		expect(code(optionCardStory, "machine-offline")).toContain(
			'useState("laptop")',
		);
	});

	test("its copied code runs and a click selects another card", () => {
		const Example = evaluate(code(optionCardStory, "machine"));
		render(<Example />);
		const radio = (name: string) =>
			screen
				.getAllByRole("radio")
				.find((element) => element.textContent?.includes(name));
		expect(radio("studio-mac")?.getAttribute("aria-checked")).toBe("true");
		const other = radio("build-box");
		if (!other) throw new Error("The card build-box is missing");
		fireEvent.click(other);
		expect(other.getAttribute("aria-checked")).toBe("true");
		expect(radio("studio-mac")?.getAttribute("aria-checked")).toBe("false");
	});

	test("an edited control reaches the copied code", () => {
		const preset = optionCardStory.presets[0];
		if (!preset) throw new Error("OptionCard has no preset");
		const start = startEdit(resolve(optionCardStory, preset.name, {}));
		const before = optionCardStory.code(start.preset, start.args);
		expect(preset.controls.length).toBeGreaterThan(0);
		for (const key of preset.controls) {
			const control = optionCardStory.controls[key];
			if (!control) continue;
			const [raw = ""] = alternatives(control, start.args[key]);
			const edited = edit(optionCardStory, start, key, raw);
			const after = optionCardStory.code(edited.preset, edited.args);
			expect(after).not.toBe(before);
			expect(() => evaluate(after)).not.toThrow();
		}
	});
});

// The names a copied module imports from @pulk/ui, values and types apart.
function imported(source: string) {
	const names =
		/^import \{ (.*) \} from "@pulk\/ui";$/m.exec(source)?.[1]?.split(", ") ??
		[];
	return {
		values: names.filter((name) => !name.startsWith("type ")),
		types: names.flatMap((name) =>
			name.startsWith("type ") ? [name.slice(5)] : [],
		),
	};
}

function expectPublicImports(source: string, exported: string, where: string) {
	const { values, types } = imported(source);
	for (const name of values) {
		const known = name in ui;
		expect({ where, name, known }).toEqual({ where, name, known: true });
	}
	for (const name of types) {
		const known = new RegExp(`[\\s{,]${name}[\\s,}]`).test(exported);
		expect({ where, name, known }).toEqual({ where, name, known: true });
	}
}

describe("the handlers of a stateful example", () => {
	const index = Bun.file(new URL("../src/index.ts", import.meta.url));

	test("a wrapped param type imports the public prop type, not the wrapper", () => {
		const send = () => {};
		const element = createElement(ui.ComposerSend, {
			label: "Send",
			onSend: send,
		});
		const names = new Map<unknown, string>([[ui.ComposerSend, "ComposerSend"]]);
		const source = toModule(element, names, {
			params: [
				{ name: "onSend", type: 'NonNullable<ComposerSendProps["onSend"]>' },
			],
			bindings: [{ value: send, code: "onSend" }],
		});
		expect(source).toContain(
			'import { ComposerSend, type ComposerSendProps } from "@pulk/ui";',
		);
		expect(source).toContain(
			'function Example({ onSend }: { onSend: NonNullable<ComposerSendProps["onSend"]> }) {',
		);
	});

	test("every copied module imports only public names of @pulk/ui", async () => {
		const exported = await index.text();
		for (const entry of stories) {
			for (const preset of entry.presets) {
				const source = entry.code(preset.name, preset.args);
				if (!isExample(source)) continue;
				const where = `${entry.slug}/${preset.name}`;
				expectPublicImports(source, exported, where);
			}
		}
	});

	test("a Composer handler for an optional prop is declared without undefined", () => {
		const optional = ["onQuery", "onSend"];
		let declared = 0;
		for (const preset of composerStory.presets) {
			const source = composerStory.code(preset.name, preset.args);
			const signature = /^function Example\(\{ .* \}: \{ (.*) \}\) \{$/m.exec(
				source,
			)?.[1];
			for (const param of signature?.split("; ") ?? []) {
				const [name = "", type = ""] = param.split(": ");
				if (!optional.includes(name)) continue;
				declared += 1;
				const where = `${preset.name}/${name}`;
				const wrapped = /^NonNullable<.+>$/.test(type);
				expect({ where, type, wrapped }).toEqual({
					where,
					type,
					wrapped: true,
				});
			}
		}
		expect(declared).toBeGreaterThan(0);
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

test("an edited Logo copy compiles and mounts with the real public import", async () => {
	const name = 'Pulk & "friends"';
	const selection = resolve(logoStory, "auth", {});
	const edited = edit(logoStory, startEdit(selection), "name", name);
	const jsx = logoStory.code(edited.preset, edited.args, "tablet");
	const folder = await mkdtemp(join(import.meta.dir, ".logo-copy-"));
	try {
		const path = join(folder, "copy.tsx");
		await Bun.write(
			path,
			`import { Logo } from "@pulk/ui";
export const Example = () => (${jsx});
`,
		);
		const { Example } = await import(path);
		render(<Example />);
		const svg = screen.getByRole("img", { name });
		expect(svg.getAttribute("width")).toBe("64");
		expect(svg.hasAttribute("data-part")).toBe(false);
	} finally {
		await rm(folder, { recursive: true, force: true });
	}
});
