import { afterEach, describe, expect, mock, test } from "bun:test";
import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import {
	Composer,
	ComposerAttach,
	ComposerBar,
	ComposerField,
	type ComposerFieldVariant,
	ComposerFoot,
	ComposerHint,
	type ComposerHit,
	type ComposerHits,
	ComposerMeter,
	ComposerPicker,
	type ComposerQuery,
	ComposerRow,
	ComposerSend,
	ComposerStatus,
	ComposerTools,
} from "../index.ts";

afterEach(cleanup);

describe("ComposerStatus", () => {
	test("is a status line with the mark, the page's text and badge, and Stop reports its action", async () => {
		const onStop = mock(() => {});
		render(
			<ComposerStatus
				state="working"
				badge="1 in der Warteschlange"
				stop={{ label: "Stoppen", onStop }}
			>
				Bearbeitet src/routes/public.ts
			</ComposerStatus>,
		);
		const status = screen.getByRole("status");
		expect(status.textContent).toContain("Bearbeitet src/routes/public.ts");
		expect(status.textContent).toContain("1 in der Warteschlange");
		const mark = status.querySelector("[data-state]");
		expect(mark?.getAttribute("data-state")).toBe("working");
		expect(mark?.getAttribute("aria-hidden")).toBe("true");
		const stop = within(status).getByRole("button", { name: "Stoppen" });
		expect(stop.querySelector("svg")?.getAttribute("width")).toBe("10");
		await userEvent.setup().click(stop);
		expect(onStop).toHaveBeenCalledTimes(1);
	});

	test("without a stop, the line has no button (team chat)", () => {
		render(
			<ComposerStatus state="working">
				Reviewer arbeitet · Prüft release-2.4.md
			</ComposerStatus>,
		);
		expect(within(screen.getByRole("status")).queryByRole("button")).toBeNull();
	});
});

describe("ComposerField, ComposerSend and ComposerMeter", () => {
	test("the field is a two-line text field named and filled by the page's texts", () => {
		render(
			<ComposerField
				aria-label="Nachricht an Builder"
				placeholder="Nachricht an Builder … / für Befehle und Skills"
			/>,
		);
		const field = screen.getByRole("textbox", { name: "Nachricht an Builder" });
		expect(field.tagName).toBe("TEXTAREA");
		expect(field.getAttribute("placeholder")).toBe(
			"Nachricht an Builder … / für Befehle und Skills",
		);
		expect(field.getAttribute("rows")).toBe("2");
	});

	test("Send shows its label with the send icon and reports a click; the icon form is named by the label", async () => {
		const user = userEvent.setup();
		const onSend = mock(() => {});
		render(
			<>
				<ComposerSend label="Senden" onSend={onSend} />
				<ComposerSend label="Abschicken" variant="icon" onSend={onSend} />
			</>,
		);
		const send = screen.getByRole("button", { name: "Senden" });
		expect(send.textContent).toBe("Senden");
		expect(send.querySelector("svg")).not.toBeNull();
		await user.click(send);
		const icon = screen.getByRole("button", { name: "Abschicken" });
		expect(icon.textContent).toBe("");
		await user.click(icon);
		expect(onSend).toHaveBeenCalledTimes(2);
	});

	test("the meter has its value, min, max and the page's label; the bar shows the share and the 60 % limit", () => {
		render(
			<ComposerMeter value={38} aria-label="Kontext belegt: 38 %">
				Kontext 38 % · 76k / 200k
			</ComposerMeter>,
		);
		const meter = screen.getByRole("meter", { name: "Kontext belegt: 38 %" });
		expect(meter.getAttribute("aria-valuenow")).toBe("38");
		expect(meter.getAttribute("aria-valuemin")).toBe("0");
		expect(meter.getAttribute("aria-valuemax")).toBe("100");
		expect(meter.textContent).toBe("Kontext 38 % · 76k / 200k");
		const fill = meter.querySelector<HTMLElement>("[data-slot=meter-fill]");
		expect(fill?.style.width).toBe("38%");
		const limit = meter.querySelector<HTMLElement>("[data-slot=meter-limit]");
		expect(limit?.style.left).toBe("60%");
	});

	test("the inline meter of the phone has no limit", () => {
		render(
			<ComposerMeter
				value={31}
				aria-label="Kontext belegt: 31 %"
				variant="inline"
			>
				31 %
			</ComposerMeter>,
		);
		const meter = screen.getByRole("meter", { name: "Kontext belegt: 31 %" });
		expect(meter.querySelector("[data-slot=meter-fill]")).not.toBeNull();
		expect(meter.querySelector("[data-slot=meter-limit]")).toBeNull();
	});
});

describe("ComposerFoot", () => {
	test("Tab reaches Stop, attach, the field, the pickers and Send in this order", async () => {
		const user = userEvent.setup();
		render(
			<ComposerFoot>
				<ComposerStatus
					state="working"
					stop={{ label: "Stoppen", onStop: () => {} }}
				>
					Bearbeitet src/routes/public.ts
				</ComposerStatus>
				<Composer>
					<ComposerRow>
						<ComposerAttach
							aria-label="Datei, Foto oder Kamerabild hinzufügen"
							entries={[{ type: "item", label: "Datei" }]}
						/>
						<ComposerField aria-label="Nachricht" placeholder="Nachricht …" />
					</ComposerRow>
					<ComposerTools send={<ComposerSend label="Senden" />}>
						<ComposerBar>
							<ComposerPicker label="Sonnet" entries={[]} />
							<ComposerPicker label="Aufwand mittel" entries={[]} />
						</ComposerBar>
					</ComposerTools>
				</Composer>
				<ComposerMeter value={38} aria-label="Kontext belegt: 38 %">
					Kontext 38 %
				</ComposerMeter>
			</ComposerFoot>,
		);
		const order: (string | null | undefined)[] = [];
		for (let i = 0; i < 6; i++) {
			await user.tab();
			const el = document.activeElement;
			order.push(el?.getAttribute("aria-label") ?? el?.textContent);
		}
		expect(order).toEqual([
			"Stoppen",
			"Datei, Foto oder Kamerabild hinzufügen",
			"Nachricht",
			"Sonnet▾",
			"Aufwand mittel▾",
			"Senden",
		]);
	});

	test("a team foot holds the hint and Send in its tools", () => {
		render(
			<ComposerFoot variant="team">
				<Composer>
					<ComposerTools send={<ComposerSend label="Senden" />}>
						<ComposerHint>
							Enter sendet · Shift+Enter für eine neue Zeile
						</ComposerHint>
					</ComposerTools>
				</Composer>
			</ComposerFoot>,
		);
		expect(
			screen.getByText("Enter sendet · Shift+Enter für eine neue Zeile"),
		).toBeDefined();
		expect(screen.getByRole("button", { name: "Senden" })).toBeDefined();
	});
});

const commands: ComposerHit[] = [
	{ value: "/review", label: "/review", sub: "Prüft die Änderungen" },
	{ value: "/reviewing-changes", label: "/reviewing-changes" },
	{ value: "/cutting-releases", label: "/cutting-releases" },
];

const bots: ComposerHit[] = [
	{ value: "@reviewer", label: "Reviewer", handle: "@reviewer", badge: "Bot" },
	{ value: "@builder", label: "Builder", handle: "@builder", badge: "Bot" },
];

// A page as D2 has it: it hears the query and passes the hits (here unfiltered, so that the test
// sees that the component shows what it gets).
function Page({
	variant = "bot",
	onSend = () => {},
	onQuery = () => {},
}: {
	variant?: ComposerFieldVariant;
	onSend?: (text: string) => void;
	onQuery?: (query: ComposerQuery | null) => void;
}) {
	const [query, setQuery] = useState<ComposerQuery | null>(null);
	const hits: ComposerHits | undefined =
		query?.trigger === "/"
			? {
					"aria-label": "Befehle und Skills",
					groups: [{ label: "Claude Code", options: commands }],
				}
			: query
				? { "aria-label": "Erwähnen", options: bots }
				: undefined;
	return (
		<Composer>
			<ComposerRow>
				<ComposerField
					aria-label="Nachricht"
					placeholder="Nachricht …"
					variant={variant}
					{...(hits && { hits })}
					onQuery={(next) => {
						setQuery(next);
						onQuery(next);
					}}
					onSend={onSend}
				/>
			</ComposerRow>
			<ComposerTools send={<ComposerSend label="Senden" />} />
		</Composer>
	);
}

const field = () =>
	screen.getByRole<HTMLTextAreaElement>("combobox", { name: "Nachricht" });

const selected = () =>
	screen.getByRole("option", { selected: true }).textContent;

describe("ComposerField: Enter, Shift+Enter and IME", () => {
	test("Enter sends the text and the field is cleared; Shift+Enter breaks the line", async () => {
		const user = userEvent.setup();
		const onSend = mock((_text: string) => {});
		render(<Page onSend={onSend} />);
		await user.click(field());
		await user.keyboard("Hallo{Shift>}{Enter}{/Shift}Welt");
		expect(field().value).toBe("Hallo\nWelt");
		expect(onSend).not.toHaveBeenCalled();
		await user.keyboard("{Enter}");
		expect(onSend).toHaveBeenCalledWith("Hallo\nWelt");
		expect(field().value).toBe("");
	});

	test("Send sends the field's text and the field is cleared", async () => {
		const user = userEvent.setup();
		const onSend = mock((_text: string) => {});
		render(<Page onSend={onSend} />);
		await user.type(field(), "Hallo");
		await user.click(screen.getByRole("button", { name: "Senden" }));
		expect(onSend).toHaveBeenCalledWith("Hallo");
		expect(field().value).toBe("");
	});

	test("Enter during an IME composition does not send", async () => {
		const user = userEvent.setup();
		const onSend = mock((_text: string) => {});
		render(<Page onSend={onSend} />);
		await user.type(field(), "にほん");
		fireEvent.keyDown(field(), { key: "Enter", isComposing: true });
		expect(onSend).not.toHaveBeenCalled();
		expect(field().value).toBe("にほん");
	});

	test("without onSend, Enter breaks the line and the text stays", async () => {
		const user = userEvent.setup();
		render(<ComposerField aria-label="Nachricht" placeholder="Nachricht …" />);
		const plain = screen.getByRole<HTMLTextAreaElement>("textbox");
		await user.type(plain, "Hallo{Enter}Welt");
		expect(plain.value).toBe("Hallo\nWelt");
	});

	test("an empty field does not send", async () => {
		const user = userEvent.setup();
		const onSend = mock((_text: string) => {});
		render(<Page onSend={onSend} />);
		await user.click(field());
		await user.keyboard("  {Enter}");
		expect(onSend).not.toHaveBeenCalled();
	});
});

describe("ComposerField: the lists after / and @", () => {
	test("/ opens the page's list, reports the query and keeps the focus in the field", async () => {
		const user = userEvent.setup();
		const onQuery = mock((_query: ComposerQuery | null) => {});
		render(<Page onQuery={onQuery} />);
		expect(field().getAttribute("aria-expanded")).toBe("false");
		await user.type(field(), "Bitte /re");
		expect(onQuery).toHaveBeenLastCalledWith({
			trigger: "/",
			start: 6,
			query: "re",
		});
		const list = screen.getByRole("listbox", { name: "Befehle und Skills" });
		expect(field().getAttribute("aria-expanded")).toBe("true");
		expect(field().getAttribute("aria-controls")).toBe(list.id);
		// The component does not filter: every hit of the page shows.
		expect(screen.getAllByRole("option")).toHaveLength(3);
		const first = screen.getByRole("option", { selected: true });
		expect(first.textContent).toContain("/review");
		expect(field().getAttribute("aria-activedescendant")).toBe(first.id);
		expect(document.activeElement).toBe(field());
	});

	test("the arrows move the selection and Enter chooses: the typed /… becomes the command plus a space", async () => {
		const user = userEvent.setup();
		const onSend = mock((_text: string) => {});
		render(<Page onSend={onSend} />);
		await user.type(field(), "Bitte /re");
		await user.keyboard("{ArrowDown}{ArrowDown}");
		expect(selected()).toContain("/cutting-releases");
		await user.keyboard("{ArrowUp}");
		expect(selected()).toContain("/reviewing-changes");
		await user.keyboard("{Enter}");
		expect(onSend).not.toHaveBeenCalled();
		expect(field().value).toBe("Bitte /reviewing-changes ");
		expect(field().selectionStart).toBe(25);
		expect(field().getAttribute("aria-expanded")).toBe("false");
		expect(screen.queryByRole("listbox")).toBeNull();
		expect(document.activeElement).toBe(field());
	});

	test("Tab chooses the selected hit", async () => {
		const user = userEvent.setup();
		render(<Page />);
		await user.type(field(), "/");
		await user.keyboard("{Tab}");
		expect(field().value).toBe("/review ");
		expect(document.activeElement).toBe(field());
	});

	test("a click on a hit chooses it and the focus stays in the field", async () => {
		const user = userEvent.setup();
		render(<Page />);
		await user.type(field(), "/cut");
		await user.click(screen.getByRole("option", { name: /cutting-releases/ }));
		expect(field().value).toBe("/cutting-releases ");
		expect(document.activeElement).toBe(field());
	});

	test("Escape closes the list and keeps the text", async () => {
		const user = userEvent.setup();
		const onQuery = mock((_query: ComposerQuery | null) => {});
		render(<Page onQuery={onQuery} />);
		await user.type(field(), "/re");
		await user.keyboard("{Escape}");
		expect(screen.queryByRole("listbox")).toBeNull();
		expect(field().getAttribute("aria-expanded")).toBe("false");
		expect(field().value).toBe("/re");
		expect(onQuery).toHaveBeenLastCalledWith(null);
	});

	test("moving the caret before the sign closes the list", async () => {
		const user = userEvent.setup();
		render(<Page />);
		await user.type(field(), "Bitte /re");
		await user.keyboard("{ArrowLeft}{ArrowLeft}{ArrowLeft}{ArrowLeft}");
		expect(screen.queryByRole("listbox")).toBeNull();
		await user.keyboard("{End}");
		expect(screen.getByRole("listbox")).toBeDefined();
	});

	test("a space after the query closes the list", async () => {
		const user = userEvent.setup();
		render(<Page />);
		await user.type(field(), "/re");
		expect(screen.getByRole("listbox")).toBeDefined();
		await user.keyboard(" ");
		expect(screen.queryByRole("listbox")).toBeNull();
	});

	test("in a team, @ opens the mention list and choosing puts the handle in", async () => {
		const user = userEvent.setup();
		render(<Page variant="team" />);
		await user.type(field(), "Danke. @re");
		expect(screen.getByRole("listbox", { name: "Erwähnen" })).toBeDefined();
		expect(selected()).toContain("Reviewer");
		await user.keyboard("{Enter}");
		expect(field().value).toBe("Danke. @reviewer ");
	});

	test("a start text with a sign opens the list, the caret at its end", () => {
		render(
			<ComposerField
				aria-label="Nachricht"
				placeholder="Nachricht …"
				defaultValue="/re"
				hits={{ "aria-label": "Befehle und Skills", options: commands }}
				onQuery={() => {}}
			/>,
		);
		expect(screen.getByRole("listbox")).toBeDefined();
		expect(field().selectionStart).toBe(3);
	});

	test("outside a team, @ opens nothing", async () => {
		const user = userEvent.setup();
		const onQuery = mock((_query: ComposerQuery | null) => {});
		render(<Page onQuery={onQuery} />);
		await user.type(field(), "@re");
		expect(onQuery).not.toHaveBeenCalled();
		expect(screen.queryByRole("listbox")).toBeNull();
	});
});
