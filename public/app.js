const state = {
  symbols: [],
  quotes: [],
  sortKey: "changePercent",
  sortDir: "desc",
  searchTerm: "",
  chart: null,
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function fmtPrice(v, currency = "EGP") {
  if (v === null || v === undefined || Number.isNaN(v)) return "—";
  return `${v.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${currency}`;
}

function fmtPct(v) {
  if (v === null || v === undefined || Number.isNaN(v)) return { text: "—", cls: "na" };
  const cls = v > 0 ? "pos" : v < 0 ? "neg" : "";
  const sign = v > 0 ? "+" : "";
  return { text: `${sign}${v.toFixed(2)}%`, cls };
}

function fmtVolume(v) {
  if (v === null || v === undefined) return "—";
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(2)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  return String(v);
}

function pctCell(v) {
  const { text, cls } = fmtPct(v);
  return `<span class="${cls}">${text}</span>`;
}

// ---------- Tabs ----------
$$(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$(".tab-btn").forEach((b) => b.classList.remove("active"));
    $$(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    $(`#tab-${btn.dataset.tab}`).classList.add("active");
    if (btn.dataset.tab === "performers") loadPerformers();
    if (btn.dataset.tab === "traded") loadMostTraded();
    if (btn.dataset.tab === "news") loadNews();
  });
});

// ---------- Live quotes table ----------
async function loadQuotes() {
  try {
    const res = await fetch("/api/quotes");
    const data = await res.json();
    state.quotes = data.quotes;
    $("#last-updated").textContent = `Updated ${new Date(data.updatedAt).toLocaleTimeString()}`;
    renderQuotes();
    populateSymbolSelects();
  } catch (err) {
    $("#quotes-body").innerHTML = `<tr><td colspan="10" class="empty-row">Failed to load quotes: ${err.message}</td></tr>`;
  }
}

function renderQuotes() {
  const term = state.searchTerm.toLowerCase();
  let rows = state.quotes.filter(
    (q) => q.symbol.toLowerCase().includes(term) || (q.name || "").toLowerCase().includes(term)
  );

  rows.sort((a, b) => {
    const dir = state.sortDir === "asc" ? 1 : -1;
    const av = state.sortKey === "growth" ? a.growth?.[state.sortKey] : a[state.sortKey];
    const bv = state.sortKey === "growth" ? b.growth?.[state.sortKey] : b[state.sortKey];
    if (av === null || av === undefined) return 1;
    if (bv === null || bv === undefined) return -1;
    if (typeof av === "string") return dir * av.localeCompare(bv);
    return dir * (av - bv);
  });

  const body = $("#quotes-body");
  if (!rows.length) {
    body.innerHTML = `<tr><td colspan="10" class="empty-row">No matching stocks.</td></tr>`;
    return;
  }

  body.innerHTML = rows
    .map((q) => {
      if (!q.available) {
        return `<tr data-symbol="${q.symbol}">
          <td class="symbol-cell">${q.symbol}</td>
          <td>${q.name}</td>
          <td colspan="8" class="na">Data unavailable (${q.error || "unknown error"})</td>
        </tr>`;
      }
      return `<tr data-symbol="${q.symbol}">
        <td class="symbol-cell">${q.symbol}</td>
        <td>${q.name}</td>
        <td>${fmtPrice(q.price, q.currency)}</td>
        <td>${pctCell(q.changePercent)}</td>
        <td>${fmtVolume(q.volume)}</td>
        <td>${pctCell(q.growth?.["1w"])}</td>
        <td>${pctCell(q.growth?.["1mo"])}</td>
        <td>${pctCell(q.growth?.["3mo"])}</td>
        <td>${pctCell(q.growth?.["1y"])}</td>
        <td>${pctCell(q.growth?.["5y"])}</td>
      </tr>`;
    })
    .join("");

  $$("#quotes-body tr[data-symbol]").forEach((tr) => {
    tr.addEventListener("click", () => openStockModal(tr.dataset.symbol));
  });
}

$("#search-box").addEventListener("input", (e) => {
  state.searchTerm = e.target.value;
  renderQuotes();
});

$$("#quotes-table th[data-sort]").forEach((th) => {
  th.addEventListener("click", () => {
    const key = th.dataset.sort;
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
    } else {
      state.sortKey = key;
      state.sortDir = "desc";
    }
    renderQuotes();
  });
});

$("#refresh-btn").addEventListener("click", () => loadQuotes());

// ---------- Top performers ----------
async function loadPerformers() {
  const period = $("#performers-period").value;
  const direction = $("#performers-direction").value;
  $("#performers-body").innerHTML = `<tr><td colspan="5" class="empty-row">Loading…</td></tr>`;
  try {
    const res = await fetch(`/api/top-performers?period=${period}&direction=${direction}&limit=15`);
    const data = await res.json();
    if (!data.results.length) {
      $("#performers-body").innerHTML = `<tr><td colspan="5" class="empty-row">No data available.</td></tr>`;
      return;
    }
    $("#performers-body").innerHTML = data.results
      .map(
        (q, i) => `<tr data-symbol="${q.symbol}">
          <td>${i + 1}</td>
          <td class="symbol-cell">${q.symbol}</td>
          <td>${q.name}</td>
          <td>${fmtPrice(q.price, q.currency)}</td>
          <td>${pctCell(q.growth[period])}</td>
        </tr>`
      )
      .join("");
    $$("#performers-body tr[data-symbol]").forEach((tr) =>
      tr.addEventListener("click", () => openStockModal(tr.dataset.symbol))
    );
  } catch (err) {
    $("#performers-body").innerHTML = `<tr><td colspan="5" class="empty-row">Failed: ${err.message}</td></tr>`;
  }
}
$("#performers-period").addEventListener("change", loadPerformers);
$("#performers-direction").addEventListener("change", loadPerformers);

// ---------- Most traded ----------
async function loadMostTraded() {
  $("#traded-body").innerHTML = `<tr><td colspan="5" class="empty-row">Loading…</td></tr>`;
  try {
    const res = await fetch("/api/most-traded?limit=15");
    const data = await res.json();
    if (!data.results.length) {
      $("#traded-body").innerHTML = `<tr><td colspan="5" class="empty-row">No data available.</td></tr>`;
      return;
    }
    $("#traded-body").innerHTML = data.results
      .map(
        (q, i) => `<tr data-symbol="${q.symbol}">
          <td>${i + 1}</td>
          <td class="symbol-cell">${q.symbol}</td>
          <td>${q.name}</td>
          <td>${fmtPrice(q.price, q.currency)}</td>
          <td>${fmtVolume(q.volume)}</td>
        </tr>`
      )
      .join("");
    $$("#traded-body tr[data-symbol]").forEach((tr) =>
      tr.addEventListener("click", () => openStockModal(tr.dataset.symbol))
    );
  } catch (err) {
    $("#traded-body").innerHTML = `<tr><td colspan="5" class="empty-row">Failed: ${err.message}</td></tr>`;
  }
}

// ---------- News ----------
async function loadNews() {
  $("#news-list").textContent = "Loading news…";
  try {
    const res = await fetch("/api/news");
    const data = await res.json();
    if (!data.items.length) {
      $("#news-list").innerHTML = `<p>No news items available right now${
        data.failedSources?.length ? " (all sources failed)" : ""
      }.</p>`;
      return;
    }
    $("#news-list").innerHTML = data.items
      .map(
        (item) => `<div class="news-item">
          <a href="${item.link}" target="_blank" rel="noopener noreferrer">${item.title}</a>
          <div class="news-meta">${item.source}${
            item.publishedAt ? " · " + new Date(item.publishedAt).toLocaleString() : ""
          }</div>
          ${item.summary ? `<div class="news-summary">${item.summary}</div>` : ""}
        </div>`
      )
      .join("");
  } catch (err) {
    $("#news-list").innerHTML = `<p>Failed to load news: ${err.message}</p>`;
  }
}

// ---------- Stock detail modal ----------
async function openStockModal(symbol) {
  const modal = $("#stock-modal");
  modal.classList.remove("hidden");
  $("#modal-title").textContent = symbol;
  $("#modal-stats").innerHTML = "";

  try {
    const res = await fetch(`/api/growth/${encodeURIComponent(symbol)}`);
    const data = await res.json();
    if (data.error) throw new Error(data.error);

    $("#modal-title").textContent = `${data.symbol} — ${data.name}`;
    const periods = ["1d", "1w", "1mo", "3mo", "1y", "5y"];
    $("#modal-stats").innerHTML =
      `<div class="modal-stat"><span class="label">Price</span><span class="value">${fmtPrice(
        data.price,
        data.currency
      )}</span></div>` +
      periods
        .map((p) => {
          const { text, cls } = fmtPct(data.growth[p]);
          return `<div class="modal-stat"><span class="label">${p.toUpperCase()}</span><span class="value ${cls}">${text}</span></div>`;
        })
        .join("");

    const ctx = document.getElementById("modal-chart").getContext("2d");
    if (state.chart) state.chart.destroy();
    state.chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.series.map((p) => p.date),
        datasets: [
          {
            label: `${data.symbol} close price`,
            data: data.series.map((p) => p.close),
            borderColor: "#3ba7ff",
            backgroundColor: "rgba(59,167,255,0.1)",
            pointRadius: 0,
            tension: 0.15,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          x: { ticks: { color: "#9aa5bd", maxTicksLimit: 8 }, grid: { color: "#2a3348" } },
          y: { ticks: { color: "#9aa5bd" }, grid: { color: "#2a3348" } },
        },
        plugins: { legend: { labels: { color: "#e7ebf5" } } },
      },
    });
  } catch (err) {
    $("#modal-stats").innerHTML = `<p>Could not load chart data: ${err.message}</p>`;
  }
}

$("#modal-close").addEventListener("click", () => $("#stock-modal").classList.add("hidden"));
$("#stock-modal").addEventListener("click", (e) => {
  if (e.target.id === "stock-modal") $("#stock-modal").classList.add("hidden");
});

// ---------- Growth calculator (manual) ----------
$("#calc-run").addEventListener("click", () => {
  const principal = Number($("#calc-principal").value) || 0;
  const rate = Number($("#calc-rate").value) / 100;
  const years = Number($("#calc-years").value) || 0;
  const n = Number($("#calc-compounding").value);

  const futureValue = principal * Math.pow(1 + rate / n, n * years);
  const profit = futureValue - principal;

  $("#calc-result").innerHTML = `Future value: <strong>${fmtPrice(futureValue)}</strong><br/>
    Profit: <strong class="${profit >= 0 ? "pos" : "neg"}">${fmtPrice(profit)}</strong>`;
});

// ---------- Growth calculator (based on real stock) ----------
function populateSymbolSelects() {
  const options = state.quotes
    .map((q) => `<option value="${q.symbol}">${q.symbol} — ${q.name}</option>`)
    .join("");
  const calcSel = $("#calc-symbol");
  const predSel = $("#predict-symbol");
  if (calcSel && !calcSel.dataset.filled) {
    calcSel.innerHTML = options;
    calcSel.dataset.filled = "1";
  }
  if (predSel && !predSel.dataset.filled) {
    predSel.innerHTML = options;
    predSel.dataset.filled = "1";
  }
}

$("#calc-stock-run").addEventListener("click", async () => {
  const symbol = $("#calc-symbol").value;
  const period = $("#calc-period").value;
  const principal = Number($("#calc-stock-principal").value) || 0;
  const resultEl = $("#calc-stock-result");
  resultEl.textContent = "Calculating…";

  try {
    const res = await fetch(`/api/growth/${encodeURIComponent(symbol)}`);
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    const growthPct = data.growth[period];
    if (growthPct === null || growthPct === undefined) {
      resultEl.textContent = "Not enough historical data for that period.";
      return;
    }
    const futureValue = principal * (1 + growthPct / 100);
    const profit = futureValue - principal;
    resultEl.innerHTML = `${data.symbol} returned <strong class="${growthPct >= 0 ? "pos" : "neg"}">${growthPct.toFixed(
      2
    )}%</strong> over ${period}.<br/>
      Projected value: <strong>${fmtPrice(futureValue)}</strong><br/>
      Profit/loss: <strong class="${profit >= 0 ? "pos" : "neg"}">${fmtPrice(profit)}</strong>`;
  } catch (err) {
    resultEl.textContent = `Failed: ${err.message}`;
  }
});

// ---------- Predicted next-trade price ----------
$("#predict-run").addEventListener("click", async () => {
  const symbol = $("#predict-symbol").value;
  const resultEl = $("#predict-result");
  resultEl.textContent = "Predicting…";
  try {
    const res = await fetch(`/api/predict/${encodeURIComponent(symbol)}`);
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    if (data.predictedNextClose === null) {
      resultEl.textContent = data.note || "Not enough data.";
      return;
    }
    const cls = data.predictedChangePercent >= 0 ? "pos" : "neg";
    resultEl.innerHTML = `Last close: <strong>${fmtPrice(data.lastClose)}</strong><br/>
      Predicted next close: <strong class="${cls}">${fmtPrice(data.predictedNextClose)}</strong>
      (<span class="${cls}">${data.predictedChangePercent > 0 ? "+" : ""}${data.predictedChangePercent}%</span>)<br/>
      Trend: <strong>${data.trend}</strong><br/>
      <span class="calc-note">${data.method}. ${data.disclaimer}</span>`;
  } catch (err) {
    resultEl.textContent = `Failed: ${err.message}`;
  }
});

// ---------- Init ----------
loadQuotes();
setInterval(loadQuotes, 60_000);
