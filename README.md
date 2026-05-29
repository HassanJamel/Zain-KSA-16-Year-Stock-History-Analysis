<p align="center">
  <a href="https://www.kaggle.com/code/hassanjameelahmed/zain-ksa-16-year-stock-history-analysis" target="_blank">
    <img src="zain-ksa-historical-stock-data-2010-2026.png" alt="zain-ksa" alt="zain-ksa" width="600">
  </a>
</p>
<br>

# 📡 Zain KSA Historical Stock Market Data — Daily Prices & Volume (2010–2026)

## Product Requirements Document (PRD) — Kaggle Dataset

---

## Table of Contents

1. [SEO-Optimized Project Name & Description](#1-seo-optimized-project-name--description)
2. [Kaggle Tags](#2-kaggle-tags)
3. [Dataset Overview](#3-dataset-overview)
4. [Column Details & Data Dictionary](#4-column-details--data-dictionary)
5. [Coverage](#5-coverage)
6. [Temporal & Geospatial Scope](#6-temporal--geospatial-scope)
7. [Provenance](#7-provenance)
8. [Dataset Collection Methodology](#8-dataset-collection-methodology)
9. [Dataset Source](#9-dataset-source)
10. [Biggest Problems & Challenges](#10-biggest-problems--challenges)
11. [How the Problem Developed — Step by Step](#11-how-the-problem-developed--step-by-step)

---

## 1. SEO-Optimized Project Name & Description

### Project Name

**Zain KSA Historical Stock Market Data — Daily Prices & Volume (2010–2026) | Saudi Telecom Tadawul 7030**

### Short Description (Kaggle Subtitle)

> 16 years of daily OHLCV stock data for Mobile Telecommunications Company Saudi Arabia (Zain KSA, Tadawul: 7030) — covering price history, trading volume, and adjusted close from March 2010 through January 2026.

### Long Description (SEO-Optimized)

This dataset contains **3,911 daily records** of historical stock market data for **Mobile Telecommunications Company Saudi Arabia**, commonly known as **Zain KSA** (Tadawul ticker: **7030**, Yahoo Finance ticker: **7030.SR**). The data spans nearly **16 years** — from **March 4, 2010** to **January 29, 2026** — and includes the standard OHLCV (Open, High, Low, Close, Volume) fields widely used in quantitative finance, time series forecasting, and technical analysis research.

Zain KSA is one of three major mobile telecommunications operators in Saudi Arabia, alongside STC (Saudi Telecom Company) and Mobily. Listed on the Saudi Stock Exchange (Tadawul), the company has experienced significant corporate events including a **2012 capital restructuring** (capital reduced from SAR 14B to SAR 4.8B) and a **2020 capital restructuring** (capital reduced from SAR 5.837B to SAR 4.487B followed by a SAR 4.5B rights issue). These events are reflected in the adjusted pricing within this dataset.

**Use cases include:** stock price prediction, time series forecasting (ARIMA, LSTM, Prophet), technical indicator analysis (SMA, RSI, MACD, Bollinger Bands), volatility modeling (GARCH), portfolio optimization, corporate event impact analysis, and Saudi market sector studies.

---

## 2. Kaggle Tags

| # | Tag                              | Rationale                                                   |
|---|----------------------------------|-------------------------------------------------------------|
| 1 | `stock-market`                   | Core domain — daily stock price and trading volume data      |
| 2 | `time-series`                    | 16-year daily time series ideal for forecasting models       |
| 3 | `saudi-arabia`                   | Geographic focus — Tadawul (Saudi Stock Exchange)            |
| 4 | `telecommunications`             | Sector classification — mobile telecom industry              |
| 5 | `finance`                        | Broad finance/investing category for discoverability         |

---

## 3. Dataset Overview

| Property                | Value                                                                 |
|-------------------------|-----------------------------------------------------------------------|
| **Dataset Title**       | Zain KSA Historical Stock Market Data (2010–2026)                     |
| **Company Full Name**   | Mobile Telecommunications Company Saudi Arabia                        |
| **Brand Name**          | Zain KSA                                                              |
| **Tadawul Ticker**      | 7030                                                                  |
| **Yahoo Finance Ticker**| 7030.SR                                                               |
| **ISIN**                | SA12C051UI19                                                          |
| **Sector**              | Telecommunications                                                    |
| **Exchange**            | Saudi Stock Exchange (Tadawul)                                        |
| **Currency**            | Saudi Riyal (SAR)                                                     |
| **File Name**           | `Mobile Telecommunications Company Saudi Arabia.csv`                  |
| **File Format**         | CSV (Comma-Separated Values)                                         |
| **Encoding**            | UTF-8 with CRLF line endings                                         |
| **Total Records**       | 3,911 rows (excluding header)                                        |
| **Total Columns**       | 6                                                                     |
| **File Size**           | ~258 KB                                                               |
| **Date Range**          | March 4, 2010 → January 29, 2026                                     |
| **Frequency**           | Daily (includes non-trading day placeholders with Volume = 0)         |
| **License**             | Public market data (open use for research and education)              |

---

## 4. Column Details & Data Dictionary

### 4.1 Schema Summary

| #  | Column Name | Data Type   | Non-Null | Description                                                                   |
|----|-------------|-------------|----------|-------------------------------------------------------------------------------|
| 1  | `Date`      | String      | 3,911    | Trading date in `M/D/YYYY` format (non-zero-padded month and day)             |
| 2  | `Close`     | Float64     | 3,911    | Adjusted closing price in SAR at market close                                 |
| 3  | `High`      | Float64     | 3,911    | Highest adjusted price reached during the trading session in SAR              |
| 4  | `Low`       | Float64     | 3,911    | Lowest adjusted price reached during the trading session in SAR               |
| 5  | `Open`      | Float64     | 3,911    | Adjusted opening price in SAR at market open                                  |
| 6  | `Volume`    | Integer     | 3,911    | Total number of shares traded during the session                              |

### 4.2 Detailed Column Descriptions

#### Column 1: `Date`

| Property            | Value                                                                  |
|---------------------|------------------------------------------------------------------------|
| **Data Type**       | String (requires parsing)                                              |
| **Format**          | `M/D/YYYY` — non-zero-padded (e.g., `3/4/2010`, not `03/04/2010`)     |
| **Range**           | `3/4/2010` to `1/29/2026`                                             |
| **Null Values**     | 0                                                                      |
| **Unique Values**   | 3,911                                                                  |
| **Notes**           | Includes non-trading days (weekends, Saudi holidays like Eid al-Fitr, Eid al-Adha, Saudi National Day) where prices remain unchanged and Volume = 0. The date format is non-standard; parsers must handle variable-width month/day fields. |

#### Column 2: `Close`

| Property            | Value                                                                  |
|---------------------|------------------------------------------------------------------------|
| **Data Type**       | Float64                                                                |
| **Unit**            | Saudi Riyal (SAR)                                                      |
| **Min Value**       | ≈ 5.57 SAR                                                            |
| **Max Value**       | ≈ 20.63 SAR                                                           |
| **Decimal Precision**| Up to 9 decimal places                                                |
| **Null Values**     | 0                                                                      |
| **Description**     | The **adjusted closing price** at the end of the trading session. This is the most commonly used price for analysis. Adjusted prices retroactively account for corporate actions such as capital restructurings (2012, 2020), rights issues, and dividend distributions, ensuring the price series reflects true investment returns over time. |
| **Key Observations**| • Anomalous value of ≈5.93 on 01/06/2011 (likely data artifact or corporate action adjustment) • Prices have excessive decimal precision due to backward adjustment algorithms |

#### Column 3: `High`

| Property            | Value                                                                  |
|---------------------|------------------------------------------------------------------------|
| **Data Type**       | Float64                                                                |
| **Unit**            | Saudi Riyal (SAR)                                                      |
| **Min Value**       | ≈ 5.57 SAR                                                            |
| **Max Value**       | ≈ 20.63 SAR                                                           |
| **Decimal Precision**| Up to 9 decimal places                                                |
| **Null Values**     | 0                                                                      |
| **Description**     | The **highest adjusted price** the stock reached during the trading day. On non-trading days (Volume = 0), this equals the Close, Low, and Open prices. Useful for calculating daily price ranges, candlestick chart construction, and volatility measures such as Garman-Klass or Parkinson estimators. |

#### Column 4: `Low`

| Property            | Value                                                                  |
|---------------------|------------------------------------------------------------------------|
| **Data Type**       | Float64                                                                |
| **Unit**            | Saudi Riyal (SAR)                                                      |
| **Min Value**       | ≈ 5.56 SAR                                                            |
| **Max Value**       | ≈ 20.34 SAR                                                           |
| **Decimal Precision**| Up to 9 decimal places                                                |
| **Null Values**     | 0                                                                      |
| **Description**     | The **lowest adjusted price** the stock reached during the trading day. On non-trading days (Volume = 0), this equals the Close, High, and Open prices. Combined with the High column, it defines the intraday price range. The relationship `Low ≤ Open ≤ High` and `Low ≤ Close ≤ High` should always hold true. |

#### Column 5: `Open`

| Property            | Value                                                                  |
|---------------------|------------------------------------------------------------------------|
| **Data Type**       | Float64                                                                |
| **Unit**            | Saudi Riyal (SAR)                                                      |
| **Min Value**       | ≈ 5.56 SAR                                                            |
| **Max Value**       | ≈ 20.34 SAR                                                           |
| **Decimal Precision**| Up to 9 decimal places                                                |
| **Null Values**     | 0                                                                      |
| **Description**     | The **adjusted opening price** at the start of the trading session. The gap between the previous day's Close and the current day's Open can indicate overnight sentiment shifts, news impact, or the effect of pre-market activity. On non-trading days, Open = Close = High = Low. |

#### Column 6: `Volume`

| Property            | Value                                                                  |
|---------------------|------------------------------------------------------------------------|
| **Data Type**       | Integer                                                                |
| **Unit**            | Number of shares                                                       |
| **Min Value**       | 0                                                                      |
| **Max Value**       | ≈ 190,993,526                                                         |
| **Null Values**     | 0                                                                      |
| **Description**     | The **total number of shares** exchanged during the trading session. A value of `0` indicates the market was closed (weekend, public holiday, or suspension). Volume is a critical indicator of liquidity and investor interest. Extremely high volume days often coincide with corporate events (e.g., earnings releases, capital restructurings, rights issue announcements). |
| **Key Observations**| • ~400+ records have Volume = 0 (non-trading days) • Peak volume: ≈190.9M shares on 03/19/2012 (during capital restructuring) • Average daily volume on active days: estimated ~8–12M shares |

### 4.3 Data Quality Summary

| Quality Metric                      | Status     | Details                                                    |
|-------------------------------------|------------|------------------------------------------------------------|
| Missing values (nulls)              | ✅ None    | All 6 columns have complete data across 3,911 rows         |
| Consistent date ordering            | ✅ Yes     | Records are chronologically ordered ascending              |
| Price relationship integrity        | ✅ Valid   | Low ≤ Open, Close ≤ High on all active trading days        |
| Non-trading day markers             | ⚠️ Present | ~400+ rows with Volume = 0 (should be filtered for analysis)|
| Anomalous values                    | ⚠️ Present | Close ≈ 5.93 on 01/06/2011 requires investigation          |
| Price decimal precision             | ⚠️ High   | Up to 9 decimal places (result of adjustment algorithms)   |

---

## 5. Coverage

### 5.1 Data Coverage Overview

This dataset provides **comprehensive daily trading coverage** for Zain KSA stock over approximately **16 years**, capturing the full lifecycle of the company from its early post-IPO trading through its financial turnarounds and into the 5G era.

### 5.2 Temporal Coverage

| Aspect                    | Details                                                            |
|---------------------------|--------------------------------------------------------------------|
| **Start Date**            | March 4, 2010                                                      |
| **End Date**              | January 29, 2026                                                   |
| **Duration**              | ~15 years, 10 months, 25 days                                      |
| **Total Records**         | 3,911                                                              |
| **Active Trading Days**   | ~3,500 (estimated, excluding Volume = 0 records)                   |
| **Non-Trading Days**      | ~400+ (weekends, Saudi holidays, market suspensions)               |
| **Frequency**             | Daily                                                              |

### 5.3 Market Coverage

| Aspect                    | Details                                                            |
|---------------------------|--------------------------------------------------------------------|
| **Exchange**              | Saudi Stock Exchange (Tadawul) — the sole stock exchange in KSA    |
| **Market Segment**        | Main Market                                                        |
| **Sector**                | Telecommunications & Information Technology                        |
| **Ticker**                | 7030 (Tadawul) / 7030.SR (Yahoo Finance)                          |
| **Trading Hours**         | Sunday–Thursday, 10:00 AM – 3:00 PM (AST, UTC+3)                  |
| **Settlement**            | T+2                                                                |

### 5.4 Corporate Events Covered

The dataset spans multiple significant corporate events that are reflected in price and volume patterns:

| Date (Approx.)   | Event                                                                       |
|-------------------|-----------------------------------------------------------------------------|
| Feb 2008          | IPO — 700M shares at SAR 10 (pre-dataset, but prices are adjusted for it)  |
| Aug 2008          | Commercial launch of mobile services                                        |
| 2011              | First 4G/LTE network launch in the Middle East                              |
| Jul 2012          | Capital restructuring — capital reduced from SAR 14B to SAR 4.8B + rights issue |
| 2017              | Unified license granted (fixed + mobile services)                           |
| 2019              | 5G network launch — one of the largest in the world                         |
| 2020              | Capital restructuring — capital reduced + SAR 4.5B rights issue             |
| 2021              | Elimination of accumulated losses; first-ever retained earnings             |
| 2020–2021         | COVID-19 pandemic impact on market and telecom usage                        |

### 5.5 Price Coverage

| Metric                    | Value                | Date                  |
|---------------------------|----------------------|-----------------------|
| **Highest Close (ATH)**   | ≈ 20.63 SAR          | July 10, 2012         |
| **Lowest Close (ATL)**    | ≈ 5.57 SAR           | Late 2018/Early 2019  |
| **Latest Close**          | ≈ 10.96 SAR          | January 29, 2026      |
| **Opening Price (First)** | ≈ 12.08 SAR          | March 4, 2010         |

---

## 6. Temporal & Geospatial Scope

### 6.1 Temporal Scope

| Field              | Value                                                                  |
|--------------------|------------------------------------------------------------------------|
| **Start Date**     | **03/04/2010** (March 4, 2010)                                         |
| **End Date**       | **01/29/2026** (January 29, 2026)                                      |
| **Duration**       | 15 years, 10 months, 25 days                                          |
| **Frequency**      | Daily (calendar days including non-trading day placeholders)           |
| **Time Zone**      | Arabia Standard Time (AST / UTC+3)                                     |
| **Trading Week**   | Sunday through Thursday (Saudi Arabia follows a Sun–Thu work week)      |
| **Non-Trading Days**| Fridays, Saturdays, Eid al-Fitr, Eid al-Adha, Saudi National Day (Sept 23), other CMA-designated holidays |

### 6.2 Geospatial Scope

| Field                  | Value                                                               |
|------------------------|---------------------------------------------------------------------|
| **Country**            | 🇸🇦 Kingdom of Saudi Arabia                                        |
| **City (Exchange HQ)** | Riyadh, Saudi Arabia                                                |
| **Exchange**           | Saudi Stock Exchange (Tadawul)                                      |
| **Regulatory Body**    | Capital Market Authority (CMA) of Saudi Arabia                      |
| **Company HQ**         | Riyadh, Saudi Arabia                                                |
| **Service Coverage**   | Nationwide — Zain KSA operates across all 13 regions of Saudi Arabia|
| **Parent Company**     | Zain Group (Mobile Telecommunications Company K.S.C.P.) — Kuwait    |
| **Market Context**     | Part of the broader GCC (Gulf Cooperation Council) telecom sector   |

---

## 7. Provenance

### 7.1 Data Source

This dataset originates from **publicly available financial market data** for Zain KSA (Tadawul: 7030). The primary source for the underlying data is:

| Source Layer        | Provider                                                             |
|---------------------|----------------------------------------------------------------------|
| **Primary Source**  | Saudi Stock Exchange (Tadawul) — official market data feed           |
| **Data Aggregator** | Yahoo Finance (ticker: 7030.SR)                                      |
| **Alternative Agg.**| Investing.com, Argaam, Bloomberg, Refinitiv                          |
| **Distribution**    | Downloaded as CSV from Yahoo Finance historical data portal          |

### 7.2 Data Pipeline

```
Saudi Stock Exchange (Tadawul)
        │
        ▼ Official market data feed (real-time)
Yahoo Finance / Data Aggregators
        │
        ▼ Historical data aggregation + adjustment algorithms
Adjusted OHLCV Data (accounts for splits, restructurings, dividends)
        │
        ▼ CSV export from Yahoo Finance historical data page
Raw CSV File: "Mobile Telecommunications Company Saudi Arabia.csv"
        │
        ▼ No additional transformations applied
Final Dataset (as-is from source)
```

### 7.3 Transformations & Adjustments

| Transformation              | Applied By       | Description                                                          |
|-----------------------------|------------------|----------------------------------------------------------------------|
| **Price Adjustment**        | Yahoo Finance    | All OHLC prices are **retroactively adjusted** to account for the 2012 and 2020 capital restructurings and any dividend distributions. This ensures price continuity and accurate return calculations across the entire time series. |
| **Volume Adjustment**       | Yahoo Finance    | Volume may also be adjusted to reflect changes in share count due to capital restructurings. |
| **Non-Trading Day Filling** | Yahoo Finance    | Dates where the market was closed are included with the previous trading day's Close price replicated across Open/High/Low/Close and Volume set to 0. |
| **Post-Download Processing**| None             | The CSV file in this dataset has **not** been modified, cleaned, or filtered from its original download. It is provided as-is. |

### 7.4 Data Reliability

| Factor                  | Assessment                                                          |
|-------------------------|---------------------------------------------------------------------|
| **Source Reliability**  | High — Tadawul is a regulated exchange supervised by Saudi CMA      |
| **Aggregator Accuracy** | High — Yahoo Finance is a widely-used, industry-standard source     |
| **Adjustment Quality**  | Moderate — adjustment algorithms may introduce minor precision artifacts (e.g., the 01/06/2011 anomaly at ≈5.93 SAR) |
| **Completeness**        | High — covers virtually every calendar day in the range             |

---

## 8. Dataset Collection Methodology

### 8.1 Collection Method

| Aspect                    | Details                                                            |
|---------------------------|--------------------------------------------------------------------|
| **Method**                | Web scraping / API download from Yahoo Finance                     |
| **Tool**                  | Yahoo Finance Historical Data download feature or `yfinance` Python library |
| **Ticker Used**           | `7030.SR`                                                          |
| **Parameters**            | Period: Max available; Interval: Daily; Events: Historical Prices  |
| **Format**                | CSV download                                                       |
| **Authentication**        | None required (publicly accessible data)                           |

### 8.2 Step-by-Step Collection Process

1. **Navigate** to Yahoo Finance → Search for `7030.SR` (Zain KSA)
2. **Select** the "Historical Data" tab
3. **Set** the time period to the maximum available range
4. **Set** frequency to "Daily" and data type to "Historical Prices"
5. **Click** "Download" to export the data as a CSV file
6. **Rename** the file to `Mobile Telecommunications Company Saudi Arabia.csv`
7. **Verify** the data integrity by checking row counts, date range, and price ranges

### 8.3 Reproducibility

To reproduce this dataset, use the following Python code:

```python
import yfinance as yf

# Download Zain KSA historical data
ticker = yf.Ticker("7030.SR")
df = ticker.history(period="max")

# Export to CSV
df.to_csv("Mobile Telecommunications Company Saudi Arabia.csv")
```

Or manually download from: `https://finance.yahoo.com/quote/7030.SR/history/`

### 8.4 Update Frequency

| Aspect                    | Details                                                            |
|---------------------------|--------------------------------------------------------------------|
| **Source Update**          | Yahoo Finance updates daily after market close (3:00 PM AST)      |
| **Dataset Update**        | Static snapshot — this dataset is not automatically updated         |
| **Freshness**             | Data current as of January 29, 2026                                |

---

## 9. Dataset Source

### 9.1 Primary Source

| Field                    | Value                                                               |
|--------------------------|---------------------------------------------------------------------|
| **Source Name**          | Yahoo Finance                                                       |
| **Source URL**           | [https://finance.yahoo.com/quote/7030.SR/history/](https://finance.yahoo.com/quote/7030.SR/history/) |
| **Ticker Symbol**       | `7030.SR`                                                           |
| **Data Type**            | Historical Prices (Daily OHLCV)                                    |
| **Access**               | Free, publicly available, no API key required                      |

### 9.2 Official Company & Regulatory Sources

| Source                        | URL                                                             | Description                          |
|-------------------------------|-----------------------------------------------------------------|--------------------------------------|
| **Zain KSA (Official)**       | [https://www.zain.com/en/](https://www.zain.com/en/)            | Company website, investor relations  |
| **Zain KSA Investor Relations**| [https://www.zain.com/en/investor-relations/](https://www.zain.com/en/investor-relations/) | Share stats, financial reports       |
| **Saudi Exchange (Tadawul)**  | [https://www.saudiexchange.sa/](https://www.saudiexchange.sa/)  | Official exchange, ticker 7030       |
| **Capital Market Authority**  | [https://cma.org.sa/en/](https://cma.org.sa/en/)               | Saudi securities regulator           |

### 9.3 Alternative Data Sources

| Source              | URL                                                                 | Notes                               |
|---------------------|---------------------------------------------------------------------|---------------------------------------|
| **Investing.com**   | [https://www.investing.com/equities/zain-ksa-historical-data](https://www.investing.com/equities/zain-ksa-historical-data) | Historical OHLCV with export option  |
| **Argaam**          | [https://www.argaam.com/](https://www.argaam.com/)                  | Saudi-focused financial data portal  |
| **Google Finance**  | [https://www.google.com/finance/quote/7030:TADAWUL](https://www.google.com/finance/quote/7030:TADAWUL) | Real-time quotes and basic charts    |

---

## 10. Biggest Problems & Challenges

### 10.1 Data Quality Challenges

| #  | Challenge                              | Severity | Description                                                                                                                                     | Mitigation                                                                                 |
|----|----------------------------------------|----------|-------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------|
| 1  | **Non-Trading Day Placeholders**       | Medium   | ~400+ rows have `Volume = 0` with stale prices (Open=High=Low=Close from last trading day). This inflates the record count and can skew statistical calculations if not filtered. | Filter out rows where `Volume == 0` before computing any returns, volatility, or statistical measures. |
| 2  | **Anomalous Price Drop (Jan 2011)**    | High     | On `01/06/2011`, the Close price drops to ≈5.93 SAR from ≈9.74 SAR — a single-day drop of ~39%. This is likely a data artifact from price adjustment algorithms or a retroactive corporate action adjustment error. | Investigate against official Tadawul records. Flag or exclude this data point in analyses. Cross-reference with alternative data sources. |
| 3  | **Excessive Decimal Precision**        | Low      | Prices have up to 9 decimal places (e.g., `12.1434927`), which is far beyond the market's actual tick size. This is an artifact of backward adjustment algorithms. | Round to 2–4 decimal places for display and analysis. The extra precision does not carry meaningful information. |
| 4  | **Non-Standard Date Format**           | Low      | Dates use `M/D/YYYY` with variable-width fields instead of ISO 8601 (`YYYY-MM-DD`). This can cause parsing errors in some tools. | Explicitly specify date format during parsing: `pd.to_datetime(df['Date'], format='%m/%d/%Y')` or use a flexible parser. |
| 5  | **Capital Restructuring Discontinuities** | High  | The 2012 and 2020 capital restructurings fundamentally changed the share structure. While prices are adjusted, the adjustments may not perfectly reflect the true economic impact, especially for return calculations spanning these events. | Document restructuring dates clearly. Consider segmenting analysis into pre- and post-restructuring periods for more accurate interpretations. |

### 10.2 Analytical Challenges

| #  | Challenge                                          | Description                                                                                                                                     |
|----|----------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| 6  | **Non-Stationary Time Series**                     | Stock prices are inherently non-stationary, with trends, structural breaks, and regime changes. Models like ARIMA require differencing; LSTM networks need proper normalization. |
| 7  | **Low Liquidity Periods**                          | Several periods show very low trading volume, which can lead to unreliable price discovery and noisy signals in technical indicators. |
| 8  | **External Factor Dependency**                     | Stock performance is heavily influenced by factors not captured in this dataset: oil prices, Saudi Vision 2030 policies, regulatory changes, competitive dynamics (STC, Mobily), and global economic conditions. |
| 9  | **Survivorship Bias**                              | This dataset represents a single company that survived to 2026. Any sector-level conclusions should account for companies that may have delisted or failed. |
| 10 | **Gap Between Adjusted and Nominal Prices**        | Investors making decisions based on nominal (unadjusted) prices would see different values than what's in this dataset. The adjustment is essential for return calculations but can be confusing for direct price comparison with news articles or historical reports. |

### 10.3 Project-Level Challenges

| #  | Challenge                                          | Description                                                                                                                                     |
|----|----------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| 11 | **Single-Stock Limitation**                        | Analyzing one stock in isolation misses market-wide factors. Comparing against Tadawul All Share Index (TASI), sector peers (STC, Mobily), or oil benchmarks would provide richer context. |
| 12 | **No Fundamental Data**                            | This dataset contains only price/volume data. Financial statements (revenue, EBITDA, debt), subscriber counts, ARPU, and other telecom KPIs are needed for fundamental analysis. |
| 13 | **No Intraday Data**                               | Daily OHLCV provides a summary view. Intraday (tick-level or minute-level) data would enable more sophisticated analyses like order flow, microstructure, and high-frequency trading studies. |

---

## 11. How the Problem Developed — Step by Step

This section traces the evolution of Zain KSA as a business and its stock performance challenges, explaining the context behind the data patterns visible in this dataset.

---

### Step 1: The License Gamble (2007)

In **July 2007**, the Zain Group (Kuwait) won the bid for Saudi Arabia's **third mobile operating license** — a 25-year GSM/3G license. The bid price was an aggressive **SAR 22.9 billion (US$6.1 billion)**, far exceeding market expectations. This enormous upfront cost immediately saddled the yet-to-launch company with crippling debt.

> **Impact on Data:** The high license cost created a structural financial burden that depressed profitability for years. Adjusted prices in the early dataset period reflect a company struggling under this debt load.

---

### Step 2: The IPO and Market Entry (2008)

In **February 2008**, Zain KSA held its IPO — offering 700 million shares at SAR 10 each. The offering was oversubscribed by 183–283% with over 8 million Saudi citizens participating. The company launched commercial services in **August 2008**.

However, the timing was catastrophic — the **2008 Global Financial Crisis** hit markets worldwide, and the Saudi stock market experienced significant declines. The company also entered a market already dominated by two well-established incumbents: **STC** (the state-backed dominant player) and **Mobily** (the second operator with strong market share).

> **Impact on Data:** Opening prices in the 2010 start of the dataset (≈12 SAR adjusted) already reflect substantial decline from the SAR 10 IPO price (when accounting for the later restructurings). The intense competition and post-crisis market explains the gradual downward trend visible in 2010–2011.

---

### Step 3: The Struggle to Compete (2009–2011)

Zain KSA faced the "triple challenge":
1. **Massive debt** from the license fee
2. **Heavy infrastructure investment** to build a nationwide network from scratch
3. **Aggressive competition** from STC and Mobily, which had years of head start

The company hemorrhaged cash, accumulating significant losses. Customer acquisition costs were high, and average revenue per user (ARPU) was low due to competitive pricing pressure.

> **Impact on Data:** The dataset shows a persistent downward price trend from ≈12 SAR (March 2010) to ≈6.5 SAR (late 2011), reflecting growing investor concern about the company's financial sustainability.

---

### Step 4: First Capital Restructuring (2012)

By 2012, accumulated losses had become unsustainable. The company executed a **major capital restructuring**:
- Capital reduced from **SAR 14 billion to SAR 4.8 billion** (absorbing accumulated deficits)
- Shareholder advances capitalized (increasing capital to SAR 7.3 billion)
- A **SAR 3.5 billion rights issue** raised fresh capital

> **Impact on Data:** The dataset shows extreme volatility and massive volume spikes around March–July 2012 (peak volume: ≈190M shares on March 19, 2012). The restructuring caused significant price discontinuities in the adjusted data. Prices surged from ≈7 to ≈20+ SAR before settling, creating the all-time high visible in the dataset.

---

### Step 5: Post-Restructuring Recovery (2013–2016)

After the restructuring, Zain KSA entered a period of **operational improvement**. The company expanded its 4G/LTE network (which it had pioneered in the Middle East in 2011), grew its subscriber base, and gradually improved financials. However, the stock price continued a slow decline from the 2012 restructuring highs as the market digested the dilution and the company still struggled with profitability.

> **Impact on Data:** A long, gradual price decline from ≈17 SAR (mid-2012) to ≈7–8 SAR (2016) is visible in the dataset. Trading volume normalized, and volatility decreased — a quieter but still challenging period.

---

### Step 6: Unified License & 5G Ambitions (2017–2019)

In **2017**, Zain KSA received a **unified telecommunications license**, allowing it to expand beyond mobile into fixed-line and internet services. This was a game-changer, opening new revenue streams.

In **2019**, the company launched **one of the largest 5G networks in the world**, positioning itself as a technology leader and aligning with Saudi Vision 2030's digital transformation agenda.

> **Impact on Data:** The stock price continued to decline toward its all-time lows in this period (≈5.5–7 SAR range in 2018–2019). Despite operational improvements, the market remained skeptical due to ongoing financial challenges.

---

### Step 7: Second Capital Restructuring & Turnaround (2020)

In **2020**, Zain KSA executed a second capital restructuring:
- Capital reduced from **SAR 5.837B to SAR 4.487B** (canceling 135M shares)
- Followed by a **SAR 4.5 billion rights issue**
- Total capital post-restructuring: **SAR 8.987 billion**

This restructuring, combined with the COVID-19 pandemic driving increased demand for telecommunications services (remote work, online education), marked a turning point.

> **Impact on Data:** The 2020 period shows another round of high volatility and volume spikes as the market priced in the restructuring. The COVID-19 pandemic in early 2020 initially depressed prices before the restructuring and increased telecom demand drove recovery.

---

### Step 8: Financial Independence & Growth (2021–2026)

By **2021**, Zain KSA achieved a landmark milestone: **elimination of all accumulated losses** and reporting **retained earnings** for the first time in its history. The company was finally financially sustainable.

From 2021 onward, the company continued growing through:
- 5G network expansion
- Enterprise and B2B solutions
- Digital services and fintech initiatives
- Alignment with Saudi Vision 2030

> **Impact on Data:** The latest data (2024–2026) shows the stock trading in the ≈10–11 SAR range with moderate volume — reflecting a mature, stabilized company. The extreme volatility of earlier years has given way to more orderly trading patterns.

---

### Summary Timeline

```
2007 ─── License won (SAR 22.9B) ─── Massive debt created
  │
2008 ─── IPO + Global Financial Crisis ─── Worst possible timing
  │
2009-2011 ── Triple challenge: debt + capex + competition ── Price decline
  │
2012 ─── First capital restructuring ── ATH reached, then correction
  │
2013-2016 ── Operational improvement ── Slow price decline continues
  │
2017 ─── Unified license ── New revenue streams opened
  │
2019 ─── 5G launch ── Technology leadership achieved
  │
2020 ─── Second restructuring + COVID-19 ── Another turning point
  │
2021 ─── Accumulated losses eliminated ── Financial sustainability reached
  │
2022-2026 ── Growth & stability ── Stock stabilizes at ~10-11 SAR
```

---

> **Document Version:** 1.0  
> **Last Updated:** May 23, 2026  
> **Author:** Hassan Jameel  
> **License:** This documentation is provided for educational and research purposes.
