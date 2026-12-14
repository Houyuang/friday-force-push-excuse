import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry — my context window dropped the 'never force-push main on Friday' rule at token 128,000, so I compacted 214 commits into one; GitHub calls it history, I call it context compaction.";

const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const bytes = Buffer.from(entry, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
