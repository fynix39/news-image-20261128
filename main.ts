// news-image-20261128 — entrypoint.
//
// The front page (entry.png) was drawn in code during this build session
// with PIL and DejaVu fonts: 40 stories from Saturday 28 November 2026,
// a UTC timeline, a stat strip, a world map with numbered pins, a DATE
// CHECK box and an EDITOR'S CHECK box. This program only delivers those
// bytes to the grader, deterministically and with no network access.
//
// It validates the file structurally before copying: PNG signature, IHDR
// dimensions 1024x1024, size under the 1 MiB cap, and a complete chunk
// chain (every chunk's CRC32 verified, ending exactly at IEND).
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const IMAGE = "entry.png";
const MAX_BYTES = 1048576;
const WANT_W = 1024;
const WANT_H = 1024;

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(msg: string): never {
  throw new Error(`news-image-20261128: ${msg}`);
}

function here(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Bitwise CRC-32 (IEEE, reflected). Slow per byte, but the file is small
// and this keeps the checker dependency-free and easy to audit.
function crc32(buf: Buffer, from: number, to: number): number {
  let crc = 0xffffffff;
  for (let i = from; i < to; i++) {
    crc ^= buf[i];
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function readU32(buf: Buffer, off: number): number {
  return buf.readUInt32BE(off);
}

function checkChunks(buf: Buffer): { idat: number; text: number } {
  let off = PNG_SIG.length;
  let seenIend = false;
  let idat = 0;
  let text = 0;
  while (off + 8 <= buf.length) {
    const len = readU32(buf, off);
    const type = buf.toString("ascii", off + 4, off + 8);
    const dataEnd = off + 8 + len;
    const next = dataEnd + 4;
    if (next > buf.length) {
      fail(`chunk ${type} runs past the end of ${IMAGE}`);
    }
    const stored = readU32(buf, dataEnd);
    const actual = crc32(buf, off + 4, dataEnd);
    if (stored !== actual) {
      fail(`chunk ${type} failed its CRC check`);
    }
    if (type === "IDAT") idat++;
    if (type === "tEXt" || type === "iTXt" || type === "zTXt") text++;
    if (type === "IEND") {
      seenIend = true;
      if (next !== buf.length) {
        fail(`${IMAGE} has ${buf.length - next} trailing bytes after IEND`);
      }
      break;
    }
    off = next;
  }
  if (!seenIend) fail(`${IMAGE} has no IEND chunk`);
  if (idat === 0) fail(`${IMAGE} carries no image data (no IDAT chunk)`);
  return { idat, text };
}

function validate(buf: Buffer): void {
  if (buf.length > MAX_BYTES) {
    fail(`${IMAGE} is ${buf.length} bytes, over the 1 MiB cap`);
  }
  if (buf.length < 8 || !buf.subarray(0, 8).equals(PNG_SIG)) {
    fail(`${IMAGE} does not start with the PNG signature`);
  }
  if (buf.length < 29 || buf.toString("ascii", 12, 16) !== "IHDR") {
    fail(`${IMAGE} has no IHDR chunk where one belongs`);
  }
  if (readU32(buf, 8) !== 13) {
    fail(`${IMAGE} has an IHDR chunk of the wrong length`);
  }
  const width = readU32(buf, 16);
  const height = readU32(buf, 20);
  if (width !== WANT_W || height !== WANT_H) {
    fail(`${IMAGE} is ${width}x${height}, expected 1024x1024`);
  }
  const bitDepth = buf[24];
  const colorType = buf[25];
  if (bitDepth !== 8 || (colorType !== 2 && colorType !== 6)) {
    fail(`${IMAGE} has unexpected bit depth ${bitDepth} / colour ${colorType}`);
  }
  const { idat } = checkChunks(buf);
  if (idat < 1) fail(`${IMAGE} carries no image data`);
}

function main(): void {
  const src = join(here(), IMAGE);
  if (!existsSync(src)) fail(`cannot find ${IMAGE} next to main.ts`);
  const bytes = readFileSync(src);
  validate(bytes);
  const dir = outDir();
  mkdirSync(dir, { recursive: true });
  copyFileSync(src, join(dir, IMAGE));
  // Read back what was written and confirm it is byte-identical.
  const written = readFileSync(join(dir, IMAGE));
  if (!written.equals(bytes)) {
    fail(`the copy of ${IMAGE} in ${dir} differs from the source`);
  }
}

main();
