import {
	afterEach,
	beforeEach,
	describe,
	expect,
	jest,
	mock,
	test,
} from "bun:test";
import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
} from "@testing-library/react";
import { CodeBlock, InlineCode } from "../index.ts";

const pairing = [
	{ text: "curl -fsSL https://get.pulk.example | sh", command: true },
	{
		text: "pulkd pair --hub https://hub.example --code 7KQ2-M9XD",
		command: true,
	},
] as const;

const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");

function stubClipboard(writeText: (text: string) => Promise<void>) {
	Object.defineProperty(navigator, "clipboard", {
		configurable: true,
		value: { writeText },
	});
}

function renderPairing() {
	return render(
		<CodeBlock
			title="Terminal"
			copyLabel="Copy"
			copiedLabel="Copied"
			lines={pairing}
		/>,
	);
}

// Clicks Copy and lets the promise of the clipboard settle.
async function copy() {
	await act(async () => {
		fireEvent.click(screen.getByRole("button", { name: "Copy" }));
	});
}

beforeEach(() => {
	jest.useFakeTimers();
});

afterEach(() => {
	cleanup();
	jest.useRealTimers();
	if (original) Object.defineProperty(navigator, "clipboard", original);
	else Reflect.deleteProperty(navigator, "clipboard");
});

describe("CodeBlock", () => {
	test("shows its title, a copy button named by its prop and the commands after a prompt", () => {
		const { container } = renderPairing();
		expect(screen.getByText("Terminal")).toBeDefined();
		expect(screen.getByRole("button", { name: "Copy" })).toBeDefined();
		expect(container.querySelector("pre")?.textContent).toBe(
			"$ curl -fsSL https://get.pulk.example | sh\n$ pulkd pair --hub https://hub.example --code 7KQ2-M9XD",
		);
	});

	test("without a head it shows only the code, without a button", () => {
		const { container } = render(
			<CodeBlock lines={[{ text: "const limit = 100;" }]} />,
		);
		expect(screen.queryByRole("button")).toBeNull();
		expect(container.querySelector("pre")?.textContent).toBe(
			"const limit = 100;",
		);
	});

	test("Copy writes the code without the prompts, shows Copied for 2 seconds, then Copy again", async () => {
		const writeText = mock(() => Promise.resolve());
		stubClipboard(writeText);
		renderPairing();
		await copy();
		expect(writeText).toHaveBeenCalledWith(
			"curl -fsSL https://get.pulk.example | sh\npulkd pair --hub https://hub.example --code 7KQ2-M9XD",
		);
		expect(screen.getByRole("button", { name: "Copied" })).toBeDefined();
		act(() => jest.advanceTimersByTime(1999));
		expect(screen.getByRole("button", { name: "Copied" })).toBeDefined();
		act(() => jest.advanceTimersByTime(1));
		expect(screen.getByRole("button", { name: "Copy" })).toBeDefined();
	});

	test("a refused clipboard keeps Copy and nothing throws", async () => {
		const writeText = mock(() => Promise.reject(new Error("denied")));
		stubClipboard(writeText);
		renderPairing();
		await copy();
		expect(writeText).toHaveBeenCalledTimes(1);
		expect(screen.getByRole("button", { name: "Copy" })).toBeDefined();
	});

	test("without a clipboard (a page served over http) it keeps Copy and nothing throws", async () => {
		Object.defineProperty(navigator, "clipboard", {
			configurable: true,
			value: undefined,
		});
		renderPairing();
		await copy();
		expect(screen.getByRole("button", { name: "Copy" })).toBeDefined();
	});

	test("unmounting while it shows Copied clears its timer", async () => {
		stubClipboard(() => Promise.resolve());
		const { unmount } = renderPairing();
		await copy();
		expect(jest.getTimerCount()).toBe(1);
		unmount();
		expect(jest.getTimerCount()).toBe(0);
	});
});

describe("InlineCode", () => {
	test("renders its text as code", () => {
		render(<InlineCode>Retry-After</InlineCode>);
		expect(screen.getByText("Retry-After").tagName).toBe("CODE");
	});
});

// AC3: the head needs both texts of the copy button (`bun run typecheck`).
export function rejectedHead() {
	// @ts-expect-error: copiedLabel is required with a title
	return <CodeBlock title="Terminal" copyLabel="Copy" lines={pairing} />;
}
