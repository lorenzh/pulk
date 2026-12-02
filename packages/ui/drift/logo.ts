import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Locator, type Page } from "playwright-core";
import { devices, themes } from "../demo/matrix.ts";

const dims = (size: number) => ({
	width: `${size}`,
	height: `${size}`,
	cssWidth: `${size}px`,
	cssHeight: `${size}px`,
	overflow: "visible",
});

async function geometry(svg: Locator) {
	return svg.evaluate((element) => {
		const css = getComputedStyle(element);
		return {
			width: element.getAttribute("width"),
			height: element.getAttribute("height"),
			cssWidth: css.width,
			cssHeight: css.height,
			overflow: css.overflow,
		};
	});
}

async function mountCopy(page: Page, jsx: string) {
	const folder = await mkdtemp(join(import.meta.dir, ".logo-copy-"));
	try {
		const path = join(folder, "copy.tsx");
		await Bun.write(
			path,
			`import { Logo } from "@pulk/ui";
import { createRoot } from "react-dom/client";
const host = document.createElement("section");
host.id = "copied-logo";
document.querySelector("[data-canvas]")?.append(host);
createRoot(host).render(${jsx});`,
		);
		const build = await Bun.build({
			entrypoints: [path],
			target: "browser",
			format: "iife",
		});
		const output = build.outputs[0];
		assert(output, "the copied JSX must compile with the public import");
		const frame = page.frames().find((frame) => frame.parentFrame());
		assert(frame, "preview frame must be mounted");
		await frame.addScriptTag({ content: await output.text() });
	} finally {
		await rm(folder, { recursive: true, force: true });
	}
}

async function verifyPreview(page: Page, url: URL) {
	await page.goto(new URL("#/logo?preset=auth&device=tablet", url).href);
	const frame = page.frameLocator('iframe[title="Preview"]');
	const canvas = frame.locator("[data-canvas]");
	// Hold the iframe viewport at desktop width regardless of its device control.
	const fixedWidth = {
		content: 'iframe[title="Preview"] { width: 1280px !important; }',
	};
	await page.addStyleTag(fixedWidth);
	const original = frame.getByRole("img", { name: "pulk", exact: true });
	assert.deepEqual(await geometry(original), dims(64));

	const name = 'Pulk & "friends"';
	await page.getByRole("textbox", { name: "name", exact: true }).fill(name);
	const edited = frame.getByRole("img", { name, exact: true });
	await edited.waitFor();
	assert.match(new URL(page.url()).hash, /name=Pulk\+%26\+%22friends%22/);
	await page.reload();
	await edited.waitFor();
	assert.deepEqual(await geometry(edited), dims(64));
	await page.addStyleTag(fixedWidth);
	const svg = await edited.elementHandle();
	await page.getByRole("radio", { name: "Phone" }).click();
	await canvas.locator('svg[width="56"]').waitFor();
	assert.equal(await svg.evaluate((element) => element.isConnected), true);
	assert.deepEqual(await geometry(edited), dims(56));

	await page.getByRole("button", { name: "Copy", exact: true }).click();
	await page.getByRole("button", { name: "Copied", exact: true }).waitFor();
	const jsx = await page.evaluate(() => navigator.clipboard.readText());
	assert.match(jsx, /device="mobile"/);
	await mountCopy(page, jsx);
	const copied = frame.locator("#copied-logo").getByRole("img", { name });
	assert.deepEqual(await geometry(copied), dims(56));

	await page.goto(new URL("#/logo?preset=retired&name=ignored", url).href);
	await page.reload();
	await frame.getByText("pulk", { exact: true }).waitFor();
	assert.equal(await page.getByRole("textbox", { name: "name" }).count(), 0);
	assert.deepEqual(await geometry(canvas.locator("svg")), dims(16));
}

async function verifyDrift(page: Page, url: URL) {
	for (const theme of themes) {
		for (const device of devices) {
			for (const [preset, size] of [
				["sidebar", 16],
				["auth", device === "tablet" ? 64 : 56],
			] as const) {
				const id = `logo/${preset}/${theme}/${device}`;
				await page.goto(new URL(`?case=${id}#/all`, url).href);
				const wrapper = page.locator(`[data-case="${id}"]`);
				const svg = wrapper.locator('[data-part="logo"]');
				assert.deepEqual(await geometry(svg), dims(size));
				const outline = wrapper.locator('[data-part="outline"]');
				assert.deepEqual(
					await outline.evaluate((part) => {
						const style = getComputedStyle(part);
						const foreground = document.createElement("span");
						foreground.style.color = "var(--foreground)";
						part.closest("[data-case]")?.append(foreground);
						const color = getComputedStyle(foreground).color;
						foreground.remove();
						return [
							style.stroke === color,
							style.strokeWidth,
							style.paintOrder,
						];
					}),
					[true, "2.2px", "stroke"],
				);
			}
		}
	}
}

// Run against a started catalog: bun packages/ui/drift/logo.ts http://localhost:3000/
const url = new URL(process.argv[2] ?? "http://localhost:3000/");
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
try {
	const page = await browser.newPage({
		viewport: { width: 1280, height: 900 },
		permissions: ["clipboard-read", "clipboard-write"],
	});
	await verifyPreview(page, url);
	await verifyDrift(page, url);
	console.log("Logo preview, copied JSX and 12 drift cases passed.");
} finally {
	await browser.close();
}
