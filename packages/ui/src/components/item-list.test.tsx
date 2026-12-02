import { afterEach, expect, test } from "bun:test";
import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { Button, ItemList, type ItemListRow, StateMark } from "../index.ts";

afterEach(cleanup);

const deploy = {
	key: "deploy",
	title: "Deploy",
	subline: "Linux",
	meta: "12:04",
	mark: <StateMark state="blocked">blocked</StateMark>,
};
const review = { key: "review", title: "Review" };

test("plain rows request changes by stable key and keep their visible title as the name", () => {
	const requests: string[] = [];
	let submits = 0;
	const example = (rows: ItemListRow[], openKey?: string) => (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				submits++;
			}}
		>
			<ItemList
				variant="plain"
				rows={rows}
				{...(openKey && { openKey })}
				onActivate={(key) => requests.push(key)}
			/>
		</form>
	);
	const view = render(example([deploy, review], "review"));
	const button = view.getByRole("button", { name: "Deploy" });
	expect(button.getAttribute("aria-pressed")).toBe("false");
	expect(
		within(button)
			.getByText("blocked", { exact: true })
			.getAttribute("data-state"),
	).toBe("blocked");
	expect(button.textContent).toContain("Linux12:04");
	button.focus();
	fireEvent.click(button);
	expect(requests).toEqual(["deploy"]);
	expect(button.getAttribute("aria-pressed")).toBe("false");
	view.rerender(example([review, deploy], "deploy"));
	expect(view.getAllByRole("button")).toEqual([
		view.getByRole("button", { name: "Review" }),
		button,
	]);
	expect(button.getAttribute("aria-pressed")).toBe("true");
	view.rerender(example([review, deploy], "stale"));
	expect(
		view.getAllByRole("button").map((row) => row.getAttribute("aria-pressed")),
	).toEqual(["false", "false"]);
	view.rerender(example([review, deploy]));
	expect(button.getAttribute("aria-pressed")).toBe("false");
	expect(submits).toBe(0);
});

test("compact values belong to each checkbox and only the changed key is requested", () => {
	const requests: [string, boolean][] = [];
	let submits = 0;
	const example = (checked: boolean) => (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				submits++;
			}}
		>
			<ItemList
				variant="compact"
				rows={[
					{ ...deploy, checked, subline: "Task description" },
					{ ...review, checked: true },
				]}
				onCheckedChange={(key, value) => requests.push([key, value])}
			/>
		</form>
	);
	const view = render(example(false));
	const first = view.getByRole("checkbox", { name: "Deploy" });
	const second = view.getByRole("checkbox", { name: "Review" });
	expect(first.getAttribute("aria-checked")).toBe("false");
	expect(second.getAttribute("aria-checked")).toBe("true");
	fireEvent.click(first);
	expect(first.getAttribute("aria-checked")).toBe("false");
	expect(requests).toEqual([["deploy", true]]);
	view.rerender(example(true));
	expect(first.getAttribute("aria-checked")).toBe("true");
	expect(second.getAttribute("aria-checked")).toBe("true");
	expect(submits).toBe(0);
});

test("bordered and wrapping rows contain caller actions with independent focus and click", () => {
	for (const variant of ["bordered", "wrap"] as const) {
		let activations = 0;
		const view = render(
			<ItemList
				variant={variant}
				rows={[
					{
						...review,
						actions: (
							<Button size="sm" onClick={() => activations++}>
								Inspect
							</Button>
						),
					},
				]}
			/>,
		);
		const action = view.getByRole("button", { name: "Inspect" });
		expect(view.getAllByRole("button")).toEqual([action]);
		expect(action.parentElement?.matches("div[data-slot='item-row']")).toBe(
			true,
		);
		action.focus();
		expect(document.activeElement).toBe(action);
		fireEvent.click(action);
		expect(activations).toBe(1);
		view.unmount();
	}
});

test("link rows keep their supplied native destinations and are named by title", () => {
	const view = render(
		<ItemList
			variant="link"
			rows={[{ ...deploy, href: "/bots/deploy?tab=memory#latest" }]}
		/>,
	);
	const link = view.getByRole("link", { name: "Deploy" });
	expect(link.tagName).toBe("A");
	expect(link.getAttribute("href")).toBe("/bots/deploy?tab=memory#latest");
	expect(view.queryByRole("button")).toBeNull();
});
