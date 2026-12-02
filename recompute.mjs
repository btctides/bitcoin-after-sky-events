// Checks every change_pct in btc-tides-week-after.csv against the Coin Metrics file. No dependencies. MIT License.
// Usage: node recompute.mjs path/to/btc.csv   (exit 0 — all match, 1 — mismatch)
import fs from 'node:fs';
const cmText = fs.readFileSync(process.argv[2] || 'btc.csv', 'utf8').split('\n');
const head = cmText[0].split(','), it = head.indexOf('time'), ip = head.indexOf('PriceUSD'), close = new Map();
for (const l of cmText.slice(1)) { const c = l.split(','); if (c[ip]) close.set(c[it].slice(0, 10), Number(Number(c[ip]).toPrecision(7))); } // the site stores each close to 7 significant digits
const rows = fs.readFileSync(new URL('./btc-tides-week-after.csv', import.meta.url), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
let bad = 0;
for (const r of rows) { const a = close.get(r[3]), b = close.get(r[4]); const got = a && b ? ((b / a - 1) * 100) : NaN;
  if (!(Math.abs(Math.round(got * 1e4) / 1e4 - Number(r[5])) < 1e-9)) { bad++; if (bad <= 5) console.log('mismatch', r[0], r[3], r[4], r[5], got); } }
console.log(bad ? `${bad} of ${rows.length} rows do not match` : `all ${rows.length} rows match`);
process.exit(bad ? 1 : 0);
