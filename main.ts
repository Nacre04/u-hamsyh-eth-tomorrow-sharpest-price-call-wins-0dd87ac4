import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ETH Tomorrow: Sharpest Price Call Wins — entry text (2 sentences, 164 chars).
// Direction: down. Catalyst: the Fed's 25bp hike to 4.00-4.25% on 10 Dec 2026
// plus a hawkish 2027 dot plot. Invalidation: ETH trades above $1,470.
const ENTRY =
  "ETH falls tomorrow as the Fed hikes 25bp to 4.00-4.25% and its dot plot signals more 2027 hikes, squeezing risk assets. The call is dead if ETH trades above $1,470.";

// Gate mirroring the kit: UTF-8 text, 1-240 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry length ${ENTRY.length} outside 1-240 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line (no newline characters)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Round-trip check: what was written must read back byte-for-byte identical.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip check failed: entry.txt differs from entry");
}

// Report what was written, so a local run shows its result.
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
