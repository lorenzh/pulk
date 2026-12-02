import { readFileSync } from "node:fs";

// Share the caller code between preview and the standalone copied module.
export function authSource() {
	return readFileSync(new URL("./auth-example.tsx", import.meta.url), "utf8");
}
