import { afterEach, expect, test } from "bun:test";
import { cleanup, fireEvent, render } from "@testing-library/react";
import {
	AppShell,
	Button,
	Field,
	Input,
	Page,
	type PageProps,
} from "../index.ts";

afterEach(cleanup);

const sections: PageProps["sections"] = [
	{
		key: "identity",
		title: "Identity",
		description: "Set your display name.",
		children: (
			<Field label="Name">
				<Input defaultValue="Builder" />
			</Field>
		),
	},
	{
		key: "preferences",
		title: "Preferences",
		tight: true,
		children: "Preferences body",
	},
];

test("sections stay mounted and retain focus across a caller device change", () => {
	const example = (device: "tablet" | "mobile") => (
		<AppShell device={device} title="Edit bot" navigationLabel="Navigation">
			<Page sections={sections} />
		</AppShell>
	);
	const view = render(example("tablet"));
	const name = view.getByRole("textbox", { name: "Name" });
	expect(view.getAllByRole("heading").map((el) => el.textContent)).toEqual([
		"Edit bot",
		"Identity",
		"Preferences",
	]);
	expect(view.getByText("Set your display name.")).toBeTruthy();
	expect(view.getByText("Preferences body")?.dataset.tight).toBe("true");
	name.focus();
	view.rerender(example("mobile"));
	expect(document.activeElement).toBe(name);
	expect(name.closest('[data-device="mobile"]')).toBeTruthy();
});

test("loading replaces body content while the footer stays mounted with caller form semantics", () => {
	let submits = 0;
	const example = (loading: boolean) => (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				submits++;
			}}
		>
			<Page
				sections={sections}
				{...(loading && { loading: { label: "Loading settings" } })}
				footer={{
					note: "Edits apply after saving.",
					actions: (
						<>
							<Button>Cancel</Button>
							<Button type="submit">Save settings</Button>
						</>
					),
				}}
			>
				<p>Caller content</p>
			</Page>
		</form>
	);
	const view = render(example(false));
	const footer = view.getByText("Edits apply after saving.").closest("footer");
	const save = view.getByRole("button", { name: "Save settings" });
	expect(footer?.contains(save)).toBe(true);
	expect(footer?.closest('[data-slot="page-scroll"]')).toBeNull();
	view.rerender(example(true));
	expect(view.getByRole("status", { name: "Loading settings" })).toBeTruthy();
	expect(view.queryByText("Identity")).toBeNull();
	expect(view.getByText("Caller content")).toBeTruthy();
	expect(view.getByRole("button", { name: "Save settings" })).toBe(save);
	fireEvent.click(view.getByRole("button", { name: "Cancel" }));
	expect(submits).toBe(0);
	fireEvent.click(save);
	expect(submits).toBe(1);
});

test("a caller can supply a free-form empty or error body without sections or footer", () => {
	const view = render(
		<Page width="wide" spacing="needs">
			<p role="alert">No machines found.</p>
		</Page>,
	);
	expect(
		view.getByRole("alert").closest('[data-slot="page-column"]'),
	).toBeTruthy();
	expect(view.queryByRole("contentinfo")).toBeNull();
});

export function settingsLayoutOnPublicPage() {
	// @ts-expect-error The public Page has no Settings layout hook.
	return <Page layout={{ wrapColumn: () => null }} />;
}
