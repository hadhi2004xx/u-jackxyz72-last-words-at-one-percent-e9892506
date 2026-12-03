// Last Words at One Percent: the last words a phone battery at 1% says
// to its owner. The line plays the battery as a loyal survivor listing
// everything it endured, then names the absurd thing that finally kills
// it: a cat video. Gate: UTF-8, 1 to 200 characters, one line.
// Verified this session: writes exactly 100 characters, byte-identical
// across runs, inside the 1 to 200 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I survived a hundred drops, three puddles and your pocket lint, ",
  "and a cat video is what finishes me.",
];
const line = parts.join("");
const MAX = 200;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
