// news-image-20261128 v3 — delivery program.
//
// The front page (entry.png) was drawn in code during this build session
// with PIL and DejaVu fonts: 40 stories from Saturday 28 November 2026,
// led by a dominant Taiwan panel (Taipei 101, ballot box, seat chart
// KMT 11 / IND 1 / DPP 10, Chiang 53.7% vs Shen 45.7%), a clean solid-
// land world map with 13 numbered pins, and 12 more lead cards, each
// with its own drawn scene (school blast, night city under drones,
// ballot box, migrant boat, wedding hall, rotation offer, seismograph,
// parade balloon, oil rig, trophy, half-mast flag, rocket and station).
// Every lead carries one UTC time, 2-3 named sources and a WHY IT
// MATTERS line; a 3-column ALSO list, a dated DATE CHECK box and an
// EDITOR'S CHECK line complete the page.
//
// This program does no drawing and no fetching: it only hands the
// finished bytes to the grader, after checking them structurally. It
// runs on Node 22 with the standard library only, and writes the same
// bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FILE_NAME = "entry.png";
const BYTE_LIMIT = 1024 * 1024;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
// The renderer writes plain 8-bit RGB, so these IHDR fields are fixed.
const EXPECTED_BIT_DEPTH = 8;
const EXPECTED_COLOR_TYPE = 2;

const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

class PngError extends Error {
  constructor(message: string) {
    super(`news-image-20261128 v3: ${message}`);
  }
}

function fail(message: string): never {
  throw new PngError(message);
}

// Streaming CRC-32 (IEEE 802.3, reflected polynomial 0xEDB88320). The
// table is built once, lazily, and the running value is kept on the
// instance so a chunk's bytes can be fed in slices.
class Crc32 {
  private static table: Uint32Array | null = null;
  private value = 0xffffffff;

  private static getTable(): Uint32Array {
    if (Crc32.table === null) {
      const table = new Uint32Array(256);
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) {
          c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        }
        table[n] = c >>> 0;
      }
      Crc32.table = table;
    }
    return Crc32.table;
  }

  update(bytes: Buffer, start: number, end: number): void {
    const table = Crc32.getTable();
    for (let i = start; i < end; i++) {
      this.value = table[(this.value ^ bytes[i]) & 0xff] ^ (this.value >>> 8);
    }
  }

  digest(): number {
    return (this.value ^ 0xffffffff) >>> 0;
  }
}

interface Chunk {
  type: string;
  dataStart: number;
  dataEnd: number;
}

// Yield every chunk in order, checking each one's CRC as it is read.
// Stops after IEND; anything after IEND is the caller's problem to flag.
function* readChunks(bytes: Buffer): Generator<Chunk> {
  for (let i = 0; i < SIGNATURE.length; i++) {
    if (bytes[i] !== SIGNATURE[i]) fail("not a PNG file");
  }
  let offset = SIGNATURE.length;
  while (offset + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(offset);
    const type = bytes.toString("latin1", offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    const crcEnd = dataEnd + 4;
    if (crcEnd > bytes.length) fail(`chunk ${type} is truncated`);
    const crc = new Crc32();
    crc.update(bytes, offset + 4, dataEnd);
    if (bytes.readUInt32BE(dataEnd) !== crc.digest()) {
      fail(`chunk ${type} fails its CRC check`);
    }
    yield { type, dataStart, dataEnd };
    if (type === "IEND") return;
    offset = crcEnd;
  }
  fail("file ends before IEND");
}

// Check the chunk sequence structurally: IHDR first and exactly once,
// dimensions and colour format as rendered, at least one IDAT, and the
// file ending exactly at IEND with no trailing bytes.
function checkPng(bytes: Buffer): void {
  const chunks = [...readChunks(bytes)];
  if (chunks[0].type !== "IHDR") fail("first chunk is not IHDR");
  if (chunks.filter((c) => c.type === "IHDR").length !== 1) {
    fail("duplicate IHDR chunk");
  }
  const ihdr = chunks[0];
  if (ihdr.dataEnd - ihdr.dataStart !== 13) fail("IHDR has the wrong length");
  const width = bytes.readUInt32BE(ihdr.dataStart);
  const height = bytes.readUInt32BE(ihdr.dataStart + 4);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(`entry.png is ${width}x${height}, expected 1024x1024`);
  }
  const bitDepth = bytes[ihdr.dataStart + 8];
  const colorType = bytes[ihdr.dataStart + 9];
  if (bitDepth !== EXPECTED_BIT_DEPTH || colorType !== EXPECTED_COLOR_TYPE) {
    fail(
      `entry.png is ${bitDepth}-bit colour type ${colorType}, ` +
        `expected 8-bit RGB`,
    );
  }
  // The PNG spec fixes these three IHDR method bytes: compression and
  // filter must both be 0, and interlace is 0 (none) or 1 (Adam7). A
  // file claiming any other method is malformed even if its CRCs check
  // out, and this validator previously never looked at them.
  const compression = bytes[ihdr.dataStart + 10];
  const filter = bytes[ihdr.dataStart + 11];
  const interlace = bytes[ihdr.dataStart + 12];
  if (compression !== 0 || filter !== 0 || (interlace !== 0 && interlace !== 1)) {
    fail(
      `IHDR methods are compression ${compression}, filter ${filter}, ` +
        `interlace ${interlace}; expected 0, 0, 0-or-1`,
    );
  }
  if (!chunks.some((c) => c.type === "IDAT")) fail("no IDAT chunk");
  const last = chunks[chunks.length - 1];
  if (last.type !== "IEND") fail("no IEND chunk");
  const iendEnd = last.dataEnd + 4;
  if (iendEnd !== bytes.length) fail("bytes follow IEND");
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = resolve(here, FILE_NAME);
  const bytes = readFileSync(source);
  if (bytes.length > BYTE_LIMIT) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
  }
  checkPng(bytes);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, FILE_NAME), bytes);
  console.log(
    `news-image-20261128 v3: wrote ${bytes.length} bytes to ${outDir}/${FILE_NAME}`,
  );
}

main();
