import { afterEach, expect, test } from "bun:test";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { itemListStory } from "./cases/item-list.tsx";
import { pageStory } from "./cases/page.tsx";
import { edit, startEdit } from "./edit.ts";
import { resolve, type Story } from "./story.ts";

afterEach(cleanup);

function preview(
	story: Story,
	preset: string,
	controls: Record<string, string> = {},
) {
	const args = resolve(story, preset, controls).args;
	return story.render(preset, args, {
		device: "tablet",
		mode: "preview",
		container: null,
		mark: () => ({}),
	});
}

test("plain and compact story edits replace the selected control without remounting rows", () => {
	const plain = render(preview(itemListStory, "plain"));
	const deploy = plain.getByRole("button", { name: "Deploy" });
	fireEvent.click(deploy);
	expect(deploy.getAttribute("aria-pressed")).toBe("true");
	plain.rerender(
		preview(itemListStory, "plain", { selected: "none", rowTitle: "Release" }),
	);
	expect(plain.getByRole("button", { name: "Release" })).toBe(deploy);
	expect(deploy.getAttribute("aria-pressed")).toBe("false");
	plain.unmount();

	const compact = render(preview(itemListStory, "compact"));
	const first = compact.getByRole("checkbox", { name: "reviewing-changes" });
	const second = compact.getByRole("checkbox", { name: "linear" });
	fireEvent.click(second);
	expect(second.getAttribute("aria-checked")).toBe("false");
	compact.rerender(preview(itemListStory, "compact", { checked: "false" }));
	expect(compact.getByRole("checkbox", { name: "reviewing-changes" })).toBe(
		first,
	);
	expect(first.getAttribute("aria-checked")).toBe("false");
	expect(second.getAttribute("aria-checked")).toBe("false");
});

test("Page story route edits reach the title and note and loading uses the edited status name", () => {
	const story = pageStory;
	const title = 'Identität <&> "neu"';
	const view = render(
		preview(story, "default", {
			sectionTitle: title,
			note: "Nach dem Speichern",
		}),
	);
	expect(view.getByRole("heading", { name: title })).toBeTruthy();
	expect(view.getByText("Nach dem Speichern")).toBeTruthy();
	view.rerender(
		preview(story, "loading", {
			sectionTitle: title,
			note: "Nach dem Speichern",
		}),
	);
	expect(view.queryByRole("heading", { name: title })).toBeNull();
	expect(
		view.getByRole("status", { name: `${title} wird geladen` }),
	).toBeTruthy();
	expect(view.getByText("Nach dem Speichern")).toBeTruthy();
});

test("all Page and ItemList presets produce runnable source with the edited scalar values", () => {
	const title = 'Edited <&> "title"';
	for (const [story, control] of [
		[pageStory, "sectionTitle"],
		[itemListStory, "rowTitle"],
	] as const) {
		for (const { name } of story.presets) {
			const state = edit(
				story,
				startEdit(resolve(story, name, {})),
				control,
				title,
			);
			const code = story.code(name, state.args, "mobile");
			expect(code).toContain('"@pulk/ui"');
			expect(code).toContain(JSON.stringify(title));
			expect(code).toContain('"mobile"');
			expect(() =>
				new Bun.Transpiler({ loader: "tsx" }).transformSync(code),
			).not.toThrow();
		}
	}
});
