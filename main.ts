// One Line, 2027: The Bold Bitcoin and AI Call — make.fun entry.
// Writes one bold, checkable prediction about Bitcoin and AI in 2027 to /output/entry.txt.
//
// Market context, fetched by hand while writing (the entry itself runs offline):
//   source:  Binance public data API (data-api.binance.vision), BTCUSDT daily klines;
//            cross-checked with CoinGecko /simple/price
//   fetched: 2026-12-05T21:31:49Z
//   BTC/USDT: ~43,560 now (CoinGecko 43,603, -9.1% 24h); 1 Dec close 59,696; lows 42,000 (4 Dec)
//            and 40,833 (5 Dec) in a three-day crash.
//
// Thesis: the AI power race and Bitcoin mining compete for the same megawatts. Public miners are
// already leasing sites to AI hosts; with BTC at ~$43k, hashprice is squeezed, so the switch speeds
// up. The call is checkable on public hashrate charts and the BTC year-end close.
//
// Candidates drafted (judge criteria: on BTC+AI+2027, falsifiable, concrete, tight, fresh angle):
//   1. "Bitcoin ends 2027 above $150,000 and the biggest new buyer is an AI agent treasury."   (vague buyer)
//   2. "In 2027 AI agents send more Lightning payments than humans do."                     (hard to check)
//   3. "By end-2027 an AI lab buys a Bitcoin miner outright for its power contracts."        (no BTC number)
//   4. "2027: AI data centers outbid miners for power, hashrate ends 25% below its 2026 peak, BTC still closes above $100,000."
//   5. "AI eats Bitcoin's power: hashrate ends 2027 25% below its 2026 peak."                (no price)
// Pass 1 picked #4: two hard numbers, one named date, a mechanism, and the counter-intuitive turn.
// Pass 2, after re-reading criterion 4 ("every unnecessary word costs"): #4 said "2027" twice and
// spent words on "data centers outbid miners for power". "Miners are AI landlords" carries the same
// mechanism as one image, and "By 31 Dec 2027" pins the check to a single date.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

function composeLine(): string {
  return (
    // Review (agy): "hashrate" alone is ambiguous day to day; the 30-day average is what public
    // charts report, and "≥25%" makes the threshold exact. The gate is UTF-8, so "≥" is allowed.
    "By 31 Dec 2027, Bitcoin miners are AI landlords: 30-day hashrate sits ≥25% below its 2026 " +
    "peak, yet BTC closes the year above $100,000."
  );
}

/** The gate: UTF-8 text of 1 to 180 characters, not only white space. */
function checkGate(line: string): void {
  const chars = [...line].length;
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
  if (line.trim().length === 0 || chars > MAX_CHARS) {
    throw new Error(`entry fails the gate: ${chars} characters`);
  }
  for (const word of ["Bitcoin", "AI", "2027"]) {
    if (!line.includes(word)) throw new Error(`entry is off-brief: missing ${word}`);
  }
}

const line = composeLine();
checkGate(line);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`${[...line].length} chars: ${line}`);
