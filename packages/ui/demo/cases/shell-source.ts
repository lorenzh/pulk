import { readFileSync } from "node:fs";

// Inlined by Bun so Copy and Preview use the same caller code.
export function shellSource() {
	return readFileSync(new URL("./shell-example.tsx", import.meta.url), "utf8");
}
