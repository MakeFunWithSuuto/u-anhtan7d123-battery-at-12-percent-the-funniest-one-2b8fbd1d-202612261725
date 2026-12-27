import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line the judge reads. The battery, hearing from the boss, covers for its
// owner by playing dead together: it keeps time in percent ("at 12%") and ends on
// an order whispered to an accomplice ("Stay down.").
const EXCUSE =
  'Your boss typed "quick question" at 12%, so I faked our deaths. Stay down.';

if (!EXCUSE.trim() || [...EXCUSE].length > 140) {
  throw new Error(`Invalid excuse length: ${[...EXCUSE].length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
