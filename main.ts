// The Funniest One-Line Note You'd Stick on a Bathroom Mirror — make.fun entry
// Warmth first, wit second: coffee made, keys located, and a face that has
// survived worse Mondays. The note a partner would actually leave,
// mildly unstoppable being the only honest ambition before coffee.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "Morning, love. Coffee's made, keys are in the bowl, and that face has survived worse Mondays. Go be mildly unstoppable.";

// Gate: UTF-8 text of 1 to 140 characters, one line.
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-140 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
