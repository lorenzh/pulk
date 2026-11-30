import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select, type SelectOption } from "../index.ts";

afterEach(cleanup);

const models: SelectOption[] = [
	{ value: "sonnet", label: "Sonnet" },
	{ value: "opus", label: "Opus" },
	{ value: "haiku", label: "Haiku" },
];

function renderModel(onValueChange = mock()) {
	render(
		<Select
			label="Model"
			hint="Depends on the harness."
			placeholder="Choose a model"
			options={models}
			onValueChange={onValueChange}
		/>,
	);
	return onValueChange;
}

describe("Select", () => {
	test("takes its name from the label and shows the placeholder", () => {
		renderModel();
		const trigger = screen.getByRole("combobox", {
			name: "Model",
			description: "Depends on the harness.",
		});
		expect(trigger.textContent).toBe("Choose a model");
	});

	test("opens with Enter, moves with the arrows and chooses with Enter", async () => {
		const user = userEvent.setup();
		const onValueChange = renderModel();
		await user.tab();
		await user.keyboard("{Enter}");
		expect(screen.getByRole("listbox")).toBeDefined();
		await user.keyboard("{ArrowDown}");
		await user.keyboard("{Enter}");
		expect(onValueChange).toHaveBeenCalledWith("opus");
		expect(screen.queryByRole("listbox")).toBeNull();
		expect(screen.getByRole("combobox", { name: "Model" }).textContent).toBe(
			"Opus",
		);
	});

	test("opens with Space and closes with Escape without a choice", async () => {
		const user = userEvent.setup();
		const onValueChange = renderModel();
		await user.tab();
		await user.keyboard(" ");
		expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual([
			"Sonnet",
			"Opus",
			"Haiku",
		]);
		await user.keyboard("{Escape}");
		expect(screen.queryByRole("listbox")).toBeNull();
		expect(onValueChange).not.toHaveBeenCalled();
		expect(document.activeElement).toBe(
			screen.getByRole("combobox", { name: "Model" }),
		);
	});

	test("opens its list into the given container", async () => {
		const user = userEvent.setup();
		const container = document.createElement("div");
		document.body.append(container);
		render(
			<Select
				label="Model"
				placeholder="Choose a model"
				options={models}
				container={container}
			/>,
		);
		await user.click(screen.getByRole("combobox", { name: "Model" }));
		expect(container.querySelector("[role=listbox]")).not.toBeNull();
		container.remove();
	});

	test("a disabled select does not open", async () => {
		const user = userEvent.setup();
		render(
			<Select
				label="Model"
				placeholder="Choose a model"
				options={models}
				disabled
			/>,
		);
		const trigger = screen.getByRole("combobox", { name: "Model" });
		trigger.focus();
		await user.keyboard("{Enter}");
		expect(screen.queryByRole("listbox")).toBeNull();
	});
});

// AC4: a select without its label or placeholder does not typecheck (`bun run typecheck`).
export function missingTexts() {
	return [
		// @ts-expect-error a select needs a label
		<Select key="label" placeholder="Choose a model" options={models} />,
		// @ts-expect-error a select needs a placeholder
		<Select key="placeholder" label="Model" options={models} />,
	];
}
