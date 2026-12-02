import { afterEach, expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { cleanup, fireEvent, render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { appShellStory as story } from "./cases/app-shell.tsx";
import { edit, startEdit } from "./edit.ts";
import { type Device, overlays } from "./matrix.ts";
import { resolve } from "./story.ts";

afterEach(cleanup);

function preview(
	preset: string,
	device: Device,
	overrides: Record<string, string> = {},
) {
	const selection = resolve(story, preset, overrides);
	return story.render(preset, selection.args, {
		device,
		mode: "preview",
		container: null,
		mark: () => ({}),
	});
}

test("the mounted shell derives navigation from the selected device and restores focus after dismissal", () => {
	const view = render(preview("default", "tablet"));
	const root = view.container.firstElementChild;
	expect(root?.getAttribute("data-nav")).toBe("rail");
	expect(view.getByRole("button", { name: "Search" })).toBeTruthy();
	expect(
		view.getByRole("button", { name: "Needs you, 4 waiting" }),
	).toBeTruthy();
	view.rerender(preview("default", "mobile"));
	expect(view.container.firstElementChild).toBe(root);
	expect(root?.getAttribute("data-nav")).toBe("closed");
	const open = view.getByRole("button", { name: "Open navigation" });
	fireEvent.click(open);
	const drawer = view.getByRole("dialog", { name: "Navigation" });
	expect(drawer.getAttribute("aria-modal")).toBe("true");
	expect(
		view.container.querySelector('[data-slot="main"]')?.hasAttribute("inert"),
	).toBe(true);
	const first = within(drawer).getByRole("button", {
		name: "Close navigation",
	});
	const account = within(drawer).getByRole("button", { name: "Account" });
	expect(document.activeElement).toBe(first);
	fireEvent.keyDown(first, { key: "Tab", shiftKey: true });
	expect(document.activeElement).toBe(account);
	fireEvent.keyDown(account, { key: "Tab" });
	expect(document.activeElement).toBe(first);
	fireEvent.keyDown(first, { key: "Escape" });
	expect(document.activeElement).toBe(open);
	fireEvent.click(open);
	const scrim = view.container.querySelector('[data-slot="scrim"]');
	if (!scrim) throw new Error("Missing drawer scrim");
	fireEvent.click(scrim);
	expect(document.activeElement).toBe(open);
	fireEvent.click(open);
	view.rerender(preview("default", "desktop"));
	expect(view.queryByRole("dialog")).toBeNull();
	expect(document.activeElement).toBe(
		view.getByRole("button", { name: "Close navigation" }),
	);
});

test.each(["tablet", "desktop"] as const)(
	"a phone panel keeps focus on its Close button on %s",
	(device) => {
		const view = render(preview("panel", "mobile"));

		expect(document.activeElement?.getAttribute("aria-label")).toBe(
			"Close side panel",
		);
		view.rerender(preview("panel", device));
		expect(view.queryByRole("dialog")).toBeNull();
		expect(document.activeElement?.getAttribute("aria-label")).toBe(
			"Close side panel",
		);
	},
);

test("a drawer above a phone panel restores focus into the panel, then to the page opener", () => {
	const view = render(preview("panel", "mobile"));
	const panel = view.getByRole("dialog", { name: "Side panel" });
	const panelMenu = within(panel).getByRole("button", {
		name: "Open navigation",
	});
	const close = within(panel).getByRole("button", { name: "Close side panel" });
	expect(document.activeElement).toBe(close);
	fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
	expect(document.activeElement).toBe(panelMenu);
	fireEvent.click(panelMenu);
	expect(panel.hasAttribute("inert")).toBe(true);
	fireEvent.keyDown(view.getByRole("dialog"), { key: "Escape" });
	expect(panel.hasAttribute("inert")).toBe(false);
	expect(document.activeElement).toBe(panelMenu);
	fireEvent.click(close);
	expect(document.activeElement).toBe(
		view.getByRole("button", { name: "Open side panel" }),
	);
	fireEvent.click(view.getByRole("button", { name: "Open side panel" }));
	fireEvent.keyDown(view.getByRole("dialog"), { key: "Escape" });
	expect(view.queryByRole("dialog")).toBeNull();
	expect(document.activeElement).toBe(
		view.getByRole("button", { name: "Open side panel" }),
	);
});

test("the two initially modal presets are isolated and offline recovery retains the body", () => {
	for (const preset of ["open", "panel"])
		expect(overlays.has(`app-shell/${preset}`)).toBe(true);
	const view = render(preview("offline", "mobile"));
	expect(
		view.getByRole("status").querySelector('[data-state="offline"]'),
	).toBeTruthy();
	expect(view.getByText("Page content")).toBeTruthy();
	fireEvent.click(view.getByRole("button", { name: "Retry now" }));
	expect(view.queryByRole("status")).toBeNull();
	expect(view.getByText("Page content")).toBeTruthy();
	view.unmount();
	const loading = render(preview("loading", "desktop"));
	expect(loading.getByRole("status", { name: "Loading page" })).toBeTruthy();
	expect(loading.queryByText("Page content")).toBeNull();
});

test("the account menu and keyboard shortcuts operate within the mounted shell", async () => {
	const user = userEvent.setup();
	const view = render(preview("default", "tablet"));
	const root = view.container.firstElementChild;
	const account = view.getByRole("button", { name: "Account" });
	account.focus();
	await user.keyboard("{Enter}");
	const settings = await view.findByRole("menuitem", { name: "Settings" });
	const drawer = view.container.querySelector('[data-slot="navigation"]');
	expect(drawer?.contains(settings)).toBe(true);
	await user.click(settings);
	expect(view.getByText("Settings", { exact: true })).toBeTruthy();
	const toggle = view.getByRole("button", { name: "Expand navigation" });
	fireEvent.keyDown(toggle, { key: "b", ctrlKey: true });
	expect(root?.getAttribute("data-nav")).toBe("open");
	expect(view.queryByRole("dialog")).toBeNull();
	fireEvent.keyDown(toggle, { key: ".", metaKey: true });
	expect(view.getByRole("complementary", { name: "Side panel" })).toBeTruthy();
	fireEvent.keyDown(toggle, { key: "k", ctrlKey: true });
	expect(
		view.container.querySelector('[data-slot="main"]')?.textContent,
	).toContain("Search");
});

test("each edited preset compiles with public imports and mounts with the live values and interactions", async () => {
	const folder = await mkdtemp(join(import.meta.dir, ".shell-copy-"));
	try {
		for (const preset of story.presets) {
			const device = preset.name === "panel" ? "tablet" : "mobile";
			let edited = startEdit(resolve(story, preset.name, {}));
			edited = edit(story, edited, "title", 'Bearbeitet <&> "Titel"');
			edited = edit(
				story,
				edited,
				"nav",
				device === "mobile" ? "closed" : "rail",
			);
			if (preset.name === "panel") edited = edit(story, edited, "width", "480");
			const path = join(folder, `${preset.name}.tsx`);
			await Bun.write(
				path,
				story.code(preset.name, edited.args, device) +
					"\nexport default Example;",
			);
			const { default: Copy } = await import(path);
			for (const node of [
				<Copy key="copy" />,
				story.render(preset.name, edited.args, {
					device,
					mode: "preview",
					container: null,
					mark: () => ({}),
				}),
			]) {
				const view = render(node);
				expect(view.getByRole("heading").textContent).toBe(
					edited.args.title as string,
				);
				expect(
					view.container.firstElementChild?.getAttribute("data-device"),
				).toBe(device);
				expect(view.container.firstElementChild?.getAttribute("data-nav")).toBe(
					edited.args.nav as string,
				);
				if (device === "tablet") {
					const grip = view.getByRole("separator");
					expect(grip.getAttribute("aria-valuenow")).toBe("480");
					fireEvent.keyDown(grip, { key: "ArrowRight" });
					expect(grip.getAttribute("aria-valuenow")).toBe("464");
				} else {
					const open = view.getByRole("button", { name: "Open navigation" });
					fireEvent.click(open);
					fireEvent.keyDown(view.getByRole("dialog"), { key: "Escape" });
					expect(document.activeElement).toBe(open);
				}
				view.unmount();
			}
		}
	} finally {
		await rm(folder, { recursive: true, force: true });
	}
});
