// Entry for "Cutest Cat Picture Showdown" on make.fun.
// A tiny ginger kitten, caught at the top of a leap with both front paws
// reaching for a soap bubble floating just above its nose — the frozen
// second before the pop. Golden-hour light, warm bokeh, one hero kitten.
//
// The picture ships in this repo as entry.png (1024x1024). This program
// checks it is a real, in-limits PNG and places a copy in the grader's
// output folder. Copying bytes is deterministic, so the two grader runs
// see an identical file.
//
// Try it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The eight bytes every PNG file starts with.
const PNG_MAGIC = Buffer.from("89504e470d0a1a0a", "hex");

// The gate's limits for the picture.
const MAX_SIDE = 1024;
const MAX_BYTES = 1024 * 1024;

function fail(message) {
  throw new Error(message);
}

function main() {
  const here = new URL("./entry.png", import.meta.url);
  const bytes = readFileSync(here);

  // Refuse anything that is not a PNG before it can reach the judge.
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    fail("entry.png is not a PNG file");
  }
  // The width and height live in the IHDR chunk, big-endian, at bytes
  // 16-19 and 20-23. The gate caps the picture at 1024 by 1024.
  if (bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("entry.png has no IHDR chunk where one belongs");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    fail(`entry.png is ${width}x${height}, past the ${MAX_SIDE}x${MAX_SIDE} cap`);
  }
  if (bytes.length > MAX_BYTES) {
    fail(`entry.png is ${bytes.length} bytes, past the 1 MiB cap`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const dst = join(outDir, "entry.png");
  writeFileSync(dst, bytes);

  // Make sure the whole picture landed: read the copy back and compare
  // it byte for byte, so a same-size but garbled copy cannot slip by.
  const written = readFileSync(dst);
  if (!written.equals(bytes)) {
    fail("copy does not match entry.png byte for byte");
  }
  console.log(`wrote ${dst} (${bytes.length} bytes, ${width}x${height})`);
}

main();
