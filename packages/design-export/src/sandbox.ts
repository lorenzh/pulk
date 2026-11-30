import { type Browser, chromium } from "playwright-core";
import { serializeValues } from "./serialize-values.ts";

// The boundary for a screen's script is an offline browser page: no network, page isolation, a
// Content-Security-Policy that allows no request. Chromium's OS sandbox is off (Playwright's
// default --no-sandbox), so this is not an OS-level sandbox.

const timeoutMs = 10_000;
const csp = "default-src 'none'; script-src 'unsafe-eval'";
const page = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${csp}">`;

export type SandboxResult = { json: string | undefined; log: string[] };

type PageInput = { script: string; serializer: string };

// Runs in the page. It must not use anything outside itself, and it avoids DOM types so that it
// does not depend on the DOM lib of tsconfig.json.
function runInPage(input: PageInput): string {
	class DCLogic {
		props: Record<string, unknown>;
		state: Record<string, unknown> = {};
		constructor(props: Record<string, unknown>) {
			this.props = props;
		}
		setState(update: unknown): void {
			const patch = typeof update === "function" ? update(this.state) : update;
			this.state = { ...this.state, ...(patch as Record<string, unknown>) };
		}
	}
	// Both new Function calls below run inside the offline browser page, never in Bun: the
	// screen's script needs dynamic code (docs/code-conventions.md, exception for this package).
	const makeComponent = new Function(
		"DCLogic",
		`${input.script}\nreturn Component;`,
	);
	const Component = makeComponent(DCLogic) as new (
		props: Record<string, unknown>,
	) => { renderVals(): unknown };
	const serialize = new Function(`return (${input.serializer});`)() as (
		value: unknown,
	) => unknown;
	return JSON.stringify(serialize(new Component({}).renderVals()));
}

// Runs in the page before the script: reports CSP refusals to the console.
function listenForViolations(): void {
	type Violation = { violatedDirective: string; blockedURI: string };
	const target = globalThis as unknown as {
		addEventListener(type: string, listener: (event: Violation) => void): void;
	};
	target.addEventListener("securitypolicyviolation", (event) => {
		console.warn(`csp refused ${event.violatedDirective} ${event.blockedURI}`);
	});
}

async function launch(): Promise<Browser> {
	const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
	try {
		return await chromium.launch({
			headless: true,
			...(executablePath ? { executablePath } : {}),
			args: [
				"--proxy-server=http://127.0.0.1:9",
				"--proxy-bypass-list=<-loopback>",
				"--force-webrtc-ip-handling-policy=disable_non_proxied_udp",
			],
		});
	} catch (error) {
		throw new Error(
			`could not launch Chromium; set PLAYWRIGHT_CHROMIUM_EXECUTABLE to a Chromium for playwright-core 1.63.0: ${(error as Error).message}`,
		);
	}
}

// Rejects first, so that the caller sees the timeout and not the closed page; the caller's
// finally block then closes the browser, which ends the script.
function timeout(): { promise: Promise<never>; clear: () => void } {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const promise = new Promise<never>((_, reject) => {
		timer = setTimeout(
			() =>
				reject(
					new Error(`screen script timed out after ${timeoutMs / 1000} s`),
				),
			timeoutMs,
		);
	});
	return { promise, clear: () => clearTimeout(timer) };
}

// Runs renderVals() of a screen's Component once, with empty props, in an offline browser page,
// and returns the serialized values as JSON text.
export async function runScreenScript(script: string): Promise<SandboxResult> {
	const log: string[] = [];
	const browser = await launch();
	const timer = timeout();
	try {
		const context = await browser.newContext({ offline: true });
		await context.route("**/*", (route) => {
			log.push(`blocked request ${route.request().url()}`);
			return route.abort();
		});
		const tab = await context.newPage();
		await tab.routeWebSocket(/.*/, (ws) => {
			log.push(`blocked websocket ${ws.url()}`);
			return ws.close();
		});
		tab.on("console", (message) =>
			log.push(`console ${message.type()}: ${message.text()}`),
		);
		await tab.setContent(page);
		await tab.evaluate(listenForViolations);
		const input: PageInput = { script, serializer: serializeValues.toString() };
		const json = await Promise.race([
			tab.evaluate(runInPage, input),
			timer.promise,
		]);
		return { json, log };
	} finally {
		timer.clear();
		await browser.close();
	}
}
