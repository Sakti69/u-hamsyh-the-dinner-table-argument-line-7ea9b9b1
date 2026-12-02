// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1 entry (Node 22, standard
// library only): writes one sharp, funny sentence arguing an unpopular food
// opinion to /output/entry.txt. The gate takes UTF-8 text of 1 to 180
// characters, a single line, not only white space, and the judge reads
// exactly the bytes written, so no trailing line end is added.
//
// Candidates considered (thinking_revised):
//   A. "Anyone who salts their food before tasting it has already announced
//      they don't trust the cook, the recipe, or their own tongue."
//      (22 words, ~131 chars)
//   B. "If your steak needs sauce, the steak failed — and the forty dollars
//      you paid for it should come with an apology." (22 words, ~113 chars)
//   C. "Pineapple on pizza is fine; the real crime is ordering it, eating
//      two slices, and leaving the rest for someone else to finish."
//      (24 words, ~130 chars)
// Picked A: salting before tasting is the most universal dinner-table habit
// (everyone at the table has seen it and has a stake), the turn — "announced
// they don't trust the cook, the recipe, or their own tongue" — lands out
// loud as an accusation rather than a flat complaint, and the angle is fresh
// where C reheats the pineapple-pizza take and B only speaks to steak eaters.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "Anyone who salts their food before tasting it has already announced they don't trust the cook, the recipe, or their own tongue.";

const length = [...LINE].length;
const words = LINE.split(/\s+/).length;
if (length < 1 || length > 180 || !/\S/.test(LINE)) {
  throw new Error(`line is ${length} characters; the gate needs 1 to 180 with a non-space character`);
}
if (LINE.includes('\n') || words > 25) {
  throw new Error(`line must be a single sentence of at most 25 words; got ${words} words`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
