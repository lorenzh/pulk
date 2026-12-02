import { afterEach, describe, expect, test } from "bun:test";
import type { ReactElement } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { AllCases, driftRoute, entries, shownEntries } from "./all.tsx";
import { caseId, devices, overlayCaseIds, themes } from "./matrix.ts";
import { reference } from "./reference.ts";

// The case ids of the reference page, an independent source of the inventory. Its order is not
// the order of the catalog: the reference lists the Menu presets in another order than the
// catalog has always shown them (see the registry test in story.test.tsx).
const referenceIds = Object.entries(reference).flatMap(
	([component, variants]) =>
		Object.keys(variants).flatMap((variant) =>
			themes.flatMap((theme) =>
				devices.map((device) => caseId(component, variant, theme, device)),
			),
		),
);
const isolated = new Set(overlayCaseIds());

const sorted = (ids: readonly string[]) => [...ids].sort();

// The Menu presets in the order the catalog showed them before the stories (base 8412609).
const menuOrder = [
	"account-theme",
	"account-language",
	"compact-foot",
	"list",
	"mention",
	"account",
	"compact",
	"default",
	"language",
];

describe("the drift addresses", () => {
	test("#/all is the bulk page", () => {
		expect(driftRoute("", "#/all")).toEqual({ kind: "bulk" });
	});

	test("?case=<id>#/all is the isolated page of one case", () => {
		const id = "dialog/default/dark/tablet";
		expect(driftRoute(`?case=${encodeURIComponent(id)}`, "#/all")).toEqual({
			kind: "case",
			id,
		});
	});

	test("the legacy ?case=<id> with an empty hash still is that case", () => {
		expect(driftRoute("?case=menu/account/light/mobile", "")).toEqual({
			kind: "case",
			id: "menu/account/light/mobile",
		});
	});

	test("every other address is no drift page", () => {
		expect(driftRoute("", "")).toBeUndefined();
		expect(driftRoute("", "#/button")).toBeUndefined();
		expect(
			driftRoute("?case=button/default/light/desktop", "#/button"),
		).toBeUndefined();
		expect(driftRoute("?frame=1", "#/button?preset=icon")).toBeUndefined();
	});
});

describe("the cases", () => {
	test("are the reference cases, each once", () => {
		const ids = entries.map((entry) => entry.id);
		expect(new Set(ids).size).toBe(ids.length);
		expect(sorted(ids)).toEqual(sorted(referenceIds));
	});

	test("the Menu cases keep their original order", () => {
		const menu = menuOrder.flatMap((variant) =>
			themes.flatMap((theme) =>
				devices.map((device) => caseId("menu", variant, theme, device)),
			),
		);
		expect(
			entries.map((entry) => entry.id).filter((id) => id.startsWith("menu/")),
		).toEqual(menu);
	});

	test("the bulk page leaves out exactly the overlay cases", () => {
		const shown = shownEntries({ kind: "bulk" }).map((entry) => entry.id);
		expect(sorted(shown)).toEqual(
			sorted(referenceIds.filter((id) => !isolated.has(id))),
		);
		expect(shown).toEqual(
			entries.map((entry) => entry.id).filter((id) => !isolated.has(id)),
		);
		for (const id of isolated) {
			expect(referenceIds).toContain(id);
		}
	});

	test("an isolated page shows its one case, an unknown id none", () => {
		for (const id of isolated) {
			expect(
				shownEntries({ kind: "case", id }).map((entry) => entry.id),
			).toEqual([id]);
		}
		expect(shownEntries({ kind: "case", id: "button/retired" })).toEqual([]);
	});
});

describe("rendering", () => {
	let root: Root | undefined;
	afterEach(() => {
		root?.unmount();
		root = undefined;
		document.body.innerHTML = "";
	});

	function mount(element: ReactElement): HTMLElement {
		const container = document.createElement("div");
		document.body.append(container);
		root = createRoot(container);
		const mounted = root;
		flushSync(() => mounted.render(element));
		return container;
	}

	test("the first render is synchronous and keeps the wrapper markup", () => {
		const id = "button/default/dark/mobile";
		const page = mount(<AllCases route={{ kind: "case", id }} />);
		const main = page.querySelector("main");
		expect(main?.className).toBe("flex flex-col gap-2 p-4");
		const wrappers = page.querySelectorAll("[data-case]");
		expect(wrappers).toHaveLength(1);
		const wrapper = wrappers[0];
		expect(wrapper?.getAttribute("data-case")).toBe(id);
		expect(wrapper?.getAttribute("data-theme")).toBe("dark");
		expect(wrapper?.getAttribute("data-device")).toBe("mobile");
		expect(wrapper?.className).toBe("bg-background p-4 text-foreground");
		expect(
			wrapper?.querySelector('button[data-part="button"]')?.textContent,
		).toBe("Create bot");
	});

	test("an overlay opens into its wrapper and its parts are marked", async () => {
		const id = "dialog/list/light/tablet";
		const page = mount(<AllCases route={{ kind: "case", id }} />);
		const wrapper = page.querySelector(`[data-case="${id}"]`);
		expect(wrapper?.querySelector("[role=dialog]")).not.toBeNull();
		await new Promise((resolve) => setTimeout(resolve, 0));
		expect(wrapper?.querySelector('[data-part="title"]')?.textContent).toBe(
			"Remove studio-mac?",
		);
		expect(wrapper?.querySelector('[data-part="overlay"]')).not.toBeNull();
		expect(wrapper?.querySelector('[data-part="confirm"]')?.textContent).toBe(
			"Remove",
		);
	});
});
