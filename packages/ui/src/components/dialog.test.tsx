import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, Dialog } from "../index.ts";

afterEach(cleanup);

function connect({
	container,
	onOpenChange = mock(),
}: {
	container?: HTMLElement;
	onOpenChange?: (open: boolean) => void;
} = {}) {
	render(
		<Dialog
			trigger={<Button>Connect a machine</Button>}
			title="Connect a machine"
			description="Run the command on the computer where the daemon should run."
			closeLabel="Close"
			footer={
				<>
					<Button variant="outline">Cancel</Button>
					<Button>Done</Button>
				</>
			}
			container={container ?? null}
			onOpenChange={onOpenChange}
		>
			pulk pair 7KQ2-M9XD
		</Dialog>,
	);
	return screen.getByRole("button", { name: "Connect a machine" });
}

describe("Dialog", () => {
	test("opens from its trigger, named by its title and described by its description", async () => {
		const user = userEvent.setup();
		const trigger = connect();
		expect(screen.queryByRole("dialog")).toBeNull();
		trigger.focus();
		await user.keyboard("{Enter}");
		const dialog = screen.getByRole("dialog", {
			name: "Connect a machine",
			description:
				"Run the command on the computer where the daemon should run.",
		});
		expect(dialog.textContent).toContain("pulk pair 7KQ2-M9XD");
		expect(dialog.contains(document.activeElement)).toBe(true);
	});

	test("traps the focus: Tab and Shift+Tab stay inside the dialog", async () => {
		const user = userEvent.setup();
		const trigger = connect();
		await user.click(trigger);
		const close = screen.getByRole("button", { name: "Close" });
		const cancel = screen.getByRole("button", { name: "Cancel" });
		const done = screen.getByRole("button", { name: "Done" });
		expect(document.activeElement).toBe(close);
		await user.tab();
		expect(document.activeElement).toBe(cancel);
		await user.tab();
		expect(document.activeElement).toBe(done);
		await user.tab();
		expect(document.activeElement).toBe(close);
		await user.tab({ shift: true });
		expect(document.activeElement).toBe(done);
	});

	test("Escape closes the dialog and returns the focus to its opener", async () => {
		const user = userEvent.setup();
		const onOpenChange = mock();
		const trigger = connect({ onOpenChange });
		trigger.focus();
		await user.keyboard("{Enter}");
		expect(screen.getByRole("dialog")).toBeDefined();
		await user.keyboard("{Escape}");
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
		expect(document.activeElement).toBe(trigger);
	});

	test("the close button is named by the close label and closes the dialog", async () => {
		const user = userEvent.setup();
		const trigger = connect();
		await user.click(trigger);
		await user.click(screen.getByRole("button", { name: "Close" }));
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(document.activeElement).toBe(trigger);
	});

	test("opens into the given container", async () => {
		const user = userEvent.setup();
		const container = document.createElement("div");
		document.body.append(container);
		await user.click(connect({ container }));
		expect(container.querySelector("[role=dialog]")).not.toBeNull();
		container.remove();
	});

	test("without a description it shows no description line and is not described", async () => {
		const user = userEvent.setup();
		render(
			<Dialog
				trigger={<Button>Keyboard shortcuts</Button>}
				title="Keyboard shortcuts"
				closeLabel="Close"
			>
				Search
			</Dialog>,
		);
		await user.click(
			screen.getByRole("button", { name: "Keyboard shortcuts" }),
		);
		const dialog = screen.getByRole("dialog", { name: "Keyboard shortcuts" });
		expect(dialog.hasAttribute("aria-describedby")).toBe(false);
		expect(dialog.querySelector("p")).toBeNull();
	});
});

// AC4: a dialog without its title or close label does not typecheck (the description is
// optional since change 060, task 09).
export function missingTexts() {
	return [
		// @ts-expect-error a dialog needs a title
		<Dialog key="title" description="Why" closeLabel="Close">
			Body
		</Dialog>,
		// @ts-expect-error a dialog needs a close label
		<Dialog key="close" title="What" description="Why">
			Body
		</Dialog>,
	];
}
