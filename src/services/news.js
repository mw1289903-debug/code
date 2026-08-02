const Parser = require("rss-parser");
const { TtlCache } = require("../utils/cache");

const parser = new Parser({
  timeout: 10000,
  headers: { "User-Agent": "Mozilla/5.0 (compatible; EGXTrackerBot/1.0)" },
});

const cache = new TtlCache();
const NEWS_TTL_MS = 10 * 60 * 1000; // 10 minutes
const CACHE_KEY = "news";

// Egyptian business/markets RSS feeds. Feeds occasionally move or go down;
// failures are isolated per-feed so one bad feed never breaks the others.
const FEEDS = [
  { name: "Daily News Egypt", url: "https://www.dailynewsegypt.com/feed/" },
  { name: "Ahram Online - Business", url: "https://english.ahram.org.eg/rss/News/Business.aspx" },
  { name: "Egypt Independent", url: "https://www.egyptindependent.com/feed/" },
  { name: "Enterprise Press", url: "https://enterprise.press/feed/" },
];

async function fetchFeed(feed) {
  try {
    const parsed = await parser.parseURL(feed.url);
    return (parsed.items || []).map((item) => ({
      title: item.title,
      link: item.link,
      source: feed.name,
      publishedAt: item.isoDate || item.pubDate || null,
      summary: (item.contentSnippet || "").slice(0, 240),
    }));
  } catch (err) {
    return { failed: true, source: feed.name, error: err.message };
  }
}

async function fetchNews(limit = 30) {
  return cache.getOrLoad(CACHE_KEY, NEWS_TTL_MS, async () => {
    const results = await Promise.all(FEEDS.map(fetchFeed));

    const items = [];
    const failedSources = [];
    for (const result of results) {
      if (Array.isArray(result)) {
        items.push(...result);
      } else {
        failedSources.push({ source: result.source, error: result.error });
      }
    }

    items.sort((a, b) => {
      const da = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const db = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return db - da;
    });

    return {
      items: items.slice(0, limit),
      failedSources,
      updatedAt: new Date().toISOString(),
    };
  });
}

module.exports = { fetchNews };
