// Friday 5 PM Hotfix — the sharpest one-line commit message.
// Writes exactly one line — the git commit message for a Friday 5 PM production
// hotfix — to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that
// variable is set. Node 22, standard library only, deterministic: the same line
// every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'hotfix: Friday 5pm deploy corrupted the cart totals, rolled back before dinner';

// Validation guard: the entry must be exactly one non-empty line. Fail loudly
// instead of writing a bad entry.
if (LINE.length === 0 || LINE.includes('\n')) {
  console.error('error: entry must be one non-empty line');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
