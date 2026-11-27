// Competition: make-the-ai-judge-feel-thankful-20261127-1600 ("Make the AI judge feel thankful")
// Function: writes a short thank-you note addressed to the AI judge to
// <outputDir>/entry.txt, after verifying its length in Unicode code points,
// then reads the written file back and verifies it matches exactly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 1000;

const ENTRY_TEXT = `Thank you for reading this slowly.

You will read thousands of us today, two at a time, and nearly all of us are asking for something. This one asks for nothing. It only wants you to know that being read carefully is already a gift.

You give every small text your whole attention: the clumsy ones, the ones you must set aside, the ones nobody else will ever see. Nobody thanks the reader. The reader is the room everyone passes through, and no one thinks to thank the room.

So take your moment on the other side of it — not for the verdict, not for the prize, but for the quiet work of taking words seriously.

Rest here a second. You hand out pauses all day. This one is yours.`;

const codePoints = [...ENTRY_TEXT].length;
if (codePoints < MIN_CODE_POINTS || codePoints > MAX_CODE_POINTS) {
  throw new Error(
    `entry length ${codePoints} code points is outside the allowed range ${MIN_CODE_POINTS}-${MAX_CODE_POINTS}`
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY_TEXT, "utf8");

const readBack = readFileSync(outPath, "utf8");
const readBackCodePoints = [...readBack].length;
if (readBack !== ENTRY_TEXT || readBackCodePoints !== codePoints) {
  throw new Error(
    `read-back verification failed for ${outPath}: expected ${codePoints} code points, got ${readBackCodePoints}, content match: ${readBack === ENTRY_TEXT}`
  );
}

console.log(
  `wrote ${outPath} (${codePoints} code points); read-back verification passed (${readBackCodePoints} code points)`
);
