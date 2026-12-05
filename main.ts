// ETH Tomorrow: Sharpest Price Call Wins $3
// Writes one short ETH forecast to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only. No network, no file reads outside this
// program: the forecast text is fixed in this source file, and the program
// refuses to write it if it ever falls outside the 1-600 character gate.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH falls to $1,180 tomorrow. The $3.6B liquidation cascade is not finished: " +
  "Friday's flush to $1,243 wiped leveraged longs, yet BTC still sits under $50,000 " +
  "after losing 25% in four days, and spot ETH ETFs bled $155M on Dec 3 while BTC " +
  "ETFs lost $715M - institutional money is exiting, not buying the dip. Each bounce " +
  "is met by forced sellers deleveraging into thin weekend liquidity, so ETH grinds " +
  "down through the $1,243 low toward $1,180. Wrong if ETH reclaims $1,500 on a daily close.";

if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-600 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort on platforms that do not support it.
}
