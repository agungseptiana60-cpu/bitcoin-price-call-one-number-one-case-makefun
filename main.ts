// Entry program for "Bitcoin Price Call: One Number, One Case"
// (u-azazex-bitcoin-price-call-one-number-one-case-95e06b78).
//
// The entry is a single short forecast: one specific Bitcoin price
// in US dollars for 21:00 WIB (14:00 UTC) on 5 December 2026, plus
// a brief reason for that number. The grader runs this program and
// reads the text it writes to entry.txt in the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised forecast (edit 2): "buyers defended $51,800" names the
// actor at the level instead of the vague "held", "$55,000
// breakdown level" says why that target matters — it is the level
// the flush broke down from, so a bounce back toward it is the
// natural first leg — and dip-buying joins short-covering as the
// second driver. The price moves to $54,750, just under that
// breakdown level, since the bounce has only about 35 hours to run.
// The invalidation stays explicit: a daily close under $50,855
// proves the call wrong, without turning the call into a hedge.
export const ENTRY_LINE =
  "Bitcoin trades at $54,750 at 21:00 WIB on 5 December. The flush to $50,855 cleared leveraged longs and reset funding, while buyers defended $51,800; short-covering plus dip-buying lifts price back toward the $55,000 breakdown level. Wrong if $50,855 breaks on a daily close.";

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 280 characters, not only white space. Fail loudly here rather
// than shipping an invalid entry.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 280 ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `entry must be 1 to 280 characters, got ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
