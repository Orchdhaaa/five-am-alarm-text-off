import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Good morning! I rehearsed all night, and cutting your dream off right before the treasure chest opened was my finest performance yet.";

const chars = [...line].length;
if (
  chars < 1 ||
  chars > 140 ||
  !line.trim() ||
  /[\r\n]/.test(line) ||
  !line.endsWith(".")
) {
  throw new Error("entry must be one line of 1-140 chars ending with a period");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
