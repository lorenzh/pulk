import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SidebarItem } from "../index.ts";

afterEach(cleanup);

describe("SidebarItem", () => {
	test("is a button named by the name and the state word it is given, and reports a click", async () => {
		const onClick = mock();
		render(
			<SidebarItem
				media={{
					type: "avatar",
					accessory: "brille",
					color: "violett",
					state: "waiting",
				}}
				state={{ state: "waiting", word: "needs approval" }}
				onClick={onClick}
			>
				Reviewer
			</SidebarItem>,
		);
		const row = screen.getByRole("button", {
			name: "Reviewer needs approval",
		});
		await userEvent.setup().click(row);
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	test("in the navigation, the state shows its word before its mark", () => {
		render(
			<SidebarItem state={{ state: "blocked", word: "blocked" }}>
				Deploy
			</SidebarItem>,
		);
		const word = screen.getByText("blocked");
		const mark = word.lastElementChild;
		expect(word.firstChild?.nodeType).toBe(Node.TEXT_NODE);
		expect(mark?.getAttribute("aria-hidden")).toBe("true");
		expect(mark?.getAttribute("data-state")).toBe("blocked");
	});

	test("marks the open page with aria-current and no other row", () => {
		render(
			<>
				<SidebarItem place="nav" current>
					Reviewer
				</SidebarItem>
				<SidebarItem place="nav">Builder</SidebarItem>
			</>,
		);
		expect(
			screen
				.getByRole("button", { name: "Reviewer" })
				.getAttribute("aria-current"),
		).toBe("page");
		expect(
			screen
				.getByRole("button", { name: "Builder" })
				.getAttribute("aria-current"),
		).toBeNull();
	});

	test("in a listbox it is an option with aria-selected", () => {
		render(
			<div role="listbox" aria-label="Commands and skills">
				<SidebarItem place="option" size="list" selected sub="Reviews a diff">
					/review
				</SidebarItem>
				<SidebarItem place="option" size="list" selected={false}>
					/plan
				</SidebarItem>
			</div>,
		);
		expect(
			screen
				.getByRole("option", { name: "/review Reviews a diff" })
				.getAttribute("aria-selected"),
		).toBe("true");
		expect(
			screen
				.getByRole("option", { name: "/plan" })
				.getAttribute("aria-selected"),
		).toBe("false");
	});

	test("in a menu it is a menu item", () => {
		render(
			<div role="menu" aria-label="Account">
				<SidebarItem place="menu" keys={["?"]}>
					Keyboard shortcuts
				</SidebarItem>
			</div>,
		);
		const row = screen.getByRole("menuitem", { name: "Keyboard shortcuts ?" });
		expect(row.querySelector("kbd")?.textContent).toBe("?");
	});

	test("a counter names the row by its label and hides the bare number", () => {
		render(
			<SidebarItem
				media={{ type: "mark", state: "waiting" }}
				count={{ value: 4, label: "Needs you, 4 waiting" }}
			>
				Needs you
			</SidebarItem>,
		);
		const row = screen.getByRole("button", { name: "Needs you, 4 waiting" });
		const count = [...row.querySelectorAll("span")].find(
			(el) => el.textContent === "4",
		);
		expect(count?.getAttribute("aria-hidden")).toBe("true");
	});

	test("leading media stay hidden from assistive technology", () => {
		const media = [
			{ type: "icon", icon: "search" },
			{ type: "plus" },
			{ type: "team", letters: "Re", color: "gletscher" },
			{ type: "avatar", accessory: "schal", color: "gruen", state: "idle" },
		] as const;
		for (const item of media) {
			render(<SidebarItem media={item}>Row</SidebarItem>);
			const row = screen.getByRole("button", { name: "Row" });
			expect(row.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
			cleanup();
		}
	});
});

// AC3: the name is required; an option must say whether it is selected (`bun run typecheck`).
export function rejectedRows() {
	return [
		// @ts-expect-error: the name (children) is required
		<SidebarItem key="a" />,
		// @ts-expect-error: an option needs `selected`
		<SidebarItem key="b" place="option">
			/review
		</SidebarItem>,
		// @ts-expect-error: a counter needs its label
		<SidebarItem key="c" count={{ value: 4 }}>
			Needs you
		</SidebarItem>,
	];
}
