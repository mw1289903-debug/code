# EGX Stock Tracker

A self-hosted dashboard for tracking the Egyptian Exchange (EGX): live prices, top
performers, most-traded stocks, market news, historical growth (1D/1W/1M/3M/1Y/5Y),
a growth calculator, and a naive next-trade price predictor.

## Stack

- **Backend:** Node.js + Express. No database — data is fetched live and cached
  in memory.
- **Frontend:** Static HTML/CSS/vanilla JS (served by the same Express app),
  charting via Chart.js (CDN).
- **Market data:** Yahoo Finance's public chart endpoint, using the `.CA` ticker
  suffix Yahoo assigns to EGX-listed shares (e.g. `COMI.CA` = Commercial
  International Bank).
- **News:** RSS feeds from Egyptian business/financial news outlets (Daily News
  Egypt, Ahram Online Business, Egypt Independent, Enterprise Press).

## Running it

```bash
npm install
npm start
```

Then open http://localhost:3000. The port can be overridden with `PORT=xxxx npm start`.

## Notes & limitations

- **Live data depends on outbound internet access** to `query1.finance.yahoo.com`
  and the news RSS feeds. If a network/firewall blocks those hosts, the UI still
  loads but shows "data unavailable" for affected stocks/news instead of crashing.
- Yahoo Finance's chart endpoint is **unofficial and unauthenticated**; it can
  change or rate-limit without notice. Quotes are cached for ~2 minutes and news
  for ~10 minutes server-side to reduce load and avoid rate limits.
- The tracked stock list (`src/data/symbols.js`) is a curated set of ~30 major
  EGX30-style constituents. Add/remove tickers there (use the `SYMBOL.CA` Yahoo
  format) to change what's tracked.
- **The "predicted next-trade price" is a simple linear-regression trend
  extrapolation over the last 30 trading days** (`src/services/predictor.js`).
  It is an educational statistical projection only — **not financial advice**
  and not a substitute for real market analysis.
- News feed URLs occasionally change; failures are isolated per-feed so one
  dead feed won't take down the news tab.

## API endpoints

| Endpoint | Description |
|---|---|
| `GET /api/symbols` | Tracked stock list |
| `GET /api/quotes` | Live quotes for all tracked stocks |
| `GET /api/quotes/:symbol` | Live quote for one stock |
| `GET /api/growth/:symbol` | Historical growth % (1d/1w/1mo/3mo/1y/5y) + daily close series |
| `GET /api/top-performers?period=1mo&direction=best&limit=10` | Ranked performers |
| `GET /api/most-traded?limit=10` | Ranked by volume |
| `GET /api/predict/:symbol` | Naive next-close prediction |
| `GET /api/news` | Aggregated Egyptian market news |

## Project structure

```
server.js                  Express app entry point
src/data/symbols.js         Tracked EGX tickers
src/services/yahooFinance.js  Live price + historical growth fetching/caching
src/services/predictor.js     Linear-regression next-price projection
src/services/news.js          RSS news aggregation
src/routes/api.js             API route handlers
src/utils/cache.js             In-memory TTL cache
public/                     Frontend (HTML/CSS/JS)
```
