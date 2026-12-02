# Method (v2026.05.15)

The same rules as https://btctides.com/method, written out.

1. **Prices.** Daily closes (UTC) from the Coin Metrics community archive, column `PriceUSD`, July 18, 2010 – May 15, 2026, each rounded to 7 significant digits (as the site stores them; recompute.mjs does the same). The live site continues the series with CoinMarketCap closes; those are not in this dataset (their terms do not allow it), so this release stops at May 15, 2026 and its counts can differ by a few events from the live site.
2. **Event moments.** New and full moons and planetary stations from the studio's ephemeris engine, checked against JPL Horizons (DE441): phases within 17 s, Mercury stations within 2 min. Eclipses: NASA GSFC catalogs (Espenak; Espenak & Meeus). Supermoon: full moon within 90% of perigee (Nolle). Blue moon: second full moon in a calendar month, UTC.
3. **The week after.** The event's UTC day is day 1. The change runs from the close of the day before day 1 to the close of day 7 — so the event's own day is inside the window. Retrograde: from the close before the station retrograde day to the close of the station direct day.
4. **Any week.** The share of all 7-day windows in the same price history that ended up — the base every count is compared with (for retrogrades: windows of the same average length).
5. **Normal range.** The 5th–95th percentile of up-counts that a coin with the any-week odds would give for the same number of events (binomial). Inside it — "about the same as any stretch". Outside — reported with the numbers only.
6. **Claims.** Written down with their windows and rules before counting (protocol of October 20, 2026, see https://btctides.com/myths). The retrograde volatility claim compares against 1,000 random calendars of the same retrogrades.

Not a forecast or advice. Past weeks do not tell you what the next week will do.
