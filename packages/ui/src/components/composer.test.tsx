import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
	Composer,
	ComposerAttach,
	ComposerBar,
	ComposerField,
	ComposerFoot,
	ComposerHint,
	ComposerMeter,
	ComposerPicker,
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
