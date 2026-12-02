// ECHO FARM — a one-line game pitch.
// This program writes the pitch line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node standard library only. No network, no external reads, no cwd dependence.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The program's data lives in this file, located via its own module URL.
const selfDir = dirname(fileURLToPath(import.meta.url));
void selfDir;

// The pitch: 101 characters, no trailing newline in the output file.
const PITCH =
  "ECHO FARM: You grow echoes instead of crops — harvest one too early and it screams your secrets back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the output directory if needed. Never remove it: the grader's
// /output is root-owned, so deleting or re-permissioning it would fail.
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");

// Write exactly the pitch line, with no trailing newline.
writeFileSync(target, PITCH, "utf8");

// Best-effort file permissions only. Never chmod the output directory.
try {
  chmodSync(target, 0o644);
} catch {
  // The write above already succeeded; permissions are not fatal.
}
