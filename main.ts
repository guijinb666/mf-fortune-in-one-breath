import fs from "node:fs";

const entry =
  "Put the phone down — the best part of today is happening without you.";

// Guard: the gate needs 1–80 characters of real text, one sentence, no
// padding — an empty, whitespace-only, over-long or multi-line entry is
// rejected before anything is written. The limit comes from RULES.txt
// (the gate: 1 to 80 characters); the entry below is 69 characters, so
// it sits comfortably inside the gate with room to spare (69 characters,
// 71 bytes in UTF-8 because the em dash is 3 bytes), and the guard
// mirrors that same 80-character ceiling rather than inventing its own.
if (!entry.trim() || entry.length > 80 || entry.includes("\n")) {
  throw new Error("entry out of bounds");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
