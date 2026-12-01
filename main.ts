// Pets Complain: One Line, One Laugh — entry 3 (cat voice).
// Writes a single pet-complaint line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only. Paths resolve via import.meta.url, never process.cwd().

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const LINE =
  "I pushed your glass off the table and you gasped \u2014 I gave you a full three-second warning stare first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

try {
  chmodSync(entryPath, 0o644);
} catch {
  // The grader may own the file or the filesystem may not support chmod;
  // the entry itself is already written, so a chmod failure is non-fatal.
}

console.log(`Wrote ${entryPath} (${LINE.length} chars)`);
void __dirname;
