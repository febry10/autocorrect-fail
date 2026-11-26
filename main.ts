import * as fs from "node:fs";
import * as path from "node:path";

// One-line autocorrect fail: a text to Mom where "milk" becomes "MILF".
// Real-slip feel, one clear surprising wrong word, lands on first read.
// Gate: the entry must be 1-199 characters, a single line, non-blank.
const ENTRY =
  "Texted Mom 'on my way, grabbing the milk' — autocorrect sent 'on my way, grabbing the MILF' and now I'm grounded at 32.";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY + "\n", { mode: 0o644 });
process.stdout.write(ENTRY + "\n");
process.exit(0);
