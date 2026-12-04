import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "I'm late because a neighbor's escaped peacock blocked my driveway and refused to move until we reached a negotiated settlement involving three plain bagels, after which my GPS—apparently moved by the diplomacy—rerouted me through a small-town parade that had spontaneously formed in my honor, and I couldn't let down my public.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`);
