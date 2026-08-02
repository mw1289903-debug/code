const { TtlCache } = require("../utils/cache");

const cache = new TtlCache();
const CHART_TTL_MS = 2 * 60 * 1000; // 2 minutes - balances "live" data against rate limits

const CHART_URL = (symbol) =>
  `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    symbol
  )}?range=5y&interval=1d&includePrePost=false&events=div,splits`;

const FETCH_HEADERS = {
  // Yahoo's chart endpoint rejects requests with no browser-like User-Agent.
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  Accept: "application/json",
};

async function fetchRaw(symbol) {
  const res = await fetch(CHART_URL(symbol), { headers: FETCH_HEADERS });
  if (!res.ok) {
    throw new Error(`Yahoo Finance responded ${res.status} for ${symbol}`);
  }
  const json = await res.json();
  const result = json?.chart?.result?.[0];
  if (!result) {
    const err = json?.chart?.error?.description || "no data returned";
    throw new Error(`No chart data for ${symbol}: ${err}`);
  }
  return result;
}

// Turns the raw Yahoo chart payload into { meta, series } where series is a
// clean array of { date, close } with gaps (non-trading days / nulls) removed.
function normalize(result) {
  const meta = result.meta || {};
  const timestamps = result.timestamp || [];
  const closes = result.indicators?.quote?.[0]?.close || [];
  const volumes = result.indicators?.quote?.[0]?.volume || [];

  const series = [];
  for (let i = 0; i < timestamps.length; i++) {
    const close = closes[i];
    if (close === null || close === undefined) continue;
    series.push({
      date: new Date(timestamps[i] * 1000),
      close,
      volume: volumes[i] ?? null,
    });
  }

  return { meta, series };
}

async function getChartData(symbol) {
  return cache.getOrLoad(symbol, CHART_TTL_MS, async () => {
    const raw = await fetchRaw(symbol);
    return normalize(raw);
  });
}

// Finds the series entry at or immediately before `targetDate`.
function findClosestOnOrBefore(series, targetDate) {
  let candidate = null;
  for (const point of series) {
    if (point.date.getTime() <= targetDate.getTime()) {
      candidate = point;
    } else {
      break;
    }
  }
  return candidate;
}

const PERIODS = [
  { key: "1d", days: 1 },
  { key: "1w", days: 7 },
  { key: "1mo", days: 30 },
  { key: "3mo", days: 91 },
  { key: "1y", days: 365 },
  { key: "5y", days: 365 * 5 },
];

function pctChange(from, to) {
  if (from === null || from === undefined || from === 0) return null;
  return ((to - from) / from) * 100;
}

// Computes trailing growth percentages for each tracked period from a daily
// close series plus live meta fields (regularMarketPrice/previousClose).
function computeGrowth(meta, series) {
  const latestPrice =
    meta.regularMarketPrice ?? series[series.length - 1]?.close ?? null;
  const previousClose =
    meta.previousClose ?? (series.length > 1 ? series[series.length - 2].close : null);

  const periods = {};

  periods["1d"] = pctChange(previousClose, latestPrice);

  const now = new Date();
  for (const { key, days } of PERIODS) {
    if (key === "1d") continue;
    const target = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    const point = findClosestOnOrBefore(series, target) || series[0];
    periods[key] = point ? pctChange(point.close, latestPrice) : null;
  }

  return { latestPrice, previousClose, periods };
}

async function getQuote(symbolInfo) {
  try {
    const { meta, series } = await getChartData(symbolInfo.symbol);
    const growth = computeGrowth(meta, series);
    return {
      symbol: symbolInfo.symbol,
      name: symbolInfo.name,
      sector: symbolInfo.sector,
      price: growth.latestPrice,
      previousClose: growth.previousClose,
      changePercent: growth.periods["1d"],
      volume: meta.regularMarketVolume ?? series[series.length - 1]?.volume ?? null,
      dayHigh: meta.regularMarketDayHigh ?? null,
      dayLow: meta.regularMarketDayLow ?? null,
      currency: meta.currency ?? "EGP",
      exchange: meta.fullExchangeName ?? meta.exchangeName ?? "EGX",
      marketState: meta.marketState ?? "UNKNOWN",
      updatedAt: meta.regularMarketTime
        ? new Date(meta.regularMarketTime * 1000).toISOString()
        : new Date().toISOString(),
      growth: growth.periods,
      available: true,
    };
  } catch (err) {
    return {
      symbol: symbolInfo.symbol,
      name: symbolInfo.name,
      sector: symbolInfo.sector,
      available: false,
      error: err.message,
    };
  }
}

async function getGrowthDetail(symbolInfo) {
  const { meta, series } = await getChartData(symbolInfo.symbol);
  const growth = computeGrowth(meta, series);
  return {
    symbol: symbolInfo.symbol,
    name: symbolInfo.name,
    price: growth.latestPrice,
    previousClose: growth.previousClose,
    growth: growth.periods,
    currency: meta.currency ?? "EGP",
    series: series.map((p) => ({ date: p.date.toISOString().slice(0, 10), close: p.close })),
  };
}

module.exports = {
  getQuote,
  getGrowthDetail,
  getChartData,
  computeGrowth,
};
