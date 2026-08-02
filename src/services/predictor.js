// A deliberately simple, transparent predictor: ordinary-least-squares linear
// regression over the most recent trading days, extrapolated one step ahead.
// This is a naive statistical projection, NOT investment advice.
const LOOKBACK_DAYS = 30;

function linearRegression(points) {
  const n = points.length;
  const sumX = points.reduce((s, p) => s + p.x, 0);
  const sumY = points.reduce((s, p) => s + p.y, 0);
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0);
  const sumXX = points.reduce((s, p) => s + p.x * p.x, 0);

  const denom = n * sumXX - sumX * sumX;
  if (denom === 0) {
    const avgY = sumY / n;
    return { slope: 0, intercept: avgY };
  }

  const slope = (n * sumXY - sumX * sumY) / denom;
  const intercept = (sumY - slope * sumX) / n;
  return { slope, intercept };
}

function movingAverage(values) {
  if (values.length === 0) return null;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function predictNextClose(series) {
  const recent = series.slice(-LOOKBACK_DAYS);
  if (recent.length < 5) {
    return {
      predictedNextClose: null,
      note: "Not enough historical data to produce a projection.",
    };
  }

  const points = recent.map((p, i) => ({ x: i, y: p.close }));
  const { slope, intercept } = linearRegression(points);
  const nextX = points.length;
  const predictedNextClose = slope * nextX + intercept;

  const lastClose = recent[recent.length - 1].close;
  const predictedChangePercent = ((predictedNextClose - lastClose) / lastClose) * 100;

  const sma5 = movingAverage(recent.slice(-5).map((p) => p.close));
  const sma20 = movingAverage(recent.slice(-20).map((p) => p.close));
  let trend = "neutral";
  if (sma5 !== null && sma20 !== null) {
    if (sma5 > sma20 * 1.002) trend = "bullish";
    else if (sma5 < sma20 * 0.998) trend = "bearish";
  }

  return {
    lastClose,
    predictedNextClose: Number(predictedNextClose.toFixed(4)),
    predictedChangePercent: Number(predictedChangePercent.toFixed(3)),
    trend,
    method: `Linear regression over last ${recent.length} trading days`,
    disclaimer:
      "Educational projection only, based on simple trend extrapolation. Not financial advice.",
  };
}

module.exports = { predictNextClose };
