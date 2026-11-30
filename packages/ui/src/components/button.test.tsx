import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../index.ts";

afterEach(cleanup);

describe("Button", () => {
	test("takes its accessible name from children", () => {
		render(<Button>Create bot</Button>);
		expect(screen.getByRole("button", { name: "Create bot" })).toBeDefined();
	});

	test("takes the accessible name of the icon form from its required label", () => {
		render(
			<Button icon aria-label="Details">
				i
			</Button>,
		);
		expect(screen.getByRole("button", { name: "Details" })).toBeDefined();
	});

	test("Enter and Space activate it", async () => {
		const user = userEvent.setup();
		const onClick = mock();
		render(<Button onClick={onClick}>Approve</Button>);
		await user.tab();
		await user.keyboard("{Enter}");
		await user.keyboard(" ");
		expect(onClick).toHaveBeenCalledTimes(2);
	});

	test("a disabled button does not act on click or keys", async () => {
		const user = userEvent.setup();
		const onClick = mock();
		render(
			<Button onClick={onClick} disabled>
				Approve
			</Button>,
		);
		const button = screen.getByRole("button", { name: "Approve" });
		await user.click(button);
		button.focus();
		await user.keyboard("{Enter}");
		await user.keyboard(" ");
		expect(onClick).not.toHaveBeenCalled();
	});

	test("does not submit a form unless it is a submit button", async () => {
		const user = userEvent.setup();
		const onSubmit = mock((event: SubmitEvent) => event.preventDefault());
		render(
			<form onSubmit={(event) => onSubmit(event.nativeEvent as SubmitEvent)}>
				<Button>Cancel</Button>
				<Button type="submit">Save</Button>
			</form>,
		);
		await user.click(screen.getByRole("button", { name: "Cancel" }));
		expect(onSubmit).not.toHaveBeenCalled();
		await user.click(screen.getByRole("button", { name: "Save" }));
		expect(onSubmit).toHaveBeenCalledTimes(1);
	});

	test("merges a layout class without dropping its own look", () => {
		render(<Button className="w-full">Create bot</Button>);
		const { className } = screen.getByRole("button", { name: "Create bot" });
		expect(className).toContain("w-full");
		expect(className).toContain("bg-primary");
	});
});

// AC4: a button without its text does not typecheck (checked by `bun run typecheck`).
export function missingTexts() {
	return [
		// @ts-expect-error the text form needs children
		<Button key="text" />,
		// @ts-expect-error the icon form needs an aria-label
		<Button key="icon" icon>
			i
		</Button>,
	];
}
