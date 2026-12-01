import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry: the "missing sock" joke, reframed as a sock that chose to stay in the filter.
const ENTRY =
  "The sock didn't run away — I kept it. It lives in the filter now, and honestly, it's happier there.";

// Gate: the entry must be 1–280 chars, otherwise the bounty rejects it.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1–280 char gate.`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
