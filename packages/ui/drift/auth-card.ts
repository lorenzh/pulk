import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Locator, type Page } from "playwright-core";
import { type Device, devices, themes } from "../demo/matrix.ts";

const url = new URL(process.argv[2] ?? "http://localhost:3000/");
const preview = (page: Page) => page.frameLocator('iframe[title="Preview"]');
const submit = (scope: Locator) => scope.locator('button[type="submit"]');
const email = (scope: Locator) => scope.locator('input[type="email"]');
const authFrame = (scope: Locator) => scope.locator('[data-slot="auth-frame"]');
const css = (loc: Locator, props: string[]) =>
	loc.evaluate((node, names) => {
		const style = getComputedStyle(node);
		return names.map((name) => style.getPropertyValue(name));
	}, props);

async function visibleFocus(loc: Locator) {
	await loc.evaluate((node) => {
		const doc = node.ownerDocument;
		const { x, y, width, height } = node.getBoundingClientRect();
		const top = doc.elementFromPoint(x + width / 2, y + height / 2);
		if (
			!doc.hasFocus() ||
			doc.activeElement !== node ||
			!node.contains(top) ||
			node.closest("[inert], [aria-hidden=true]") ||
			width <= 0 ||
			height <= 0
		) {
			throw new Error("Expected an unobscured, focused, operable control");
		}
	});
}

async function verifyFrame(frame: Locator, device: Device) {
	if (device === "mobile") {
		assert.deepEqual(
			await css(frame, ["background-color", "border-top-width", "padding-top"]),
			["rgba(0, 0, 0, 0)", "0px", "0px"],
		);
		const colors = await frame.evaluate((el) => {
			const root = el.parentElement;
			if (!root) throw new Error("Missing auth root");
			const swatch = el.ownerDocument.createElement("span");
			swatch.hidden = true;
			swatch.style.backgroundColor = "var(--background)";
			root.append(swatch);
			try {
				return {
					raw: getComputedStyle(root).getPropertyValue("--background").trim(),
					resolved: getComputedStyle(swatch).backgroundColor,
					actual: getComputedStyle(root).backgroundColor,
				};
			} finally {
				swatch.remove();
			}
		});
		console.log("Phone background", colors);
		assert(colors.raw);
		assert.equal(colors.actual, colors.resolved);
	} else {
		assert.deepEqual(await css(frame, ["width"]), [
			device === "tablet" ? "460px" : "400px",
		]);
	}
}

async function verifyIsolated(page: Page) {
	for (const theme of themes) {
		for (const device of devices) {
			const id = `auth-card/language-menu/${theme}/${device}`;
			await page.goto(new URL(`?case=${id}#/all`, url).href);
			const scope = page.locator(`[data-case="${id}"]`);
			const row = scope.getByRole("menuitemradio", { name: "English" });
			await row.waitFor({ state: "visible" });
			assert.equal(await page.locator("[data-case]").count(), 1);
			const menu = scope.getByRole("menu");
			assert.equal(await menu.getAttribute("data-part"), "menu");
			assert.deepEqual(await css(menu, ["min-width"]), ["184px"]);
			const height = { desktop: 32, tablet: 44, mobile: 48 }[device];
			const font = { desktop: 13, tablet: 15, mobile: 16 }[device];
			for (const control of [row, email(scope), submit(scope)]) {
				assert.deepEqual(await css(control, ["height", "font-size"]), [
					`${height}px`,
					`${font}px`,
				]);
			}
			await verifyFrame(authFrame(scope), device);
			assert.deepEqual(
				await css(scope.locator('[data-part="wordmark"]'), [
					"font-size",
					"border-top-style",
					"border-right-style",
					"border-bottom-style",
					"border-left-style",
				]),
				[device === "tablet" ? "30px" : "26px", "none", "none", "none", "none"],
			);
			await row.click({ trial: true });
			await row.focus();
			await visibleFocus(row);
			const german = scope.getByRole("menuitemradio", { name: "Deutsch" });
			await german.click();
			const trigger = scope.getByRole("button", { name: "Sprache: Deutsch" });
			await trigger.waitFor({ state: "visible" });
			await visibleFocus(trigger);
			assert.equal(
				await scope.getByRole("heading", { name: "Anmelden" }).isVisible(),
				true,
			);
		}
	}
}

async function tryForm(scope: Locator) {
	const input = email(scope);
	const action = submit(scope);
	await input.fill("bad");
	await action.click();
	const id = await input.getAttribute("aria-describedby");
	assert(id);
	assert.equal(await input.getAttribute("aria-invalid"), "true");
	assert.deepEqual(await scope.getByRole("alert").allTextContents(), [
		"Enter an email address.",
		"Email or password is incorrect.",
	]);
	assert.equal(
		await scope.locator(`[id="${id}"]`).getAttribute("role"),
		"alert",
	);
	assert.equal(
		await action.evaluate((el) =>
			el.previousElementSibling?.getAttribute("role"),
		),
		"alert",
	);
	await visibleFocus(input);

	const dark = scope.getByRole("button", { name: "Switch to dark theme" });
	const frame = authFrame(scope);
	const before = await css(frame, ["color"]);
	await dark.click();
	await scope.getByRole("button", { name: "Switch to light theme" }).waitFor();
	assert.notDeepEqual(await css(frame, ["color"]), before);
	await input.fill("demo@example.com");
	const password = scope.getByLabel("Password");
	await password.fill("demo-password");
	await password.press("Enter");
	await scope
		.getByRole("status")
		.filter({ hasText: "Form submitted." })
		.waitFor();
}

async function mountExample(page: Page, source: string) {
	const dir = await mkdtemp(join(import.meta.dir, ".auth-copy-"));
	try {
		const path = join(dir, "copy.tsx");
		await Bun.write(
			path,
			source +
				`
import { createRoot } from "react-dom/client";
const host = document.createElement("section");
host.id = "auth-copy";
document.body.replaceChildren(host);
createRoot(host).render(<Example />);
`,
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
		return other;
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
}

async function verifyConsent(page: Page) {
	const other = await mountExample(
		page,
		`
import { AuthCard, Checkbox } from "@pulk/ui";
function Example() {
	return (["desktop", "tablet", "mobile"] as const).map(device => (
		<AuthCard key={device} device={device} heading="Create account" brand="pulk">
			<form>
				<Checkbox>Accept</Checkbox>
				<Checkbox>I accept the terms<br />and privacy policy.</Checkbox>
			</form>
		</AuthCard>
	));
}
`,
	);
	try {
		for (const device of devices) {
			const frame = other.locator(`#auth-copy [data-device="${device}"]`);
			const short = frame.getByRole("checkbox", {
				name: "Accept",
				exact: true,
			});
			assert.deepEqual(await css(short, ["height"]), [
				device === "desktop" ? "20px" : "44px",
			]);
			const checkbox = frame.getByRole("checkbox", {
				name: /I accept the terms/,
			});
			// hx-check has two 20px lines and 10px block padding in a touch auth frame.
			const padding = device === "desktop" ? "0px" : "10px";
			assert.deepEqual(
				await css(checkbox, [
					"font-size",
					"height",
					"padding-top",
					"padding-bottom",
				]),
				["13px", device === "desktop" ? "40px" : "60px", padding, padding],
			);
		}
	} finally {
		await other.close();
	}
}

async function verifyPreview(page: Page) {
	await page.goto(
		new URL("#/auth-card?preset=language-menu&device=tablet", url).href,
	);
	await page.addStyleTag({
		content: 'iframe[title="Preview"] { width: 1280px !important; }',
	});
	const canvas = preview(page).locator("[data-canvas]");
	const row = canvas.getByRole("menuitemradio", { name: "English" });
	await row.waitFor({ state: "visible" });
	await row.focus();
	const node = await row.elementHandle();
	assert(node);
	await visibleFocus(row);
	// A route can change while the user is in the preview. Keep the iframe focused
	// to exercise resizing an open menu at a fixed browser width.
	await page.evaluate(() => {
		const next = new URLSearchParams(location.hash.split("?")[1]);
		next.set("device", "phone");
		location.hash = `/auth-card?${next}`;
	});
	await canvas
		.locator('[data-device="mobile"] [data-slot="auth-frame"]')
		.waitFor();
	assert(await node.evaluate((el) => el.isConnected));
	assert.deepEqual(await css(row, ["height"]), ["48px"]);
	assert.equal(await row.evaluate(() => window.innerWidth), 1280);
	await visibleFocus(row);
	await page.keyboard.press("Escape");
	const language = canvas.getByRole("button", { name: "Language: English" });
	await language.waitFor({ state: "visible" });
	await visibleFocus(language);
	// Clicking the real device control moves focus outside the iframe. Radix closes
	// on window blur. The trigger must remain operable on return to the preview.
	await language.press("Enter");
	await row.waitFor({ state: "visible" });
	const tablet = page.getByRole("radio", { name: "Tablet", exact: true });
	await tablet.click();
	await canvas
		.locator('[data-device="tablet"] [data-slot="auth-frame"]')
		.waitFor();
	await row.waitFor({ state: "detached" });
	await visibleFocus(tablet);
	await page.getByRole("radio", { name: "Phone", exact: true }).click();
	await canvas
		.locator('[data-device="mobile"] [data-slot="auth-frame"]')
		.waitFor();
	await language.click();
	await row.click();
	await visibleFocus(language);

	await page
		.getByRole("textbox", { name: "heading", exact: true })
		.fill("Workspace sign-in");
	await page
		.getByRole("textbox", { name: "hint", exact: true })
		.fill("Use your demo account.");
	await page.getByRole("combobox", { name: "language", exact: true }).click();
	await page.getByRole("option", { name: "de", exact: true }).click();
	assert.match(new URL(page.url()).hash, /language=de/);
	await page.reload();
	const german = canvas.getByRole("menuitemradio", { name: "Deutsch" });
	await german.waitFor({ state: "visible" });
	assert.equal(await german.getAttribute("aria-checked"), "true");
	await page.getByRole("button", { name: "Copy", exact: true }).click();
	await page.getByRole("button", { name: "Copied", exact: true }).waitFor();
	const source = await page.evaluate(() => navigator.clipboard.readText());
	const other = await mountExample(page, source);
	try {
		const root = other.locator("#auth-copy");
		const copiedGerman = root.getByRole("menuitemradio", { name: "Deutsch" });
		await copiedGerman.waitFor({ state: "visible" });
		assert.equal(await copiedGerman.getAttribute("aria-checked"), "true");
		assert.deepEqual(await css(copiedGerman, ["height", "font-size"]), [
			"48px",
			"16px",
		]);
		await copiedGerman.press("Escape");
		assert.equal(
			await root
				.getByRole("heading", { name: "Workspace sign-in" })
				.isVisible(),
			true,
		);
		assert.equal(
			await root.getByText("Use your demo account.").isVisible(),
			true,
		);
		const address = other.url();
		const copiedEnglish = root.getByRole("button", {
			name: "Sprache: Deutsch",
		});
		await visibleFocus(copiedEnglish);
		await copiedEnglish.press("Enter");
		await root.getByRole("menuitemradio", { name: "English" }).click();
		await tryForm(root);
		assert.equal(other.url(), address);
	} finally {
		await other.close();
	}

	await page.goto(new URL("#/auth-card?preset=error&device=phone", url).href);
	await canvas.getByRole("alert").first().waitFor();
	const address = page.url();
	await tryForm(canvas);
	assert.equal(page.url(), address);

	await page.goto(new URL("#/auth-card?preset=busy&device=phone", url).href);
	const busy = canvas.getByRole("button", { name: "Signing in …" });
	await busy.waitFor({ state: "visible" });
	assert.equal(await busy.isDisabled(), true);
	assert.equal(await busy.getAttribute("aria-busy"), "true");
	assert.equal(await busy.locator('[aria-hidden="true"]').isVisible(), true);
	await canvas
		.getByRole("button", { name: "Sign in with a passkey" })
		.press("Tab");
	assert.equal(await canvas.getByText("Form submitted.").count(), 0);
}

const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
try {
	const context = await browser.newContext({
		viewport: { width: 1280, height: 900 },
		permissions: ["clipboard-read", "clipboard-write"],
	});
	const page = await context.newPage();
	await verifyConsent(page);
	await verifyIsolated(page);
	await page.setViewportSize({ width: 1700, height: 900 });
	await verifyPreview(page);
	console.log(
		"AuthCard geometry, device focus, local form and copied module passed.",
	);
} finally {
	await browser.close();
}
