import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Locator, type Page } from "playwright-core";

const url = new URL(process.argv[2] ?? "http://localhost:3000/");
const canvas = (page: Page) =>
	page.frameLocator('iframe[title="Preview"]').locator("[data-canvas]");
const slot = (scope: Locator, name: string) =>
	scope.locator(`[data-slot="${name}"]`);
const back = (scope: Locator) =>
	scope.getByRole("button", { name: "Back to Settings" });
const save = (scope: Locator) =>
	scope.getByRole("button", { name: "Save changes" });
const name = (scope: Locator) =>
	scope.getByRole("textbox", { name: "Name", exact: true });
const heading = (scope: Locator) => scope.getByRole("heading", { level: 1 });
const link = (scope: Locator, name: string) =>
	scope.getByRole("link", { name, exact: true });

async function operable(target: Locator, focused = false) {
	await target.evaluate((node, requireFocus) => {
		const doc = node.ownerDocument;
		const { x, y, width, height } = node.getBoundingClientRect();
		const top = doc.elementFromPoint(x + width / 2, y + height / 2);
		if (
			width <= 0 ||
			height <= 0 ||
			!node.contains(top) ||
			node.closest("[inert], [aria-hidden=true]") ||
			node.matches(":disabled") ||
			(requireFocus && (!doc.hasFocus() || node !== doc.activeElement))
		) {
			throw new Error(
				`Expected an unobscured, operable target: ${node.outerHTML}`,
			);
		}
	}, focused);
}

async function example(page: Page, preset: string, device: string) {
	// Start each preset with fresh caller state. Device changes inside a probe reuse the page.
	await page.goto("about:blank");
	await page.goto(
		new URL(`#/settings?preset=${preset}&device=${device}`, url).href,
	);
	const scope = canvas(page);
	const marker = device === "phone" ? "mobile" : device;
	await scope
		.locator(`[data-slot="settings"][data-device="${marker}"]`)
		.waitFor();
	return scope;
}

async function geometry(page: Page) {
	const desktop = await example(page, "profile", "desktop");
	const nav = slot(desktop, "settings-nav");
	assert.equal((await nav.boundingBox())?.width, 200);
	const bodyWidth = (await slot(desktop, "settings-body").boundingBox())?.width;
	assert(bodyWidth && bodyWidth <= 640);

	for (const device of ["desktop", "tablet", "phone"]) {
		const scope = await example(page, "profile", device);
		assert.equal(await heading(scope).count(), 1);
		const scroll = slot(scope, "page-scroll");
		const before = await save(scope).evaluate(
			(node) => node.getBoundingClientRect().top,
		);
		await operable(save(scope));
		assert(
			await scroll.evaluate((node) => {
				node.scrollTop = node.scrollHeight;
				return node.scrollTop > 0;
			}),
		);
		assert.equal(
			await save(scope).evaluate((node) => node.getBoundingClientRect().top),
			before,
		);
		await operable(save(scope));
		if (device === "phone") {
			await operable(back(scope));
			await back(scope).click();
			const overview = slot(scope, "settings-overview");
			await overview.waitFor();
			assert.deepEqual(await overview.getByRole("link").allTextContents(), [
				"ProfileName, handle, avatar, email",
				"AppearanceTheme and language",
				"SecurityPassword, two-factor, sessions",
			]);
			assert.equal(await scope.locator("[aria-current=page]").count(), 0);
			await operable(heading(scope), true);
			await link(scope, "Profile").focus();
			await operable(link(scope, "Profile"), true);
			await link(scope, "Profile").press("Enter");
			await back(scope).waitFor();
		}
	}

	const tablet = await example(page, "profile", "tablet");
	const profile = link(tablet, "Profile");
	const appearance = link(tablet, "Appearance");
	const security = link(tablet, "Security");
	await profile.focus();
	for (const entry of [profile, appearance, security]) {
		const box = await entry.boundingBox();
		assert(box && box.height === 44 && box.width >= 44);
		await operable(entry, true);
		if (entry !== security) await page.keyboard.press("Tab");
	}
	await page.keyboard.press("Shift+Tab");
	await operable(appearance, true);
	await appearance.press("Enter");
	await slot(tablet, "settings-notice").waitFor();
	assert.equal(await appearance.getAttribute("aria-current"), "page");
	assert.equal(await profile.getAttribute("aria-current"), null);
	assert.match(new URL(page.url()).hash, /^#\/settings(?:\?|$)/);
	const mark = slot(tablet, "settings-notice").locator("[data-state=done]");
	assert(
		await mark.evaluate((node) => {
			const probe = node.ownerDocument.createElement("span");
			probe.style.color = "var(--state-done)";
			node.append(probe);
			const expected = getComputedStyle(probe).color;
			probe.remove();
			return getComputedStyle(node).color === expected;
		}),
	);
}

async function responsiveFocus(page: Page) {
	const scope = await example(page, "profile", "desktop");
	const changeDevice = async (device: string, marker: string) => {
		await page.evaluate((hash) => {
			location.hash = hash;
		}, `#/settings?device=${device}`);
		await scope
			.locator(`[data-slot="settings"][data-device="${marker}"]`)
			.waitFor();
		assert.equal(await page.evaluate(() => innerWidth), 1280);
	};
	await name(scope).fill("Across devices");
	await operable(name(scope), true);
	await changeDevice("tablet", "tablet");
	await operable(name(scope), true);
	await changeDevice("phone", "mobile");
	await operable(name(scope), true);
	assert.equal(await name(scope).inputValue(), "Across devices");

	await back(scope).focus();
	await changeDevice("desktop", "desktop");
	await operable(heading(scope), true);
	await link(scope, "Profile").focus();
	await changeDevice("phone", "mobile");
	await operable(heading(scope), true);

	await page.getByRole("radio", { name: "Tablet", exact: true }).click();
	await scope.locator('[data-slot="settings"][data-device="tablet"]').waitFor();
	assert(
		await page
			.getByRole("radio", { name: "Tablet", exact: true })
			.evaluate((node) => node === document.activeElement),
	);
}

async function mountModule(page: Page, source: string) {
	const dir = await mkdtemp(join(import.meta.dir, ".settings-copy-"));
	const other = await page.context().newPage();
	other.setDefaultTimeout(5000);
	try {
		const path = join(dir, "copy.tsx");
		await Bun.write(
			path,
			source +
				`
import { createRoot } from "react-dom/client";
const host = document.createElement("main");
document.body.replaceChildren(host);
createRoot(host).render(<Example />);
`,
		);
		const build = await Bun.build({
			entrypoints: [path],
			target: "browser",
			format: "iife",
		});
		assert(build.success && build.outputs[0], "Settings module must compile");
		await other.goto(
			new URL("?case=logo/sidebar/light/desktop#/all", url).href,
		);
		await other.locator("[data-case] svg").waitFor();
		await other.addScriptTag({ content: await build.outputs[0].text() });
		await other.locator('[data-slot="settings"]').waitFor();
		return other;
	} catch (error) {
		await other.close();
		throw error;
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
}

async function publicSemantics(page: Page) {
	const other = await mountModule(
		page,
		`
import { useState } from "react";
import { Button, Settings } from "@pulk/ui";
function Example() {
	const [view, setView] = useState({ kind: "detail", key: "profile" });
	const [accept, setAccept] = useState(false);
	const [submits, setSubmits] = useState(0);
	const [requests, setRequests] = useState(0);
	return <form onSubmit={event => { event.preventDefault(); setSubmits(submits + 1); }}>
		<Settings device="mobile" navigationLabel="Personal settings"
			shell={{ title: "Settings", navigationLabel: "Main navigation", className: "h-[390px]" }}
			sections={[{key: "profile", title: "Profile", href: "#native-profile"}]}
			content={[{ key: "profile", mode: "point-action", sections: [{key: "details", title: "Details", children: <Button onClick={() => setAccept(true)}>Allow Back</Button>}] }]}
			view={view} backLabel="Back to Settings" onBack={() => { setRequests(requests + 1); if (accept) setView({ kind: "overview" }); }}
		/>
		<output>{requests} Back requests, {submits} submits</output>
	</form>;
}
`,
	);
	try {
		const root = other.locator("main");
		await back(root).click();
		await other.getByText("1 Back requests, 0 submits").waitFor();
		await operable(back(root), true);
		await other.getByRole("button", { name: "Allow Back" }).click();
		await back(root).click();
		await other.getByText("2 Back requests, 0 submits").waitFor();
		const destination = link(root, "Profile");
		assert.equal(await destination.getAttribute("href"), "#native-profile");
		await destination.focus();
		await operable(destination, true);
		await destination.press("Enter");
		assert.equal(new URL(other.url()).hash, "#native-profile");
	} finally {
		await other.close();
	}
}

async function nativeTabletLink(page: Page) {
	const other = await mountModule(
		page,
		`
import { Settings } from "@pulk/ui";
function Example() {
	return <Settings device="tablet" navigationLabel="Personal settings"
		shell={{ title: "Settings", navigationLabel: "Main navigation", className: "h-[390px]" }}
		sections={[{key: "profile", title: "Profile", href: "#tablet-profile"}]}
		content={[]} view={{kind: "detail", key: "profile"}}
		backLabel="Back to Settings" onBack={() => {}}
	/>;
}
`,
	);
	try {
		const destination = other.getByRole("link", { name: "Profile" });
		await destination.focus();
		await operable(destination, true);
		await destination.press("Enter");
		assert.equal(new URL(other.url()).hash, "#tablet-profile");
	} finally {
		await other.close();
	}
}

async function exerciseCopy(root: Locator, view: string) {
	if (view === "overview") {
		await link(root, "Profile").press("Enter");
		await back(root).waitFor();
	}
	if (view === "appearance") {
		await slot(root, "settings-notice").waitFor();
		await operable(root.getByRole("radio", { name: "Dark" }));
		await root.getByRole("radio", { name: "Dark" }).click();
		assert.equal(
			await root
				.getByRole("radio", { name: "Dark" })
				.getAttribute("aria-checked"),
			"true",
		);
	}
	if (view === "security") {
		const action = root.getByRole("button", { name: "Change password" });
		assert.equal(await action.getAttribute("type"), "button");
		await action.click();
		await root.getByText("Password change requested").waitFor();
		assert.equal(await save(root).count(), 0);
	}
	if (view === "profile" || view === "overview") {
		await name(root).fill("Edited profile");
		await operable(save(root));
		await name(root).press("Enter");
		await root.getByText("Saved changes for Edited profile").waitFor();
		await back(root).click();
		await link(root, "Profile").click();
		assert.equal(await name(root).inputValue(), "Edited profile");
		await save(root).click();
		await root.getByText("Saved changes for Edited profile").waitFor();
	}
	await back(root).click();
	await slot(root, "settings-overview").waitFor();
}

async function copies(page: Page) {
	const desktop = await example(page, "overview", "desktop");
	assert.equal(
		await link(desktop, "Profile").getAttribute("aria-current"),
		"page",
	);
	assert.equal(
		await page.getByRole("combobox", { name: "view", exact: true }).count(),
		0,
	);
	const [other] = await Promise.all([
		page.context().waitForEvent("page", { timeout: 5000 }),
		link(desktop, "Appearance").click({ modifiers: ["ControlOrMeta"] }),
	]);
	try {
		await canvas(other)
			.locator('a[aria-current="page"]')
			.filter({ hasText: "Appearance" })
			.waitFor();
		assert.equal(new URL(other.url()).searchParams.has("frame"), false);
		assert.equal(
			await link(desktop, "Profile").getAttribute("aria-current"),
			"page",
		);
	} finally {
		await other.close();
	}
	const labelControl = page.getByRole("textbox", {
		name: "navigationLabel",
		exact: true,
	});
	await labelControl.fill("Account settings");
	await desktop.getByRole("navigation", { name: "Account settings" }).waitFor();
	const cases = [
		["profile", "overview"],
		["appearance", "security"],
		["security", "appearance"],
		["overview", "profile"],
	] as const;
	for (const [preset, view] of cases) {
		const live = await example(page, preset, "phone");
		assert.equal(await labelControl.count(), 0);
		await page.getByRole("combobox", { name: "view", exact: true }).click();
		await page.getByRole("option", { name: view, exact: true }).click();
		await page.reload();
		const query = new URLSearchParams(new URL(page.url()).hash.split("?")[1]);
		assert.equal(query.has("navigationLabel"), false);
		assert.equal(query.get("view"), view);
		await heading(live).waitFor();
		const title = await heading(live).textContent();
		await page.getByRole("button", { name: "Copy", exact: true }).click();
		await page.getByRole("button", { name: "Copied", exact: true }).waitFor();
		const snippet = await page.evaluate(() => navigator.clipboard.readText());
		assert(snippet.includes("@pulk/ui"));
		const copied = await mountModule(page, snippet);
		try {
			const root = copied.locator("main");
			assert.equal(
				await slot(root, "settings").getAttribute("data-device"),
				"mobile",
			);
			assert.equal(await heading(root).textContent(), title);
			await exerciseCopy(root, view);
			await root
				.getByRole("navigation", { name: "Settings", exact: true })
				.waitFor();
			await page.bringToFront();
			await exerciseCopy(live, view);
			await live
				.getByRole("navigation", { name: "Settings", exact: true })
				.waitFor();
			assert.equal(new URL(page.url()).hash.split("?")[0], "#/settings");
		} finally {
			await copied.close();
		}
	}
}

const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const browser = await chromium.launch({
	...(executablePath && { executablePath }),
});
try {
	const context = await browser.newContext({
		viewport: { width: 1280, height: 980 },
		permissions: ["clipboard-read", "clipboard-write"],
		reducedMotion: "reduce",
	});
	const page = await context.newPage();
	page.setDefaultTimeout(5000);
	await geometry(page);
	await responsiveFocus(page);
	await publicSemantics(page);
	await nativeTabletLink(page);
	await copies(page);
	console.log(
		"Settings geometry, responsive focus, native navigation and forms, and four copied presets passed.",
	);
} finally {
	await browser.close();
}
