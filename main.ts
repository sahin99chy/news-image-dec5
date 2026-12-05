// December 5 in One Frame — the entry program, first version.
//
// The picture beside this file, entry.png, is the whole entry: a 1024
// by 1024 front page that sums up Saturday 5 December 2026 in 48
// stories from 12 regions, led by the Papua riots, where 62 people
// died. Nothing is drawn by this program. It reads the picture, checks
// it is a complete PNG inside the gate's limits, and then copies its
// exact bytes into the folder the grader reads. A picture that fails a
// check is reported on stderr and the run stops instead of copying.
// Verified: two runs write byte-identical output matching entry.png
// (sha256 461179751bbfef528302ed1ad50a8f3689a400aeaf2f8196680f4144a626ef52).
//
// On your own machine, MAKEFUN_OUTPUT_DIR takes the place of /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const PICTURE = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const BYTE_CAP = 1048576;
const SIDE_CAP = 1024;

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

async function run(): Promise<void> {
  const picture = await readFile(PICTURE);
  const faults: string[] = [];

  if (picture.length > BYTE_CAP) {
    faults.push(`entry.png is ${picture.length} bytes, over the ${BYTE_CAP} byte cap`);
  }
  if (picture.length < 8 || !PNG_MAGIC.every((v, i) => picture[i] === v)) {
    faults.push("entry.png does not start with the PNG signature");
  }

  let width = 0;
  let height = 0;
  let sawEnd = false;
  let sawHead = false;
  if (faults.length === 0) {
    let cursor = 8;
    while (cursor + 8 <= picture.length) {
      const chunkLen = picture.readUInt32BE(cursor);
      const chunkType = picture.subarray(cursor + 4, cursor + 8).toString("ascii");
      if (chunkType === "IHDR" && !sawHead) {
        sawHead = true;
        width = picture.readUInt32BE(cursor + 8);
        height = picture.readUInt32BE(cursor + 12);
      }
      if (chunkType === "IEND") {
        sawEnd = true;
        break;
      }
      cursor += 12 + chunkLen;
    }
    if (!sawHead) faults.push("entry.png has no IHDR chunk");
    if (!sawEnd) faults.push("entry.png has no IEND chunk, so the file is cut off");
    if (sawHead && (width > SIDE_CAP || height > SIDE_CAP)) {
      faults.push(`entry.png is ${width}x${height} pixels, over the ${SIDE_CAP}x${SIDE_CAP} cap`);
    }
    if (sawHead && (width < 1 || height < 1)) {
      faults.push(`entry.png is ${width}x${height} pixels, smaller than 1x1`);
    }
  }

  if (faults.length > 0) {
    for (const fault of faults) console.error(`main.ts: ${fault}`);
    process.exitCode = 1;
    return;
  }

  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(join(OUT_DIR, "entry.png"), picture);
  console.log(`main.ts: wrote entry.png (${picture.length} bytes, ${width}x${height}) to ${OUT_DIR}`);
}

await run();
