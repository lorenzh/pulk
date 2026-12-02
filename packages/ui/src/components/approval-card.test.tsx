import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ApprovalCard, type ApprovalCardProps } from "../index.ts";

afterEach(cleanup);

const labels = {
	approve: "Approve",
	deny: "Deny",
	always: "Always allow git push",
};

function card(props: Partial<ApprovalCardProps> = {}) {
	return render(
		<ApprovalCard
			aria-label="Approval request"
			heading="Approval needed"
			text="Push the branch with the review fixes to the remote."
			command="git push origin review/rate-limit"
			labels={labels}
			{...props}
		/>,
	);
}

describe("ApprovalCard", () => {
	test("is a group named by its props, with head, sentence, command and three actions", () => {
		card({ "aria-label": "Freigabeanfrage", heading: "Freigabe nötig" });
		const group = screen.getByRole("group", { name: "Freigabeanfrage" });
		expect(within(group).getByText("Freigabe nötig")).toBeTruthy();
		expect(
			group.querySelector("[data-state='waiting'][aria-hidden='true']"),
		).toBeTruthy();
		expect(
			within(group).getByText(
				"Push the branch with the review fixes to the remote.",
			),
		).toBeTruthy();
		expect(group.querySelector("pre")?.textContent).toBe(
			"$ git push origin review/rate-limit",
		);
		const names = within(group)
			.getAllByRole("button")
			.map((button) => button.textContent);
		expect(names).toEqual(["Approve", "Deny", "Always allow git push"]);
	});

	test("Approve, Deny and Always allow report their decision", async () => {
		const user = userEvent.setup();
		const onDecide = mock();
		card({ onDecide });
		await user.click(screen.getByRole("button", { name: "Approve" }));
		await user.click(screen.getByRole("button", { name: "Deny" }));
		await user.click(
			screen.getByRole("button", { name: "Always allow git push" }),
		);
		expect(onDecide.mock.calls).toEqual([["approve"], ["deny"], ["always"]]);
	});

	test("an error text shows below the actions and the buttons stay", async () => {
		const user = userEvent.setup();
		const onDecide = mock();
		card({
			onDecide,
			labels: { ...labels, approve: "Try again" },
			error: "Your approval did not reach Reviewer.",
		});
		const alert = screen.getByRole("alert");
		expect(alert.textContent).toBe("Your approval did not reach Reviewer.");
		const again = screen.getByRole("button", { name: "Try again" });
		expect(
			again.compareDocumentPosition(alert) & Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
		await user.click(again);
		expect(onDecide.mock.calls).toEqual([["approve"]]);
		expect(screen.getAllByRole("button")).toHaveLength(3);
	});
});
