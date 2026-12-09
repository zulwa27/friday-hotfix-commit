// Friday 5 PM Hotfix — the one-line commit message for a production hotfix
// pushed on a Friday evening. This program writes that single line to
// entry.txt so it can be submitted as the bounty entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOTFIX_MESSAGE =
  "hotfix: Friday 5pm deploy corrupted the cart totals, rolled back before dinner";

// Sanity check before writing: the entry has to be exactly one line and not
// empty. If it is not, say so and stop instead of writing a broken entry.
if (!HOTFIX_MESSAGE || HOTFIX_MESSAGE.includes("\n")) {
  console.error("invalid entry: expected one non-empty line");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), HOTFIX_MESSAGE + "\n", "utf8");
