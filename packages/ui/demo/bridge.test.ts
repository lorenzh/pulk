import { describe, expect, test } from "bun:test";
import { envelope, readFrameMessage, readShellMessage } from "./bridge.ts";

const origin = "http://localhost:3000";
const shell = { name: "shell" };
const frame = { name: "frame" };

const fromShell = { source: shell, origin };
const fromFrame = { source: frame, origin };

describe("messages from the shell to the frame", () => {
	test("the frame accepts a selection and a focus request from its parent", () => {
		const select = envelope({ kind: "select", hash: "#/dialog?title=Pair" });
		expect(readShellMessage({ ...fromShell, data: select }, fromShell)).toEqual(
			{ kind: "select", hash: "#/dialog?title=Pair" },
		);
		const focus = envelope({ kind: "focus" });
		expect(readShellMessage({ ...fromShell, data: focus }, fromShell)).toEqual({
			kind: "focus",
		});
	});

	test("rejects another window, another origin and foreign or malformed data", () => {
		const select = envelope({ kind: "select", hash: "#/button" });
		const rejected = [
			{ ...fromFrame, data: select },
			{ ...fromShell, origin: "http://evil.example", data: select },
			{ ...fromShell, data: { kind: "select", hash: "#/button" } },
			{ ...fromShell, data: { ...select, kind: "navigate" } },
			{ ...fromShell, data: { ...select, hash: 42 } },
			{ ...fromShell, data: { ...select, hash: "javascript:alert(1)" } },
			{ ...fromShell, data: "select #/button" },
			{ ...fromShell, data: null },
		];
		for (const event of rejected) {
			expect(readShellMessage(event, fromShell)).toBeUndefined();
		}
	});
});

describe("messages from the frame to the shell", () => {
	test("the shell accepts ready, shown, F6 and a pointer entry from its frame", () => {
		for (const kind of ["ready", "shown", "f6", "entered"] as const) {
			const data = envelope({ kind });
			expect(readFrameMessage({ ...fromFrame, data }, fromFrame)).toEqual({
				kind,
			});
		}
	});

	test("rejects another window, another origin and the messages of the shell", () => {
		const ready = envelope({ kind: "ready" });
		const rejected = [
			{ ...fromShell, data: ready },
			{ ...fromFrame, origin: "null", data: ready },
			{ ...fromFrame, data: envelope({ kind: "focus" }) },
			{ ...fromFrame, data: { kind: "ready" } },
		];
		for (const event of rejected) {
			expect(readFrameMessage(event, fromFrame)).toBeUndefined();
		}
	});
});

describe("a missing window", () => {
	test("neither side accepts a message while its peer or the sender has no window", () => {
		const select = envelope({ kind: "select", hash: "#/button" });
		const ready = envelope({ kind: "ready" });
		const none = { source: null, origin };
		for (const [sender, peer] of [
			[none, none],
			[none, fromShell],
			[fromShell, none],
		] as const) {
			expect(
				readShellMessage({ ...sender, data: select }, peer),
			).toBeUndefined();
		}
		for (const [sender, peer] of [
			[none, none],
			[none, fromFrame],
			[fromFrame, none],
		] as const) {
			expect(
				readFrameMessage({ ...sender, data: ready }, peer),
			).toBeUndefined();
		}
	});
});
