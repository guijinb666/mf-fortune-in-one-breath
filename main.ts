import fs from "node:fs";

const entry =
  "Look up from the screen — the life in front of you is the one worth keeping.";

// Guard: the gate needs 1–80 characters of real text, one sentence, no
// padding — an empty, whitespace-only, over-long or multi-line entry is
// rejected before anything is written.
if (!entry.trim() || entry.length > 80 || entry.includes("\n")) {
  throw new Error("entry out of bounds");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
