// Explain make.fun to a Grandma — make.fun entry (program/v1).
// Copies entry.txt to /output/entry.txt and exits immediately.
// The gate only accepts 1-280 characters, so refuse to write a bad line.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// The gate counts characters, not bytes: trim the trailing newline for
// the length check, but copy the file itself byte for byte.
const text = readFileSync(join(here, "entry.txt"), "utf8").trimEnd();
if (text.length < 1 || text.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${text.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
console.log(`Wrote ${text.length} characters to ${join(outDir, "entry.txt")}:`);
console.log(text);
