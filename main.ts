import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three beats, in order: concrete scene -> escalation with a number/name
// -> a 3-word punch that introduces a new concrete fact (the second laugh).
const BEATS = [
  "Stop Googling your symptoms at 2 a.m.",
  "In 2028 you diagnose yourself with 14 diseases and pay Dr. Patel £90 to laugh at you.",
  "He laughed twice.",
];

function buildLine(beats: string[]): string {
  // Each beat must be a non-empty, single-line fragment; empty or
  // whitespace-only beats would silently corrupt the final line.
  for (const beat of beats) {
    if (beat.trim().length === 0 || beat.includes("\n")) {
      throw new Error("each beat must be a non-empty single line");
    }
  }
  return beats.join(" ");
}

function checkLine(line: string): void {
  // Gate: 1 to 200 characters, not only white space.
  if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
    throw new Error(`entry line must be 1-200 chars, got ${line.length}`);
  }
}

function writeEntry(outDir: string, line: string): void {
  // Guard: a single non-empty line, at most 200 characters.
  if (line.length === 0 || line.length > 200 || line.includes("\n")) {
    throw new Error(
      `entry must be one non-empty line of 1-200 chars, got ${line.length} chars`,
    );
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

const LINE = buildLine(BEATS);
checkLine(LINE);
writeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output", LINE);
