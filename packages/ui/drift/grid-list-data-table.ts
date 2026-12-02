import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Locator, type Page } from "playwright-core";

const url = new URL(process.argv[2] ?? "http://localhost:3000/");
const preview = (page: Page) =>
	page.frameLocator('iframe[title="Preview"]').locator("[data-canvas]");
const slot = (scope: Locator, name: string) =>
	scope.locator(`[data-slot="${name}"]`);
const row = (scope: Locator, name: string) =>
	scope.getByRole("button", { name, exact: true });

async function operable(el: Locator, focus = false) {
	assert(await el.isVisible());
	assert(
		await el.evaluate((el, focused) => {
			const doc = el.ownerDocument;
			const r = el.getBoundingClientRect();
			return (
				r.width > 0 &&
				r.height > 0 &&
				el.contains(
					doc.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
				) &&
				!el.closest("[inert],[aria-hidden=true]") &&
				!el.matches(":disabled") &&
				(!focused || (doc.hasFocus() && doc.activeElement === el))
			);
		}, focus),
		"expected an unobscured, operable target",
	);
}

async function mount(page: Page, source: string) {
	const dir = await mkdtemp(join(import.meta.dir, ".data-copy-"));
	const other = await page.context().newPage();
	try {
		const file = join(dir, "entry.tsx");
		await Bun.write(
			file,
			source +
				`
import {createRoot} from "react-dom/client";
const host=document.createElement("main");
document.body.replaceChildren(host);
createRoot(host).render(<Example/>);`,
		);
		const build = await Bun.build({
			entrypoints: [file],
			target: "browser",
			format: "iife",
		});
		assert(build.success && build.outputs[0], "copied module must compile");
		// Give the copied module its own document so its native links can navigate.
		const address = new URL("data-example.html", url).href;
		await other.route(address, (route) =>
			route.fulfill({
				contentType: "text/html",
				body: '<!doctype html><html lang="en"><title>Copied example</title><body></body></html>',
			}),
		);
		await other.goto(address);
		await other.addStyleTag({
			path: join(import.meta.dir, "../demo/styles.out.css"),
		});
		await other.addScriptTag({ content: await build.outputs[0].text() });
		return other;
	} catch (e) {
		await other.close();
		throw e;
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
}

async function responsiveAndForms(page: Page) {
	const other = await mount(
		page,
		`
import {GridList,Settings,DataTable} from "@pulk/ui";
import {useState} from "react";
function Example(){
	const [device,setDevice]=useState("desktop");
	const [requests,setRequests]=useState(0);
	const [submits,setSubmits]=useState(0);
	const [actions,setActions]=useState(0);
	const [column,setColumn]=useState("bots");
	const [name,setName]=useState("Studio");
	const [chosen,setChosen]=useState("run");
	const activate=()=>setRequests(n=>n+1);
	return <form style={{minHeight:"220vh"}} onSubmit={e=>{e.preventDefault();setSubmits(n=>n+1)}}>
		<button type="button" onClick={()=>setDevice("tablet")}>Tablet</button>
		<button type="button" onClick={()=>setDevice("mobile")}>Mobile</button>
		<button type="button" onClick={()=>setColumn("missing")}>Stale column</button>
		<button type="button" onClick={()=>setColumn(undefined)}>No column</button>
		<button type="button" onClick={()=>setName("Rechnername".repeat(150))}>Wrap name</button>
		<Settings device={device} shell={{title:"Settings",navigationLabel:"Main",className:"h-[390px]"}} navigationLabel="Settings sections" view={{kind:"detail",key:"machines"}}
			sections={[{key:"machines",title:"Machines",href:"#machines"}]} backLabel="Back" onBack={()=>{}}
			content={[{key:"machines",mode:"point-action",sections:[{key:"list",title:"Computers",children:
				<GridList device={device} nameLabel="Machine" columns={[{key:"harnesses",label:"Harnesses"},{key:"bots",label:"Bots"},{key:"version",label:"Installed version",width:"72px"}]} tabletColumn={column} onActivate={activate}
					rows={[{key:"studio",name,subline:"Online",phoneSummary:"Online · 2 bots",cells:{harnesses:{text:"Codex"},bots:{text:"Builder, Reviewer"},version:{text:"0.4.2"}}}]}/>}]}]}/>
		<DataTable columns={[{key:"name",label:"Run"}]} selectedKey={chosen} onActivate={key=>{setChosen(key);activate()}}
			rows={[{key:"run",interactive:true,cells:{name:"Build"}},{key:"extra",cells:{name:<><button type="button" onClick={()=>setActions(n=>n+1)}>Details</button> <a href="#run-log">Run log</a></>}}]}/>
		<output>{requests} requests, {submits} submits, {actions} actions</output>
	</form>;
}`,
	);
	try {
		const scope = other.locator("main");
		const machine = row(scope, "Studio");
		const header = slot(scope, "grid-header");
		await machine.waitFor();
		assert.equal(await other.evaluate(() => innerWidth), 1280);
		assert.deepEqual(await header.locator("span").allTextContents(), [
			"Machine",
			"Harnesses",
			"Bots",
			"Installed version",
		]);
		assert.equal((await header.boundingBox())?.height, 36);
		assert(
			await header
				.getByText("Installed version", { exact: true })
				.evaluate(
					(el) =>
						el.scrollWidth > el.clientWidth &&
						getComputedStyle(el).textOverflow === "ellipsis",
				),
		);
		assert.equal((await machine.boundingBox())?.height, 64);
		assert.equal(
			await scope.getByRole("listitem").getByRole("button").count(),
			1,
		);
		await machine.focus();
		await operable(machine, true);
		const softClick = (name: string) =>
			row(scope, name).evaluate((button) =>
				(button as HTMLButtonElement).click(),
			);
		for (const [choice, device, nav] of [
			["Tablet", "tablet", "rail"],
			["Mobile", "mobile", "closed"],
		] as const) {
			await softClick(choice);
			await scope
				.locator(
					`[data-slot=settings][data-device="${device}"][data-nav="${nav}"] [data-slot=grid-list][data-device="${device}"]`,
				)
				.waitFor();
			await operable(machine, true);
			assert.equal((await machine.boundingBox())?.height, 68);
			assert.equal(await header.count(), 0);
			const summary = slot(scope, "grid-subline");
			assert.equal(
				await summary.textContent(),
				device === "tablet" ? "Online" : "Online · 2 bots",
			);
			if (device === "tablet") {
				assert.equal(await machine.locator("[data-column]").count(), 1);
				assert.equal(
					await machine.locator("[data-column=bots]").textContent(),
					"Builder, Reviewer",
				);
				for (const label of ["Stale column", "No column"]) {
					await softClick(label);
					assert.equal(await machine.locator("[data-column]").count(), 0);
					await operable(machine, true);
				}
			}
		}
		await machine.press("Enter");
		await scope.getByText("1 requests, 0 submits, 0 actions").waitFor();
		await softClick("Wrap name");
		assert(((await slot(scope, "grid-row").boundingBox())?.height ?? 0) > 68);
		const run = scope.getByRole("row", { name: "Build" });
		await run.scrollIntoViewIfNeeded();
		await run.focus();
		await operable(run, true);
		const before = await other.evaluate(() => scrollY);
		for (let i = 0; i < 2; i++) {
			await run.click();
			await run.press("Enter");
			await run.press("Space");
		}
		await scope.getByText("7 requests, 0 submits, 0 actions").waitFor();
		assert.equal(await other.evaluate(() => scrollY), before);
		const fixed = scope.getByRole("row", { name: /Details/ });
		assert.equal(await fixed.getAttribute("tabindex"), null);
		await row(scope, "Details").click();
		await scope.getByText("7 requests, 0 submits, 1 actions").waitFor();
		const link = fixed.getByRole("link", { name: "Run log" });
		await link.focus();
		await operable(link, true);
		await link.press("Enter");
		assert.equal(new URL(other.url()).hash, "#run-log");
		await scope.getByText("7 requests, 0 submits, 1 actions").waitFor();
	} finally {
		await other.close();
	}
}

async function exercisePreset(scope: Locator, preset: string, edited: string) {
	if (preset === "machines") {
		const target = row(scope, edited);
		await operable(target);
		await slot(scope, "grid-subline")
			.filter({ hasText: "Online · drei Bots" })
			.first()
			.waitFor();
		await target.press("Enter");
		await scope.getByText(`Opened ${edited}`, { exact: true }).waitFor();
	} else if (preset === "loading") {
		const status = scope.getByRole("status", {
			name: edited,
			exact: true,
		});
		await status.waitFor();
		assert.equal(await slot(status, "grid-skeleton").count(), 3);
		assert.equal(await status.getByRole("button").count(), 0);
	} else {
		const head = scope.getByRole("columnheader", {
			name: edited,
			exact: true,
		});
		assert.equal((await head.boundingBox())?.height, 32);
		if (preset === "empty")
			assert.equal(await scope.getByRole("cell").count(), 0);
		else {
			const number = scope.getByRole("cell", { name: "3", exact: true });
			assert.equal((await number.boundingBox())?.height, 40);
			assert(
				await number.evaluate((el) => {
					const style = getComputedStyle(el);
					return style.textAlign === "right" && /mono/i.test(style.fontFamily);
				}),
			);
			if (preset === "interactive") {
				const first = scope.getByRole("row", { name: /falke-vm/ });
				assert.equal(
					await scope.getByRole("row", { selected: true }).textContent(),
					await scope.getByRole("row", { name: /uhu-nas/ }).textContent(),
				);
				await operable(first);
				await first.press("Space");
				assert.equal(await first.getAttribute("aria-selected"), "true");
			} else assert.equal(await scope.locator("tbody tr[tabindex]").count(), 0);
		}
	}
}

async function catalogs(page: Page) {
	const cases = [
		["grid-list", "machines", "phone"],
		["grid-list", "loading", "tablet"],
		["data-table", "static", "desktop"],
		["data-table", "interactive", "desktop"],
		["data-table", "empty", "phone"],
	] as const;
	for (const [slug, preset, device] of cases) {
		await page.goto(
			new URL(`#/${slug}?preset=${preset}&device=${device}`, url).href,
		);
		const live = preview(page);
		const edited = 'Edited <machine> & "run"';
		const control = (name: string) =>
			page.getByRole("textbox", { name, exact: true });
		if (preset === "machines") {
			await control("entryName").fill(edited);
			await control("phoneSummary").fill("Online · drei Bots");
		} else if (preset === "loading") await control("loadingLabel").fill(edited);
		else await control("headerLabel").fill(edited);
		if (preset === "interactive") {
			await page.getByRole("combobox", { name: "selectedKey" }).click();
			await page.getByRole("option", { name: "uhu", exact: true }).click();
		}
		await page.reload();
		await page.getByRole("button", { name: "Copy", exact: true }).click();
		await page.getByRole("button", { name: "Copied", exact: true }).waitFor();
		const code = await page.evaluate(() => navigator.clipboard.readText());
		const copy = await mount(page, code);
		try {
			for (const [active, scope] of [
				[copy, copy.locator("main")],
				[page, live],
			] as const) {
				await active.bringToFront();
				const marker = device === "phone" ? "mobile" : device;
				await scope.locator(`[data-device="${marker}"]`).first().waitFor();
				await exercisePreset(scope, preset, edited);
			}
			assert.equal(new URL(page.url()).hash.split("?")[0], `#/${slug}`);
		} finally {
			await copy.close();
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
	context.setDefaultTimeout(5000);
	const page = await context.newPage();
	await responsiveAndForms(page);
	await page.goto(new URL("#/grid-list?device=tablet", url).href);
	const studio = row(preview(page), "studio-mac");
	const stack = studio.getByRole("img", { name: "Builder, Reviewer, Inbox" });
	await stack.waitFor();
	assert.equal(await stack.locator(":scope > span").count(), 3);
	await operable(studio);
	await catalogs(page);
	console.log(
		"GridList responsive focus, geometry and forms, DataTable keyboard activation and five edited copied presets passed.",
	);
} finally {
	await browser.close();
}
