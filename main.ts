import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FELINE_REVIEW =
  "★★★★☆ Warm lap, reliable meals, sits in my spot. Flawed, but mine.";
const OUTPUT_PATH = "/output/entry.txt";

function writeEntry(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, FELINE_REVIEW, "utf8");
}

writeEntry();
