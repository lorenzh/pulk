import { describe, expect, test } from "bun:test";
import { stories } from "./cases.ts";
import { deviceMarker, formatRoute, parseRoute } from "./route.ts";
import { meterStory } from "./story.fixture.tsx";
import { controlsFor, presetOf } from "./story.ts";

const all = [...stories, meterStory];
const parse = (hash: string) => parseRoute(hash, all);
const canonical = (hash: string) => formatRoute(parse(hash));
const args = (hash: string) => parse(hash).selection?.args;

describe("the links of the Spec", () => {
	test("an invalid size falls back alone", () => {
		const route = parse("#/button?size=riesig&theme=dark");
		expect(route.story?.slug).toBe("button");
		expect(route.selection?.preset).toBe("default");
		expect(route.selection?.args.size).toBe("default");
		expect(route.theme).toBe("dark");
		expect(route.device).toBe("desktop");
		expect(formatRoute(route)).toBe("#/button?theme=dark");
	});

	test("a retired preset falls back to default and keeps the size", () => {
		const hash = "#/button?preset=retired&size=sm&theme=dark";
		expect(parse(hash).selection?.preset).toBe("default");
		expect(args(hash)?.size).toBe("sm");
		expect(canonical(hash)).toBe("#/button?size=sm&theme=dark");
	});

	test("an icon Button with a blank label restores only that group", () => {
		const hash =
			"#/button?preset=default&icon=true&aria-label=%20&size=lg&variant=outline&theme=dark";
		expect(args(hash)).toMatchObject({
			icon: false,
			"aria-label": "",
			size: "lg",
			variant: "outline",
		});
		expect(parse(hash).theme).toBe("dark");
		expect(canonical(hash)).toBe("#/button?variant=outline&size=lg&theme=dark");
	});
});

describe("parsing", () => {
	test("component, preset, theme, device and overrides are independent", () => {
		const route = parse("#/button?preset=icon&size=lg&device=phone&theme=neon");
		expect(route.selection?.preset).toBe("icon");
		expect(route.selection?.args).toMatchObject({
			size: "lg",
			icon: true,
			"aria-label": "Details",
		});
		expect(route.theme).toBe("light");
		expect(route.device).toBe("phone");
		expect(deviceMarker(route.device)).toBe("mobile");
	});

	test("an unknown slug keeps the slug and the valid view settings", () => {
		const hash = "#/gone?size=sm&theme=dark&device=tablet";
		const route = parse(hash);
		expect(route.story).toBeUndefined();
		expect(route.selection).toBeUndefined();
		expect(route.slug).toBe("gone");
		expect(canonical(hash)).toBe("#/gone?theme=dark&device=tablet");
		expect(parse("#/all").story).toBeUndefined();
	});

	test("a missing, invalid or repeated preset falls back", () => {
		expect(parse("#/button").selection?.preset).toBe("default");
		expect(parse("#/button?preset=icon&preset=sm").selection?.preset).toBe(
			"default",
		);
		expect(parse("#/field").selection?.preset).toBe("input");
		expect(parse("#/meter?preset=nope").selection?.preset).toBe("wide");
		expect(canonical("#/meter?preset=nope")).toBe("#/meter");
	});

	test("a repeated scalar falls back alone", () => {
		expect(args("#/button?size=sm&size=lg&variant=ghost")).toMatchObject({
			size: "default",
			variant: "ghost",
		});
		expect(parse("#/button?theme=dark&theme=dark").theme).toBe("light");
		expect(parse("#/button?device=tablet&device=phone").device).toBe("desktop");
	});

	test("unknown and inapplicable keys are ignored", () => {
		const hash = "#/meter?preset=fixed&value=9&label=Row&colour=red";
		expect(args(hash)).toEqual({
			unit: "rem",
			value: 8,
			compact: true,
			label: "Row",
		});
		expect(canonical(hash)).toBe("#/meter?preset=fixed&label=Row");
	});

	test("invalid fields fall back separately", () => {
		expect(args("#/meter?unit=em&value=9&label=%20")).toEqual({
			unit: "px",
			value: 9,
			compact: false,
			label: "Width",
		});
	});

	test("only the literal booleans decode", () => {
		expect(args("#/meter?compact=true&value=9")?.compact).toBe(true);
		for (const raw of ["TRUE", "1", "yes", ""]) {
			expect(args(`#/meter?compact=${raw}&value=9`)).toMatchObject({
				compact: false,
				value: 9,
			});
		}
	});

	test("a number is a finite decimal within its bounds", () => {
		expect(args("#/meter?value=9.5")?.value).toBe(9.5);
		expect(args("#/meter?value=100")?.value).toBe(100);
		const invalid = [
			"",
			" 9",
			"9e0",
			"0x9",
			"Infinity",
			"NaN",
			"101",
			"-1",
			"9px",
		];
		for (const raw of invalid) {
			const hash = `#/meter?value=${encodeURIComponent(raw)}&label=Row`;
			expect(args(hash)).toMatchObject({ value: 4, label: "Row" });
		}
	});

	test("the fields of every failed constraint are restored until valid", () => {
		// The rem limit fails first; restoring the value then breaks the compact floor.
		expect(args("#/meter?unit=rem&value=50&compact=true&label=Row")).toEqual({
			unit: "px",
			value: 4,
			compact: false,
			label: "Row",
		});
		expect(args("#/meter?compact=true&value=9&unit=rem")).toMatchObject({
			unit: "rem",
			value: 9,
			compact: true,
		});
	});

	test("constraints that fail in the same pass are restored together", () => {
		// The compact floor and the label limit fail in one pass. Restoring the fields of one
		// alone would satisfy the other and keep its override.
		const hash =
			"#/meter?unit=rem&value=5&compact=true&label=A%20very%20long%20label";
		expect(args(hash)).toEqual({
			unit: "rem",
			value: 4,
			compact: false,
			label: "Width",
		});
		expect(canonical(hash)).toBe("#/meter?unit=rem");
	});

	test("malformed input does not throw", () => {
		expect(parse("").slug).toBe("");
		expect(parse("#/%E0%A4%A?theme=dark")).toMatchObject({
			slug: "%E0%A4%A",
			theme: "dark",
		});
		expect(args("#/button?%zz=1&size=%&variant=ghost")).toMatchObject({
			size: "default",
			variant: "ghost",
		});
	});
});

describe("formatting", () => {
	test("a valid link survives the round trip", () => {
		const hash = "#/button?preset=icon&size=sm&aria-label=Info&device=tablet";
		expect(canonical(hash)).toBe(hash);
		expect(parse(canonical(hash))).toEqual(parse(hash));
	});

	test("reordered keys give the same link in declaration order", () => {
		const ordered = "#/button?variant=outline&size=lg&theme=dark";
		expect(canonical("#/button?theme=dark&size=lg&variant=outline")).toBe(
			ordered,
		);
		expect(canonical(ordered)).toBe(ordered);
	});

	test("a small decimal is written without an exponent and decodes to itself", () => {
		const route = parse("#/meter");
		for (const value of [1e-7, 2.5e-9, 5e-324]) {
			const hash = formatRoute({
				...route,
				selection: {
					preset: "wide",
					args: { ...route.selection?.args, value },
				},
			});
			const written = new URLSearchParams(hash.split("?")[1]).get("value");
			expect(written).toMatch(/^0\.\d+$/);
			expect(args(hash)?.value).toBe(value);
			expect(canonical(hash)).toBe(hash);
		}
	});

	test("text is escaped and decodes to the same text", () => {
		const label = 'a&b=c #1 <x> "q" ü+%';
		const route = parse("#/meter");
		const edited = {
			...route,
			selection: { preset: "wide", args: { ...route.selection?.args, label } },
		};
		const hash = formatRoute(edited);
		expect(hash).not.toMatch(/[<>" ]/);
		expect(args(hash)?.label).toBe(label);
		expect(args(`${hash}&theme=dark`)?.label).toBe(label);
	});
});

test("device switches hide editors and preserve their edited values through reload", () => {
	for (const [slug, preset, key, value] of [
		["app-shell", "panel", "width", "520"],
		["page", "default", "note", "Changed"],
		["page", "loading", "note", "Changed"],
		["settings", "profile", "navigationLabel", "Changed"],
		["settings", "appearance", "navigationLabel", "Changed"],
		["settings", "security", "navigationLabel", "Changed"],
	] as const) {
		let route = parse(`#/${slug}?preset=${preset}&${key}=${value}`);
		for (const device of ["phone", "tablet", "phone", "desktop"] as const) {
			const hash = formatRoute({ ...route, device });
			route = parse(hash);
			if (!route.story) throw new Error(`Missing story for ${hash}`);
			const controls = controlsFor(
				presetOf(route.story, preset),
				deviceMarker(device),
			);
			expect(controls.includes(key)).toBe(device !== "phone");
			expect(new URLSearchParams(hash.split("?")[1]).get(key)).toBe(value);
			expect(String(route.selection?.args[key])).toBe(value);
			expect(formatRoute(route)).toBe(hash);
		}
	}
});
