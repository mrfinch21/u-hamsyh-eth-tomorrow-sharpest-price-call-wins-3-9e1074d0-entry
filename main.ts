// ETH Tomorrow: Sharpest Price Call Wins $3
// Deterministic entry writer: writes one short ETH forecast for tomorrow
// (price call + thesis + invalidation) to /output/entry.txt.
// No network, no randomness, no environment reads — same bytes every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1-600
// characters, not only whitespace. Enforce it here so a bad entry
// fails loudly instead of shipping silently.
const MAX_CHARS = 600;

// Named price levels so the call's numbers live in one place.
const TARGET_PRICE = "$1,440";
const INVALIDATION_PRICE = "$1,243";

// Live reference (6 Dec 2026, ~07:00 WITA): ETH ~$1,317, 24h range
// $1,242.7-$1,434.6, daily RSI 16, 274,800 ETH of leveraged longs
// liquidated in a day. Source: CoinGlass / Finnhub ETH/USDT.
const ENTRY =
  `ETH call for tomorrow (7 Dec): bounce to ${TARGET_PRICE} from ~$1,317. ` +
  "The $1,243 low held after 274,800 ETH of leveraged longs were liquidated in a day, " +
  "so the forced-selling cascade has flushed the weak hands, daily RSI sits at 16, " +
  "and spot buyers are already defending the $1,250 zone. " +
  "With sellers exhausted, the path of least resistance is a relief rally back toward " +
  "$1,430-$1,450, where the breakdown began. " +
  `Wrong if: a 4-hour close below ${INVALIDATION_PRICE} — that breaks the low, reopens the liquidation chain, and the bounce thesis fails.`;

mkdirSync("/output", { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS || !ENTRY.trim()) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}
writeFileSync(OUT_PATH, ENTRY, "utf8");
// Read-back check: the file on disk must round-trip byte-identical.
const roundTrip = readFileSync(OUT_PATH, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("entry.txt did not round-trip byte-identically");
}
console.log(`wrote ${OUT_PATH} (${ENTRY.length} chars)`);
