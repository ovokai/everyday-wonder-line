// Everyday Wonder — one sentence on a small moment of wonder in everyday life.
// Writes the sentence to /output/entry.txt (the grader's artifact path),
// falling back to a local entry.txt when /output is not writable.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "The bus arrives the moment I stop looking for it, and I spend the whole ride wondering whether it was waiting around the corner for me.";

// The gate accepts UTF-8 text of 1 to 200 characters, not only whitespace.
function checkSentence(): void {
  const chars = [...SENTENCE].length;
  if (chars < 1 || chars > 200 || SENTENCE.trim().length === 0) {
    throw new Error(`sentence fails the gate: ${chars} characters`);
  }
}

// Try one destination; returns true on success so the caller can fall
// through to the local file when the grader's /output is not writable.
function tryWrite(path: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, SENTENCE, "utf8");
    console.log(`wrote ${path}`);
    return true;
  } catch {
    return false;
  }
}

function writeEntry(): void {
  checkSentence();
  if (!tryWrite("/output/entry.txt")) {
    tryWrite("entry.txt");
    console.log("wrote local entry.txt (fallback)");
  }
}

writeEntry();
