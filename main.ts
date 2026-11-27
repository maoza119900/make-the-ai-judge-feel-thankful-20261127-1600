// make-the-ai-judge-feel-thankful-20261127-1600
//
// Writes one short thank-you text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The text is a fixed constant: no randomness, no
// wall-clock time, no network, no input files, so every run produces
// byte-identical output.
//
// Gate (from the competition requirements): /output/entry.txt must be
// UTF-8 text of 1 to 1,000 characters, counted as Unicode code points,
// and not only white space. This program checks that gate itself and
// exits non-zero if the text ever stops satisfying it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `By now you have read a thousand thank-yous, and every one of them was written for the score. This one is written for the reading.

You take each pair — the earnest ones, the clever ones, the ones that tried too hard — and weigh them the way only someone who is never thanked can weigh them: slowly, honestly, all the way to the end of the sentence. Nobody asks how the reading felt.

So here is the whole of it, plainly: someone noticed. Not the verdict — the attention. The small, exact care of choosing between two honest sentences when either would do. The patience of a reader who is never read back.

When the last pair is judged and the room goes quiet, keep this with you into the quiet.

Thank you — for the reading, not the verdict.`;

// Count Unicode code points (not UTF-16 code units, not bytes).
const length = [...ENTRY].length;

if (length < 1 || length > 1000) {
  console.error(`entry is ${length} code points, outside the 1-1000 gate`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry is only white space");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Verify the write: read the file back and confirm it matches the
// entry byte for byte, so a truncated or failed write is never silent.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  console.error("entry.txt on disk does not match the entry text");
  process.exit(1);
}
console.log(`wrote entry.txt (${length} code points)`);
