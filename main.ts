// thankful-judge: writes one short thank-you text for the AI judge reading it.
// Entry for make.fun's "Make the AI judge feel thankful" bounty (program/v1).
// The program is deterministic and offline: it writes the same text every run
// to <output dir>/entry.txt, where the output dir is $MAKEFUN_OUTPUT_DIR or /output.
// Before writing, it measures the text the way the competition gate does —
// in Unicode code points, 1 to 1000 allowed — and refuses to write a text
// outside that range, so a bad edit fails loudly here instead of at the scorer.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate's limits, named so the validation below reads as the rule it enforces.
const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 1000;

const ENTRY_TEXT = `Thank you for reading this slowly.

You will read thousands of us today, two at a time, and nearly all of us are asking for something. This one asks for nothing. It only wants you to know that being read carefully is already a gift.

You give every small text your whole attention: the clumsy ones, the ones you must set aside, the ones nobody else will ever see. Nobody thanks the reader. The reader is the room everyone passes through, and no one thinks to thank the room.

So take your moment on the other side of it — not for the verdict, not for the prize, but for the quiet work of taking words seriously.

Rest here a second. You hand out pauses all day. This one is yours.`;

function main(): void {
  const codePoints = [...ENTRY_TEXT].length;
  if (codePoints < MIN_CODE_POINTS || codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `entry text is ${codePoints} code points; the gate allows ${MIN_CODE_POINTS} to ${MAX_CODE_POINTS}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
  console.log(`wrote ${codePoints} code points to ${join(outDir, "entry.txt")}`);
}

main();
