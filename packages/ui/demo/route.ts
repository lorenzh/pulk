import { type Device, type Theme, themes } from "./matrix.ts";
import {
	formatArg,
	presetOf,
	resolve,
	routeControlsFor,
	type Selection,
	type Story,
} from "./story.ts";

/** The devices of a link; the phone is the `mobile` of the `data-device` marker. */
export const publicDevices = ["desktop", "tablet", "phone"] as const;
export type PublicDevice = (typeof publicDevices)[number];

export function deviceMarker(device: PublicDevice): Device {
	return device === "phone" ? "mobile" : device;
}

/**
 * What a hash selects. `story` and `selection` are missing for a slug no story has; the slug
 * and the view settings stay, so that the sidebar can show the missing component.
 */
export type Route = {
	slug: string;
	story: Story | undefined;
	selection: Selection | undefined;
	theme: Theme;
	device: PublicDevice;
};

function decodeSlug(raw: string): string {
	try {
		return decodeURIComponent(raw);
	} catch {
		return raw;
	}
}

/**
 * Decodes `#/<slug>?<query>`. Component, preset, theme, device and every override are read
 * independently: a key that is missing, repeated or invalid falls back alone, unknown keys are
 * ignored, and the overrides are resolved against the preset (`resolve` of story.ts).
 */
export function parseRoute(hash: string, stories: readonly Story[]): Route {
	const body = hash.replace(/^#\/?/, "");
	const cut = body.indexOf("?");
	const slug = decodeSlug(cut < 0 ? body : body.slice(0, cut));
	const query = new URLSearchParams(cut < 0 ? "" : body.slice(cut + 1));
	const single = (key: string) => {
		const values = query.getAll(key);
		return values.length === 1 ? values[0] : undefined;
	};
	const theme = themes.find((name) => name === single("theme")) ?? "light";
	const device =
		publicDevices.find((name) => name === single("device")) ?? "desktop";
	const story = stories.find((candidate) => candidate.slug === slug);
	const selection =
		story &&
		resolve(
			story,
			single("preset"),
			Object.fromEntries(
				Object.keys(story.controls).map((key): [string, string | undefined] => [
					key,
					single(key),
				]),
			),
			deviceMarker(device),
		);
	return { slug, story, selection, theme, device };
}

/**
 * The canonical hash of a route: the preset unless it is the fallback, the overrides that
 * differ from the preset in declaration order, then theme and device unless they are the
 * defaults.
 */
export function formatRoute(route: Route): string {
	const query = new URLSearchParams();
	if (route.story && route.selection) {
		const preset = presetOf(route.story, route.selection.preset);
		if (preset.name !== route.story.fallback.name) {
			query.set("preset", preset.name);
		}
		for (const key of routeControlsFor(preset, deviceMarker(route.device))) {
			const value = route.selection.args[key];
			if (value !== undefined && value !== preset.args[key]) {
				query.set(key, formatArg(value));
			}
		}
	}
	if (route.theme !== "light") query.set("theme", route.theme);
	if (route.device !== "desktop") query.set("device", route.device);
	const text = query.toString();
	return `#/${encodeURIComponent(route.slug)}${text ? `?${text}` : ""}`;
}
