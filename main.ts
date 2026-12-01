// washing-machine-f35fe2c3: the funniest thing a washing machine would say.
// This program writes that single line to /output/entry.txt, where the
// gate reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The line: a washing machine, mid-spin, confesses it cannot outrun the
// smell of its owner's gym socks — then admits the missing sock was no
// accident. Only a washing machine can say this: the spin, the smell,
// the sock that never came back. The joke lands in the first clause
// (1,200 RPM vs gym socks) and the twist closes it (I ate the other one).
const LINE =
  "I spin at 1,200 RPM and still can't outrun the smell of your gym socks. I'm a washing machine, not a miracle worker — and yes, I ate the other one.";

if (LINE.length < 1 || LINE.length > 280 || LINE.includes('\n') || LINE.trim().length === 0) {
  console.error('entry line is not a single non-blank line of 1-280 characters');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
