import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Locator, type Page } from "playwright-core";

const url = new URL(process.argv[2] ?? "http://localhost:3000/");
const canvas = (page: Page) =>
	page.frameLocator('iframe[title="Preview"]').locator("[data-canvas]");
const slot = (scope: Locator, name: string) =>
	scope.locator(`[data-slot="${name}"]`);
const css = (loc: Locator, ...props: string[]) =>
	loc.evaluate(
		(node, names) =>
			names.map((name) => getComputedStyle(node).getPropertyValue(name)),
		props,
	);

async function visibleFocus(loc: Locator) {
	await loc.evaluate((node) => {
		const doc = node.ownerDocument;
		const { x, y, width, height } = node.getBoundingClientRect();
		const top = doc.elementFromPoint(x + width / 2, y + height / 2);
		if (
			!doc.hasFocus() ||
			node !== doc.activeElement ||
			width <= 0 ||
			height <= 0 ||
			!node.contains(top) ||
			node.closest("[inert], [aria-hidden=true]") ||
			node.matches(":disabled")
		)
			throw new Error(
				`Expected an unobscured, focused, operable control: ${node.textContent}`,
			);
	});
}

async function example(
	page: Page,
	story: string,
	preset: string,
	device = "desktop",
) {
	await page.goto(
		new URL(`#/${story}?preset=${preset}&device=${device}`, url).href,
	);
	const scope = canvas(page);
	await scope
		.locator(`[data-device="${device === "phone" ? "mobile" : device}"]`)
		.first()
		.waitFor();
	return scope;
}

async function touchTarget(link: Locator, expanded = true) {
	await link.scrollIntoViewIfNeeded();
	await link.evaluate((node, expected) => {
		const { x, y, width, height } = node.getBoundingClientRect();
		const half = 21.75;
		const centerX = x + width / 2;
		const centerY = y + height / 2;
		for (const offsetX of [-half, half]) {
			for (const offsetY of [-half, half]) {
				const hit = node.ownerDocument.elementFromPoint(
					centerX + offsetX,
					centerY + offsetY,
				);
				if (node.contains(hit) !== expected)
					throw new Error(
						`Expected ${expected ? "a hit" : "no hit"} near the edge of a 44px target for ${node.textContent}`,
					);
			}
		}
	}, expanded);
}

async function verifyPagePreset(root: Locator, preset: string) {
	if (preset === "index") {
		const row = root.getByRole("link", { name: "Profil" });
		assert.equal(await row.getAttribute("href"), "#profil");
		await row.focus();
		await visibleFocus(row);
		await row.press("Enter");
		assert.equal(
			await root.getByRole("status").textContent(),
			"Profil geöffnet",
		);
	}
	if (preset === "loading") {
		assert.equal(await slot(root, "page-section").count(), 0);
		assert.equal(await slot(root, "page-skeleton").count(), 2);
		assert.equal(
			await root
				.getByRole("status", { name: "Identität wird geladen" })
				.count(),
			1,
		);
		await root
			.getByRole("button", { name: "Neuen Bot jetzt erstellen" })
			.click({ trial: true });
	}
}

async function verifyFormPage(page: Page, root: Locator, device: string) {
	const sections = slot(root, "page-section");
	assert.deepEqual(await css(sections.first(), "border-top-width"), ["0px"]);
	assert.deepEqual(await css(sections.last(), "border-top-width"), ["1px"]);
	assert.deepEqual(await css(slot(root, "page-fields").first(), "row-gap"), [
		"18px",
	]);
	assert.deepEqual(await css(slot(root, "page-fields").last(), "row-gap"), [
		"6px",
	]);
	const footer = slot(root, "page-footer");
	const note = slot(root, "page-note");
	assert.equal(await note.isVisible(), device !== "phone");
	const cancel = root.getByRole("button", { name: "Erstellung abbrechen" });
	const save = root.getByRole("button", {
		name: "Neuen Bot jetzt erstellen",
	});
	const name = root.getByRole("textbox", { name: "Name", exact: true });
	if (device !== "desktop") {
		assert.deepEqual(await css(name, "height", "font-size"), ["44px", "16px"]);
		assert(Number.parseFloat((await css(cancel, "height"))[0] ?? "0") >= 44);
		assert(Number.parseFloat((await css(save, "height"))[0] ?? "0") >= 44);
		await touchTarget(root.getByRole("link", { name: "Bots" }));
		await touchTarget(root.getByRole("link", { name: "Hilfe" }));
	}
	if (device === "phone") {
		assert.deepEqual(await css(cancel, "width"), await css(save, "width"));
		assert.equal(
			await cancel.evaluate((el) => el.scrollWidth <= el.clientWidth),
			true,
		);
		assert.equal(
			await save.evaluate((el) => el.scrollWidth <= el.clientWidth),
			true,
		);
		const title = root.getByRole("heading", { level: 1 });
		assert.match(
			(await title.textContent()) ?? "",
			/mit mehreren verbundenen Maschinen$/,
		);
		assert.equal(
			await title.evaluate(
				(el) =>
					el.scrollWidth > el.clientWidth &&
					getComputedStyle(el).textOverflow === "ellipsis",
			),
			true,
		);
	}
	const scroll = slot(root, "page-scroll");
	await scroll.evaluate((el) => {
		el.scrollTop = 0;
	});
	const fixed = (await footer.boundingBox())?.y;
	const head = (await slot(root, "head").boundingBox())?.y;
	assert(fixed !== undefined && head !== undefined);
	assert(
		(await scroll.evaluate((el) => {
			el.scrollTop = el.scrollHeight;
			return el.scrollTop;
		})) > 0,
	);
	assert.equal((await footer.boundingBox())?.y, fixed);
	assert.equal((await slot(root, "head").boundingBox())?.y, head);
	await cancel.click();
	assert.equal(
		await root.getByRole("status").textContent(),
		"Erstellung abgebrochen",
	);
	await save.click();
	assert.equal(await root.getByRole("status").textContent(), "Bot erstellt");
	assert.match(new URL(page.url()).hash, /^#\/page(?:\?|$)/);
}

async function verifyPageGeometry(page: Page) {
	for (const device of ["desktop", "tablet", "phone"]) {
		for (const [preset, cap, padding] of [
			["default", "704px", device === "phone" ? "4px" : "8px"],
			["wide-list", "944px", "24px"],
			["needs", "760px", "16px"],
			["index", "704px", "16px"],
			["loading", "704px", device === "phone" ? "4px" : "8px"],
		] as const) {
			const root = await example(page, "page", preset, device);
			await slot(root, "page-column").waitFor();
			assert.deepEqual(
				await css(slot(root, "page-column"), "max-width", "padding-top"),
				[cap, padding],
			);
			assert.deepEqual(await css(slot(root, "page-scroll"), "overflow-y"), [
				"auto",
			]);
			if (device === "desktop")
				assert.deepEqual(await css(slot(root, "page-column"), "width"), [cap]);
			if (preset === "default") await verifyFormPage(page, root, device);
			await verifyPagePreset(root, preset);
		}
	}
	const root = await example(page, "page", "wide-list");
	assert.equal(
		await root
			.getByRole("heading", { name: "Keine Maschinen verbunden" })
			.count(),
		1,
	);
	await root.getByRole("button", { name: "Laden", exact: true }).click();
	assert.equal(
		await root
			.getByRole("status", { name: "Maschinen werden geladen" })
			.count(),
		1,
	);
	await root.getByRole("button", { name: "Fehler anzeigen" }).click();
	await root
		.getByText("Die Maschinen konnten nicht geladen werden.", { exact: false })
		.waitFor();
}

async function changeDevice(page: Page, device: "tablet" | "phone") {
	await page.evaluate((value) => {
		const [route, current] = location.hash.split("?");
		const next = new URLSearchParams(current);
		next.set("device", value);
		location.hash = `${route}?${next}`;
	}, device);
	await canvas(page)
		.locator(`[data-device="${device === "phone" ? "mobile" : "tablet"}"]`)
		.first()
		.waitFor();
}

async function verifyFocus(page: Page) {
	let root = await example(page, "page", "default", "tablet");
	await page.addStyleTag({
		content: 'iframe[title="Preview"] { width:1280px !important; }',
	});
	const name = root.getByRole("textbox", { name: "Name", exact: true });
	await name.fill("Rerender test");
	const original = await name.elementHandle();
	assert(original);
	await visibleFocus(name);
	await changeDevice(page, "phone");
	assert.equal(
		await original.evaluate(
			(el) => el.isConnected && window.innerWidth === 1280,
		),
		true,
	);
	assert.equal(await name.inputValue(), "Rerender test");
	await visibleFocus(name);
	const tablet = page.getByRole("radio", { name: "Tablet", exact: true });
	await tablet.click();
	await visibleFocus(tablet);
	await name.click();
	await visibleFocus(name);
	root = await example(page, "item-list", "compact", "tablet");
	const box = root.getByRole("checkbox", { name: "reviewing-changes" });
	await box.click();
	await visibleFocus(box);
	await changeDevice(page, "phone");
	await visibleFocus(box);
	assert.equal(await box.getAttribute("aria-checked"), "false");
}

async function verifyRow(root: Locator, variant: string, device: string) {
	const row = slot(root, "item-row").first();
	const min =
		variant === "compact"
			? 44
			: variant === "link" && device !== "desktop"
				? 56
				: 52;
	assert.deepEqual(await css(row, "min-height"), [`${min}px`]);
	if (variant === "compact") {
		assert.deepEqual(await css(row, "padding-top", "padding-bottom"), [
			"6px",
			"6px",
		]);
		const first = root.getByRole("checkbox", { name: "reviewing-changes" });
		const second = root.getByRole("checkbox", { name: "linear" });
		await first.press("Space");
		assert.equal(await first.getAttribute("aria-checked"), "false");
		assert.equal(await second.getAttribute("aria-checked"), "true");
	} else if (variant === "link") {
		const link = root.getByRole("link", { name: "Profil" });
		await link.focus();
		await visibleFocus(link);
		await link.press("Enter");
		await root.getByText("Profil geöffnet").waitFor();
	} else {
		assert.equal(
			await row.evaluate(
				(el) => el.tagName === "DIV" && !el.hasAttribute("tabindex"),
			),
			true,
		);
		if (variant === "bordered") {
			assert(
				await root.getByText("Online · macOS", { exact: true }).isVisible(),
			);
			assert(
				await root
					.getByText("Offline seit 09:40 · macOS", { exact: true })
					.isVisible(),
			);
		} else {
			assert(await root.getByText("gh auth status").isVisible());
			assert(((await row.boundingBox())?.height ?? 0) > 52);
		}
		const action = row.getByRole("button");
		assert.deepEqual(await css(action, "height"), [
			device === "desktop" ? "28px" : "44px",
		]);
		await action.focus();
		await visibleFocus(action);
		await action.press("Enter");
		await root.getByRole("status").waitFor();
	}
	assert.equal(
		await root.locator("form").getAttribute("data-submissions"),
		"0",
	);
}

async function verifyList(page: Page) {
	const plain = await example(page, "item-list", "plain");
	const deploy = plain.getByRole("button", { name: "Deploy", exact: true });
	await deploy.press("Enter");
	assert.equal(await deploy.getAttribute("aria-pressed"), "true");
	assert.equal(
		await plain
			.getByRole("button", { name: "Builder", exact: true })
			.getAttribute("aria-pressed"),
		"false",
	);
	const blocked = deploy.getByText("blocked", { exact: true });
	assert(await blocked.isVisible());
	assert.equal(await blocked.getAttribute("data-state"), "blocked");
	assert.equal(
		await deploy.evaluate((row) => {
			const probe = document.createElement("span");
			probe.style.backgroundColor = "var(--accent)";
			document.body.append(probe);
			const same =
				getComputedStyle(row).backgroundColor ===
				getComputedStyle(probe).backgroundColor;
			probe.remove();
			return same;
		}),
		true,
	);
	assert.equal(
		await plain.locator("form").getAttribute("data-submissions"),
		"0",
	);

	for (const device of ["desktop", "tablet", "phone"]) {
		for (const variant of ["bordered", "wrap", "compact", "link"]) {
			const root = await example(page, "item-list", variant, device);
			await verifyRow(root, variant, device);
			assert.match(new URL(page.url()).hash, /^#\/item-list(?:\?|$)/);
		}
	}
}

async function mountModule(page: Page, source: string) {
	const dir = await mkdtemp(join(import.meta.dir, ".navigation-copy-"));
	const other = await page.context().newPage();
	try {
		const path = join(dir, "copy.tsx");
		await Bun.write(
			path,
			source +
				`
import { createRoot } from "react-dom/client";
const host = document.createElement("section");
host.id = "navigation-copy";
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
		await other.goto(
			new URL("?case=logo/sidebar/light/desktop#/all", url).href,
		);
		await other.locator("[data-case] svg").waitFor();
		await other.addScriptTag({ content: await build.outputs[0].text() });
		await other.locator("#navigation-copy > *").first().waitFor();
		return other;
	} catch (error) {
		await other.close();
		throw error;
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
}

async function verifyNativeLink(page: Page) {
	const other = await mountModule(
		page,
		`
import { ItemList } from "@pulk/ui";
function Example() {
	return <ItemList variant="link" rows={[{ key: "native", title: "Native destination", href: "#native-destination" }]} />;
}
`,
	);
	try {
		const link = other.getByRole("link", { name: "Native destination" });
		await link.focus();
		await visibleFocus(link);
		await link.press("Enter");
		assert.equal(new URL(other.url()).hash, "#native-destination");
	} finally {
		await other.close();
	}
}

async function verifyBareBreadcrumb(page: Page) {
	const other = await mountModule(
		page,
		`
import { AppShell } from "@pulk/ui";
function Example() {
	return (["desktop", "tablet", "mobile"] as const).map((device) => (
		<AppShell key={device} device={device} title="Detail" navigationLabel="Navigation"
			breadcrumbs={<a href="#parent">Up</a>}>
			<p>Body</p>
		</AppShell>
	));
}
`,
	);
	try {
		for (const device of ["desktop", "tablet", "mobile"]) {
			const shell = other.locator(`#navigation-copy [data-device="${device}"]`);
			const head = slot(shell, "head");
			const link = head.getByRole("link", { name: "Up" });
			assert.deepEqual(
				await css(head, "height", "column-gap", "padding-inline-start"),
				["56px", "10px", device === "mobile" ? "16px" : "24px"],
			);
			await touchTarget(link, device !== "desktop");
		}
	} finally {
		await other.close();
	}
}

async function editControls(page: Page, story: string, preset: string) {
	const control = story === "page" ? "sectionTitle" : "rowTitle";
	const edited = `Edited <${preset}> & "title"`;
	await page.getByRole("textbox", { name: control, exact: true }).fill(edited);
	if (story === "page" && (preset === "default" || preset === "loading"))
		await page
			.getByRole("textbox", { name: "note", exact: true })
			.fill("Edited footer note");
	if (preset === "plain") {
		await page.getByRole("combobox", { name: "selected" }).click();
		await page.getByRole("option", { name: "deploy", exact: true }).click();
	}
	if (preset === "compact")
		await page.getByRole("switch", { name: "checked", exact: true }).click();
	await page.reload();
	return edited;
}

async function verifyCopiedInteraction(
	copy: Locator,
	preset: string,
	edited: string,
) {
	if (preset === "default" || preset === "loading") {
		assert.equal(
			await slot(copy, "page-note").textContent(),
			"Edited footer note",
		);
		assert.equal(await slot(copy, "page-note").isVisible(), false);
		await copy
			.getByRole("button", { name: "Neuen Bot jetzt erstellen" })
			.click();
		assert.equal(await copy.getByText("Bot erstellt").count(), 1);
	}
	if (preset === "plain") {
		const row = copy.getByRole("button", { name: edited });
		assert.equal(await row.getAttribute("aria-pressed"), "true");
		await copy.getByRole("button", { name: "Builder" }).click();
		assert.equal(await row.getAttribute("aria-pressed"), "false");
	}
	if (preset === "compact") {
		const row = copy.getByRole("checkbox", { name: edited });
		assert.equal(await row.getAttribute("aria-checked"), "false");
		await row.press("Space");
		assert.equal(await row.getAttribute("aria-checked"), "true");
		assert.equal(
			await copy.locator("form").getAttribute("data-submissions"),
			"0",
		);
	}
	if (preset === "link") {
		await copy.getByRole("link", { name: edited }).press("Enter");
		await copy.getByText(`${edited} geöffnet`).waitFor();
	}
}

async function verifyCopies(page: Page) {
	for (const [story, presets] of [
		["page", ["default", "wide-list", "needs", "index", "loading"]],
		["item-list", ["plain", "bordered", "wrap", "compact", "link"]],
	] as const) {
		for (const preset of presets) {
			const root = await example(page, story, preset, "phone");
			const edited = await editControls(page, story, preset);
			const action = page.getByRole("button", { name: "Copy", exact: true });
			await action.click();
			await page.getByRole("button", { name: "Copied", exact: true }).waitFor();
			const source = await page.evaluate(() => navigator.clipboard.readText());
			assert(source.includes("@pulk/ui"));
			assert(source.includes("mobile"));
			const other = await mountModule(page, source);
			try {
				const copy = other.locator("#navigation-copy");
				assert.deepEqual(
					await copy
						.locator("[data-device]")
						.first()
						.getAttribute("data-device"),
					"mobile",
				);
				const selector = story === "page" ? "page-column" : "item-list";
				assert.equal(
					await slot(copy, selector).textContent(),
					await slot(root, selector).textContent(),
				);
				await verifyCopiedInteraction(copy, preset, edited);
			} finally {
				await other.close();
			}
		}
	}
}

const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const browser = await chromium.launch({
	...(executablePath && { executablePath }),
});
try {
	const context = await browser.newContext({
		viewport: { width: 1800, height: 980 },
		permissions: ["clipboard-read", "clipboard-write"],
	});
	const page = await context.newPage();
	page.setDefaultTimeout(5000);
	await verifyBareBreadcrumb(page);
	await verifyPageGeometry(page);
	await verifyFocus(page);
	await verifyList(page);
	await verifyNativeLink(page);
	await verifyCopies(page);
	console.log(
		"Page and ItemList geometry, focus, form and link semantics, and ten copied presets passed.",
	);
} finally {
	await browser.close();
}
