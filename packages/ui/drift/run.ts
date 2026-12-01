import { join } from "node:path";
import { type Browser, chromium, type Page } from "playwright-core";
import { overlayCaseIds } from "../demo/matrix.ts";
import { writeReference } from "../demo/reference.ts";
import {
	compare,
	type Difference,
	formatDifference,
	type Sample,
} from "./compare.ts";

// The drift check: renders the catalog (React components, demo/index.html) and the reference page
// (markup with docs/design/bundle.css, demo/reference.html) in Chromium and compares the computed
// styles of every marked part (data-part) per case (data-case), of its `::before` and `::after`,
// and of the focused part. Then it proves its own failing direction: it injects one known
// deviation and requires exactly that difference.

const pkg = join(import.meta.dir, "..");

/** Read for every part. Lengths compare within 0.5 px, everything else as resolved strings. */
const properties = [
	"display",
	"width",
	"height",
	"padding-top",
	"padding-right",
	"padding-bottom",
	"padding-left",
	"border-top-width",
	"border-right-width",
	"border-bottom-width",
	"border-left-width",
	"border-top-style",
	"border-right-style",
	"border-bottom-style",
	"border-left-style",
	"border-top-color",
	"border-right-color",
	"border-bottom-color",
	"border-left-color",
	"border-top-left-radius",
	"border-top-right-radius",
	"border-bottom-right-radius",
	"border-bottom-left-radius",
	"font-family",
	"font-size",
	"font-weight",
	"line-height",
	"color",
	"background-color",
	"opacity",
	"box-shadow",
	"outline-style",
	"column-gap",
	"align-items",
	"justify-content",
	"white-space",
	"text-decoration-line",
	"cursor",
	"min-height",
	"margin-top",
	"margin-right",
	"margin-bottom",
	"margin-left",
	"transform",
	// Placement and look of positioned parts: the mark of an avatar sits at its bottom right,
	// the figure and its eyes are placed, turned and scaled, the offline avatar is filtered, and
	// the initial of an avatar is upper case.
	"position",
	"top",
	"right",
	"bottom",
	"left",
	"rotate",
	"scale",
	"translate",
	"transform-origin",
	"filter",
	"object-fit",
	"text-transform",
	// The motion of a part, as declared. The animations are frozen before the read (see
	// freezeAnimations), which does not change these declared values, so the read does not
	// depend on timing. The keyframe name is not read: the catalog's keyframes have names of this
	// package (`pulk-…`), the reference's those of bundle.css (`hx-…`).
	"animation-duration",
	"animation-timing-function",
	"animation-iteration-count",
	"animation-direction",
];

/**
 * Read for the `::before` and the `::after` of every part, as `<part>::before` and
 * `<part>::after`. A pseudo-element whose `content` is `none` is not drawn and gives no sample, so
 * one drawn on one side only is reported as a missing part. The value of `content` is not
 * compared: every pseudo-element of bundle.css that a component draws has `content: ""`, and a
 * catalog element that stands in for a pseudo-element (see `standInSelector`) has none.
 */
const pseudoProperties = [
	"display",
	"position",
	"top",
	"left",
	"width",
	"height",
	"transform",
	// The shape of a state mark and of the loader is their `::before` (colour, corners, ring of
	// `offline`, turn of `waiting` and `blocked`, size factor); the knob of a switch and the check
	// mark of a checkbox are an `::after` (colour, size, position, the two drawn sides of the
	// check mark). Border styles are not read: Tailwind's preflight gives every pseudo-element
	// `border: 0 solid`, bundle.css leaves it `none`, and a zero width draws nothing either way;
	// the widths and colours show every drawn side.
	"box-sizing",
	"background-color",
	"background-image",
	"border-top-left-radius",
	"border-top-width",
	"border-top-color",
	"border-right-color",
	"border-bottom-width",
	"border-bottom-color",
	"border-left-width",
	"border-left-color",
	"rotate",
	"scale",
	"translate",
	"animation-duration",
	"animation-timing-function",
	"animation-iteration-count",
	"animation-direction",
];

/** Read for the part that has keyboard focus (`:focus-visible` after Tab). */
const focusProperties = [
	"outline-style",
	"outline-width",
	"outline-color",
	"outline-offset",
	"box-shadow",
];

async function buildCss(): Promise<void> {
	const tailwind = join(pkg, "node_modules", ".bin", "tailwindcss");
	const build = Bun.spawn(
		[tailwind, "-i", "src/styles.css", "-o", "demo/styles.out.css"],
		{ cwd: pkg, stdout: "ignore", stderr: "pipe" },
	);
	if ((await build.exited) !== 0) {
		throw new Error(
			`tailwindcss failed: ${await new Response(build.stderr).text()}`,
		);
	}
}

// Serves both pages through Bun's HTML bundler. The reference page goes through it as well, so
// that both sides get the same CSS transforms (Bun widens `system-ui` into a list of fallback
// fonts, for example), and a difference comes from the rules, not from the bundler.
async function serve(): Promise<ReturnType<typeof Bun.serve>> {
	await writeReference();
	const { default: catalog } = await import("../demo/index.html");
	const { default: reference } = await import("../demo/reference.html");
	return Bun.serve({
		port: 0,
		development: { hmr: false, console: false },
		routes: { "/": catalog, "/reference": reference },
	});
}

async function launch(): Promise<Browser> {
	const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
	try {
		return await chromium.launch({
			headless: true,
			...(executablePath ? { executablePath } : {}),
		});
	} catch (error) {
		throw new Error(
			`could not launch Chromium; set PLAYWRIGHT_CHROMIUM_EXECUTABLE to a Chromium for playwright-core 1.63.0: ${(error as Error).message}`,
		);
	}
}

type Input = {
	selector: string;
	properties: string[];
	suffix: string;
	pseudo?: string;
};

// Runs in the page: computed styles of every element that matches the selector, or of its
// pseudo-element, which gives no sample when it is not drawn (`content: none`).
function readStyles(input: Input): Sample[] {
	return [...document.querySelectorAll<HTMLElement>(input.selector)].flatMap(
		(el) => {
			const style = getComputedStyle(el, input.pseudo);
			// Applies to real pseudo-elements only (`input.pseudo` is set). A stand-in element
			// (a catalog element named `x::after` or `x::before`) is read without a pseudo
			// selector, since it is an ordinary element, so this skip never applies to it.
			if (input.pseudo && style.getPropertyValue("content") === "none") {
				return [];
			}
			return [
				{
					case:
						el.closest<HTMLElement>("[data-case]")?.dataset.case ?? "(no case)",
					part: `${el.dataset.part ?? "(no part)"}${input.suffix}`,
					styles: Object.fromEntries(
						input.properties.map((p) => [p, style.getPropertyValue(p)]),
					),
				},
			];
		},
	);
}

const partSelector = "[data-case] [data-part]";

/**
 * A catalog element whose part name ends in `::before` or `::after`, such as `switch::after`,
 * stands in for that pseudo-element of the reference: bundle.css draws the knob of a switch as
 * `.hx-switch::after`, Radix Switch as a child element (`Switch.Thumb`). It is read with the
 * properties of a pseudo-element and compared with `<part>::after` of the reference.
 */
const standInSelector =
	'[data-case] [data-part$="::before"], [data-case] [data-part$="::after"]';

// The elements that are read for their own styles and for their real pseudo-elements. Stand-in
// elements are left out: they are read through `standInSelector` as a pseudo-element, and as
// parts of their own they would be a sample that the reference has no counterpart for.
const ownSelector = `[data-case] [data-part]:not([data-part$="::before"]):not([data-part$="::after"])`;

async function readParts(page: Page): Promise<Sample[]> {
	const own = await page.evaluate(readStyles, {
		selector: ownSelector,
		properties,
		suffix: "",
	});
	const pseudo = [];
	for (const name of ["::before", "::after"]) {
		pseudo.push(
			...(await page.evaluate(readStyles, {
				selector: ownSelector,
				properties: pseudoProperties,
				suffix: name,
				pseudo: name,
			})),
		);
	}
	const standIns = await page.evaluate(readStyles, {
		selector: standInSelector,
		properties: pseudoProperties,
		suffix: "",
	});
	return [...own, ...pseudo, ...standIns];
}

// Presses Tab until focus leaves the cases or comes back, and reads the focused part each time.
async function readFocus(page: Page): Promise<Sample[]> {
	const samples: Sample[] = [];
	const seen = new Set<string>();
	const limit = await page.evaluate(
		(s) => document.querySelectorAll(s).length + 1,
		partSelector,
	);
	for (let i = 0; i < limit; i++) {
		await page.keyboard.press("Tab");
		const [focused] = await page.evaluate(readStyles, {
			selector: `${partSelector}:focus-visible`,
			properties: focusProperties,
			suffix: ":focus",
		});
		if (!focused) break;
		const key = `${focused.case} ${focused.part}`;
		if (seen.has(key)) break;
		seen.add(key);
		samples.push(focused);
	}
	return samples;
}

// The rows of an open menu are no tab stops (Radix gives them `tabindex="-1"`, the reference
// copies that), so the focus sweep never reaches them. In every menu case one row is focused
// from the keyboard on both pages and its focus ring read: the first row, which ArrowDown
// focuses in the open Radix menu. The static reference menu has no key handling; there the row
// is focused by script after the keyboard sweep, which Chromium shows as `:focus-visible` as
// well. A row that does not show `:focus-visible` is an error, so the read cannot pass empty.
//
// A case with an open submenu (`account-language`) has two menus; the row is read in the root
// menu. Radix renders the submenu (`data-slot="submenu"`) into the case wrapper before the menu,
// the reference shows it after the menu (`data-part="submenu"`); both are left out here. The
// listbox cases (`hx-menu--list`, `hx-menu--mention`) are inline, no overlays, and are not read
// here; the field and the foot are no rows, and every menu case keeps a row before them.
const rootMenu =
	"[role=menu]:not([data-slot=submenu]):not([data-part=submenu])";
const menuRow = `${rootMenu} [role^="menuitem"]`;

const isMenuCase = (id: string) => id.startsWith("menu/");

async function readFocused(
	page: Page,
	id: string,
	errors: string[],
): Promise<Sample[]> {
	// Called for the catalog and for the reference, so the error below can come from either page.
	// Only one element has focus; the filter keeps it only when it lies in the case `id`, so
	// focus that sits in another case counts as no focused row for this menu.
	const samples = (
		await page.evaluate(readStyles, {
			selector: `${partSelector}:focus-visible`,
			properties: focusProperties,
			suffix: ":focus",
		})
	).filter((s) => s.case === id);
	if (samples.length === 0) {
		errors.push(`${id}: no marked menu row has keyboard focus`);
	}
	return samples;
}

// Catalog: the open menu of an overlay page takes the focus and ArrowDown moves it to the first row.
async function focusCatalogMenuRow(
	page: Page,
	id: string,
	errors: string[],
): Promise<Sample[]> {
	// An open menu already holds the focus on the catalog page. Focusing it again is a guard that
	// makes ArrowDown start from the menu even if that changes; ArrowDown then moves to the first row.
	await page.focus(`[data-case="${id}"] ${rootMenu}`);
	await page.keyboard.press("ArrowDown");
	return readFocused(page, id, errors);
}

// Reference: the first row of each menu case is focused in turn, after the focus sweep.
async function focusReferenceMenuRows(
	page: Page,
	ids: string[],
	errors: string[],
): Promise<Sample[]> {
	const samples: Sample[] = [];
	for (const id of ids) {
		await page.focus(`[data-case="${id}"] ${menuRow}`);
		samples.push(...(await readFocused(page, id, errors)));
	}
	return samples;
}

// Runs in an overlay page. A modal overlay moves the focus into itself on open (the close
// button of a dialog), and Chromium shows that focus as `:focus-visible` on a page without a
// pointer event. The static reference shows no focus, and the focus ring is compared on the full
// pages, so a marked part that draws its focus ring is blurred before the resting look is read.
// A focused part without an outline (the highlighted row of an open list) keeps its focus.
function blurFocusRing(): void {
	const el = document.activeElement;
	if (
		el instanceof HTMLElement &&
		el.matches("[data-part]:focus-visible") &&
		getComputedStyle(el).outlineStyle !== "none"
	) {
		el.blur();
	}
}

// Runs in a page. The state marks and the loader move without end (bundle.css `hx-mark-phase`,
// `hx-loader`), so their computed styles depend on the moment they are read. Every endless
// animation is paused at its start and every finite one (a transition, an enter animation) is
// finished, so that both pages are read in the same, static frame, independent of timing.
function freezeAnimations(): void {
	for (const animation of document.getAnimations()) {
		const timing = animation.effect?.getComputedTiming();
		if (timing?.iterations === Number.POSITIVE_INFINITY) {
			animation.pause();
			animation.currentTime = 0;
		} else {
			animation.finish();
		}
	}
}

// Reads the parts of a full page once more with `prefers-reduced-motion: reduce`, where the marks
// and the loader stand still in other shapes (bundle.css). The page restyles without a reload;
// afterwards it returns to the normal setting and is frozen again for the reads that follow.
async function readReducedMotion(page: Page): Promise<Sample[]> {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.evaluate(freezeAnimations);
	const samples = (await readParts(page)).map((s) => ({
		...s,
		part: `${s.part} (reduced motion)`,
	}));
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await page.evaluate(freezeAnimations);
	return samples;
}

type Loaded = { page: Page; errors: string[] };

async function open(browser: Browser, url: string): Promise<Loaded> {
	const page = await browser.newPage({
		viewport: { width: 1280, height: 800 },
	});
	const errors: string[] = [];
	page.on("console", (message) => {
		if (message.type() === "error")
			errors.push(`${url}: console error: ${message.text()}`);
	});
	page.on("pageerror", (error) =>
		errors.push(`${url}: page error: ${error.message}`),
	);
	// A failed load (a build error of the catalog answers with status 500) is reported, and the
	// comparison still runs, so that every case of the other page is named as missing.
	await page
		.goto(url, { waitUntil: "load" })
		.catch((error: Error) =>
			errors.push(`${url}: load failed: ${error.message.split("\n")[0]}`),
		);
	await page
		.waitForFunction(
			(s) => document.querySelectorAll(s).length > 0,
			partSelector,
			{
				timeout: 5_000,
			},
		)
		.catch(() => errors.push(`${url}: no part rendered within 5 s`));
	await page.evaluate(() => document.fonts.ready.then(() => undefined));
	await page.evaluate(freezeAnimations);
	return { page, errors };
}

// Self-test: one known deviation in one catalog element must produce exactly that difference.
async function selfTest(
	catalog: Page,
	expected: Sample[],
): Promise<string | undefined> {
	const injected = await catalog.evaluate((s) => {
		const el = document.querySelector<HTMLElement>(s);
		if (!el) return undefined;
		// The radius changes no other value read here, unlike a padding, which widens the part.
		const before = Number.parseFloat(getComputedStyle(el).borderTopLeftRadius);
		el.style.borderTopLeftRadius = `${before + 3}px`;
		return {
			case: el.closest<HTMLElement>("[data-case]")?.dataset.case ?? "",
			part: el.dataset.part ?? "",
		};
	}, partSelector);
	if (!injected) return "self-test: no part to change";
	const found = compare(expected, await readParts(catalog));
	const [only] = found;
	const exact =
		found.length === 1 &&
		only?.case === injected.case &&
		only.part === injected.part &&
		only.property === "border-top-left-radius";
	if (exact) return undefined;
	return [
		`self-test: expected exactly ${injected.case} · ${injected.part} · border-top-left-radius, got:`,
		...found.map(formatDifference),
	].join("\n");
}

function report(differences: Difference[], errors: string[]): void {
	for (const d of differences) console.error(formatDifference(d));
	for (const e of errors) console.error(e);
}

async function main(): Promise<number> {
	await buildCss();
	const server = await serve();
	const browser = await launch();
	try {
		const reference = await open(
			browser,
			new URL("/reference", server.url).href,
		);
		const catalog = await open(browser, new URL("/#/all", server.url).href);
		const expected = await readParts(reference.page);
		const actual = await readParts(catalog.page);
		// Overlay cases are left out of the full catalog page; each is read from its own page.
		const overlayIds = overlayCaseIds();
		const overlayErrors: string[] = [];
		const actualMenuFocus: Sample[] = [];
		for (const id of overlayIds) {
			const url = new URL(`/?case=${encodeURIComponent(id)}#/all`, server.url)
				.href;
			const overlay = await open(browser, url);
			await overlay.page.evaluate(blurFocusRing);
			actual.push(...(await readParts(overlay.page)));
			if (isMenuCase(id)) {
				actualMenuFocus.push(
					...(await focusCatalogMenuRow(overlay.page, id, overlay.errors)),
				);
			}
			overlayErrors.push(...overlay.errors);
			await overlay.page.close();
		}
		const isOverlay = (s: Sample) => overlayIds.includes(s.case);
		// Reduced motion is compared on the full pages, before the focus sweep moves the focus.
		const expectedReduced = (await readReducedMotion(reference.page)).filter(
			(s) => !isOverlay(s),
		);
		const actualReduced = await readReducedMotion(catalog.page);
		// The focus ring is compared on the full pages; an open overlay holds the focus itself.
		const expectedFocus = (await readFocus(reference.page)).filter(
			(s) => !isOverlay(s),
		);
		const actualFocus = await readFocus(catalog.page);
		const expectedMenuFocus = await focusReferenceMenuRows(
			reference.page,
			overlayIds.filter(isMenuCase),
			reference.errors,
		);
		const differences = compare(
			[...expected, ...expectedReduced, ...expectedFocus, ...expectedMenuFocus],
			[...actual, ...actualReduced, ...actualFocus, ...actualMenuFocus],
		);
		const errors = [...reference.errors, ...catalog.errors, ...overlayErrors];
		const cases = new Set(expected.map((s) => s.case)).size;
		console.log(
			`drift: ${cases} cases, ${expected.length} parts, ${expectedReduced.length} parts with reduced motion, ${expectedFocus.length} focused parts, ${expectedMenuFocus.length} focused menu rows; ${differences.length} differences, ${errors.length} errors`,
		);
		if (differences.length > 0 || errors.length > 0) {
			report(differences, errors);
			return 1;
		}
		const failure = await selfTest(
			catalog.page,
			expected.filter((s) => !isOverlay(s)),
		);
		if (failure) {
			console.error(failure);
			return 1;
		}
		console.log("drift: self-test named the injected deviation");
		return 0;
	} finally {
		await browser.close();
		server.stop(true);
	}
}

process.exit(await main());
