// SPDX-License-Identifier: MIT
// The One-Liner Room: Funniest Programmer Joke — make.fun entry
// Writes one line (<=140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic: the same entry text every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The bug vanished the moment I added a console.log. I shipped the console.log. It is now load-bearing.";

// The gate requires 1–140 characters of UTF-8 text. Fail loudly here
// instead of writing an entry the judge would score as invalid.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `entry must be 1–140 characters, got ${ENTRY.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inDir;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
