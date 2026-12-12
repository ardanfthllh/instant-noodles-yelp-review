// The noodles finally get to leave the review. One Yelp-style
// line, told by the packet itself, about the human who keeps
// boiling it instead of cooking a real dinner.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Star rating first, complaint second, verdict last: the shape of
// a review that starts annoyed and ends as an accusation.
const ENTRY =
  "2/5: Third packet this week, eaten from the mug he swore he'd wash, whispering 'tomorrow I'll cook' to a deadline at nine - I am not dinner, I am evidence.";

// Gate for this Mini: a single line of 1 to 199 characters.
const GATE = { minChars: 1, maxChars: 199 } as const;

function assertReviewShape(text: string): void {
  // A Yelp review without its rating up front is just a diary
  // entry, so require the "N/5:" opener the prompt implies.
  if (!/^[1-5]\/5: /.test(text)) {
    throw new Error("review must open with a star rating like '2/5: '");
  }
}

function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.length < GATE.minChars || text.length > GATE.maxChars) {
    throw new Error(
      `entry length ${text.length} outside ${GATE.minChars}-${GATE.maxChars}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must stay on one line");
  }
  // Reject stray padding too, so the written line is exactly the
  // review and nothing else.
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  assertReviewShape(text);
}

function emit(): void {
  checkEntry(ENTRY);

  // Local runs can redirect with OUTPUT_DIR; grading leaves it
  // unset so the file lands in the mounted /output folder.
  const targetDir = process.env.OUTPUT_DIR ?? "/output";

  // Ensure the folder exists, then overwrite entry.txt inside it.
  // Removing the folder is never an option: on the grader it is a
  // mount point and deletion would error out.
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), `${ENTRY}\n`, "utf8");

  console.log(`entry.txt written: ${ENTRY.length} chars`);
}

emit();
