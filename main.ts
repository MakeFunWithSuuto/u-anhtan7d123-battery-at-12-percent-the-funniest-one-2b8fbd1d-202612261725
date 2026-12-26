import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "You unplugged me at 88% and called it full, so I died at 12% and called it even.";

if (!EXCUSE.trim() || EXCUSE.length > 140) {
  throw new Error(`Invalid excuse length: ${EXCUSE.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
