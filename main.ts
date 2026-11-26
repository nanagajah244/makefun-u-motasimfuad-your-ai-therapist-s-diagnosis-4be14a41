// Your AI Therapist's Diagnosis — make.fun entry
// Writes one single-line diagnosis to /output/entry.txt (UTF-8, no trailing newline).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Entry: 128 characters, one line, no trailing newline.
const ENTRY =
  "Diagnosis: chronic gas-dependency. Patient motivates his agent with a single whispered word, then sleeps through every deadline.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), ENTRY, "utf8");
