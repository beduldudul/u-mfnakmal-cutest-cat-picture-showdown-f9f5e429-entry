// Cutest Cat Picture Showdown — entry program.
//
// Writes the AI-generated cat picture shipped in this repository
// (cat-entry.png) to /output/entry.png, the path the judge reads.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = "/output";
const outFile = join(outDir, "entry.png");
const srcFile = join(dirname(fileURLToPath(import.meta.url)), "cat-entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(srcFile, outFile);

// Verify the gate locally: a whole PNG, at most 1 MiB, at most 1024x1024.
const buf = readFileSync(outFile);
const bytes = statSync(outFile).size;
if (buf.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("entry.png is not a PNG");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (bytes > 1048576) throw new Error(`entry.png too big: ${bytes} bytes`);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png too large: ${width}x${height}`);
}
console.log(`wrote ${outFile}: ${width}x${height}, ${bytes} bytes`);
