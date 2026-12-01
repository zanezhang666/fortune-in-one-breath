// Fortune in One Breath — make.fun entry
// Writes one single-sentence fortune for a person living in 2026 to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The gate requires UTF-8 text of 1 to 80 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fortune. One sentence, 71 characters. It speaks to the life the
// judge's brief describes — screens, speed, uncertainty — with a contrast
// that sticks after one reading, and it ends on generous counsel rather
// than a scolding: your days are the scarce thing, spend them where you
// are loved.
const FORTUNE =
  "The feed is endless, your days are not; spend them where you are loved.";

function main(): void {
  // Gate self-check: 1-80 characters, not only whitespace, one sentence.
  const length = [...FORTUNE].length;
  if (length < 1 || length > 80) {
    throw new Error(`fortune is ${length} characters, gate needs 1-80`);
  }
  if (FORTUNE.trim().length === 0) {
    throw new Error("fortune is only whitespace");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  // (A semicolon joins two clauses inside the one sentence; it is not
  // a sentence break, so it is not counted here.)
  const endings = (FORTUNE.match(/[.!?]/g) ?? []).length;
  if (endings !== 1 || !/[.!?]$/.test(FORTUNE)) {
    throw new Error(`fortune must be one sentence, found ${endings} ending marks`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, FORTUNE, "utf8");
  console.log(`wrote ${outPath} (${length} chars, ${Buffer.byteLength(FORTUNE, "utf8")} bytes)`);
}

main();
