import { resolve } from "node:path";
import { main } from "./main.ts";

const root = resolve(import.meta.dir, "../../..");
const outcome = await main(process.argv.slice(2), root);
process.stdout.write(outcome.stdout);
process.stderr.write(outcome.stderr);
process.exit(outcome.code);
