# BTC Tides: bitcoin after sky events, 2010–2026 (v2026.05.15)

Through May 15, 2026, bitcoin rose in the week after 102 of 196 full moons (52%). Any week: 55%. Normal for 196 weeks: 97–120 up.

Every new moon, full moon, eclipse and planetary retrograde from 2009 to 2030, and what bitcoin did in the week after each one from July 2010 to May 15, 2026 — counted the same way as on https://btctides.com, by the same code.

**It is not a forecast and not advice.** It counts what happened. Each count sits next to what any week of the same length did, and the range a coin flip with those odds would give. Fewer than 10 events: too few to tell.

- Live page with the same figures: https://btctides.com/data
- How we count: https://btctides.com/method · Sources: https://btctides.com/sources

## Files

| file | rows | what it is | license |
|---|---|---|---|
| `btc-tides-sky-events.csv` | 679 | every new and full moon (with supermoon, blue moon and eclipse flags) and every planetary retrograde, 2009–2030, moment to the second in UTC | CC BY 4.0; eclipse times — NASA GSFC, see LICENSE.md |
| `btc-tides-week-after.csv` | 488 | for each event with a finished window inside the price window: the two daily closes compared (by date) and the change in % | CC BY-NC 4.0 (derived from Coin Metrics) |
| `btc-tides-summary.csv` | — | per group: events, how many were up, any-window base, normal range, verdict | CC BY-NC 4.0 |
| `btc-tides-claims.csv` | 7 | viral claims about bitcoin and the sky, counted against the same history (claim text is not reproduced — follow the link) | CC BY-NC 4.0 |
| `recompute.mjs` | — | checks every `change_pct` against the Coin Metrics file, with no dependencies | MIT |

**No prices are included.** The week-after file names the two closing dates; the closes themselves are in Coin Metrics' own open archive (https://github.com/coinmetrics/data, `csv/btc.csv`, column `PriceUSD`). To verify every number:

```
curl -LO https://raw.githubusercontent.com/coinmetrics/data/master/csv/btc.csv
shasum -a 256 btc.csv   # this release was counted from: 06495ff8e643432e6948b7b4686ce44fc106217287dabdc1b38351d9ddec46c3
node recompute.mjs btc.csv
```

## Columns

`btc-tides-sky-events.csv`: `event_id` (stable key, joins the other files) · `type` (new_moon, full_moon, <planet>_retrograde) · `moment_utc` (exact moment; for a retrograde — the station) · `candle_date_utc` (the UTC day the moment falls in) · `supermoon`, `blue_moon` (1/0) · `eclipse` (lunar_total, solar_annular…) · `eclipse_max_utc` (greatest eclipse) · `end_utc` (retrograde: station direct) · `moment_source` · `eclipse_attribution`.

`btc-tides-week-after.csv`: `window_days` (7 for moons; the length of the retrograde for retrogrades) · `from_close_date` (the close of the day before the event's day) · `to_close_date` · `change_pct` (to_close / from_close − 1, in %, 4 decimals) · `up` (1 if above 0).

## Cite

> BTC Tides (2026). Bitcoin after sky events, 2010–2026 (Version 2026.05.15) [Data set]. https://btctides.com/data

Price history: Coin Metrics Community Data (CC BY-NC 4.0), processed by BTC Tides. Eclipse Predictions by Fred Espenak (NASA's GSFC). Eclipse Predictions by Fred Espenak and Jean Meeus (NASA's GSFC).
