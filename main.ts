// main.ts — news-image-20261205 v5 entry program.
//
// The entry image is a fixed 1024x1024 newspaper front page ("THE WORLD
// TODAY", Saturday 5 December 2026: 30 dated stories, a real world map with
// 10 numbered pins, a UTC timeline and a date check). It was drawn once, by
// hand, from verified 5 December 2026 reporting, and is bundled in this
// repository as entry.png. This program just copies that image to the
// output directory the harness asks for. Node 22 standard library only;
// no network, no clock, no randomness, so every run writes the same bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Verify what we just wrote is a real 1024x1024 PNG: the 8-byte PNG
// magic, then the IHDR chunk whose width and height fields sit at bytes
// 16-23 (big-endian). Fail loudly instead of handing the harness a bad file.
const bytes = readFileSync(target);
const magic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(magic)) throw new Error("entry.png is not a PNG file");
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error("entry.png is " + width + "x" + height + ", expected 1024x1024");
}
console.log("wrote " + target + " (" + bytes.length + " bytes, " + width + "x" + height + ")");
