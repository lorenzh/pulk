import type { ClassMap } from "./classes.ts";
import { mapClasses } from "./classes.ts";
import { cleanMarkup } from "./clean.ts";
import { expandTemplate } from "./expand.ts";
import { formatHtml, type HtmlNode } from "./html.ts";
import { selectFirst } from "./select.ts";
import type { JsonValue } from "./serialize-values.ts";

export type RenderOptions = {
	classMap: ClassMap;
	defined: ReadonlySet<string>;
	select?: string;
};

export type RenderResult = { html: string; warnings: string[] };

// Turns the <x-dc> template and the values of renderVals() into clean markup with hx- classes.
export function renderTemplate(
	template: HtmlNode[],
	values: JsonValue,
	options: RenderOptions,
): RenderResult {
	const warnings: string[] = [];
	const report = (warning: string): void => {
		if (!warnings.includes(warning)) warnings.push(warning);
	};
	const expanded = expandTemplate(cleanMarkup(template), values, report);
	const mapped = mapClasses(
		expanded,
		options.classMap,
		options.defined,
		report,
	);
	if (options.select === undefined)
		return { html: formatHtml(mapped), warnings };
	const selected = selectFirst(mapped, options.select);
	if (!selected) throw new Error(`no element matches ${options.select}`);
	return { html: formatHtml([selected]), warnings };
}
