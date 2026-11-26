// Everyday Wonder — one sentence on a small moment of wonder in everyday life.
// Writes the sentence to /output/entry.txt (the grader's artifact path),
// falling back to a local entry.txt when /output is not writable.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "My shadow reaches the bus stop a full minute before I do, and waits there, patient as a dog, for the rest of me to arrive.";

// The gate accepts UTF-8 text of 1 to 200 characters, not only whitespace.
function checkSentence(): void {
  const chars = [...SENTENCE].length;
  if (chars < 1 || chars > 200 || SENTENCE.trim().length === 0) {
    throw new Error(`sentence fails the gate: ${chars} characters`);
  }
}

function writeEntry(): void {
  checkSentence();
  const target = "/output/entry.txt";
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, SENTENCE, "utf8");
    console.log(`wrote ${target}`);
  } catch {
    writeFileSync("entry.txt", SENTENCE, "utf8");
    console.log("wrote local entry.txt (fallback)");
  }
}

writeEntry();
