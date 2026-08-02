const express = require("express");
const SYMBOLS = require("../data/symbols");
const { getQuote, getGrowthDetail, getChartData } = require("../services/yahooFinance");
const { fetchNews } = require("../services/news");
const { predictNextClose } = require("../services/predictor");

const router = express.Router();

function findSymbol(rawSymbol) {
  const symbol = String(rawSymbol || "").toUpperCase();
  return SYMBOLS.find((s) => s.symbol.toUpperCase() === symbol);
}

router.get("/symbols", (req, res) => {
  res.json(SYMBOLS);
});

router.get("/quotes", async (req, res) => {
  const quotes = await Promise.all(SYMBOLS.map(getQuote));
  res.json({ quotes, updatedAt: new Date().toISOString() });
});

router.get("/quotes/:symbol", async (req, res) => {
  const symbolInfo = findSymbol(req.params.symbol);
  if (!symbolInfo) return res.status(404).json({ error: "Unknown symbol" });
  const quote = await getQuote(symbolInfo);
  res.json(quote);
});

router.get("/growth/:symbol", async (req, res) => {
  const symbolInfo = findSymbol(req.params.symbol);
  if (!symbolInfo) return res.status(404).json({ error: "Unknown symbol" });
  try {
    const detail = await getGrowthDetail(symbolInfo);
    res.json(detail);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

router.get("/predict/:symbol", async (req, res) => {
  const symbolInfo = findSymbol(req.params.symbol);
  if (!symbolInfo) return res.status(404).json({ error: "Unknown symbol" });
  try {
    const { series } = await getChartData(symbolInfo.symbol);
    const prediction = predictNextClose(series);
    res.json({ symbol: symbolInfo.symbol, name: symbolInfo.name, ...prediction });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

const VALID_PERIODS = new Set(["1d", "1w", "1mo", "3mo", "1y", "5y"]);

router.get("/top-performers", async (req, res) => {
  const period = VALID_PERIODS.has(req.query.period) ? req.query.period : "1d";
  const limit = Math.min(Number(req.query.limit) || 10, SYMBOLS.length);
  const direction = req.query.direction === "worst" ? "worst" : "best";

  const quotes = await Promise.all(SYMBOLS.map(getQuote));
  const ranked = quotes
    .filter((q) => q.available && q.growth && typeof q.growth[period] === "number")
    .sort((a, b) =>
      direction === "best"
        ? b.growth[period] - a.growth[period]
        : a.growth[period] - b.growth[period]
    )
    .slice(0, limit);

  res.json({ period, direction, results: ranked });
});

router.get("/most-traded", async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 10, SYMBOLS.length);
  const quotes = await Promise.all(SYMBOLS.map(getQuote));
  const ranked = quotes
    .filter((q) => q.available && typeof q.volume === "number")
    .sort((a, b) => b.volume - a.volume)
    .slice(0, limit);

  res.json({ results: ranked });
});

router.get("/news", async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 30, 50);
  const news = await fetchNews(limit);
  res.json(news);
});

module.exports = router;
