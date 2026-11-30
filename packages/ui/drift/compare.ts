/** Computed styles of one marked element (`data-part`) in one catalog case (`data-case`). */
export type Sample = {
	case: string;
	part: string;
	styles: Record<string, string>;
};

/** One value that differs between the reference page and the catalog. */
export type Difference = {
	case: string;
	part: string;
	property: string;
	expected: string;
	actual: string;
};

/** Lengths closer than this are equal: sub-pixel layout differs between equal rules. */
const tolerancePx = 0.5;

const length = /(-?\d*\.?\d+)px/g;

// Two values are equal when they are the same string, or when they differ only in pixel
// lengths that are within the tolerance. Colours carry no `px`, so they compare as strings.
function equal(expected: string, actual: string): boolean {
	if (expected === actual) return true;
	if (expected.replace(length, "#") !== actual.replace(length, "#")) {
		return false;
	}
	const a = [...expected.matchAll(length)].map((m) => Number(m[1]));
	const b = [...actual.matchAll(length)].map((m) => Number(m[1]));
	return a.every(
		(value, i) => Math.abs(value - (b[i] ?? Number.NaN)) <= tolerancePx,
	);
}

function group(samples: Sample[]): Map<string, Sample[]> {
	const byKey = new Map<string, Sample[]>();
	for (const sample of samples) {
		const key = `${sample.case}\u0000${sample.part}`;
		byKey.set(key, [...(byKey.get(key) ?? []), sample]);
	}
	return byKey;
}

function count(n: number): string {
	if (n === 0) return "missing";
	return n === 1 ? "once" : `${n} times`;
}

function compareStyles(expected: Sample, actual: Sample): Difference[] {
	const properties = new Set([
		...Object.keys(expected.styles),
		...Object.keys(actual.styles),
	]);
	const differences: Difference[] = [];
	for (const property of properties) {
		const e = expected.styles[property] ?? "(none)";
		const a = actual.styles[property] ?? "(none)";
		if (!equal(e, a)) {
			differences.push({
				case: expected.case,
				part: expected.part,
				property,
				expected: e,
				actual: a,
			});
		}
	}
	return differences;
}

/**
 * Compares the samples of the reference page (`expected`) with those of the catalog (`actual`)
 * by case and part. A part present on one side only, or marked more than once in a case, is a
 * difference with the property `(part)`.
 */
export function compare(expected: Sample[], actual: Sample[]): Difference[] {
	const left = group(expected);
	const right = group(actual);
	const keys = new Set([...left.keys(), ...right.keys()]);
	const differences: Difference[] = [];
	for (const key of keys) {
		const e = left.get(key) ?? [];
		const a = right.get(key) ?? [];
		const [first] = e.length > 0 ? e : a;
		if (!first) continue;
		const [eOnly] = e;
		const [aOnly] = a;
		if (e.length === 1 && a.length === 1 && eOnly && aOnly) {
			differences.push(...compareStyles(eOnly, aOnly));
			continue;
		}
		const presence = (n: number) =>
			e.length > 1 || a.length > 1 ? count(n) : n === 0 ? "missing" : "present";
		differences.push({
			case: first.case,
			part: first.part,
			property: "(part)",
			expected: presence(e.length),
			actual: presence(a.length),
		});
	}
	return differences;
}

/** One line per difference: `case · part · property · expected … · actual …`. */
export function formatDifference(d: Difference): string {
	return `${d.case} · ${d.part} · ${d.property} · expected ${d.expected} · actual ${d.actual}`;
}
