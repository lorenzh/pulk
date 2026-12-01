import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import {
	NeedActions,
	NeedApproval,
	NeedCard,
	type NeedCardProps,
	NeedDone,
	NeedQuestion,
	NeedSub,
	NeedText,
} from "../index.ts";

afterEach(cleanup);

const researcher: NeedCardProps["who"] = {
	name: "Researcher",
	media: { type: "avatar", accessory: "brille", color: "gruen" },
	state: "waiting",
	word: "has a question",
};

function card(children: ReactNode, props: Partial<NeedCardProps> = {}) {
	return render(
		<NeedCard
			aria-label="Researcher asks a question"
			who={researcher}
			time="10:31"
			open={{ label: "Open chat with Researcher" }}
			{...props}
		>
			{children}
		</NeedCard>,
	);
}

function question(props: Partial<Parameters<typeof NeedQuestion>[0]> = {}) {
	return (
		<NeedQuestion
			text="Should the comparison cover only open-source harnesses, or the paid ones too?"
			answers={{
				label: "Suggested answers",
				options: ["Only open-source", "Include the paid ones"],
			}}
			reply={{
				label: "Answer Researcher",
				placeholder: "Answer Researcher …",
				sendLabel: "Send",
			}}
			{...props}
		/>
	);
}

describe("NeedCard", () => {
	test("is an article named by its props; the top row shows who, state, time and Open chat", async () => {
		const user = userEvent.setup();
		const onOpen = mock();
		card(<NeedText>The question.</NeedText>, {
			open: { label: "Chat mit Researcher öffnen", onOpen },
		});
		const article = screen.getByRole("article", {
			name: "Researcher asks a question",
		});
		expect(within(article).getByText("Researcher")).toBeTruthy();
		const state = within(article).getByText("has a question");
		expect(state.getAttribute("data-state")).toBe("waiting");
		expect(article.querySelector("time")?.textContent).toBe("10:31");
		expect(within(article).getByText("The question.").tagName).toBe("P");
		await user.click(
			within(article).getByRole("button", {
				name: "Chat mit Researcher öffnen",
			}),
		);
		expect(onOpen).toHaveBeenCalledTimes(1);
	});

	test("a team shows its tile with two letters", () => {
		card(<NeedText>Paused.</NeedText>, {
			"aria-label": "Team release is paused",
			who: {
				name: "release",
				media: { type: "team", letters: "Re" },
				state: "idle",
				word: "paused",
			},
			open: { label: "Open team release" },
		});
		const tile = screen.getByText("Re");
		expect(tile.getAttribute("aria-hidden")).toBe("true");
		expect(screen.getByText("paused").getAttribute("data-state")).toBe("idle");
	});

	test("an approval reports its decisions; its error shows below the actions and the buttons stay", async () => {
		const user = userEvent.setup();
		const onDecide = mock();
		card(
			<NeedApproval
				text="Push the branch with the review fixes to the remote."
				command="git push origin review/rate-limit"
				labels={{
					approve: "Try again",
					deny: "Deny",
					always: "Always allow git push",
				}}
				onDecide={onDecide}
				error="Your approval did not reach Reviewer."
			/>,
		);
		await user.click(screen.getByRole("button", { name: "Try again" }));
		await user.click(screen.getByRole("button", { name: "Deny" }));
		await user.click(
			screen.getByRole("button", { name: "Always allow git push" }),
		);
		expect(onDecide.mock.calls).toEqual([["approve"], ["deny"], ["always"]]);
		const alert = screen.getByRole("alert");
		const always = screen.getByRole("button", {
			name: "Always allow git push",
		});
		expect(
			always.compareDocumentPosition(alert) & Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
	});

	test("a chip reports its answer and puts it into the reply field", async () => {
		const user = userEvent.setup();
		const onAnswer = mock();
		card(
			question({
				answers: {
					label: "Suggested answers",
					options: ["Only open-source", "Include the paid ones"],
					onAnswer,
				},
			}),
		);
		const chips = screen.getByRole("group", { name: "Suggested answers" });
		await user.click(
			within(chips).getByRole("button", { name: "Include the paid ones" }),
		);
		expect(onAnswer.mock.calls).toEqual([["Include the paid ones"]]);
		const field = screen.getByRole("textbox", { name: "Answer Researcher" });
		expect((field as HTMLInputElement).value).toBe("Include the paid ones");
	});

	test("Send and Enter in the reply field report the typed text", async () => {
		const user = userEvent.setup();
		const onSend = mock();
		card(
			question({
				reply: { label: "Answer Researcher", sendLabel: "Send", onSend },
			}),
		);
		const field = screen.getByRole("textbox", { name: "Answer Researcher" });
		await user.type(field, "Include the paid ones, but mark them.");
		await user.click(screen.getByRole("button", { name: "Send" }));
		await user.type(field, "{Enter}");
		expect(onSend.mock.calls).toEqual([
			["Include the paid ones, but mark them."],
			["Include the paid ones, but mark them."],
		]);
	});

	test("an error of the answer shows below the reply row and the buttons stay", () => {
		card(question({ error: "Your answer did not reach Researcher." }));
		const alert = screen.getByRole("alert");
		const send = screen.getByRole("button", { name: "Send" });
		expect(
			send.compareDocumentPosition(alert) & Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
		expect(screen.getAllByRole("button")).toHaveLength(4);
	});

	test("the actions of a team mention report their action; an error shows below them", async () => {
		const user = userEvent.setup();
		const onReply = mock();
		const onOpenChat = mock();
		card(
			<>
				<NeedSub>
					release · Builder: “@sam can you check the changelog?”
				</NeedSub>
				<NeedActions
					actions={[{ label: "Reply", variant: "outline", onClick: onReply }]}
					open={{
						label: "Open team chat",
						variant: "ghost",
						onClick: onOpenChat,
					}}
					error="Your reply did not reach release."
				/>
			</>,
		);
		await user.click(screen.getByRole("button", { name: "Reply" }));
		await user.click(screen.getByRole("button", { name: "Open team chat" }));
		expect(onReply).toHaveBeenCalledTimes(1);
		expect(onOpenChat).toHaveBeenCalledTimes(1);
		const alert = screen.getByRole("alert");
		expect(
			screen
				.getByRole("button", { name: "Open team chat" })
				.compareDocumentPosition(alert) & Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
	});

	test("the done line is a status with a done mark", () => {
		render(
			<NeedDone>You approved git push for Reviewer. It continues.</NeedDone>,
		);
		const status = screen.getByRole("status");
		expect(status.textContent).toBe(
			"You approved git push for Reviewer. It continues.",
		);
		expect(status.querySelector("[data-state='done']")).toBeTruthy();
	});
});
