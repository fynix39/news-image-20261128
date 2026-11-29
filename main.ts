// news-image-20261128 v2 — delivery program.
//
// The front page (entry.png) was drawn in code during this build session
// with PIL and DejaVu fonts: 40 stories from Saturday 28 November 2026,
// 13 of them lead stories with their own code-drawn scenes (a seat chart
// for Taiwan, a rotation diagram for Netanyahu, a seismograph for the LA
// quake, and ten small pictograms), a UTC timeline, a stat strip, a world
// map with 13 numbered pins, a DATE CHECK box naming the stories left out
// because they belong to another day, and an EDITOR'S CHECK box.
//
// This program does no drawing and no fetching: it only hands the finished
// bytes to the grader, after checking them structurally. It runs on Node
// 22 with the standard library only, and writes the same bytes on every
// run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FILE_NAME = "entry.png";
const BYTE_LIMIT = 1024 * 1024;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// CRC-32 (IEEE 802.3, reflected polynomial 0xEDB88320), built once into a
// 256-entry table so the chunk walk is a fast table lookup per byte.
function buildCrcTable(): Uint32Array {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
}

const CRC_TABLE = buildCrcTable();

function crc32Range(bytes: Buffer, start: number, end: number): number {
  let crc = 0xffffffff;
  for (let i = start; i < end; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function problem(message: string): never {
  throw new Error(`news-image-20261128 v2: ${message}`);
}

// Walk the PNG chunk chain from offset 8. Every chunk must be whole, its
// stored CRC must match the computed one, and the file must end exactly
// at IEND with no trailing bytes. Returns the IHDR dimensions.
function inspectPng(bytes: Buffer): { width: number; height: number } {
  for (let i = 0; i < SIGNATURE.length; i++) {
    if (bytes[i] !== SIGNATURE[i]) problem("not a PNG file");
  }
  let offset = SIGNATURE.length;
  let sawIhdr = false;
  let sawIend = false;
  let width = 0;
  let height = 0;
  while (offset + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(offset);
    const type = bytes.toString("latin1", offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    const crcEnd = dataEnd + 4;
    if (crcEnd > bytes.length) problem(`chunk ${type} is truncated`);
    const stored = bytes.readUInt32BE(dataEnd);
    const computed = crc32Range(bytes, offset + 4, dataEnd);
    if (stored !== computed) problem(`chunk ${type} fails its CRC check`);
    // The PNG spec requires IHDR to be the first chunk after the
    // signature, and to appear exactly once. The walk above only
    // records that an IHDR was seen somewhere, so a file with a stray
    // chunk before IHDR — or a second IHDR later — would slip through.
    if (offset === SIGNATURE.length && type !== "IHDR") {
      problem("first chunk is not IHDR");
    }
    if (type === "IHDR") {
      if (sawIhdr) problem("duplicate IHDR chunk");
      if (length !== 13) problem("IHDR has the wrong length");
      width = bytes.readUInt32BE(dataStart);
      height = bytes.readUInt32BE(dataStart + 4);
      sawIhdr = true;
    }
    if (type === "IEND") {
      sawIend = true;
      if (crcEnd !== bytes.length) problem("bytes follow IEND");
      break;
    }
    offset = crcEnd;
  }
  if (!sawIhdr) problem("no IHDR chunk");
  if (!sawIend) problem("no IEND chunk");
  return { width, height };
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = resolve(here, FILE_NAME);
  const bytes = readFileSync(source);
  if (bytes.length > BYTE_LIMIT) {
    problem(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
  }
  const { width, height } = inspectPng(bytes);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    problem(`entry.png is ${width}x${height}, expected 1024x1024`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, FILE_NAME), bytes);
  console.log(
    `news-image-20261128 v2: wrote ${bytes.length} bytes to ${outDir}/${FILE_NAME}`,
  );
}

main();
