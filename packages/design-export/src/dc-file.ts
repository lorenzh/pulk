import { z } from "zod";
import { type HtmlNode, parseHtml } from "./html.ts";
import { findFirst } from "./select.ts";

export type DcFile = {
	template: HtmlNode[];
	props: Record<string, unknown>;
	script: string;
};

const propsSchema = z.record(z.string(), z.unknown());

function parseProps(
	raw: string | null | undefined,
	file: string,
): Record<string, unknown> {
	try {
		return propsSchema.parse(JSON.parse(raw ?? "{}"));
	} catch (error) {
		throw new Error(`${file}: invalid data-props: ${(error as Error).message}`);
	}
}

// Splits a .dc.html file into its <x-dc> template, its data-props and its logic script.
export function readDcFile(text: string, file: string): DcFile {
	const nodes = parseHtml(text);
	const root = findFirst(nodes, (el) => el.name === "x-dc");
	if (!root) throw new Error(`${file}: no <x-dc> element`);
	const logic = findFirst(
		nodes,
		(el) =>
			el.name === "script" && el.attrs.some((a) => a.name === "data-dc-script"),
	);
	if (!logic) throw new Error(`${file}: no logic <script data-dc-script>`);
	const props = parseProps(
		logic.attrs.find((a) => a.name === "data-props")?.value,
		file,
	);
	const script = logic.children
		.map((child) => (child.type === "text" ? child.value : ""))
		.join("");
	return { template: root.children, props, script };
}
