/* =============================================
   Zain KSA — Stock Analysis Dashboard
   Application Logic: CSV Parsing, Analysis, Charts
   ============================================= */

// ─── Utility Functions ────────────────────────────

function formatDate(date) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

function formatPrice(v) {
  return v == null ? '—' : v.toFixed(2) + ' SAR';
}

function formatPercent(v) {
  if (v == null) return '—';
  const sign = v >= 0 ? '+' : '';
  return sign + v.toFixed(2) + '%';
}

function formatVolume(v) {
  if (v == null) return '—';
  if (v >= 1e9) return (v / 1e9).toFixed(1) + 'B';
  if (v >= 1e6) return (v / 1e6).toFixed(1) + 'M';
  if (v >= 1e3) return (v / 1e3).toFixed(1) + 'K';
  return v.toLocaleString();
}

function formatNumber(v) {
  return v == null ? '—' : v.toLocaleString();
}

function dateStr(d) {
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

// ─── Statistical Functions ────────────────────────

function mean(arr) {
  if (!arr.length) return 0;
  return arr.reduce((s, v) => s + v, 0) / arr.length;
}

function std(arr) {
  if (arr.length < 2) return 0;
  const m = mean(arr);
  const variance = arr.reduce((s, v) => s + (v - m) ** 2, 0) / (arr.length - 1);
  return Math.sqrt(variance);
}

// ─── CSV Parsing ──────────────────────────────────

async function loadCSV() {
  const response = await fetch('Mobile Telecommunications Company Saudi Arabia.csv');
  const text = await response.text();
  return parseCSV(text);
}

function parseCSV(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const header = lines[0].split(',');
  const data = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',');
    if (cols.length < 6) continue;

    const dateParts = cols[0].split('/');
    const month = parseInt(dateParts[0], 10) - 1;
    const day = parseInt(dateParts[1], 10);
    const year = parseInt(dateParts[2], 10);

    data.push({
      date: new Date(year, month, day),
      close: parseFloat(cols[1]),
      high: parseFloat(cols[2]),
      low: parseFloat(cols[3]),
      open: parseFloat(cols[4]),
      volume: parseInt(cols[5], 10) || 0,
    });
  }

  data.sort((a, b) => a.date - b.date);
  return data;
}

function cleanData(data) {
  return data.filter(d => d.volume > 0);
}

// ─── Technical Indicators ─────────────────────────

function calcSMA(closes, period) {
  const result = new Array(closes.length).fill(null);
  for (let i = period - 1; i < closes.length; i++) {
    let sum = 0;
    for (let j = i - period + 1; j <= i; j++) sum += closes[j];
    result[i] = sum / period;
  }
  return result;
}

function calcDailyReturns(closes) {
  const returns = [0];
  for (let i = 1; i < closes.length; i++) {
    returns.push((closes[i] - closes[i - 1]) / closes[i - 1]);
  }
  return returns;
}

function calcRollingStd(arr, window) {
  const result = new Array(arr.length).fill(null);
  for (let i = window - 1; i < arr.length; i++) {
    const slice = arr.slice(i - window + 1, i + 1);
    result[i] = std(slice) * Math.sqrt(252);
  }
  return result;
}

function calcRSI(closes, period = 14) {
  const result = new Array(closes.length).fill(null);
  if (closes.length < period + 1) return result;

  const gains = [];
  const losses = [];

  for (let i = 1; i < closes.length; i++) {
    const change = closes[i] - closes[i - 1];
    gains.push(change > 0 ? change : 0);
    losses.push(change < 0 ? -change : 0);
  }

  let avgGain = mean(gains.slice(0, period));
  let avgLoss = mean(losses.slice(0, period));

  if (avgLoss === 0) {
    result[period] = 100;
  } else {
    result[period] = 100 - 100 / (1 + avgGain / avgLoss);
  }

  for (let i = period; i < gains.length; i++) {
    avgGain = (avgGain * (period - 1) + gains[i]) / period;
    avgLoss = (avgLoss * (period - 1) + losses[i]) / period;
    if (avgLoss === 0) {
      result[i + 1] = 100;
    } else {
      result[i + 1] = 100 - 100 / (1 + avgGain / avgLoss);
    }
  }

  return result;
}

function calcMaxDrawdown(closes) {
  let maxPrice = closes[0];
  let maxDD = 0;
  let peakDate = 0;
  let troughDate = 0;
  let currentPeakIdx = 0;
  let currentTroughIdx = 0;

  for (let i = 1; i < closes.length; i++) {
    if (closes[i] > maxPrice) {
      maxPrice = closes[i];
      currentPeakIdx = i;
    }
    const dd = (maxPrice - closes[i]) / maxPrice;
    if (dd > maxDD) {
      maxDD = dd;
      peakDate = currentPeakIdx;
      troughDate = i;
    }
  }

  return { maxDD, peakDate, troughDate };
}

function calcCAGR(startPrice, endPrice, years) {
  if (years <= 0 || startPrice <= 0) return 0;
  return (Math.pow(endPrice / startPrice, 1 / years) - 1) * 100;
}

function calcSharpeRatio(returns) {
  const dailyMean = mean(returns.slice(1));
  const dailyStd = std(returns.slice(1));
  if (dailyStd === 0) return 0;
  return (dailyMean / dailyStd) * Math.sqrt(252);
}

function detectCrossovers(sma50, sma200, dates, closes) {
  const signals = [];
  for (let i = 1; i < sma50.length; i++) {
    if (sma50[i] == null || sma200[i] == null || sma50[i - 1] == null || sma200[i - 1] == null) continue;

    const prevAbove = sma50[i - 1] > sma200[i - 1];
    const currAbove = sma50[i] > sma200[i];

    if (!prevAbove && currAbove) {
      signals.push({ date: dates[i], type: 'Golden Cross', sma50: sma50[i], sma200: sma200[i], close: closes[i] });
    } else if (prevAbove && !currAbove) {
      signals.push({ date: dates[i], type: 'Death Cross', sma50: sma50[i], sma200: sma200[i], close: closes[i] });
    }
  }
  return signals;
}

function calcYoYReturns(data) {
  const years = {};
  for (const d of data) {
    const y = d.date.getFullYear();
    if (!years[y]) years[y] = [];
    years[y].push(d);
  }

  const results = [];
  for (const [year, records] of Object.entries(years)) {
    const sorted = records.sort((a, b) => a.date - b.date);
    const openPrice = sorted[0].open;
    const closePrice = sorted[sorted.length - 1].close;
    const highPrice = Math.max(...sorted.map(r => r.high));
    const lowPrice = Math.min(...sorted.map(r => r.low));
    const volumes = sorted.filter(r => r.volume > 0).map(r => r.volume);
    const avgVol = volumes.length > 0 ? mean(volumes) : 0;
    const ret = openPrice > 0 ? ((closePrice - openPrice) / openPrice) * 100 : 0;

    results.push({ year: parseInt(year), open: openPrice, close: closePrice, high: highPrice, low: lowPrice, return: ret, avgVolume: avgVol });
  }

  return results.sort((a, b) => b.year - a.year);
}

// ─── Plotly Theme ─────────────────────────────────

const darkLayout = {
  paper_bgcolor: 'rgba(0,0,0,0)',
  plot_bgcolor: 'rgba(0,0,0,0)',
  font: { color: '#94a3b8', family: 'Inter, sans-serif', size: 12 },
  margin: { l: 55, r: 15, t: 10, b: 40 },
  xaxis: {
    gridcolor: 'rgba(148,163,184,0.06)',
    linecolor: 'rgba(148,163,184,0.1)',
    zerolinecolor: 'rgba(148,163,184,0.08)',
  },
  yaxis: {
    gridcolor: 'rgba(148,163,184,0.06)',
    linecolor: 'rgba(148,163,184,0.1)',
    zerolinecolor: 'rgba(148,163,184,0.08)',
  },
  hovermode: 'x unified',
  hoverlabel: { bgcolor: '#1e1b4b', bordercolor: '#6366f1', font: { color: '#e2e8f0', family: 'Inter' } },
  legend: { bgcolor: 'rgba(0,0,0,0)', font: { color: '#94a3b8', size: 11 }, orientation: 'h', y: 1.08 },
};

const plotConfig = {
  responsive: true,
  displayModeBar: true,
  modeBarButtonsToRemove: ['lasso2d', 'select2d'],
  displaylogo: false,
};

// ─── Metric Card Rendering ────────────────────────

function setMetric(id, value, sub, cls) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = value;
    el.className = 'metric-value' + (cls ? ' ' + cls : '');
  }
  const subEl = document.getElementById(id + '-sub');
  if (subEl && sub !== undefined) subEl.textContent = sub;
}

function renderMetrics(allData, cleanData) {
  const closes = cleanData.map(d => d.close);
  const dates = cleanData.map(d => d.date);
  const volumes = cleanData.map(d => d.volume);
  const returns = calcDailyReturns(closes);

  // Current price
  const last = closes[closes.length - 1];
  const prev = closes[closes.length - 2];
  const change = last - prev;
  const changePct = (change / prev) * 100;
  setMetric('metric-current-price', last.toFixed(2) + ' SAR');
  const changeStr = `${change >= 0 ? '+' : ''}${change.toFixed(2)} (${change >= 0 ? '+' : ''}${changePct.toFixed(2)}%)`;
  setMetric('metric-current-price', last.toFixed(2) + ' SAR', changeStr, change >= 0 ? 'positive' : 'negative');

  // ATH
  let athIdx = 0;
  for (let i = 1; i < closes.length; i++) if (closes[i] > closes[athIdx]) athIdx = i;
  setMetric('metric-ath', closes[athIdx].toFixed(2) + ' SAR', formatDate(dates[athIdx]));

  // ATL
  let atlIdx = 0;
  for (let i = 1; i < closes.length; i++) if (closes[i] < closes[atlIdx]) atlIdx = i;
  setMetric('metric-atl', closes[atlIdx].toFixed(2) + ' SAR', formatDate(dates[atlIdx]));

  // 52-week high/low
  const w52 = Math.min(252, closes.length);
  const recent = closes.slice(-w52);
  const recentDates = dates.slice(-w52);
  let h52Idx = 0, l52Idx = 0;
  for (let i = 1; i < recent.length; i++) {
    if (recent[i] > recent[h52Idx]) h52Idx = i;
    if (recent[i] < recent[l52Idx]) l52Idx = i;
  }
  setMetric('metric-52w-high', recent[h52Idx].toFixed(2) + ' SAR', formatDate(recentDates[h52Idx]));
  setMetric('metric-52w-low', recent[l52Idx].toFixed(2) + ' SAR', formatDate(recentDates[l52Idx]));

  // Trading days
  setMetric('metric-trading-days', formatNumber(cleanData.length), `out of ${formatNumber(allData.length)} total records`);

  // Total return
  const totalRet = ((closes[closes.length - 1] - closes[0]) / closes[0]) * 100;
  setMetric('metric-total-return', formatPercent(totalRet), 'From first to last close', totalRet >= 0 ? 'positive' : 'negative');

  // CAGR
  const years = (dates[dates.length - 1] - dates[0]) / (365.25 * 24 * 3600 * 1000);
  const cagr = calcCAGR(closes[0], closes[closes.length - 1], years);
  setMetric('metric-cagr', formatPercent(cagr), 'Compound Annual Growth Rate', cagr >= 0 ? 'positive' : 'negative');

  // Max drawdown
  const dd = calcMaxDrawdown(closes);
  setMetric('metric-max-drawdown', '-' + (dd.maxDD * 100).toFixed(2) + '%',
    formatDate(dates[dd.peakDate]) + ' → ' + formatDate(dates[dd.troughDate]), 'negative');

  // Volatility
  const annualVol = std(returns.slice(1)) * Math.sqrt(252) * 100;
  setMetric('metric-volatility', annualVol.toFixed(2) + '%', 'Annualized (daily returns × √252)');

  // Sharpe
  const sharpe = calcSharpeRatio(returns);
  setMetric('metric-sharpe', sharpe.toFixed(3), 'Risk-adjusted return (Rf = 0%)');

  // Avg volume
  const avgVol = mean(volumes);
  setMetric('metric-avg-volume', formatVolume(avgVol), 'On active trading days');

  // Header info
  document.getElementById('header-date-range').textContent =
    formatDate(allData[0].date) + ' — ' + formatDate(allData[allData.length - 1].date);
  document.getElementById('header-record-count').textContent =
    formatNumber(allData.length) + ' records';
}

// ─── Chart Rendering ──────────────────────────────

function renderPriceChart(data, sma20, sma50, sma200) {
  const dates = data.map(d => dateStr(d.date));
  const closes = data.map(d => d.close);

  const traces = [
    { x: dates, y: closes, name: 'Close', type: 'scatter', mode: 'lines', line: { color: '#6366f1', width: 1.5 } },
    { x: dates, y: sma20, name: 'SMA 20', type: 'scatter', mode: 'lines', line: { color: '#f59e0b', width: 1, dash: 'dot' } },
    { x: dates, y: sma50, name: 'SMA 50', type: 'scatter', mode: 'lines', line: { color: '#10b981', width: 1 } },
    { x: dates, y: sma200, name: 'SMA 200', type: 'scatter', mode: 'lines', line: { color: '#ef4444', width: 1 } },
  ];

  const layout = {
    ...darkLayout,
    yaxis: { ...darkLayout.yaxis, title: { text: 'Price (SAR)', font: { size: 11 } } },
    xaxis: {
      ...darkLayout.xaxis,
      rangeselector: {
        buttons: [
          { count: 1, label: '1M', step: 'month', stepmode: 'backward' },
          { count: 3, label: '3M', step: 'month', stepmode: 'backward' },
          { count: 6, label: '6M', step: 'month', stepmode: 'backward' },
          { step: 'ytd', label: 'YTD' },
          { count: 1, label: '1Y', step: 'year', stepmode: 'backward' },
          { count: 5, label: '5Y', step: 'year', stepmode: 'backward' },
          { step: 'all', label: 'All' },
        ],
        bgcolor: 'rgba(15,15,40,0.8)',
        activecolor: '#6366f1',
        bordercolor: 'rgba(99,102,241,0.2)',
        font: { color: '#94a3b8', size: 10 },
      },
      rangeslider: { visible: true, bgcolor: 'rgba(15,15,40,0.4)', bordercolor: 'rgba(99,102,241,0.1)' },
    },
    margin: { ...darkLayout.margin, b: 10 },
  };

  Plotly.newPlot('chart-price', traces, layout, plotConfig);
}

function renderVolumeChart(data) {
  const dates = data.map(d => dateStr(d.date));
  const volumes = data.map(d => d.volume);
  const colors = data.map(d => d.close >= d.open ? 'rgba(16,185,129,0.6)' : 'rgba(239,68,68,0.6)');

  const traces = [{
    x: dates, y: volumes, type: 'bar', name: 'Volume',
    marker: { color: colors }, hovertemplate: '%{x}<br>Volume: %{y:,.0f}<extra></extra>',
  }];

  const layout = {
    ...darkLayout,
    yaxis: { ...darkLayout.yaxis, title: { text: 'Volume', font: { size: 11 } } },
    bargap: 0.1,
  };

  Plotly.newPlot('chart-volume', traces, layout, plotConfig);
}

function renderCandlestickChart(data) {
  const last6mo = data.slice(-130);
  const dates = last6mo.map(d => dateStr(d.date));

  const traces = [{
    x: dates,
    open: last6mo.map(d => d.open),
    high: last6mo.map(d => d.high),
    low: last6mo.map(d => d.low),
    close: last6mo.map(d => d.close),
    type: 'candlestick',
    increasing: { line: { color: '#10b981' }, fillcolor: 'rgba(16,185,129,0.4)' },
    decreasing: { line: { color: '#ef4444' }, fillcolor: 'rgba(239,68,68,0.4)' },
    name: 'OHLC',
  }];

  const layout = {
    ...darkLayout,
    yaxis: { ...darkLayout.yaxis, title: { text: 'Price (SAR)', font: { size: 11 } } },
    xaxis: { ...darkLayout.xaxis, rangeslider: { visible: false } },
  };

  Plotly.newPlot('chart-candlestick', traces, layout, plotConfig);
}

function renderReturnsChart(returns) {
  const filtered = returns.slice(1);

  const traces = [{
    x: filtered, type: 'histogram', nbinsx: 120, name: 'Daily Returns',
    marker: { color: 'rgba(139,92,246,0.65)', line: { color: 'rgba(139,92,246,0.9)', width: 0.5 } },
    hovertemplate: 'Return: %{x:.4f}<br>Count: %{y}<extra></extra>',
  }];

  const layout = {
    ...darkLayout,
    xaxis: { ...darkLayout.xaxis, title: { text: 'Daily Return', font: { size: 11 } } },
    yaxis: { ...darkLayout.yaxis, title: { text: 'Frequency', font: { size: 11 } } },
    shapes: [{
      type: 'line', x0: 0, x1: 0, y0: 0, y1: 1, yref: 'paper',
      line: { color: '#ef4444', width: 1.5, dash: 'dash' },
    }],
    bargap: 0.02,
  };

  Plotly.newPlot('chart-returns', traces, layout, plotConfig);
}

function renderVolatilityChart(dates, vol30, vol90) {
  const dateStrs = dates.map(d => dateStr(d));

  const traces = [
    { x: dateStrs, y: vol30, name: '30-Day', type: 'scatter', mode: 'lines', line: { color: '#f59e0b', width: 1.2 } },
    { x: dateStrs, y: vol90, name: '90-Day', type: 'scatter', mode: 'lines', line: { color: '#ef4444', width: 1.2 } },
  ];

  const layout = {
    ...darkLayout,
    yaxis: { ...darkLayout.yaxis, title: { text: 'Annualized Volatility', font: { size: 11 } }, tickformat: '.0%' },
    xaxis: {
      ...darkLayout.xaxis,
      rangeslider: { visible: true, bgcolor: 'rgba(15,15,40,0.4)', bordercolor: 'rgba(99,102,241,0.1)' },
    },
    margin: { ...darkLayout.margin, b: 10 },
  };

  Plotly.newPlot('chart-volatility', traces, layout, plotConfig);
}

function renderYoYChart(yoyData) {
  const sorted = [...yoyData].sort((a, b) => a.year - b.year);
  const years = sorted.map(d => String(d.year));
  const returns = sorted.map(d => d.return);
  const colors = returns.map(r => r >= 0 ? 'rgba(16,185,129,0.75)' : 'rgba(239,68,68,0.75)');

  const traces = [{
    x: years, y: returns, type: 'bar', name: 'Return',
    marker: { color: colors, line: { color: colors.map(c => c.replace('0.75', '1')), width: 1 } },
    hovertemplate: 'Year: %{x}<br>Return: %{y:.2f}%<extra></extra>',
  }];

  const layout = {
    ...darkLayout,
    yaxis: { ...darkLayout.yaxis, title: { text: 'Return (%)', font: { size: 11 } } },
    xaxis: { ...darkLayout.xaxis, type: 'category' },
    bargap: 0.3,
  };

  Plotly.newPlot('chart-yoy', traces, layout, plotConfig);
}

function renderRSIChart(dates, rsiValues) {
  const dateStrs = dates.map(d => dateStr(d));

  const traces = [
    { x: dateStrs, y: rsiValues, name: 'RSI (14)', type: 'scatter', mode: 'lines', line: { color: '#8b5cf6', width: 1.3 } },
  ];

  const layout = {
    ...darkLayout,
    yaxis: {
      ...darkLayout.yaxis,
      title: { text: 'RSI', font: { size: 11 } },
      range: [0, 100],
      dtick: 10,
    },
    xaxis: {
      ...darkLayout.xaxis,
      rangeslider: { visible: true, bgcolor: 'rgba(15,15,40,0.4)', bordercolor: 'rgba(99,102,241,0.1)' },
    },
    margin: { ...darkLayout.margin, b: 10 },
    shapes: [
      { type: 'line', x0: 0, x1: 1, xref: 'paper', y0: 70, y1: 70, line: { color: 'rgba(239,68,68,0.5)', width: 1, dash: 'dash' } },
      { type: 'line', x0: 0, x1: 1, xref: 'paper', y0: 30, y1: 30, line: { color: 'rgba(16,185,129,0.5)', width: 1, dash: 'dash' } },
      { type: 'rect', x0: 0, x1: 1, xref: 'paper', y0: 30, y1: 70, fillcolor: 'rgba(99,102,241,0.04)', line: { width: 0 } },
    ],
  };

  Plotly.newPlot('chart-rsi', traces, layout, plotConfig);
}

// ─── Table Rendering ──────────────────────────────

function renderSignalsTable(signals) {
  const tbody = document.getElementById('tbody-signals');
  if (!tbody) return;

  const recent = signals.slice(-25).reverse();

  if (recent.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No crossover signals detected</td></tr>';
    return;
  }

  tbody.innerHTML = recent.map(s => `
    <tr>
      <td>${formatDate(s.date)}</td>
      <td><span class="badge ${s.type === 'Golden Cross' ? 'badge-golden' : 'badge-death'}">${s.type}</span></td>
      <td>${s.sma50.toFixed(2)}</td>
      <td>${s.sma200.toFixed(2)}</td>
      <td>${s.close.toFixed(2)}</td>
    </tr>
  `).join('');
}

function renderYoYTable(yoyData) {
  const tbody = document.getElementById('tbody-yoy');
  if (!tbody) return;

  tbody.innerHTML = yoyData.map(d => `
    <tr>
      <td style="font-weight:600;color:var(--text-primary);">${d.year}</td>
      <td>${d.open.toFixed(2)}</td>
      <td>${d.close.toFixed(2)}</td>
      <td>${d.high.toFixed(2)}</td>
      <td>${d.low.toFixed(2)}</td>
      <td class="${d.return >= 0 ? 'positive' : 'negative'}" style="font-weight:600;">${formatPercent(d.return)}</td>
      <td>${formatVolume(d.avgVolume)}</td>
    </tr>
  `).join('');
}

// ─── Main Initialization ─────────────────────────

async function init() {
  const loadingOverlay = document.getElementById('loading-overlay');

  try {
    // 1. Load and parse data
    const allData = await loadCSV();
    const clean = cleanData(allData);

    if (clean.length === 0) {
      throw new Error('No valid trading data found after cleaning.');
    }

    const closes = clean.map(d => d.close);
    const dates = clean.map(d => d.date);

    // 2. Calculate technical indicators
    const sma20 = calcSMA(closes, 20);
    const sma50 = calcSMA(closes, 50);
    const sma200 = calcSMA(closes, 200);
    const returns = calcDailyReturns(closes);
    const vol30 = calcRollingStd(returns.slice(1), 30);
    const vol90 = calcRollingStd(returns.slice(1), 90);
    const rsi = calcRSI(closes, 14);
    const crossovers = detectCrossovers(sma50, sma200, dates, closes);
    const yoyData = calcYoYReturns(clean);

    // 3. Render metrics
    renderMetrics(allData, clean);

    // 4. Render charts
    renderPriceChart(clean, sma20, sma50, sma200);
    renderVolumeChart(clean);
    renderCandlestickChart(clean);
    renderReturnsChart(returns);
    renderVolatilityChart(dates.slice(1), vol30, vol90);
    renderYoYChart(yoyData);
    renderRSIChart(dates, rsi);

    // 5. Render tables
    renderSignalsTable(crossovers);
    renderYoYTable(yoyData);

    // 6. Hide loading
    setTimeout(() => {
      loadingOverlay.classList.add('hidden');
    }, 400);

  } catch (error) {
    console.error('Dashboard initialization failed:', error);
    loadingOverlay.innerHTML = `
      <div style="text-align:center;padding:2rem;">
        <p style="color:#ef4444;font-size:1.1rem;margin-bottom:0.5rem;">⚠ Failed to load data</p>
        <p style="color:#94a3b8;font-size:0.85rem;">${error.message}</p>
        <p style="color:#64748b;font-size:0.75rem;margin-top:1rem;">Make sure the CSV file is in the same directory and you're using a local HTTP server.</p>
      </div>
    `;
  }
}

// ─── Start ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
