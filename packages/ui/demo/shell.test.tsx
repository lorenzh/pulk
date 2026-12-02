import { afterEach, describe, expect, mock, test } from "bun:test";
import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Address } from "./address.ts";
import type { Connect, FrameMessage, ShellMessage } from "./bridge.ts";
import { stories } from "./cases.ts";
import { Catalog } from "./shell.tsx";
import { Meter } from "./story.fixture.tsx";
import {
	type Control,
	controlsFor,
	docsUrl,
	type Story,
	story,
} from "./story.ts";
import { phoneWidth, tabletWidth } from "./viewport.ts";

// The browser's address of the shell: a history of hashes, Back and Forward, and a link opened
// from outside, which the browser reports to the listeners.
function memoryAddress(initial: string) {
	const entries = [initial];
	let index = 0;
	const listeners = new Set<() => void>();
	const counts = { push: 0, replace: 0 };
	const move = async (to: number) => {
		index = to;
		await act(async () => {
			for (const listener of listeners) listener();
		});
	};
	const address: Address = {
		hash: () => entries[index] ?? "",
		replace: (hash) => {
			entries[index] = hash;
			counts.replace += 1;
		},
		push: (hash) => {
			entries.splice(index + 1, entries.length, hash);
			index += 1;
			counts.push += 1;
		},
		listen: (listener) => {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		},
	};
	return {
		address,
		counts,
		entries: () => entries.length,
		back: () => move(index - 1),
		forward: () => move(index + 1),
		open: (hash: string) => {
			entries.splice(index + 1, entries.length, hash);
			return move(index + 1);
		},
	};
}

// The frame's side of the shell's port: the frames the shell connected, what it sent them, and a
// way to answer.
function fakeFrame() {
	const sent: ShellMessage[] = [];
	const opened: { iframe: HTMLIFrameElement; hash: string }[] = [];
	let handler: ((message: FrameMessage) => void) | undefined;
	const connect: Connect = (iframe, hash) => {
		opened.push({ iframe, hash });
		return {
			send: (message) => {
				sent.push(message);
			},
			listen: (next) => {
				handler = next;
				return () => {
					handler = undefined;
				};
			},
		};
	};
	const emit = async (message: FrameMessage) => {
		await act(async () => handler?.(message));
	};
	const selections = () =>
		sent.flatMap((message) =>
			message.kind === "select" ? [message.hash] : [],
		);
	return { connect, sent, opened, emit, selections };
}

function open(hash: string, extra: readonly Story[] = []) {
	const location = memoryAddress(hash);
	const frame = fakeFrame();
	const user = userEvent.setup();
	render(
		<Catalog
			stories={[...stories, ...extra]}
			address={location.address}
			connect={frame.connect}
		/>,
	);
	return { location, frame, user };
}

const nav = () => screen.getByRole("navigation", { name: "Components" });
const navNames = () =>
	within(nav())
		.queryAllByRole("button")
		.map((item) => item.textContent);
const filter = () =>
	screen.getByRole("searchbox", { name: "Filter components" });
const title = () => screen.getByRole("heading", { level: 1 }).textContent;
const jsx = () => document.querySelector("pre")?.textContent ?? "";
const iframe = () => {
	const element = document.querySelector("iframe");
	if (!element) throw new Error("The frame is missing");
	return element;
};
const textbox = (name: string) =>
	screen.getByRole<HTMLInputElement>("textbox", { name });

function storyOf(slug: string): Story {
	const found = stories.find((entry) => entry.slug === slug);
	if (!found) throw new Error(`No story ${slug}`);
	return found;
}

const roles: Record<Control["type"], string> = {
	select: "combobox",
	boolean: "switch",
	text: "textbox",
	number: "textbox",
};

// A story whose only preset fixes every control: F6 has no control to go to.
const gaugeStory = story(Meter)<{ label: string }>({
	slug: "gauge",
	title: "Gauge",
	components: { Meter },
	controls: { label: { type: "text", required: true } },
	props: (args) => ({ unit: "px", value: 3, label: args.label }),
	render: (props) => <Meter {...props} />,
	presets: { only: { args: { label: "Gap" }, controls: [] } },
});

// A story with a number control and a required text: decimals are typed digit by digit.
const dialStory = story(Meter)<{ value: number; label: string }>({
	slug: "dial",
	title: "Dial",
	components: { Meter },
	controls: {
		value: { type: "number", min: 0, max: 100 },
		label: { type: "text", required: true },
	},
	props: (args) => ({ unit: "px", ...args }),
	render: (props) => <Meter {...props} />,
	presets: { default: { args: { value: 4, label: "Gap" } } },
});

const alphabetical = stories
	.map((entry) => entry.title)
	.sort((a, b) => a.localeCompare(b));

const originalClipboard = Object.getOwnPropertyDescriptor(
	navigator,
	"clipboard",
);
const originalMatchMedia = window.matchMedia;

afterEach(() => {
	cleanup();
	if (originalClipboard) {
		Object.defineProperty(navigator, "clipboard", originalClipboard);
	} else Reflect.deleteProperty(navigator, "clipboard");
	window.matchMedia = originalMatchMedia;
});

describe("the sidebar", () => {
	test("lists every registered group alphabetically and marks the open one", () => {
		open("#/button");
		expect(navNames()).toEqual(alphabetical);
		expect(alphabetical).toHaveLength(stories.length);
		const current = within(nav())
			.getAllByRole("button")
			.filter((item) => item.getAttribute("aria-current") === "page");
		expect(current.map((item) => item.textContent)).toEqual(["Button"]);
	});

	test("the filter narrows the list and says when nothing matches", async () => {
		const { user } = open("#/button");
		await user.type(filter(), "dia");
		expect(navNames()).toEqual(["Dialog"]);
		await user.clear(filter());
		await user.type(filter(), "zzz");
		expect(navNames()).toEqual([]);
		expect(
			screen.getByRole("heading", { name: "No matching component" }),
		).toBeDefined();
	});

	test("a component opens as a history entry, and Back and Forward return", async () => {
		const { location, frame, user } = open("#/button");
		await user.click(within(nav()).getByRole("button", { name: "Dialog" }));
		expect(location.address.hash()).toBe("#/dialog");
		expect(location.counts.push).toBe(1);
		expect(title()).toBe("Dialog");
		await location.back();
		expect(title()).toBe("Button");
		expect(
			within(nav())
				.getByRole("button", { name: "Button" })
				.getAttribute("aria-current"),
		).toBe("page");
		await location.forward();
		expect(title()).toBe("Dialog");
		expect(frame.opened).toHaveLength(1);
	});

	test("a stale link names the missing component and keeps filter and sidebar", async () => {
		const { location, user } = open("#/gone?theme=dark");
		expect(
			screen.getByRole("heading", { name: "Component not found" }),
		).toBeDefined();
		expect(screen.getByText(/gone/)).toBeDefined();
		expect(filter()).toBeDefined();
		expect(navNames()).toEqual(alphabetical);
		await user.click(within(nav()).getByRole("button", { name: "Button" }));
		expect(title()).toBe("Button");
		await location.open("#/retired");
		expect(
			screen.getByRole("heading", { name: "Component not found" }),
		).toBeDefined();
	});

	test("an empty address opens the first group without a history entry", () => {
		const { location } = open("");
		const first = [...stories].sort((a, b) =>
			a.title.localeCompare(b.title),
		)[0];
		expect(location.address.hash()).toBe(`#/${first?.slug}`);
		expect(location.counts.push).toBe(0);
		expect(location.entries()).toBe(1);
	});
});

describe("a component page", () => {
	test("every group names its component, hx classes, docs section, controls and JSX", () => {
		for (const entry of stories) {
			const { location, frame } = open(`#/${entry.slug}`);
			const { fallback } = entry;
			expect(title()).toBe(entry.title);
			for (const name of entry.hx) expect(screen.getByText(name)).toBeDefined();
			expect(
				screen
					.getByRole("link", { name: "Design system" })
					.getAttribute("href"),
			).toBe(docsUrl(entry.anchor));
			for (const key of controlsFor(fallback, "desktop")) {
				const control = entry.controls[key];
				if (!control) throw new Error(`No control ${key}`);
				expect(
					screen.getByRole(roles[control.type], { name: key }),
				).toBeDefined();
			}
			expect(jsx()).toBe(entry.code(fallback.name, fallback.args));
			expect(location.address.hash()).toBe(`#/${entry.slug}`);
			expect(frame.opened[0]?.hash).toBe(`#/${entry.slug}`);
			cleanup();
		}
	});

	test("a shared link restores preset, controls, code, theme and device", () => {
		const hash =
			"#/button?preset=outline&size=sm&children=Long+outline+label&theme=dark&device=tablet";
		const { location, frame } = open(hash);
		const presets = screen.getByRole("tablist", { name: "Presets" });
		expect(
			within(presets)
				.getByRole("tab", { name: "outline" })
				.getAttribute("aria-selected"),
		).toBe("true");
		expect(screen.getByRole("combobox", { name: "size" }).textContent).toBe(
			"sm",
		);
		expect(textbox("children").value).toBe("Long outline label");
		expect(
			screen.getByRole("radio", { name: "Dark" }).getAttribute("aria-checked"),
		).toBe("true");
		expect(
			screen
				.getByRole("radio", { name: "Tablet" })
				.getAttribute("aria-checked"),
		).toBe("true");
		expect(jsx()).toContain('variant="outline"');
		expect(jsx()).toContain('size="sm"');
		expect(jsx()).toContain("Long outline label");
		expect(iframe().style.width).toBe(`${tabletWidth}px`);
		expect(location.address.hash()).toBe(hash);
		expect(frame.opened[0]?.hash).toBe(hash);
	});

	test("a stale value is normalized in place, without a history entry", () => {
		const { location } = open("#/button?size=riesig&theme=dark");
		expect(location.address.hash()).toBe("#/button?theme=dark");
		expect(location.counts.push).toBe(0);
		expect(screen.getByRole("combobox", { name: "size" }).textContent).toBe(
			"default",
		);
	});

	test("choosing a preset replaces the edits with its values", async () => {
		const { location, user } = open("#/button");
		await user.clear(textbox("children"));
		await user.type(textbox("children"), "Ship it");
		await user.click(screen.getByRole("tab", { name: "outline" }));
		expect(textbox("children").value).toBe("Deny");
		expect(jsx()).toContain("Deny");
		expect(jsx()).not.toContain("Ship it");
		await waitFor(() =>
			expect(location.address.hash()).toBe("#/button?preset=outline"),
		);
	});

	test("typing updates code, link and frame without a history entry and keeps the focus", async () => {
		const { location, frame, user } = open("#/button");
		const frameElement = iframe();
		await frame.emit({ kind: "ready" });
		const input = textbox("children");
		await user.clear(input);
		await user.type(input, "Long label");
		expect(document.activeElement).toBe(input);
		expect(jsx()).toContain("Long label");
		await waitFor(() =>
			expect(location.address.hash()).toBe("#/button?children=Long+label"),
		);
		expect(location.counts.push).toBe(0);
		expect(location.entries()).toBe(1);
		expect(frame.selections().at(-1)).toBe("#/button?children=Long+label");
		expect(frame.opened).toHaveLength(1);
		expect(iframe()).toBe(frameElement);
	});

	test("a temporary invalid input keeps the last valid example until it is valid", async () => {
		const { location, user } = open("#/button?preset=icon");
		const label = textbox("aria-label");
		await user.clear(label);
		expect(screen.getByRole("alert").textContent).toBe(
			"An icon button needs a label.",
		);
		expect(label.getAttribute("aria-invalid")).toBe("true");
		expect(jsx()).toContain('aria-label="Details"');
		expect(location.address.hash()).toBe("#/button?preset=icon");
		await user.type(label, "Info");
		expect(screen.queryByRole("alert")).toBeNull();
		expect(jsx()).toContain('aria-label="Info"');
		await waitFor(() =>
			expect(location.address.hash()).toBe(
				"#/button?preset=icon&aria-label=Info",
			),
		);
	});

	test("a decimal is typed digit by digit, and field, code, link and frame agree", async () => {
		const { location, frame, user } = open("#/dial", [dialStory]);
		await frame.emit({ kind: "ready" });
		const input = textbox("value");
		await user.clear(input);
		await user.type(input, "0.0");
		expect(input.value).toBe("0.0");
		expect(screen.queryByRole("alert")).toBeNull();
		expect(jsx()).toBe(dialStory.code("default", { value: 0, label: "Gap" }));
		expect(location.address.hash()).toBe("#/dial?value=0");
		expect(frame.selections().at(-1)).toBe("#/dial?value=0");
		await user.type(input, "5");
		expect(input.value).toBe("0.05");
		expect(screen.queryByRole("alert")).toBeNull();
		expect(jsx()).toBe(
			dialStory.code("default", { value: 0.05, label: "Gap" }),
		);
		expect(location.address.hash()).toBe("#/dial?value=0.05");
		expect(frame.selections().at(-1)).toBe("#/dial?value=0.05");
	});

	test("an invalid field does not hold back a valid edit of another field", async () => {
		const { location, user } = open("#/dial", [dialStory]);
		const value = textbox("value");
		await user.clear(value);
		await user.type(value, "abc");
		expect(screen.getByRole("alert")).toBeDefined();
		const label = textbox("label");
		await user.clear(label);
		await user.type(label, "Size");
		expect(jsx()).toBe(dialStory.code("default", { value: 4, label: "Size" }));
		expect(location.address.hash()).toBe("#/dial?label=Size");
		expect(value.value).toBe("abc");
		expect(value.getAttribute("aria-invalid")).toBe("true");
		await user.clear(value);
		await user.type(value, "12");
		expect(screen.queryByRole("alert")).toBeNull();
		expect(location.address.hash()).toBe("#/dial?value=12&label=Size");
	});

	test("every edit is in the address at once, so a reload right after typing keeps it", async () => {
		const { location } = open("#/dial", [dialStory]);
		const input = textbox("value");
		for (const raw of ["4", "42", "42.", "42.0"]) {
			fireEvent.change(input, { target: { value: raw } });
		}
		expect(location.address.hash()).toBe("#/dial?value=42");
		expect(location.counts.replace).toBe(1);
		expect(location.counts.push).toBe(0);
		expect(location.entries()).toBe(1);
		const reloaded = location.address.hash();
		cleanup();
		open(reloaded, [dialStory]);
		expect(textbox("value").value).toBe("42");
		expect(jsx()).toBe(dialStory.code("default", { value: 42, label: "Gap" }));
	});

	test("the switch and the select commit their values", async () => {
		const { location, user } = open("#/button");
		await user.click(screen.getByRole("switch", { name: "disabled" }));
		expect(jsx()).toContain("disabled");
		screen.getByRole("combobox", { name: "size" }).focus();
		await user.keyboard("{Enter}");
		await user.keyboard("{ArrowDown}");
		await user.keyboard("{Enter}");
		expect(jsx()).toContain('size="lg"');
		await waitFor(() =>
			expect(location.address.hash()).toBe("#/button?size=lg&disabled=true"),
		);
	});

	test("a select offers only the values its preset accepts", async () => {
		const { location, user } = open("#/option-card");
		const value = () => screen.getByRole("combobox", { name: "value" });
		const choices = async () => {
			value().focus();
			await user.keyboard("{Enter}");
			const listed = screen
				.getAllByRole("option")
				.map((option) => option.textContent);
			await user.keyboard("{Escape}");
			return listed;
		};
		expect(await choices()).toEqual(["studio-mac", "build-box", "laptop"]);
		await user.click(screen.getByRole("tab", { name: "harness" }));
		expect(await choices()).toEqual(["claude", "codex", "cursor"]);
		value().focus();
		await user.keyboard("{Enter}");
		await user.keyboard("{ArrowDown}");
		await user.keyboard("{Enter}");
		expect(screen.queryByRole("alert")).toBeNull();
		expect(value().textContent).toBe("codex");
		expect(jsx()).toContain('useState("codex")');
		await waitFor(() =>
			expect(location.address.hash()).toBe(
				"#/option-card?preset=harness&value=codex",
			),
		);
	});

	test("a value of another preset in a link falls back to the preset's own", () => {
		const harness = open("#/option-card?preset=harness&value=laptop");
		expect(harness.location.address.hash()).toBe(
			"#/option-card?preset=harness",
		);
		expect(screen.getByRole("combobox", { name: "value" }).textContent).toBe(
			"claude",
		);
		cleanup();

		const machine = open("#/option-card?value=codex");
		expect(machine.location.address.hash()).toBe("#/option-card");
		expect(screen.getByRole("combobox", { name: "value" }).textContent).toBe(
			"studio-mac",
		);
	});

	test("clicking and retyping the Dialog title updates its complete JSX and keeps the focus", async () => {
		const { frame, user } = open("#/dialog");
		await frame.emit({ kind: "ready" });
		const input = textbox("title");
		await user.click(input);
		await user.clear(input);
		await user.type(input, "Pair a machine");
		expect(document.activeElement).toBe(input);
		const dialog = storyOf("dialog");
		expect(jsx()).toBe(
			dialog.code("default", {
				...dialog.fallback.args,
				title: "Pair a machine",
			}),
		);
		for (const part of [
			"Pair a machine",
			"pulk pair 7KQ2-M9XD",
			"Cancel",
			"Done",
		]) {
			expect(jsx()).toContain(part);
		}
		expect(jsx()).not.toContain("data-part");
		expect(frame.selections().at(-1)).toBe("#/dialog?title=Pair+a+machine");
	});

	test("Copy writes the JSX the page shows", async () => {
		open("#/dialog");
		const writeText = mock(() => Promise.resolve());
		Object.defineProperty(navigator, "clipboard", {
			configurable: true,
			value: { writeText },
		});
		await act(async () => {
			fireEvent.click(screen.getByRole("button", { name: "Copy" }));
		});
		expect(writeText).toHaveBeenCalledWith(jsx());
		expect(jsx()).toContain("Connect a machine");
	});
});

describe("the canvas", () => {
	test("the toolbar sets theme and device, and the frame takes the device width", async () => {
		const { location, frame, user } = open("#/button");
		await frame.emit({ kind: "ready" });
		expect(iframe().style.width).toBe("100%");
		await user.click(screen.getByRole("radio", { name: "Dark" }));
		await user.click(screen.getByRole("radio", { name: "Tablet" }));
		expect(iframe().style.width).toBe(`${tabletWidth}px`);
		await user.click(screen.getByRole("radio", { name: "Phone" }));
		expect(iframe().style.width).toBe(`${phoneWidth}px`);
		await waitFor(() =>
			expect(location.address.hash()).toBe("#/button?theme=dark&device=phone"),
		);
		expect(frame.selections().at(-1)).toBe("#/button?theme=dark&device=phone");
		expect([tabletWidth, phoneWidth]).toEqual([820, 390]);
		expect(frame.opened).toHaveLength(1);
	});

	test("the shell follows the system theme, the canvas the selected one", () => {
		window.matchMedia = (query: string) =>
			({
				matches: query === "(prefers-color-scheme: dark)",
				media: query,
				onchange: null,
				addEventListener: () => undefined,
				removeEventListener: () => undefined,
				addListener: () => undefined,
				removeListener: () => undefined,
				dispatchEvent: () => false,
			}) as MediaQueryList;
		const { frame } = open("#/button");
		const shell = document.querySelector("[data-shell]");
		expect(shell?.getAttribute("data-theme")).toBe("dark");
		expect(frame.opened[0]?.hash).toBe("#/button");
		expect(iframe().hasAttribute("data-theme")).toBe(false);
	});

	test("the frame gets the latest selection when it is ready", async () => {
		const { frame, user } = open("#/button");
		await user.clear(textbox("children"));
		await user.type(textbox("children"), "Early");
		await frame.emit({ kind: "ready" });
		expect(frame.sent.at(-1)).toEqual({
			kind: "select",
			hash: "#/button?children=Early",
		});
	});

	test("the focus returns to the shell control after the frame shows a new example", async () => {
		const { frame, user } = open("#/button");
		await frame.emit({ kind: "ready" });
		const item = within(nav()).getByRole("button", { name: "Dialog" });
		await user.click(item);
		expect(document.activeElement).toBe(item);
		item.blur();
		await frame.emit({ kind: "shown" });
		expect(document.activeElement).toBe(item);
	});

	test("a focus the frame takes by itself returns to the title edit and to the preset tab", async () => {
		const { frame, user } = open("#/dialog");
		await frame.emit({ kind: "ready" });
		const input = textbox("title");
		await user.click(input);
		await user.type(input, " now");
		iframe().focus();
		expect(document.activeElement).toBe(iframe());
		await frame.emit({ kind: "shown" });
		expect(document.activeElement).toBe(input);

		const list = screen.getByRole("tab", { name: "list" });
		await user.click(list);
		iframe().focus();
		await frame.emit({ kind: "shown" });
		expect(document.activeElement).toBe(list);
	});

	test("a late shown does not pull the user back after a pointer moved into the frame", async () => {
		const { frame, user } = open("#/dialog");
		await frame.emit({ kind: "ready" });
		const input = textbox("title");
		await user.click(input);
		await user.type(input, " now");
		iframe().focus();
		await frame.emit({ kind: "entered" });
		await frame.emit({ kind: "shown" });
		expect(document.activeElement).toBe(iframe());

		// Back in the shell, a focus the frame takes by itself is returned again.
		await user.click(input);
		await user.type(input, "!");
		iframe().focus();
		await frame.emit({ kind: "shown" });
		expect(document.activeElement).toBe(input);
	});

	test("a late shown does not pull the user back after Tab or Shift+Tab into the frame", async () => {
		const { frame, user } = open("#/button");
		await frame.emit({ kind: "ready" });
		const phone = screen.getByRole("radio", { name: "Phone" });
		await user.click(phone);
		fireEvent.keyDown(phone, { key: "Tab" });
		iframe().focus();
		await frame.emit({ kind: "shown" });
		expect(document.activeElement).toBe(iframe());

		const outline = screen.getByRole("tab", { name: "outline" });
		await user.click(outline);
		fireEvent.keyDown(outline, { key: "Tab", shiftKey: true });
		iframe().focus();
		await frame.emit({ kind: "shown" });
		expect(document.activeElement).toBe(iframe());
	});

	test("at startup the focus returns to the control the user is in", async () => {
		const { frame } = open("#/dialog");
		filter().focus();
		filter().blur();
		await frame.emit({ kind: "ready" });
		expect(document.activeElement).toBe(filter());
	});
});

describe("F6", () => {
	test("the shell shows the shortcut by the canvas and describes the frame with it", () => {
		open("#/dialog");
		const hint = screen.getByText(/F6/);
		const frameElement = screen.getByTitle("Preview");
		expect(frameElement).toBe(iframe());
		expect(frameElement.getAttribute("aria-describedby")).toBe(hint.id);
		expect(frameElement.getAttribute("aria-keyshortcuts")).toBe("F6");
		expect(textbox("title").getAttribute("aria-keyshortcuts")).toBe("F6");
	});

	test("F6 from the open Dialog goes to its title, F6 from the title back to the frame", async () => {
		const { frame } = open("#/dialog");
		await frame.emit({ kind: "ready" });
		await frame.emit({ kind: "f6" });
		const input = textbox("title");
		expect(document.activeElement).toBe(input);
		expect(fireEvent.keyDown(input, { key: "F6" })).toBe(false);
		expect(frame.sent.at(-1)).toEqual({ kind: "focus" });
		input.blur();
		await frame.emit({ kind: "shown" });
		expect(document.activeElement).not.toBe(input);
	});

	test("on other stories F6 goes to the last used control, else the first, else the presets", async () => {
		const { frame, user } = open("#/button");
		await frame.emit({ kind: "ready" });
		await frame.emit({ kind: "f6" });
		expect(document.activeElement).toBe(
			screen.getByRole("combobox", { name: "variant" }),
		);
		await user.click(textbox("children"));
		await user.click(filter());
		await frame.emit({ kind: "f6" });
		expect(document.activeElement).toBe(textbox("children"));
		cleanup();

		const fixed = open("#/gauge", [gaugeStory]);
		await fixed.frame.emit({ kind: "ready" });
		await fixed.frame.emit({ kind: "f6" });
		expect(document.activeElement).toBe(
			screen.getByRole("tab", { name: "only" }),
		);
	});
});

test("the Logo source follows name edits, reloads and the selected device", async () => {
	const { location } = open("#/logo?preset=auth&device=tablet");
	expect(jsx()).toContain('device="tablet"');
	fireEvent.change(textbox("name"), { target: { value: 'Pulk & "friends"' } });
	const hash = location.address.hash();
	expect(hash).toBe(
		"#/logo?preset=auth&name=Pulk+%26+%22friends%22&device=tablet",
	);
	expect(jsx()).toContain(String.raw`name={"Pulk & \"friends\""}`);
	cleanup();

	const reloaded = open(hash);
	expect(textbox("name").value).toBe('Pulk & "friends"');
	await reloaded.user.click(screen.getByRole("radio", { name: "Phone" }));
	expect(jsx()).toContain('device="mobile"');
	await reloaded.location.open("#/logo?preset=unknown&name=ignored");
	expect(screen.queryByRole("textbox", { name: "name" })).toBeNull();
	expect(jsx()).toContain('size="sidebar"');
	expect(jsx()).not.toContain("ignored");
});
