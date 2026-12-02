import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Locator, type Page } from "playwright-core";

const url = new URL(process.argv[2] ?? "http://localhost:3000/");
const canvas = (page: Page) =>
	page.frameLocator('iframe[title="Preview"]').locator("[data-canvas]");
const slot = (root: Locator, name: string) =>
	root.locator(`[data-slot="${name}"]`);
const button = (root: Locator, name: string) =>
	root.getByRole("button", { name, exact: true });

async function box(el: Locator) {
	const rect = await el.boundingBox();
	assert(rect, "expected a visible element");
	return rect;
}
async function focused(el: Locator) {
	assert.equal(
		await el.evaluate((node) => node.ownerDocument.activeElement === node),
		true,
	);
}
// A control can retain DOM focus underneath the tablet panel. Hit-test its centre too.
async function visibleFocus(el: Locator) {
	const observed = await el.evaluate((node) => {
		const doc = node.ownerDocument;
		const { left, top, width, height } = node.getBoundingClientRect();
		const hit = doc.elementFromPoint(left + width / 2, top + height / 2);
		return {
			documentFocused: doc.hasFocus(),
			focused: doc.activeElement === node,
			uncovered: node.contains(hit),
		};
	});
	assert.deepEqual(
		observed,
		{ documentFocused: true, focused: true, uncovered: true },
		el.toString(),
	);
}

async function header(el: Locator, padding: number) {
	const values = await el.evaluate((node) => {
		const css = getComputedStyle(node);
		return [css.height, css.columnGap, css.paddingLeft, css.paddingRight];
	});
	assert.deepEqual(values, ["56px", "10px", `${padding}px`, `${padding}px`]);
}

async function device(
	page: Page,
	name: "Desktop" | "Tablet" | "Phone",
	mode: string,
) {
	await page.getByRole("radio", { name, exact: true }).click();
	const value = name === "Phone" ? "mobile" : name.toLowerCase();
	const shell = canvas(page).locator(
		`[data-device="${value}"][data-nav="${mode}"]`,
	);
	await shell.waitFor();
	return shell;
}

// Mount the text actually returned by the catalog Copy button in a new page of the same origin.
async function copy(page: Page) {
	await page.getByRole("button", { name: "Copy", exact: true }).click();
	await page.getByRole("button", { name: "Copied", exact: true }).waitFor();
	const source = await page.evaluate(() => navigator.clipboard.readText());
	const dir = await mkdtemp(join(import.meta.dir, ".app-shell-copy-"));
	try {
		const path = join(dir, "example.tsx");
		await Bun.write(
			path,
			source +
				'\nimport { createRoot } from "react-dom/client";\nconst host = document.createElement("section");\ndocument.body.replaceChildren(host);\ncreateRoot(host).render(<Example />);',
		);
		const build = await Bun.build({
			entrypoints: [path],
			target: "browser",
			format: "iife",
		});
		assert(build.success && build.outputs[0], "copied module must compile");
		const other = await page.context().newPage();
		await other.goto(
			new URL("?case=logo/sidebar/light/desktop#/all", url).href,
		);
		await other.locator("[data-case] svg").waitFor();
		await other.addScriptTag({ content: await build.outputs[0].text() });
		const shell = other.locator("[data-nav]");
		await shell.waitFor();
		return { page: other, shell };
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
}

async function selectSettings(shell: Locator) {
	const main = slot(shell, "main");
	await button(shell, "Account").click();
	await shell.getByRole("menuitem", { name: "Settings" }).click();
	// The body is a text node following the page header in this example.
	await main.filter({ hasText: /Settings$/ }).waitFor();
	assert.equal(
		await main.textContent(),
		`${await main.getByRole("heading").textContent()}Settings`,
	);
}

async function phoneDrawer(page: Page, shell: Locator) {
	const opener = button(shell, "Open navigation");
	await opener.click();
	const drawer = shell.getByRole("dialog", { name: "Navigation" });
	const first = button(drawer, "Close navigation");
	const last = button(drawer, "Account");
	await focused(first);
	assert.equal(
		await slot(shell, "main").evaluate((node) => node.hasAttribute("inert")),
		true,
	);
	assert(
		Math.abs(
			(await box(drawer)).width -
				Math.min(320, (await box(shell)).width * 0.86),
		) < 0.6,
	);
	await page.keyboard.press("Shift+Tab");
	await focused(last);
	await page.keyboard.press("Tab");
	await focused(first);
	await page.keyboard.press("Escape");
	await focused(opener);
	await opener.click();
	const scrim = slot(shell, "scrim");
	// The drawer covers the left part of the scrim.
	await scrim.click({ position: { x: (await box(scrim)).width - 3, y: 8 } });
	await focused(opener);
}

async function phonePanel(page: Page, shell: Locator) {
	const opener = button(shell, "Open side panel");
	await opener.click();
	await shell.getByRole("dialog", { name: "Side panel" }).waitFor();
	// The covered panel keeps its element while only the drawer has the dialog role.
	const panel = slot(shell, "panel");
	const close = button(panel, "Close side panel");
	await focused(close);
	await header(slot(panel, "panel-head"), 16);
	assert.equal(await shell.getByRole("separator").count(), 0);
	assert.deepEqual(await box(panel), await box(shell));
	const menu = button(panel, "Open navigation");
	await menu.click();
	const drawer = shell.getByRole("dialog", { name: "Navigation" });
	await focused(button(drawer, "Close navigation"));
	assert.equal(
		await panel.evaluate((node) => node.hasAttribute("inert")),
		true,
	);
	await page.keyboard.press("Escape");
	await focused(menu);
	await page.keyboard.press("Escape");
	await focused(opener);
	await opener.click();
	await close.click();
	await focused(opener);
}

async function resize(page: Page, shell: Locator, start: number) {
	const panel = slot(shell, "panel");
	const grip = shell.getByRole("separator", { name: "Resize side panel" });
	const width = async (value: number) => {
		assert.equal(await grip.getAttribute("aria-valuenow"), String(value));
		assert.equal((await box(panel)).width, value);
	};
	await header(slot(panel, "panel-head"), 20);
	await width(start);
	await grip.focus();
	await page.keyboard.press("ArrowLeft");
	await width(start + 16);
	await page.keyboard.press("ArrowRight");
	await width(start);
	const gripBox = await box(grip);
	const x = gripBox.x + gripBox.width / 2;
	const y = gripBox.y + 60;
	await page.mouse.move(x, y);
	await page.mouse.down();
	await page.mouse.move(x - 40, y, { steps: 4 });
	await page.mouse.up();
	await width(start + 40);
	await grip.focus();
	for (let i = 0; i < 16; i++) await page.keyboard.press("ArrowRight");
	await width(320);
	for (let i = 0; i < 16; i++) await page.keyboard.press("ArrowLeft");
	await width(560);
	for (let value = 560; value > start + 40; value -= 16)
		await page.keyboard.press("ArrowRight");
	await width(start + 40);
}

// A device prop can change while the user is in the preview. Change the live route without
// moving keyboard focus to the catalog toolbar; a toolbar click is tested separately.
async function updateDevice(
	page: Page,
	device: "desktop" | "tablet" | "phone",
) {
	await page.evaluate((value) => {
		const [path, query] = location.hash.split("?");
		const search = new URLSearchParams(query);
		search.set("device", value);
		location.hash = `${path}?${search}`;
	}, device);
	return canvas(page).locator(
		`[data-device="${device === "phone" ? "mobile" : device}"][data-nav]`,
	);
}

async function switchSurfaceDevice(page: Page, preset: "panel" | "open") {
	const drawer = preset === "open";
	const label = drawer ? "Close navigation" : "Close side panel";
	await page.goto(
		new URL(`#/app-shell?preset=${preset}&device=phone`, url).href,
	);
	for (const destination of ["tablet", "desktop"] as const) {
		const phone = canvas(page).locator('[data-device="mobile"][data-nav]');
		await visibleFocus(button(phone, label));
		const shell = await updateDevice(page, destination);
		await shell.waitFor();
		assert.equal(await shell.getByRole("dialog").count(), 0);
		await visibleFocus(button(shell, label));
		if (destination === "tablet") await updateDevice(page, "phone");
	}
}
async function deviceFocus(page: Page) {
	await switchSurfaceDevice(page, "panel");
	await switchSurfaceDevice(page, "open");
	// A caller can change device without moving focus out of the preview.
	await page.goto(new URL("#/app-shell?preset=default&device=phone", url).href);
	const phone = canvas(page).locator(
		'[data-device="mobile"][data-nav="closed"]',
	);
	await button(phone, "Open navigation").focus();
	const rail = await updateDevice(page, "tablet");
	await visibleFocus(button(rail, "Expand navigation"));
}

async function run(page: Page) {
	await deviceFocus(page);
	await page.goto(
		new URL("#/app-shell?preset=default&device=tablet", url).href,
	);
	const fixed = await page.addStyleTag({
		content: 'iframe[title="Preview"] { width:1280px !important; }',
	});
	const root = canvas(page).locator("[data-nav]");
	await root.waitFor();
	const navigation = slot(root, "navigation");
	for (const [preference, property, duration] of [
		["reduce", "none", "0s"],
		["no-preference", "width", "0.15s"],
	] as const) {
		await page.emulateMedia({ reducedMotion: preference });
		assert.deepEqual(
			await navigation.evaluate((el) => {
				const style = getComputedStyle(el);
				return [style.transitionProperty, style.transitionDuration];
			}),
			[property, duration],
		);
	}
	const mounted = await root.elementHandle();
	assert.equal(await root.getAttribute("data-nav"), "rail");
	assert.equal((await box(slot(root, "navigation"))).width, 56);
	assert.equal(await slot(root, "brand").isVisible(), false);
	for (const name of ["Search", "Needs you, 4 waiting"]) {
		assert((await box(button(root, name))).height >= 44);
	}
	const expand = await box(button(root, "Expand navigation"));
	assert.deepEqual([expand.width, expand.height], [44, 44]);
	assert.equal((await box(button(root, "Account"))).height, 44);
	await device(page, "Phone", "closed");
	await focused(page.getByRole("radio", { name: "Phone", exact: true }));
	assert(await mounted.evaluate((node) => node.isConnected));
	assert.equal(
		await canvas(page).evaluate(
			(node) => node.ownerDocument.defaultView?.innerWidth,
		),
		1280,
	);
	await device(page, "Desktop", "open");
	await header(slot(root, "head"), 24);
	assert.equal((await box(slot(root, "navigation"))).width, 280);
	const padding = (el: Locator) =>
		el.evaluate((node) => getComputedStyle(node).paddingLeft);
	assert.equal(await padding(slot(root, "navigation-head")), "16px");
	assert.equal(await padding(slot(root, "account-foot")), "8px");
	await fixed.evaluate((el) => el.parentNode?.removeChild(el));

	await device(page, "Tablet", "rail");
	await button(root, "Expand navigation").click();
	const sidebar = slot(root, "navigation");
	await sidebar.evaluate((el) =>
		Promise.all(el.getAnimations().map((anim) => anim.finished)),
	);
	assert.equal((await box(sidebar)).width, 320);
	assert.equal((await box(slot(root, "main"))).x - (await box(root)).x, 56);
	assert.equal(await root.getByRole("dialog").count(), 0);
	assert.equal(await slot(root, "scrim").count(), 0);
	await selectSettings(root);
	await button(root, "Close navigation").focus();
	await page.keyboard.press("Control+b");
	await button(root, "Expand navigation").waitFor();

	await page.goto(new URL("#/app-shell?preset=default&device=phone", url).href);
	await canvas(page)
		.locator('[data-device="mobile"][data-nav="closed"]')
		.waitFor();
	const title = (await root.getByRole("heading").textContent()) ?? "";
	assert(title.startsWith("Übersicht"));
	assert(
		await root
			.getByRole("heading", { name: title })
			.evaluate(
				(el) =>
					el.scrollWidth > el.clientWidth &&
					getComputedStyle(el).textOverflow === "ellipsis",
			),
	);
	await header(slot(root, "head"), 16);
	const target = await box(button(root, "Open navigation"));
	assert.deepEqual([target.width, target.height], [44, 44]);
	await phoneDrawer(page, root);
	await phonePanel(page, root);
	const edit = 'Betriebsübersicht & "Details"';
	await page.getByRole("textbox", { name: "title", exact: true }).fill(edit);
	await page.reload();
	await root.getByRole("heading", { name: edit, exact: true }).waitFor();
	const phone = await copy(page);
	await phone.shell.getByRole("heading", { name: edit, exact: true }).waitFor();
	await phone.page.setViewportSize({ width: 320, height: 800 });
	await phoneDrawer(phone.page, phone.shell);
	await phonePanel(phone.page, phone.shell);
	await phone.page.close();

	await page.goto(new URL("#/app-shell?preset=panel&device=tablet", url).href);
	await resize(page, root, 360);
	await device(page, "Phone", "closed");
	await root.getByRole("dialog", { name: "Side panel" }).waitFor();
	await device(page, "Tablet", "rail");
	assert.equal(
		await root.getByRole("separator").getAttribute("aria-valuenow"),
		"400",
	);
	await page.getByRole("textbox", { name: "width", exact: true }).fill("456");
	await root.locator('[aria-valuenow="456"]').waitFor();
	const tablet = await copy(page);
	await resize(tablet.page, tablet.shell, 456);
	await selectSettings(tablet.shell);
	await button(tablet.shell, "Expand navigation").press("Control+b");
	await button(tablet.shell, "Close navigation").waitFor();
	await tablet.page.close();
}

const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
try {
	const context = await browser.newContext({
		viewport: { width: 1280, height: 900 },
		permissions: ["clipboard-read", "clipboard-write"],
	});
	await run(await context.newPage());
	console.log(
		"AppShell geometry, navigation, focus, resizing and copied examples passed.",
	);
} finally {
	await browser.close();
}
