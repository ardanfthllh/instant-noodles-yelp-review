// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
// ($2, make.fun) - one Yelp-style line, at most 199 characters, in
// the voice of a single pack of instant noodles rating the person
// who keeps boiling it at 2 a.m.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "2/5: Third packet this week, eaten from the mug he swore he'd wash, " +
  "whispering 'tomorrow I'll cook' to a deadline at nine - " +
  "I am not dinner, I am evidence.";

const MAX_CHARS = 199;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`review is ${line.length} chars, gate allows ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("review must be a single line");
  }
  if (!/^[1-5]\/5:/.test(line)) {
    throw new Error("review should open with a 1-5 star rating");
  }
}

function main(): void {
  validate(REVIEW);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // The grader mounts /output, so create it if needed and overwrite
  // the file inside; never delete the directory itself.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), REVIEW + "\n", "utf8");
  console.log(`wrote review (${REVIEW.length} chars)`);
}

main();
