// One Word Monday — make.fun entry (program/v1, Node 22, stdlib only).
//
// The entry is exactly one word: "buffering".
// Monday morning, before the coffee has kicked in: your brain is still
// loading, the week is stuck at 12%, and nothing quite responds yet.
// One word, no explanation needed — every reader has stared at that
// spinning wheel and felt exactly this.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "buffering";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 16 characters,
// not only white space.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 16) {
  throw new Error(`entry must be 1-16 characters, got ${chars.length}`);
}
if (!WORD.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
