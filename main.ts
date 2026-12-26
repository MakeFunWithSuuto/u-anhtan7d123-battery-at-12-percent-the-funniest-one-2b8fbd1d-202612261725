import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line the judge reads: the battery, hearing from the boss after hours,
// covers for its owner by playing dead together.
const EXCUSE = 'It was 6:02 and your boss typed "quick question." I faked our deaths.';

if (!EXCUSE.trim() || [...EXCUSE].length > 140) {
  throw new Error(`Invalid excuse length: ${[...EXCUSE].length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
