import { describe, expect, test } from "bun:test";
import { buttonStory } from "./cases/button.tsx";
import { dialogStory } from "./cases/dialog.tsx";
import { optionCardStory } from "./cases/option-card.tsx";
import { choices, edit, fieldValue, startEdit } from "./edit.ts";
import { formatRoute } from "./route.ts";
import { meterStory } from "./story.fixture.tsx";
import { resolve, type Story } from "./story.ts";

const start = (story: Story, preset?: string) =>
	startEdit(resolve(story, preset, {}));

describe("enabling icon mode", () => {
	test("seeds the label from the Button text and keeps other edits", () => {
		const sized = edit(buttonStory, start(buttonStory), "size", "lg");
		const icon = edit(buttonStory, sized, "icon", "true");
		expect(icon.args).toMatchObject({
			icon: true,
			"aria-label": "Create bot",
			size: "lg",
		});
		expect(icon.drafts).toEqual({});
	});

	test("falls back to the label of the icon preset for a blank text", () => {
		const blank = edit(buttonStory, start(buttonStory), "children", " ");
		const icon = edit(buttonStory, blank, "icon", "true");
		expect(icon.args).toMatchObject({ icon: true, "aria-label": "Details" });
	});
});

describe("the choices of a select", () => {
	test("are the options an edit of the preset accepts, in their declared order", () => {
		expect(
			choices(optionCardStory, start(optionCardStory, "machine"), "value"),
		).toEqual(["studio-mac", "build-box", "laptop"]);
		for (const preset of ["harness", "harness-disabled"]) {
			const state = start(optionCardStory, preset);
			const offered = choices(optionCardStory, state, "value");
			expect(offered).toEqual(["claude", "codex", "cursor"]);
			for (const raw of offered) {
				expect(edit(optionCardStory, state, "value", raw).drafts).toEqual({});
			}
		}
	});

	test("are every option where no constraint applies, and none for another control", () => {
		const state = start(buttonStory);
		const size = buttonStory.controls.size;
		if (size?.type !== "select") throw new Error("Button has no size select");
		expect(choices(buttonStory, state, "size")).toEqual([...size.options]);
		expect(choices(buttonStory, state, "children")).toEqual([]);
	});
});

describe("an invalid input", () => {
	test("a cleared icon label stays a draft until it is retyped", () => {
		const before = start(buttonStory, "icon");
		const cleared = edit(buttonStory, before, "aria-label", "");
		expect(cleared.args).toEqual(before.args);
		expect(cleared.drafts["aria-label"]).toEqual({
			value: "",
			error: "An icon button needs a label.",
		});
		expect(fieldValue(cleared, "aria-label")).toBe("");
		expect(buttonStory.code(cleared.preset, cleared.args)).toContain(
			'aria-label="Details"',
		);
		expect(
			formatRoute({
				slug: buttonStory.slug,
				story: buttonStory,
				selection: cleared,
				theme: "light",
				device: "desktop",
			}),
		).toBe("#/button?preset=icon");

		const outlined = edit(buttonStory, cleared, "variant", "outline");
		expect(outlined.args.variant).toBe("outline");
		expect(fieldValue(outlined, "aria-label")).toBe("");

		const retyped = edit(buttonStory, outlined, "aria-label", "Info");
		expect(retyped.args).toMatchObject({
			"aria-label": "Info",
			variant: "outline",
		});
		expect(retyped.drafts).toEqual({});
		expect(fieldValue(retyped, "aria-label")).toBe("Info");
	});

	test("a pending draft is committed once another edit makes it valid", () => {
		const cleared = edit(
			buttonStory,
			start(buttonStory, "icon"),
			"aria-label",
			"",
		);
		const text = edit(buttonStory, cleared, "icon", "false");
		expect(text.args).toMatchObject({ icon: false, "aria-label": "" });
		expect(text.drafts).toEqual({});
	});

	test("a cleared number keeps the last valid value", () => {
		const cleared = edit(meterStory, start(meterStory), "value", "");
		expect(cleared.args.value).toBe(4);
		expect(cleared.drafts.value?.value).toBe("");
		const typed = edit(meterStory, cleared, "value", "12");
		expect(typed.args.value).toBe(12);
		expect(typed.drafts).toEqual({});
	});

	test("a valid partial decimal keeps its text, so the next digit extends it", () => {
		const point = edit(meterStory, start(meterStory), "value", "0.");
		const zero = edit(meterStory, point, "value", "0.0");
		expect(zero.args.value).toBe(0);
		expect(fieldValue(zero, "value")).toBe("0.0");
		expect(zero.drafts.value?.error ?? "").toBe("");
		const typed = edit(meterStory, zero, "value", "0.05");
		expect(typed.args.value).toBe(0.05);
		expect(fieldValue(typed, "value")).toBe("0.05");
		const other = edit(meterStory, zero, "label", "Depth");
		expect(other.args).toMatchObject({ value: 0, label: "Depth" });
		expect(fieldValue(other, "value")).toBe("0.0");
	});

	test("a small decimal shows as a decimal the field accepts again", () => {
		const small = edit(meterStory, start(meterStory), "value", "0.0000001");
		expect(small.args.value).toBe(1e-7);
		expect(fieldValue(small, "value")).toBe("0.0000001");
		const again = edit(meterStory, small, "value", fieldValue(small, "value"));
		expect(again.args.value).toBe(1e-7);
		expect(again.drafts).toEqual({});
	});

	test("a cleared Dialog title keeps the last title until it is retyped", () => {
		const cleared = edit(dialogStory, start(dialogStory), "title", "");
		expect(cleared.args.title).toBe("Connect a machine");
		expect(cleared.drafts.title?.error).toBeTruthy();
		const retyped = edit(dialogStory, cleared, "title", "Pair");
		expect(retyped.args.title).toBe("Pair");
		expect(retyped.drafts).toEqual({});
	});

	test("a control the preset fixes is not edited", () => {
		const fixed = start(meterStory, "fixed");
		expect(edit(meterStory, fixed, "value", "9")).toBe(fixed);
	});
});
