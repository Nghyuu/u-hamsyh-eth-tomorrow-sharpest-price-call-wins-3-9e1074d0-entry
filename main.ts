import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry 2 for "ETH Tomorrow: Sharpest Price Call Wins $3".
// A capitulation-washout snap-back: Friday's liquidation cascade already
// cleared the leveraged longs, leaving a book crowded with shorts above
// the price and thin Sunday liquidity to squeeze them through $1,427.
// Every figure below was checked live on 2026-12-06 ~01:05 UTC
// (CoinGecko, Finnhub, CoinGlass, coinperps, Farside).
const entry =
  "ETH snaps back to $1,450 tomorrow. Friday's $3.55B liquidation cascade already flushed the leveraged longs \u2014 open interest fell 8.5% in a day and $2B of longs died in one hour \u2014 so the forced selling is spent. What is left is a lopsided book: $506M of short liquidations sit above $1,335 against just $182M of longs below, the biggest cluster at $1,427. With daily RSI under 18 after a 19% weekly slide, thin Sunday liquidity turns any bid into a squeeze, carrying ETH through $1,427 to $1,450. Wrong if ETH closes below $1,243, Friday's low.";

// The gate requires 1-600 characters of UTF-8 text, not only whitespace.
if (entry.length < 1 || entry.length > 600 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-600 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, entry, "utf8");
chmodSync(file, 0o644);
