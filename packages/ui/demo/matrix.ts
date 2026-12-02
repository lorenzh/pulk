import type { Device } from "../src/device.ts";

export type { Device };

/** Every case of the catalog and of the reference page is shown in each theme on each device. */
export const themes = ["light", "dark"] as const;
export const devices = [
	"desktop",
	"tablet",
	"mobile",
] as const satisfies readonly Device[];

export type Theme = (typeof themes)[number];

/** The `data-case` id shared by the catalog and the reference page. */
export function caseId(
	component: string,
	variant: string,
	theme: Theme,
	device: Device,
): string {
	return `${component}/${variant}/${theme}/${device}`;
}

/**
 * Overlay cases (`<component>/<variant>`): their Radix content opens into a portal and may trap
 * focus or hide the rest of the page, so the catalog renders each of them alone, on the page
 * `?case=<id>`, and leaves them out of the full page. The reference page shows them with the rest.
 */
export const overlays: ReadonlySet<string> = new Set([
	"app-shell/open",
	"app-shell/panel",
	"auth-card/language-menu",
	"select/open",
	"menu/account",
	"menu/compact",
	"menu/default",
	"menu/language",
	"menu/account-theme",
	"menu/account-language",
	"menu/compact-foot",
	"dialog/default",
	"dialog/list",
	"composer/permission-menu",
	"composer/model-effort-menu",
	"composer/attach-menu",
	"composer/commands",
	"composer/commands-typed",
	"composer/mention",
	"command-menu/default",
	"command-menu/typed",
	"command-menu/empty",
	"keyboard-shortcuts/default",
]);

/** The `data-case` ids of every overlay case, in each theme on each device. */
export function overlayCaseIds(): string[] {
	return [...overlays].flatMap((key) => {
		const [component = "", variant = ""] = key.split("/");
		return themes.flatMap((theme) =>
			devices.map((device) => caseId(component, variant, theme, device)),
		);
	});
}
