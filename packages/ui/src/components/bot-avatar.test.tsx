import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import {
	type AvatarAccessory,
	type AvatarColor,
	BotAvatar,
	type BotAvatarSize,
} from "../index.ts";

afterEach(cleanup);

const accessories: AvatarAccessory[] = [
	"ohne",
	"schal",
	"muetze",
	"brille",
	"kopfhoerer",
	"fliege",
	"schopf",
	"helm",
];

const colors: AvatarColor[] = [
	"bernstein",
	"gletscher",
	"koralle",
	"violett",
	"gruen",
	"rosa",
	"gelb",
	"orange",
];

function tile(container: HTMLElement): HTMLElement {
	const el = container.firstElementChild;
	if (!(el instanceof HTMLElement)) throw new Error("no avatar rendered");
	return el;
}

describe("BotAvatar", () => {
	test("the figure is hidden from assistive technology and carries no text", () => {
		const { container } = render(
			<BotAvatar accessory="brille" color="violett" state="waiting" />,
		);
		const avatar = tile(container);
		expect(avatar.getAttribute("aria-hidden")).toBe("true");
		expect(avatar.textContent).toBe("");
		expect(avatar.querySelector("svg")?.getAttribute("viewBox")).toBe(
			"8 0 48 48",
		);
	});

	test("each of the 8 accessories draws its own shapes on the base figure", () => {
		const figures = accessories.map((accessory) => {
			const { container, unmount } = render(
				<BotAvatar accessory={accessory} color="bernstein" state="idle" />,
			);
			const svg = tile(container).querySelector("svg")?.innerHTML ?? "";
			unmount();
			return svg;
		});
		expect(new Set(figures).size).toBe(8);
		// The base figure (`ohne`) is part of every figure.
		const [none = "", ...rest] = figures;
		for (const figure of rest)
			expect(figure.length).toBeGreaterThan(none.length);
	});

	test("each of the 8 colours gives its own tile", () => {
		const tiles = colors.map((color) => {
			const { container, unmount } = render(
				<BotAvatar accessory="schal" color={color} state="idle" />,
			);
			const look = tile(container).className;
			unmount();
			return look;
		});
		expect(new Set(tiles).size).toBe(8);
	});

	test("the mark at the bottom right shows the state, and loading replaces it", () => {
		const { container, rerender } = render(
			<BotAvatar accessory="ohne" color="gletscher" state="working" />,
		);
		const mark = () => tile(container).querySelector(":scope > span");
		expect(mark()?.getAttribute("data-state")).toBe("working");
		rerender(
			<BotAvatar accessory="ohne" color="gletscher" state="working" loading />,
		);
		expect(mark()?.getAttribute("data-state")).toBe("loading");
	});

	test("the mark changes its state on the same element", () => {
		const { container, rerender } = render(
			<BotAvatar accessory="ohne" color="gletscher" state="working" />,
		);
		const before = tile(container).querySelector(":scope > span");
		rerender(<BotAvatar accessory="ohne" color="gletscher" state="done" />);
		const after = tile(container).querySelector(":scope > span");
		expect(after).toBe(before);
		expect(after?.getAttribute("data-state")).toBe("done");
	});

	test("bare shows no mark", () => {
		const { container } = render(
			<BotAvatar accessory="ohne" color="gletscher" state="working" bare />,
		);
		expect(tile(container).querySelector(":scope > span")).toBeNull();
	});

	test("offline gives the tile the offline look and closes the eyes", () => {
		const { container } = render(
			<BotAvatar accessory="helm" color="orange" state="offline" />,
		);
		const avatar = tile(container);
		const open = render(
			<BotAvatar accessory="helm" color="orange" state="idle" />,
		);
		expect(avatar.dataset.state).toBe("offline");
		const eyes = (el: HTMLElement) =>
			el.querySelector("svg g g")?.getAttribute("class");
		expect(eyes(avatar)).not.toBe(eyes(tile(open.container)));
		expect(avatar.className).not.toBe(tile(open.container).className);
	});

	test("static marks the tile as still and keeps the mark", () => {
		const { container } = render(
			<BotAvatar accessory="ohne" color="gelb" state="thinking" static />,
		);
		const avatar = tile(container);
		expect(avatar.dataset.state).toBe("static");
		expect(
			avatar.querySelector(":scope > span")?.getAttribute("data-state"),
		).toBe("thinking");
	});

	test("the four sizes give four different tiles", () => {
		const sizes: BotAvatarSize[] = ["sm", "default", "lg", "xl"];
		const looks = sizes.map((size) => {
			const { container, unmount } = render(
				<BotAvatar size={size} accessory="ohne" color="rosa" state="idle" />,
			);
			const look = tile(container).className;
			unmount();
			return look;
		});
		expect(new Set(looks).size).toBe(4);
	});

	test("the photo variant shows the photo with an empty alt instead of the figure", () => {
		const { container } = render(
			<BotAvatar variant="photo" src="/bots/reviewer.png" state="done" />,
		);
		const avatar = tile(container);
		const img = avatar.querySelector("img");
		expect(img?.getAttribute("src")).toBe("/bots/reviewer.png");
		expect(img?.getAttribute("alt")).toBe("");
		expect(avatar.querySelector("svg")).toBeNull();
		expect(
			avatar.querySelector(":scope > span")?.getAttribute("data-state"),
		).toBe("done");
	});

	test("the human variant shows the initial it is given, without a mark", () => {
		const { container } = render(<BotAvatar variant="human">L</BotAvatar>);
		const avatar = tile(container);
		expect(screen.getByText("L")).toBe(avatar);
		expect(avatar.querySelector("span")).toBeNull();
	});

	test("the human variant can show a photo instead of the initial", () => {
		const { container } = render(
			<BotAvatar variant="human" src="/people/lena.png" />,
		);
		expect(tile(container).querySelector("img")?.getAttribute("alt")).toBe("");
	});
});

// AC6: the accessories and colours are closed sets; a human has no state (`bun run typecheck`).
export function rejectedAvatars() {
	return [
		// @ts-expect-error an accessory outside the 8 of the design system
		<BotAvatar key="a" accessory="hut" color="rosa" state="idle" />,
		// @ts-expect-error a colour outside the 8 of the design system
		<BotAvatar key="c" accessory="ohne" color="blau" state="idle" />,
		// @ts-expect-error loading is not a state
		<BotAvatar key="s" accessory="ohne" color="rosa" state="loading" />,
		// @ts-expect-error a human avatar has no mark
		<BotAvatar key="h" variant="human" state="idle">
			L
		</BotAvatar>,
		// @ts-expect-error a human avatar needs its initial or a photo
		<BotAvatar key="e" variant="human" />,
	];
}
