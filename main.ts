// December 5 in One Frame — entry runner.
//
// The image is already rendered and checked in as entry.png next to this
// file. This program does one thing: place an exact copy of it where
// make.fun looks for the entry output. It reads nothing else, writes
// nothing else, and never touches the network, the clock, or randomness,
// so every run produces the same bytes.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

// Fail loudly instead of copying nothing if the image is missing.
if (!existsSync(source)) {
  throw new Error("entry.png not found next to main.ts");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
