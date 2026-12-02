import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { stories } from "./cases.ts";
import { choices, edit, startEdit } from "./edit.ts";
import { deviceMarker, formatRoute, parseRoute } from "./route.ts";

afterEach(cleanup);

test("the Settings view control applies on the phone during editing and reload", () => {
	const phone = parseRoute(
		"#/settings?preset=overview&view=security&device=phone",
		stories,
	);
	const tablet = parseRoute(
		"#/settings?preset=overview&view=security&device=tablet",
		stories,
	);
	if (!phone.story || !phone.selection || !tablet.story || !tablet.selection)
		throw new Error("Missing Settings story");
	expect(phone.selection.args.view).toBe("security");
	expect(formatRoute(phone)).toBe(
		"#/settings?preset=overview&view=security&device=phone",
	);
	expect(formatRoute(tablet)).toBe("#/settings?preset=overview&device=tablet");
	expect(choices(tablet.story, tablet.selection, "view", "tablet")).toEqual([]);
	expect(choices(phone.story, phone.selection, "view", "mobile")).toEqual([
		"overview",
		"profile",
		"appearance",
		"security",
	]);
	const state = startEdit(tablet.selection);
	expect(edit(tablet.story, state, "view", "security", "tablet")).toBe(state);
	const phoneEdit = edit(
		phone.story,
		startEdit(phone.selection),
		"view",
		"appearance",
		"mobile",
	);
	expect(phoneEdit.args.view).toBe("appearance");
});

test("Settings story resolves the overview preset and explicit phone detail by route device", () => {
	for (const [hash, heading] of [
		["#/settings?preset=overview", "Settings"],
		["#/settings?preset=overview&device=tablet", "Settings"],
		["#/settings?preset=overview&device=phone", "Settings"],
		["#/settings?preset=overview&view=security&device=phone", "Security"],
	] as const) {
		const { story, selection, device } = parseRoute(hash, stories);
		if (!story || !selection) throw new Error("Missing Settings story");
		const context = {
			mode: "preview",
			device: deviceMarker(device),
			container: null,
			mark: () => ({}),
		} as const;
		const { container, unmount } = render(
			story.render(selection.preset, selection.args, context),
		);
		expect(
			within(container).getByRole("heading", { name: heading, level: 1 }),
		).toBeTruthy();
		expect(
			screen.queryByRole("button", { name: "Save changes" }) !== null,
		).toBe(device !== "phone");
		expect(
			story.code(selection.preset, selection.args, context.device),
		).toContain(`device="${context.device}"`);
		unmount();
	}
});
