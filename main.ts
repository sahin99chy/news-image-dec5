// main.ts — news-image-20261205 v4 entry program (Node 22, stdlib only).
//
// The entry image is the PNG this repository holds as entry.png: a
// one-frame newspaper summary of Saturday 5 December 2026 — 30 dated
// stories, a world map, a UTC timeline, and a date check. This program
// copies that image, unchanged, to the output directory. It uses no
// network, no clock, and no randomness, so repeated runs write the
// same bytes every time.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const target = join(outDir, 'entry.png');

if (!existsSync(source)) {
  throw new Error('entry.png is missing next to main.ts');
}

// Validate the file before copying it: it must be a whole PNG whose
// IHDR chunk describes a 1024x1024 RGB image, as the entry requires.
const bytes = readFileSync(source);
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < pngSignature.length; i++) {
  if (bytes[i] !== pngSignature[i]) {
    throw new Error('entry.png is not a PNG file');
  }
}
const ihdrType = bytes.toString('latin1', 12, 16);
if (ihdrType !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk where one is expected');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const bitDepth = bytes[24];
const colourType = bytes[25];
if (width !== 1024 || height !== 1024 || bitDepth !== 8 || colourType !== 2) {
  throw new Error(`entry.png is ${width}x${height}, depth ${bitDepth}, colour ${colourType}; expected 1024x1024, depth 8, colour 2`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target}`);
