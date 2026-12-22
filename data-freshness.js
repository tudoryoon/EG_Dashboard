// Says how old the data behind the current view is. The commit time cannot do that:
// it moves whenever any collector publishes, even while another one is failing.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.EgDataFreshness = api;
})(typeof window === "undefined" ? globalThis : window, function () {
  "use strict";
  const DAY = 86400000;
  const day = (value) => /^\d{4}-\d{2}-\d{2}/.exec(String(value ?? ""))?.[0] ?? "";
  const last = (series) => day(series?.dates?.at?.(-1));
  // Collection stamps are UTC instants; show them as the Korean date readers expect.
  const stamp = (value) => {
    const time = Date.parse(value);
    return Number.isFinite(time) ? new Date(time + 9 * 3600000).toISOString().slice(0, 10) : "";
  };

  // session: must match the newest US close already on the dashboard.
  // days: normal publishing gap of the source, including weekends and holidays.
  const session = (label, read) => ({ label, read, session: true });
  const within = (days, label, read) => ({ label, read, days });
  const manual = (read) => ({ label: "수동 갱신", read, manual: true });

  const briefing = session("브리핑", (d) => day(d.marketBriefingData?.updatedAt));
  const index = session("지수", (d) => day(d.marketPriceData?.updatedAt));
  const rs = session("RS", (d) => day(d.marketRsData?.updatedAt));
  const treasury = within(5, "미국채", (d) => last(d.marketMacroData?.panels?.rates?.series?.us10y));
  const macro = within(4, "발표 확인", (d) => stamp(d.macroIndicatorsData?.updatedAt));
  const openrouter = within(4, "OpenRouter", (d) => day(d.openrouterRankingsData?.updatedAt));

  const VIEWS = {
    "DailyBriefing": [briefing],
    "Screening/VIX": [
      session("VIX", (d) => last(d.marketVixData?.family?.vix)),
      within(5, "HY 스프레드", (d) => last(d.marketVixData?.fixedIncome?.hySpread)),
    ],
    "Screening/Breadth": [session("Breadth", (d) => day(d.marketBreadthData?.updatedAt))],
    "Screening/RS": [rs],
    "Screening/RSSmallCap": [rs],
    "Screening/TrendScore": [session("추세스코어", (d) => day(d.marketTrendScoreData?.updatedAt))],
    "Screening/Canslim": [rs, within(5, "EPS", (d) => stamp(d.marketCanslimEarningsData?.updatedAt))],
    "Screening/Company": [rs],
    "Screening/AssetReturns": [session("자산군", (d) => day(d.studyAssetReturnsData?.asOfDate))],
    "Market/Index/Trend": [index],
    "Market/Index/Total": [index, treasury],
    "Market/Macro": [macro],
    "Market/Liquidity": [treasury],
    "Market/Valuation": [session("밸류에이션", (d) => day(d.marketValuationData?.updatedAt))],
    "Market/FxCommodities": [within(4, "환율", (d) => last(Object.values(d.marketMacroData?.panels?.fx_dashboard?.series ?? {})[0]))],
    "Tech/AIData/OpenRouter": [openrouter],
    "Tech/AIData/OpenRouterShare": [openrouter],
    "Tech/AIData/TokenPrice": [within(6, "토큰 가격", (d) => day(d.tokenPriceIndexData?.updatedAt))],
    "Tech/AIData/LLM": [manual((d) => day(d.llmDashboardData?.updatedAt))],
    "Tech/Cloud": [manual((d) => day(d.cloudDashboardData?.updatedAt))],
    "Tech/BigTech": [manual((d) => day(d.capexDashboardData?.updatedAt))],
    "Tech/MemorySpot": [within(4, "메모리", (d) => day(d.memoryDataHistoryData?.updatedAt))],
    "Tech/GPUCloud": [within(5, "GPU", (d) => day(d.ornnGpuIndexData?.updatedAt))],
    "Flows/Cds": [
      within(5, "CDS", (d) => day(d.studyCdsData?.updatedAt)),
      within(7, "회사채", (d) => day(d.studyMetaBondData?.updatedAt)),
    ],
    "Flows/EtfStatus": [session("ETF", (d) => day(d.studyEtfFlowData?.updatedAt))],
    "Research/DataCenter": [manual((d) => day(d.studyDataCenterDeals?.updatedAt))],
    "Research/MemoryCapa": [manual((d) => day(d.studyMemoryCapaData?.updatedAt))],
    "Research/Comparisons": [session("NVDA vs Memory", (d) => day(d.studyData?.updatedAt))],
    "Research/M7": [session("M7 주가", (d) => day(d.m7PriceData?.updatedAt))],
    // EIA republishes ICE power prices about every two weeks.
    "Research/PowerInfra": [within(24, "전력 가격", (d) => day(d.infraGridData?.updatedAt))],
    "Research/Calendar": [within(4, "캘린더", (d) => day(d.studyCalendarData?.updatedAt))],
  };

  // Newest US weekday whose close should be published: rolls at 18:00 New York time.
  function expectedSession(now) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date(now)).map(({ type, value }) => [type, value]));
    let time = Date.parse(`${parts.year}-${parts.month}-${parts.day}`) - (Number(parts.hour) < 18 ? DAY : 0);
    while ([0, 6].includes(new Date(time).getUTCDay())) time -= DAY;
    return new Date(time).toISOString().slice(0, 10);
  }

  function weekdaysBetween(from, to) {
    let count = 0;
    for (let time = Date.parse(from) + DAY; time <= Date.parse(to); time += DAY) {
      if (![0, 6].includes(new Date(time).getUTCDay())) count += 1;
    }
    return count;
  }

  function describe(view, data, now = Date.now()) {
    const sources = VIEWS[view];
    if (!sources) return null;
    // Another collector that already has a later close proves the market was open.
    const published = [briefing, index, rs].map((source) => source.read(data)).filter(Boolean).sort().at(-1) ?? "";
    // Without that proof one missing weekday may be a holiday; two are a stopped pipeline.
    const stopped = !published || weekdaysBetween(published, expectedSession(now)) >= 2;
    const items = sources.map((source) => {
      const date = source.read(data);
      let stale = false;
      if (!date) stale = true;
      else if (source.session) stale = date < published || stopped;
      else if (source.days) stale = now - Date.parse(date) > (source.days + 1) * DAY;
      return { label: source.label, date, stale, manual: Boolean(source.manual) };
    });
    const [main] = items;
    const late = items.filter((item) => item.stale);
    const text = [main.manual ? `수동 갱신 ${main.date || "-"}` : `데이터 기준 ${main.date || "-"}`];
    if (late.length) text.push(late.map((item) => (item === main ? "지연" : `${item.label} ${item.date.slice(5) || "없음"} 지연`)).join(", "));
    return { items, stale: late.length > 0, text: text.join(" · ") };
  }

  return { VIEWS, describe, expectedSession };
});
