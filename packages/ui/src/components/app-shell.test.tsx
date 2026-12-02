import { afterEach, expect, mock, test } from "bun:test";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { AppShell, type AppShellProps } from "../index.ts";

afterEach(cleanup);

const base: AppShellProps = {
	device: "desktop",
	title: "Seitentitel",
	brand: "pulk",
	navigation: "Bots",
	account: "Sam",
	navigationLabel: "Navigation",
	children: "Page content",
};

test("the shell resolves controlled navigation on every render", () => {
	const { container, rerender, getByRole } = render(
		<AppShell {...base} device="tablet" />,
	);
	const root = container.firstElementChild;
	expect(root?.getAttribute("data-nav")).toBe("rail");
	rerender(<AppShell {...base} device="mobile" />);
	expect(root?.getAttribute("data-nav")).toBe("closed");
	const matrix = {
		open: ["open", "open", "open"],
		rail: ["rail", "rail", "closed"],
		closed: ["open", "rail", "closed"],
	} as const;
	for (const nav of ["open", "rail", "closed"] as const) {
		for (const [i, device] of (
			["desktop", "tablet", "mobile", "desktop"] as const
		).entries()) {
			rerender(<AppShell {...base} device={device} nav={nav} />);
			expect(root?.getAttribute("data-device")).toBe(device);
			expect(root?.getAttribute("data-nav")).toBe(matrix[nav][i % 3]);
		}
	}
	expect(getByRole("heading", { name: "Seitentitel" })).toBeTruthy();
});

test("panel width and ARIA follow the supplied value even when resizing is declined", () => {
	const request = mock();
	const panel = {
		title: "Bot details",
		close: <button type="button">Close</button>,
		children: "Details",
		resizeLabel: "Resize side panel",
	};
	const { rerender, getByRole, queryByRole } = render(
		<AppShell {...base} panel={panel} />,
	);
	for (const [raw, width] of [
		[NaN, 360],
		[Infinity, 360],
		[-10, 320],
		[900, 560],
		[420, 420],
	] as const) {
		rerender(
			<AppShell
				{...base}
				panel={panel}
				panelWidth={raw}
				onPanelWidthChange={request}
			/>,
		);
		const grip = getByRole("separator", { name: "Resize side panel" });
		expect(grip.getAttribute("aria-orientation")).toBe("vertical");
		expect(grip.getAttribute("aria-valuemin")).toBe("320");
		expect(grip.getAttribute("aria-valuemax")).toBe("560");
		expect(grip.getAttribute("aria-valuenow")).toBe(String(width));
		fireEvent.keyDown(grip, { key: "ArrowLeft" });
		expect(request).toHaveBeenLastCalledWith(Math.min(width + 16, 560));
		fireEvent.keyDown(grip, { key: "ArrowRight" });
		expect(request).toHaveBeenLastCalledWith(Math.max(width - 16, 320));
		expect(
			getByRole("complementary", { name: "Bot details" }).style.width,
		).toBe(`${width}px`);
		expect(grip.getAttribute("aria-valuenow")).toBe(String(width));
	}
	rerender(<AppShell {...base} device="mobile" panel={panel} />);
	expect(queryByRole("separator")).toBeNull();
	expect(getByRole("complementary", { name: "Bot details" }).style.width).toBe(
		"",
	);
});

test("the captured pointer requests a clamped width from its starting position", () => {
	const resize = mock();
	const { getByRole } = render(
		<AppShell
			{...base}
			panel={{
				title: "Details",
				resizeLabel: "Resize",
				close: "Close",
				children: "Panel content",
			}}
			onPanelWidthChange={resize}
		/>,
	);
	const grip = getByRole("separator");
	expect(grip.getAttribute("aria-valuenow")).toBe("360");
	grip.setPointerCapture = mock();
	fireEvent.pointerDown(grip, { button: 0, pointerId: 7, clientX: 700 });
	expect(grip.setPointerCapture).toHaveBeenCalledWith(7);
	fireEvent.pointerMove(grip, { pointerId: 6, clientX: 600 });
	expect(resize).not.toHaveBeenCalled();
	fireEvent.pointerMove(grip, { pointerId: 7, clientX: 600 });
	expect(resize).toHaveBeenLastCalledWith(460);
	fireEvent.pointerMove(grip, { pointerId: 7, clientX: 200 });
	expect(resize).toHaveBeenLastCalledWith(560);
	fireEvent.lostPointerCapture(grip, { pointerId: 7 });
	fireEvent.pointerMove(grip, { pointerId: 7, clientX: 800 });
	expect(resize).toHaveBeenCalledTimes(2);
	expect(grip.getAttribute("aria-valuenow")).toBe("360");
});
