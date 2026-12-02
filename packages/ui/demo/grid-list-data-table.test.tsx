import { afterEach, expect, test } from "bun:test";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
	AppShell,
	AuthCard,
	DataTable,
	GridList,
	ItemList,
	Logo,
	Page,
	Settings,
} from "../src/index.ts";
import { stories } from "./cases.ts";
import { deviceMarker, formatRoute, parseRoute } from "./route.ts";

afterEach(cleanup);

function preview(hash: string) {
	const route = parseRoute(hash, stories);
	const { story, selection } = route;
	if (!story || !selection) throw new Error(`Missing story for ${hash}`);
	const device = deviceMarker(route.device);
	const content = story.render(selection.preset, selection.args, {
		device,
		mode: "preview",
		container: null,
		mark: () => ({}),
	});
	return {
		content,
		code: story.code(selection.preset, selection.args, device),
		hash: formatRoute(route),
	};
}
test("Machines exposes the localized phone summary on phone routes and opens the edited entry", () => {
	const hash =
		"#/grid-list?entryName=Speicher&phoneSummary=Zwei+Bots&device=phone";
	const phone = preview(hash);
	expect(phone.hash).toBe(hash);
	render(phone.content);
	const machine = screen.getByRole("button", {
		name: "Speicher",
		description: "Zwei Bots",
	});
	fireEvent.click(machine);
	expect(screen.getByText("Opened Speicher")).toBeTruthy();
	expect(phone.code).toContain('phoneSummary="Zwei Bots"');
	expect(preview(hash.replace("device=phone", "device=tablet")).hash).toBe(
		"#/grid-list?entryName=Speicher&device=tablet",
	);
});

test("editable selection initializes the interactive table and changes on a later control edit", () => {
	const hash =
		"#/data-table?preset=interactive&headerLabel=Ger%C3%A4t&selectedKey=uhu";
	const current = preview(hash);
	expect(current.hash).toBe(hash);
	const { rerender } = render(current.content);
	expect(screen.getByRole("columnheader", { name: "Gerät" })).toBeTruthy();
	expect(screen.getByRole("row", { selected: true }).textContent).toContain(
		"uhu-nas",
	);
	fireEvent.click(screen.getByRole("row", { name: /falke-vm/ }));
	expect(screen.getByRole("row", { selected: true }).textContent).toContain(
		"falke-vm",
	);
	rerender(
		preview(hash.replace("selectedKey=uhu", "selectedKey=none")).content,
	);
	expect(screen.queryByRole("row", { selected: true })).toBeNull();
	expect(current.code).toContain('selectedKey="uhu"');
});

test("the README maps all eight public exports to the design and runnable presets", async () => {
	const readme = await Bun.file(
		new URL("../README.md", import.meta.url),
	).text();
	const design = await Bun.file(
		new URL("../../../docs/design-system.md", import.meta.url),
	).text();
	for (const [name, component] of Object.entries({
		AppShell,
		Logo,
		AuthCard,
		Page,
		Settings,
		ItemList,
		GridList,
		DataTable,
	})) {
		expect(typeof component).toBe("function");
		const story = stories.find((story) => story.title === name);
		if (!story) throw new Error(`Missing story for ${name}`);
		const mapping = readme
			.split("\n")
			.find((line) => line.startsWith(`| \`${name}\``));
		expect(mapping).toContain(`docs/design-system.md#${story.anchor}`);
		expect(design.toLowerCase()).toMatch(
			new RegExp(`^#+ ${story.anchor}$`, "m"),
		);
		for (const hx of story.hx) {
			// The Page row groups its four modifiers under hx-page-col.
			expect(mapping).toContain(
				hx.startsWith("hx-page-col--") ? hx.slice("hx-page-col".length) : hx,
			);
		}
		if (name === "DataTable") expect(mapping).toContain("`num`");
		for (const { name: preset } of story.presets) {
			expect(readme).toMatch(
				new RegExp(`#/${story.slug}\\?preset=${preset}[)&]`),
			);
		}
	}
});
