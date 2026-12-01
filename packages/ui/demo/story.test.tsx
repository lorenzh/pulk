import { describe, expect, test } from "bun:test";
import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buttonStory } from "./cases/button.tsx";
import { fieldStory } from "./cases/field.tsx";
import { type Case, catalog, stories } from "./cases.ts";
import { overlays } from "./matrix.ts";
import { Meter, meterStory } from "./story.fixture.tsx";
import {
	registerStories,
	type StoryDefinition,
	story,
	storyCases,
} from "./story.ts";

function renderCase(spec: Case | undefined, container: HTMLElement) {
	if (!spec) throw new Error("The case is missing");
	return typeof spec === "function"
		? spec({ container })
		: spec.render({ container });
}

type LabelArgs = { label: string };
type LabelDefinition = StoryDefinition<ComponentProps<typeof Meter>, LabelArgs>;

const define = (overrides: Partial<LabelDefinition>) =>
	story(Meter)<LabelArgs>({
		slug: "label",
		title: "Label",
		components: { Meter },
		controls: { label: { type: "text", required: true } },
		props: (args) => ({ unit: "px", value: 1, label: args.label }),
		render: (props) => <Meter {...props} />,
		presets: { only: { args: { label: "x" } } },
		...overrides,
	});

describe("the registry and the pilot groups", () => {
	test("the pilot groups keep their presets in the original order", () => {
		expect(stories.map((entry) => entry.slug)).toEqual([
			"button",
			"field",
			"dialog",
		]);
		expect(Object.keys(catalog.button ?? {})).toEqual([
			"default",
			"secondary",
			"outline",
			"ghost",
			"destructive",
			"sm",
			"lg",
			"disabled",
			"outline-disabled",
			"ghost-disabled",
			"ghost-pressed",
			"icon",
			"icon-sm",
		]);
		expect(Object.keys(catalog.dialog ?? {})).toEqual(["default", "list"]);
		expect(Object.keys(catalog.field ?? {})).toEqual([
			"input",
			"input-mono",
			"input-invalid",
			"input-disabled",
			"textarea",
			"textarea-mono",
			"textarea-invalid",
			"textarea-disabled",
		]);
	});

	test("every story is the one definition of its group in the catalog", () => {
		expect(Object.keys(catalog).slice(0, 2)).toEqual(["button", "field"]);
		for (const entry of stories) {
			expect(Object.keys(catalog[entry.slug] ?? {})).toEqual(
				entry.presets.map((preset) => preset.name),
			);
		}
	});

	test("every overlay case is still a case of the catalog", () => {
		for (const key of overlays) {
			const [component = "", variant = ""] = key.split("/");
			expect(catalog[component]?.[variant]).toBeDefined();
		}
	});

	test("the fallback preset is default, else the first declared", () => {
		expect(buttonStory.fallback.name).toBe("default");
		expect(fieldStory.fallback.name).toBe("input");
		expect(meterStory.fallback.name).toBe("wide");
	});
});

describe("the legacy case adapter", () => {
	test("a Button case keeps its marker, attributes and text", () => {
		const markup = (variant: string) =>
			renderToStaticMarkup(
				renderCase(catalog.button?.[variant], document.body),
			);
		expect(markup("default")).toMatch(
			/^<button type="button" class="[^"]*" data-part="button">Create bot<\/button>$/,
		);
		expect(markup("outline-disabled")).toMatch(
			/^<button type="button" class="[^"]*" data-part="button" disabled="">Deny<\/button>$/,
		);
		expect(markup("ghost-pressed")).toMatch(
			/^<button type="button" class="[^"]*" data-part="button" aria-pressed="true">Details<\/button>$/,
		);
		expect(markup("icon-sm")).toMatch(
			/^<button type="button" class="[^"]*" data-part="button" aria-label="Details">i<\/button>$/,
		);
	});

	test("a Field case keeps its parts, its control and its text", () => {
		const spec = catalog.field?.input;
		expect(spec).toMatchObject({
			parts: {
				"label > span:first-child": "label",
				"label > span:last-child": "hint",
			},
		});
		const markup = renderToStaticMarkup(renderCase(spec, document.body));
		expect(markup).toContain('data-part="field"');
		expect(markup).toContain('data-part="input"');
		expect(markup).toContain('value="Triage"');
		expect(markup).toContain("How the bot appears in chats.");
		expect(markup).not.toContain('role="alert"');
	});

	test("a Dialog case opens into the case wrapper without a trigger", () => {
		const container = document.createElement("div");
		const spec = catalog.dialog?.list;
		expect(spec).toMatchObject({
			parts: {
				"[role=dialog] h2": "title",
				":has(> [role=dialog])": "overlay",
			},
		});
		const element = renderCase(spec, container);
		expect(element).toMatchObject({
			props: {
				title: "Remove studio-mac?",
				body: "list",
				defaultOpen: true,
				container,
				children: "Also delete the workspaces",
			},
		});
		expect(element).not.toHaveProperty("props.trigger");
	});

	test("a preset without parts stays a plain render function", () => {
		expect(typeof storyCases(meterStory).wide).toBe("function");
	});
});

describe("registration", () => {
	test("rejects the reserved slug", () => {
		expect(() => define({ slug: "all" })).toThrow(/reserved/);
	});

	test("rejects a story without a preset", () => {
		expect(() => define({ presets: {} })).toThrow(/no preset/);
	});

	test("rejects a preset its controls do not admit", () => {
		expect(() =>
			define({ presets: { only: { args: { label: " " } } } }),
		).toThrow(/does not fit/);
	});

	test("rejects a preset that violates a constraint", () => {
		const constraints: LabelDefinition["constraints"] = [
			{
				fields: ["label"],
				message: "No x.",
				valid: (args) => args.label !== "x",
			},
		];
		expect(() => define({ constraints })).toThrow(/violates/);
	});

	test("rejects a component without a public name", () => {
		expect(() => define({ components: {} })).toThrow(/public name/);
	});

	test("rejects a slug that is registered twice", () => {
		expect(() => registerStories([meterStory, meterStory])).toThrow(/twice/);
	});
});
