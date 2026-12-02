import { afterEach, expect, test } from "bun:test";
import { cleanup, render } from "@testing-library/react";
import { AuthCard } from "../index.ts";

afterEach(cleanup);

test("AuthCard renders caller slots in a named region without taking ownership of the form", () => {
	const example = (device: "tablet" | "mobile") => (
		<AuthCard
			device={device}
			tools={<button type="button">Theme</button>}
			brand={<span>Workspace</span>}
			heading="Sign in"
			hint="Use your workspace credentials."
		>
			<form>
				<input aria-label="Email" />
			</form>
		</AuthCard>
	);
	const view = render(example("tablet"));
	const card = view.getByRole("region", { name: "Sign in" });
	const email = view.getByRole("textbox", { name: "Email" });
	expect(email.closest("form")?.parentElement).toBe(card);
	expect(view.getByRole("button", { name: "Theme" })).toBeTruthy();
	expect(view.getByText("Workspace")).toBeTruthy();
	expect(card.textContent).toContain("Use your workspace credentials.");
	email.focus();
	view.rerender(example("mobile"));
	expect(email.closest('[data-device="mobile"]')).toBeTruthy();
	expect(document.activeElement).toBe(email);
});
