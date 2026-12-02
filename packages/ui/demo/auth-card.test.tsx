import { afterEach, expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { cleanup, fireEvent, render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { authCardStory as story } from "./cases/auth-card.tsx";
import { edit, startEdit } from "./edit.ts";
import { type Device, overlays } from "./matrix.ts";
import { resolve } from "./story.ts";

afterEach(cleanup);

function preview(
	preset: string,
	device: Device,
	portal: HTMLElement | null = null,
) {
	return story.render(preset, resolve(story, preset, {}).args, {
		device,
		mode: "preview",
		container: portal,
		mark: () => ({}),
	});
}

test("the invalid email links to its alert and a successful submit stays in the catalog", async () => {
	const user = userEvent.setup();
	const address = location.href;
	const view = render(preview("error", "tablet"));
	const email = view.getByLabelText("Email") as HTMLInputElement;
	const submit = view.getByRole("button", { name: "Continue" });
	const [fieldError, formError] = view.getAllByRole("alert");
	if (!fieldError || !formError) throw new Error("Missing sign-in alerts");
	expect(email.getAttribute("aria-invalid")).toBe("true");
	expect(email.getAttribute("aria-describedby")).toBe(fieldError.id);
	expect(email.nextElementSibling).toBe(fieldError);
	expect(formError.nextElementSibling).toBe(submit);
	await user.clear(email);
	await user.type(email, "demo@example.com");
	await user.type(view.getByLabelText("Password"), "demo-password{Enter}");
	expect(view.getByRole("status").textContent).toBe("Form submitted.");
	expect(view.queryByRole("alert")).toBeNull();
	expect(location.href).toBe(address);
});

test("secondary actions leave the native submit path alone and the busy preset cannot submit", async () => {
	const user = userEvent.setup();
	const view = render(preview("default", "desktop"));
	await user.click(
		view.getByRole("button", { name: "Sign in with a passkey" }),
	);
	expect(view.getByRole("status").textContent).toBe("Passkey selected.");
	await user.click(view.getByRole("button", { name: "Switch to dark theme" }));
	expect(
		view
			.getByRole("button", { name: "Switch to light theme" })
			.closest('[data-theme="dark"]'),
	).toBeTruthy();
	expect(view.queryByRole("alert")).toBeNull();
	view.unmount();
	const busy = render(preview("busy", "mobile"));
	const submit = busy.getByRole("button", {
		name: "Signing in …",
	}) as HTMLButtonElement;
	expect(submit.disabled).toBe(true);
	expect(submit.getAttribute("aria-busy")).toBe("true");
	fireEvent.submit(submit.form as HTMLFormElement);
	expect(busy.queryByText("Form submitted.")).toBeNull();
});

test("an isolated language menu stays in the case portal and returns focus after a device change", async () => {
	expect(overlays.has("auth-card/language-menu")).toBe(true);
	const user = userEvent.setup();
	const portal = document.createElement("div");
	document.body.append(portal);
	try {
		const view = render(preview("language-menu", "tablet", portal));
		const english = within(portal).getByRole("menuitemradio", {
			name: "English",
		});
		expect(english.getAttribute("aria-checked")).toBe("true");
		english.focus();
		view.rerender(preview("language-menu", "mobile", portal));
		expect(document.activeElement).toBe(english);
		await user.click(
			within(portal).getByRole("menuitemradio", { name: "Deutsch" }),
		);
		const trigger = view.getByRole("button", { name: "Sprache: Deutsch" });
		expect(document.activeElement).toBe(trigger);
		expect(view.getByRole("heading").textContent).toBe("Anmelden");
		await user.keyboard("{Enter}");
		expect(
			within(portal)
				.getByRole("menuitemradio", { name: "Deutsch" })
				.getAttribute("aria-checked"),
		).toBe("true");
		await user.keyboard("{Escape}");
		expect(document.activeElement).toBe(trigger);
	} finally {
		cleanup();
		portal.remove();
	}
});

test("all edited AuthCard copies compile with public imports and mount with the same form and tools", async () => {
	const folder = await mkdtemp(join(import.meta.dir, ".auth-copy-"));
	try {
		for (const preset of story.presets) {
			let edited = startEdit(resolve(story, preset.name, {}));
			edited = edit(story, edited, "heading", 'Demo <&> "heading"');
			edited = edit(story, edited, "hint", "Edited hint");
			if (preset.name === "language-menu")
				edited = edit(story, edited, "language", "de");
			const path = join(folder, `${preset.name}.tsx`);
			const source = story.code(preset.name, edited.args, "mobile");
			expect(source).not.toContain("className=");
			await Bun.write(path, `${source}\nexport default Example;`);
			const { default: Copy } = await import(path);
			for (const node of [
				<Copy key="copy" />,
				story.render(preset.name, edited.args, {
					device: "mobile",
					mode: "preview",
					container: null,
					mark: () => ({}),
				}),
			]) {
				const view = render(node);
				const heading = view.getByRole("heading", { hidden: true });
				expect(heading.textContent).toBe(edited.args.heading as string);
				expect(heading.closest('[data-device="mobile"]')).toBeTruthy();
				expect(view.getByText("Edited hint")).toBeTruthy();
				if (preset.name === "language-menu") {
					expect(
						view
							.getByRole("menuitemradio", { name: "Deutsch" })
							.getAttribute("aria-checked"),
					).toBe("true");
				} else if (preset.name === "busy") {
					expect(
						(
							view.getByRole("button", {
								name: "Signing in …",
							}) as HTMLButtonElement
						).disabled,
					).toBe(true);
				} else {
					fireEvent.click(
						view.getByRole("button", { name: "Switch to dark theme" }),
					);
					expect(
						view.getByRole("button", { name: "Switch to light theme" }),
					).toBeTruthy();
					fireEvent.change(view.getByLabelText("Email"), {
						target: { value: "demo@example.com" },
					});
					const password = view.getByLabelText("Password") as HTMLInputElement;
					fireEvent.change(password, { target: { value: "demo-password" } });
					fireEvent.submit(password.form as HTMLFormElement);
					expect(view.getByRole("status").textContent).toBe("Form submitted.");
				}
				view.unmount();
			}
		}
	} finally {
		await rm(folder, { recursive: true, force: true });
	}
});
