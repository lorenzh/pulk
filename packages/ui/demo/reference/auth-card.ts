import type { Device, Theme } from "../matrix.ts";
import type { ReferenceMarkup } from "../reference.ts";
import { icon } from "./icon.ts";
import { logoReference } from "./logo.ts";

const unmarked = (html: string) => html.replaceAll(/ data-part="[^"]+"/g, "");
const globe = unmarked(icon("globe", 12));
const moon = unmarked(icon("moon", 14));
const sun = unmarked(icon("sun", 14));
const passkey = unmarked(icon("key", 16));

function brand(device: Device, theme: Theme) {
	const figure = logoReference.auth;
	if (typeof figure !== "function")
		throw new Error("Missing auth logo reference");
	const decorative = unmarked(figure(device, theme)).replace(
		'role="img" aria-label="pulk"',
		'aria-hidden="true"',
	);
	return `<div class="hx-auth-brand" data-part="brand">${decorative}<span data-part="wordmark">pulk</span></div>`;
}

function tools(open: boolean, theme: Theme) {
	const menu = `<div style="position: absolute; top: calc(100% + 4px); right: 0">
		<div class="hx-popover hx-menu" role="menu" aria-label="Language: English" data-part="menu">
			<div class="hx-menu-group" role="group" aria-label="Language">
				<div class="hx-menu-item" role="menuitemradio" tabindex="-1" aria-checked="true" lang="en" data-part="language-row">English<span class="hx-menu-check" aria-hidden="true">✓</span></div>
				<div class="hx-menu-item" role="menuitemradio" tabindex="-1" aria-checked="false" lang="de">Deutsch</div>
			</div>
		</div>
	</div>`;
	return `<div class="hx-auth-tools" data-part="tools">
		<div style="position: relative; display: flex">
			<button type="button" class="hx-btn hx-btn--ghost hx-btn--sm" aria-haspopup="menu" aria-expanded="${open}" aria-label="Language: English">${globe}English</button>
			${open ? menu : ""}
		</div>
		<button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-btn--icon" aria-label="Switch to ${theme === "dark" ? "light" : "dark"} theme">${theme === "dark" ? sun : moon}</button>
	</div>`;
}

function signIn(preset: string): ReferenceMarkup {
	const invalid = preset === "error";
	const busy = preset === "busy";
	const open = preset === "language-menu";
	return (device, theme) => {
		const id = `auth-${preset}-${device}-${theme}`;
		return `<div class="hx-root hx-auth" data-device="${device}" data-part="auth">
			${tools(open, theme)}
			${brand(device, theme)}
			<section class="hx-auth-card" data-part="frame" aria-labelledby="${id}-heading">
				<div><h1 id="${id}-heading">Sign in</h1><p class="hx-hint">With a passkey or with email and password.</p></div>
				<form novalidate style="display: flex; flex-direction: column; gap: inherit">
					<button type="button" class="hx-btn hx-btn--outline">${passkey}Sign in with a passkey</button>
					<div class="hx-or">or</div>
					<label class="hx-field">
						<span class="hx-label" id="${id}-email-label">Email</span>
						<input type="email" name="email" required autocomplete="username" aria-labelledby="${id}-email-label" class="hx-input" data-part="field" value="${invalid ? "demo" : "sam@example.com"}"${busy ? " disabled" : ""}${invalid ? ` aria-invalid="true" aria-describedby="${id}-email-error"` : ""}>
						${invalid ? `<span id="${id}-email-error" class="hx-hint hx-hint--error" role="alert">Enter an email address.</span>` : ""}
					</label>
					<label class="hx-field">
						<span class="hx-label" id="${id}-password-label">Password</span>
						<input type="password" name="password" required autocomplete="current-password" aria-labelledby="${id}-password-label" class="hx-input"${busy ? ' value="demo-password" disabled' : ""}>
					</label>
					${invalid ? '<div class="hx-auth-error" role="alert" data-part="error">Email or password is incorrect.</div>' : ""}
					${
						busy
							? '<button type="submit" class="hx-btn hx-btn--busy" disabled aria-busy="true" data-part="submit"><span class="hx-loader" aria-hidden="true"></span>Signing in …</button>'
							: '<button type="submit" class="hx-btn" data-part="submit">Continue</button>'
					}
				</form>
			</section>
		</div>`;
	};
}

export const authCardReference = {
	default: signIn("default"),
	error: signIn("error"),
	busy: signIn("busy"),
	"language-menu": signIn("language-menu"),
} satisfies Record<string, ReferenceMarkup>;
