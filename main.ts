// Planet Earth v2.0 Patch Notes — entry program.
// Writes a single patch-note line to /output/entry.txt.
// Gate: UTF-8 text, 1 to 180 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const NOTE =
  "Nerfed mosquitoes: bite damage reduced 40%, but they now gain +2 stealth and a high-pitched whine audible only at 3 a.m.";

// The gate allows 1 to 180 characters; fail loudly instead of shipping
// an entry the scorer would mark invalid.
if (NOTE.length < 1 || NOTE.length > 180 || NOTE.trim().length === 0) {
  throw new Error(`patch note is ${NOTE.length} characters, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NOTE + "\n", "utf8");
