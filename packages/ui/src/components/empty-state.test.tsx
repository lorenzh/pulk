import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BotAvatar, Button, EmptyState } from "../index.ts";

afterEach(cleanup);

describe("EmptyState", () => {
	test("shows its title as a heading, the sentence and the actions", async () => {
		const user = userEvent.setup();
		const onClick = mock();
		render(
			<EmptyState
				title="No machines yet"
				actions={<Button onClick={onClick}>Connect a machine</Button>}
			>
				Connect a machine to run bots on it.
			</EmptyState>,
		);
		expect(
			screen.getByRole("heading", { level: 2, name: "No machines yet" }),
		).toBeDefined();
		expect(
			screen.getByText("Connect a machine to run bots on it."),
		).toBeDefined();
		await user.click(screen.getByRole("button", { name: "Connect a machine" }));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	test("stacked actions get a layout of their own", () => {
		const actions = (
			<>
				<Button variant="outline">Review the open pull request</Button>
				<Button variant="outline">Check the last release</Button>
			</>
		);
		const row = render(
			<EmptyState title="Reviewer" actions={actions}>
				Reviews pull requests.
			</EmptyState>,
		);
		const rowLook = screen.getByRole("button", {
			name: "Check the last release",
		}).parentElement?.className;
		row.unmount();
		render(
			<EmptyState title="Reviewer" actions={actions} actionsLayout="stack">
				Reviews pull requests.
			</EmptyState>,
		);
		const stackLook = screen.getByRole("button", {
			name: "Check the last release",
		}).parentElement?.className;
		expect(stackLook).not.toBe(rowLook);
	});

	test("shows the media above the title", () => {
		render(
			<EmptyState
				title="Reviewer"
				media={<BotAvatar size="xl" variant="human" src="/people/lena.png" />}
			>
				Reviews pull requests.
			</EmptyState>,
		);
		const heading = screen.getByRole("heading", { name: "Reviewer" });
		const media = document.querySelector("img");
		if (!media) throw new Error("no media rendered");
		expect(
			media.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
	});

	test("without media and actions it renders only title and sentence", () => {
		const { container } = render(
			<EmptyState title="Nothing needs you" align="center">
				Bots that wait for an approval show up here.
			</EmptyState>,
		);
		expect(container.firstElementChild?.childElementCount).toBe(1);
		expect(screen.queryByRole("button")).toBeNull();
	});
});

// AC4: title and sentence are required (`bun run typecheck`).
export function missingText() {
	return [
		// @ts-expect-error the title is required
		<EmptyState key="title">Sentence.</EmptyState>,
		// @ts-expect-error the sentence is required
		<EmptyState key="text" title="Title" />,
	];
}
