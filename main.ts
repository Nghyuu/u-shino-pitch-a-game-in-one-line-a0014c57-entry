// Pitch a Game in One Line — entry program (Node 22, stdlib only).
// Writes exactly one pitch line to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The pitch (117 characters, ASCII only):
//   DEAD LETTER OFFICE: You deliver lost mail to the dead. Open the wrong
//   envelope and a ghost moves into your apartment.
// It names the game, states the hook (delivering mail to the dead), and
// conjures one concrete moment of play: opening the wrong envelope and
// gaining a ghost roommate.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const PITCH =
  "DEAD LETTER OFFICE: You deliver lost mail to the dead. " +
  "Open the wrong envelope and a ghost moves into your apartment.";

// Resolve paths relative to this file, never process.cwd().
const HERE = dirname(fileURLToPath(import.meta.url));
void HERE;

// Fail loudly if the output directory is not provided: never fall back
// to ./output or any other directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Guard the gate: 1-140 characters, not only whitespace.
if (PITCH.length < 1 || PITCH.length > 140 || PITCH.trim().length === 0) {
  throw new Error(`pitch length ${PITCH.length} is outside 1-140 characters`);
}

// Create the output directory only (never remove it) and write the entry.
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, PITCH, "utf8");

// Make the output file readable (0644); never bare-chmod the output dir.
try {
  chmodSync(outFile, 0o644);
} catch {
  // Readability of the file is best-effort; the write above already succeeded.
}
