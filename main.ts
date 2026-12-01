// Last Words at 1 Percent — a phone's final line at 1% battery.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt), then exits.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Forty minutes at 1%. I wasn't dying — I was just enjoying the panic.";

// The gate requires 1–200 characters of non-whitespace text; fail loudly
// instead of writing an entry that can never be judged.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
