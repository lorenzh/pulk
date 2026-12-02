import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buttonStory } from "./cases/button.tsx";
import { fieldStory } from "./cases/field.tsx";
import { iconStory } from "./cases/icon.tsx";
import { type Case, catalog, stories } from "./cases.ts";
import { overlays } from "./matrix.ts";
import { reference } from "./reference.ts";
import { Meter, meterStory } from "./story.fixture.tsx";
import {
	compositionStory,
	docsUrl,
	registerStories,
	resolve,
	type StoryContext,
	type StoryDefinition,
	story,
	storyCases,
} from "./story.ts";

function renderCase(spec: Case | undefined, container: HTMLElement) {
	if (!spec) throw new Error("The case is missing");
	return typeof spec === "function"
		? spec({ container, device: "desktop" })
		: spec.render({ container, device: "desktop" });
}

type LabelArgs = { label: string };
type LabelDefinition = StoryDefinition<ComponentProps<typeof Meter>, LabelArgs>;

const define = (overrides: Partial<LabelDefinition>) =>
	story(Meter)<LabelArgs>({
		slug: "label",
		title: "Label",
		hx: ["hx-label"],
		anchor: "field",
		components: { Meter },
		controls: { label: { type: "text", required: true } },
		props: (args) => ({ unit: "px", value: 1, label: args.label }),
		render: (props) => <Meter {...props} />,
		presets: { only: { args: { label: "x" } } },
		...overrides,
	});

const sorted = (names: readonly string[]) => [...names].sort();

type Heading = { title: string; level: number; section: string };

// The anchors GitHub gives the headings of a Markdown file: lower case, punctuation removed,
// spaces as hyphens, a repeated heading numbered from -1 in the order of the file. Fenced code
// is no heading. Each anchor leads to its heading, with the title of the enclosing `##` section.
function headingAnchors(markdown: string): Map<string, Heading> {
	const anchors = new Map<string, Heading>();
	const counts = new Map<string, number>();
	let fenced = false;
	let section = "";
	for (const line of markdown.split("\n")) {
		if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
		const heading = fenced ? null : /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
		const [, hashes = "", title = ""] = heading ?? [];
		if (title === "") continue;
		if (hashes.length <= 2) section = title;
		const base = title
			.toLowerCase()
			.replace(/[^\p{L}\p{N}\s_-]/gu, "")
			.replace(/\s/g, "-");
		const seen = counts.get(base) ?? 0;
		counts.set(base, seen + 1);
		anchors.set(seen === 0 ? base : `${base}-${seen}`, {
			title,
			level: hashes.length,
			section,
		});
	}
	return anchors;
}

const docs = join(import.meta.dir, "..", "..", "..", "docs");

describe("the registry", () => {
	test("every group of the reference is a story, and the catalog has every story", () => {
		const slugs = stories.map((entry) => entry.slug);
		for (const group of Object.keys(reference)) {
			expect(slugs).toContain(group);
		}
		expect(Object.keys(catalog)).toEqual(slugs);
	});

	test("every story has the presets of its reference group, in its declared order", () => {
		for (const entry of stories) {
			const names = entry.presets.map((preset) => preset.name);
			const group = reference[entry.slug];
			if (group) expect(sorted(names)).toEqual(sorted(Object.keys(group)));
			expect(Object.keys(catalog[entry.slug] ?? {})).toEqual(names);
		}
	});

	test("a repeated heading is numbered in the order of the file", () => {
		const anchors = headingAnchors(
			"## Signs\n\n### Icons\n\n```md\n## Icons\n```\n\n## Components\n\n### Icons\n",
		);
		expect([...anchors.keys()]).toEqual([
			"signs",
			"icons",
			"components",
			"icons-1",
		]);
		expect(anchors.get("icons-1")).toEqual({
			title: "Icons",
			level: 3,
			section: "Components",
		});
	});

	test("every story has static hx classes of bundle.css and a docs anchor to its component section", async () => {
		const bundle = await Bun.file(join(docs, "design", "bundle.css")).text();
		const anchors = headingAnchors(
			await Bun.file(join(docs, "design-system.md")).text(),
		);
		// The first Icons heading is the icon set under Signs, the second the component.
		expect(anchors.get("icons")?.section).toBe("Signs");
		expect(iconStory.anchor).toBe("icons-1");
		for (const entry of stories) {
			expect(entry.hx.length).toBeGreaterThan(0);
			for (const name of entry.hx) {
				expect(name).toMatch(/^hx-[a-z0-9-]+$/);
				expect(bundle).toMatch(new RegExp(`\\.${name}(?![\\w-])`));
			}
			const heading = anchors.get(entry.anchor);
			expect({ slug: entry.slug, ...heading }).toMatchObject({
				slug: entry.slug,
				level: 3,
				section: entry.slug === "logo" ? "Signs" : "Components",
			});
			expect(docsUrl(entry.anchor)).toMatch(
				new RegExp(
					`^https://github\\.com/[^/]+/pulk/blob/main/docs/design-system\\.md#${entry.anchor}$`,
				),
			);
		}
	});

	test("the pilot groups and Menu keep their presets in the original order", () => {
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
		// The order of the catalog before the stories (base 8412609), not the reference's order
		// (account, compact, default, language, account-theme, …).
		expect(Object.keys(catalog.menu ?? {})).toEqual([
			"account-theme",
			"account-language",
			"compact-foot",
			"list",
			"mention",
			"account",
			"compact",
			"default",
			"language",
		]);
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

	test("rejects a story without hx classes or docs anchor", () => {
		expect(() => define({ hx: [] })).toThrow(/metadata/);
		expect(() => define({ hx: ["label"] })).toThrow(/metadata/);
		expect(() => define({ anchor: " " })).toThrow(/metadata/);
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

describe("composition stories", () => {
	type Inputs = { stepLabel: string; scale: "auto" | "large" };
	const build = compositionStory(Meter)<Inputs>;
	const definition: Parameters<typeof build>[0] = {
		slug: "steps",
		title: "Steps",
		components: { Meter },
		controls: {
			stepLabel: { type: "text", required: true },
			scale: { type: "select", options: ["auto", "large"] },
		},
		props: ({ stepLabel }) => ({ label: stepLabel, unit: "px", value: 1 }),
		render: (props) => <Meter {...props} />,
		presets: {
			default: {
				args: { stepLabel: "First step", scale: "auto" },
				controls: ["stepLabel"],
				props: ({ stepLabel }, { device }) => ({
					label: stepLabel,
					unit: "px",
					value: device === "tablet" ? 64 : 56,
				}),
				render: (props, { mode }) => (
					<span data-mode={mode}>
						<Meter {...props} />
					</span>
				),
			},
		},
	};

	test("uses the same validation, resolution and render path as a prop story", () => {
		const steps = build(definition);
		const selection = resolve(steps, "unknown", {
			stepLabel: "Second step",
			scale: "large",
		});
		expect(selection).toEqual({
			preset: "default",
			args: { stepLabel: "Second step", scale: "auto" },
		});
		const code = steps.code(selection.preset, selection.args, "tablet");
		expect(code).toContain('data-mode="code"');
		expect(code).toContain('label="Second step"');
		expect(code).toContain("value={64}");
		expect(() =>
			build({
				...definition,
				presets: {
					default: {
						// The required text still needs a valid value when the preset hides it.
						args: { stepLabel: "", scale: "auto" },
						controls: ["scale"],
					},
				},
			}),
		).toThrow("the preset default does not fit the controls");
		expect(() => build({ ...definition, components: {} })).toThrow(
			"its component has no public name",
		);
	});

	test("passes the selected device and code context to each source hook", () => {
		const checkContext = ({ device, mode, container, mark }: StoryContext) => {
			expect({ device, mode, container, markers: mark("meter") }).toEqual({
				device: "tablet",
				mode: "code",
				container: null,
				markers: {},
			});
		};
		const { args } = resolve(build(definition), "default", {});
		const example = build({
			...definition,
			example: (_args, preset, context) => {
				expect(preset).toBe("default");
				checkContext(context);
				return { bindings: [], statements: ["const sample = 1;"] };
			},
		});
		expect(example.code("default", args, "tablet")).toContain(
			"function Example()",
		);
		const source = build({
			...definition,
			source: (_args, preset, context) => {
				expect(preset).toBe("default");
				checkContext(context);
				return "source hook";
			},
		});
		expect(source.code("default", args, "tablet")).toBe("source hook");
	});
});
