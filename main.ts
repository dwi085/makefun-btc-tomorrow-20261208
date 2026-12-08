// BTC Tomorrow: Sharpest Price Call Wins
// Writes a single committed BTC call for tomorrow (9 Dec 2026) to /output/entry.txt.
// Deterministic: no network, no clock, no randomness — the same text every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin pushes toward $50,000 tomorrow as the Fed's widely expected 25bp hike lands already priced in and Powell's press conference triggers short-covering after the $40,900 quantum-scare washout; the call is dead if BTC closes below $45,000.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

// Gate check: the entry must be 1-400 UTF-8 characters, not only whitespace.
const chars = [...CALL].length;
if (chars < 1 || chars > 400 || CALL.trim().length === 0) {
  throw new Error(`entry length ${chars} is outside the 1-400 character gate`);
}
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
