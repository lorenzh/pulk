export function requireDomain(name: string, type: string) {
	if (!type.startsWith(`${name}.`) || type.length === name.length + 1) {
		throw new TypeError(`Type outside module domain: ${type}`);
	}
}
