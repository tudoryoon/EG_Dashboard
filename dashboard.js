const companies = window.dashboardCompanies ?? [];
const usOverviewData = window.usOverviewData ?? { quarterLabels: [], m7Quarterly: [] };
const llmDashboardData = window.llmDashboardData ?? { updatedAt: "", colors: {}, snapshots: [], revenue: null, methodology: [], sources: [] };
const cloudDashboardData = window.cloudDashboardData ?? { labels: [], colors: {}, yoyGrowth: null, margin: null, revenue: null };
const capexDashboardData = window.capexDashboardData ?? {
  quarterLabels: [],
  cashLabels: [],
  annualLabels: [],
  colors: {},
  quarterlyCapex: null,
  quarterlyYoy: null,
  annualCapex: null,
  quarterlyOcf: null,
  quarterlyCapexToOcf: null,
  cashHistory: null,
  debtHistory: null,
  debtToCash: null,
};
const m7PriceData = window.m7PriceData ?? { updatedAt: "", startDate: "2017-01-01", defaultRange: "max", ranges: [], items: {} };
const marketPriceData = window.marketPriceData ?? { updatedAt: "", startDate: "2017-01-01", defaultRange: "max", ranges: [], items: {} };
const studyData = window.studyData ?? { updatedAt: "", startDate: "2025-01-01", defaultRange: "max", ranges: [], dashboards: {} };
const studyDataCenterDeals = window.studyDataCenterDeals ?? { updatedAt: "", scope: "", companies: [], statusLegend: [], deals: [] };
const studyEtfFlowData = window.studyEtfFlowData ?? { updatedAt: "", startDate: "", defaultRange: "ytd", ranges: [], methodology: {}, sources: [], items: {} };
const studyCdsData = window.studyCdsData ?? { updatedAt: "", generatedAt: "", startDate: "", defaultRange: "1y", ranges: [], source: {}, methodology: {}, dates: [], items: {} };
const studyCrwvBondData = window.studyCrwvBondData ?? { observations: [], source: {}, bond: {} };
const studyCreditSpreadsData = window.studyCreditSpreadsData ?? { items: {}, treasury: {} };
const studyCreditBondData = {
  CRWV: studyCrwvBondData,
  ORCL: window.studyOrclBondData ?? { observations: [], source: {}, bond: { ticker: "ORCL", issuer: "Oracle" } },
  EQIX: window.studyEqixBondData ?? { observations: [], source: {}, bond: { ticker: "EQIX", issuer: "Equinix" } },
  GOOGL: window.studyGooglBondData ?? { observations: [], source: {}, bond: { ticker: "GOOGL", issuer: "Alphabet" } },
  MSFT: window.studyMsftBondData ?? { observations: [], source: {}, bond: { ticker: "MSFT", issuer: "Microsoft" } },
  NVDA: window.studyNvdaBondData ?? { observations: [], source: {}, bond: { ticker: "NVDA", issuer: "NVIDIA" } },
  META: window.studyMetaBondData ?? { observations: [], source: {}, bond: { ticker: "META", issuer: "Meta" } },
  AMZN: window.studyAmznBondData ?? { observations: [], source: {}, bond: { ticker: "AMZN", issuer: "Amazon" } },
  SPCX: window.studySpcxBondData ?? { observations: [], source: {}, bond: { ticker: "SPCX", issuer: "SpaceX" } },
  SBG: window.studySbgBondData ?? { observations: [], source: {}, bond: { ticker: "SBG", issuer: "SoftBank Group", tabLabel: "SoftBank" } },
};
const studyCalendarData = window.studyCalendarData ?? {
  updatedAt: "",
  timezone: "America/New_York",
  displayTimezone: "Asia/Seoul",
  methodology: {},
  weeks: [],
  fallbackSources: [],
};
const marketMacroData = window.marketMacroData ?? { updatedAt: "", startDate: "2017-01-01", defaultRange: "max", ranges: [], panels: {} };
const marketBreadthData = window.marketBreadthData ?? { updatedAt: "", dates: [], series: {}, universeCount: 0 };
const marketValuationData = window.marketValuationData ?? { updatedAt: "", startDate: "1981-01-01", defaultRange: "max", ranges: [], series: {} };
const marketVixData = window.marketVixData ?? {
  updatedAt: "",
  generatedAt: "",
  startDate: "2017-01-01",
  defaultRange: "1y",
  ranges: [],
  source: {},
  family: {},
  curve: {},
  snapshots: [],
};
const macroIndicatorsData = window.macroIndicatorsData ?? { updatedAt: "", commonStartMonth: "2016-01", indicators: [], categories: [] };
let marketRsData = window.marketRsData ?? {
  updatedAt: "",
  benchmark: { symbol: "^GSPC", label: "S&P 500" },
  historyDates: [],
  historyRanges: [],
  universes: {},
  scoring: { label: "", description: "" },
  rows: [],
  histories: {},
};
const marketCanslimData = window.marketCanslimData ?? { updatedAt: "", scope: {}, profiles: {} };
const marketCanslimEarningsData = window.marketCanslimEarningsData ?? { updatedAt: "", scope: {}, profiles: {} };
let marketTrendScoreData = window.marketTrendScoreData ?? {
  updatedAt: "",
  historyDates: [],
  ranges: [],
  universes: {},
  scoring: { label: "", description: "" },
  rows: {},
  histories: {},
};
const marketRsFinancialsData = window.marketRsFinancialsData ?? {
  updatedAt: "",
  scope: {},
  metrics: [],
  financials: {},
};
const memorySpotData = window.memoryData ?? window.memorySpotData ?? { updatedAt: "", source: {}, cadence: {}, groups: [], dashboards: { featuredKeys: [], basketPanels: [] } };
const memorySpotHistoryData = window.memoryDataHistoryData ?? window.memorySpotHistoryData ?? null;
const studyMemoryCapaData = window.studyMemoryCapaData ?? { updatedAt: "", unit: "", scope: "", quarters: [], legend: [], sections: {} };
const gpuCloudData = window.gpuCloudData ?? { updatedAt: "", source: {}, items: [], dashboard: {} };
const gpuCloudHistoryData = window.gpuCloudHistoryData ?? null;
const ornnGpuIndexData = window.ornnGpuIndexData ?? { updatedAt: "", source: {}, defaultGpu: "h100_sxm", defaultRange: "3m", ranges: [], series: {} };
const egGpuRentalIndexData = window.egGpuRentalIndexData ?? { updatedAt: "", source: {}, methodology: {}, labels: [], indexValues: [], models: {} };
const nebiusSpotData = window.nebiusSpotData ?? { updatedAt: "", source: {}, methodology: {}, labels: [], series: {} };
const infraGridData = window.infraGridData ?? { updatedAt: "", source: {}, items: [], fuelColors: {} };
const openrouterRankingsData = window.openrouterRankingsData ?? {
  updatedAt: "",
  generatedAt: "",
  source: {},
  defaultLeaderboard: "week",
  leaderboardViews: [],
  charts: {},
  leaderboards: {},
};
const tokenPriceIndexData = window.tokenPriceIndexData ?? { updatedAt: "", source: {}, methodology: {}, latest: {}, series: {}, comparison: {} };
const memorySpotRuntime = {
  loading: false,
  loaded: false,
  error: "",
  labels: [],
  updatedAt: "",
  items: {},
  directDramHistory: {},
};
const GITHUB_REPO_OWNER = "tudoryoon";
const GITHUB_REPO_NAME = "EG_Dashboard";
const gpuCloudRuntime = {
  loading: false,
  loaded: false,
  error: "",
  labels: [],
  updatedAt: "",
  items: {},
};

const primaryTabMeta = {
  DailyBriefing: { label: "Daily Briefing", className: "is-daily-briefing" },
  Screening: { label: "Screening", className: "is-screening", defaultView: "RS" },
  Market: { label: "Market", className: "is-market", defaultView: "Index" },
  Tech: { label: "Tech & AI Data", className: "is-tech", defaultView: "AIData" },
  Flows: { label: "Flows", className: "is-flows", defaultView: "Cds" },
  TradeData: { label: "수출입데이터" },
  Research: { label: "Research", className: "is-research", defaultView: "DataCenter" },
};

const screeningSubtabMeta = {
  VIX: { label: "VIX" },
  Breadth: { label: "Breadth" },
  RS: { label: "RS" },
  RSSmallCap: { label: "RS 스몰캡" },
  TrendScore: { label: "추세스코어" },
  Canslim: { label: "CANSLIM" },
  Company: { label: "Company" },
  AssetReturns: { label: "자산군 수익률" },
  MarketScorecard: { label: "시장 국면 스코어카드" },
};

const marketSubtabMeta = {
  Index: { label: "Index" },
  Macro: { label: "Macro" },
  Liquidity: { label: "Liquidity" },
  Valuation: { label: "Valuation" },
  FxCommodities: { label: "FX & Commodities" },
};

const techSubtabMeta = {
  AIData: { label: "AI Data" },
  Cloud: { label: "Cloud" },
  BigTech: { label: "Capex & FCF" },
  MemorySpot: { label: "Memory Data" },
  GPUCloud: { label: "GPU Rental Price" },
};

const flowsSubtabMeta = {
  Cds: { label: "CDS" },
  EtfStatus: { label: "ETF 현황" },
};

const aiMarketSections = {
  Overview: { label: "한눈에 보기", render: renderAiMarketOverview },
  Ramp: { label: "도입·지출 · RAMP", render: renderStudyRampOverview },
  OpenRouter: { label: "모델 사용량 · OpenRouter", render: renderOpenrouterOverview },
  TokenPrice: { label: "토큰 가격 · Silicon Data", render: renderTokenPriceOverview },
  LLM: { label: "랩 매출 · LLM", render: renderLlmOverview },
};

const researchSubtabMeta = {
  DataCenter: { label: "Data Center" },
  Cybersecurity: { label: "사이버보안 Data" },
  MuseAI: { label: "Muse AI 스터디" },
  BriefingPrint: { label: "브리핑 PDF" },
  MemoryCapa: { label: "Memory CAPA" },
  Comparisons: { label: "NVDA vs Memory" },
  M7: { label: "M7" },
  PowerInfra: { label: "Power Infra" },
};

const marketIndexSubtabMeta = {
  Trend: { label: "Index Trend" },
  Total: { label: "Total Dashboard" },
};

const studyDataCenterSortOptions = [
  { key: "dateDesc", label: "최신순" },
  { key: "dateAsc", label: "오래된순" },
];

const MARKET_BREADTH_SOURCE_URL = "https://stockbee.blogspot.com/p/mm.html";
const MARKET_BREADTH_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1O6OhS7ciA8zwfycBfGPbP2fWJnR0pn2UUvFZVDP9jpE/pubhtml?widget=true&headers=false";

const marketReferenceItems = [
  {
    name: "S&P 500",
    bucket: "US Large Cap",
    benchmarkTicker: "^GSPC",
    etfTicker: "SPY",
    chartTicker: "SPY",
    description: "Broad US large-cap benchmark with the deepest liquidity and options ecosystem.",
  },
  {
    name: "NASDAQ 100",
    bucket: "US Growth / Tech",
    benchmarkTicker: "^NDX",
    etfTicker: "QQQ",
    chartTicker: "QQQ",
    description: "Mega-cap growth and platform-tech heavy benchmark widely used for AI and software exposure.",
  },
  {
    name: "Dow Jones",
    bucket: "US Blue Chip",
    benchmarkTicker: "^DJI",
    etfTicker: "DIA",
    chartTicker: "DIA",
    description: "Price-weighted blue-chip benchmark representing mature US leaders.",
  },
  {
    name: "Russell 2000",
    bucket: "US Small Cap",
    benchmarkTicker: "^RUT",
    etfTicker: "IWM",
    chartTicker: "IWM",
    description: "Small-cap breadth gauge often used for domestic cyclical and risk-on tracking.",
  },
  {
    name: "M7 Index ETF",
    bucket: "US Mega-cap Theme",
    benchmarkTicker: "MAGS Basket",
    etfTicker: "MAGS",
    chartTicker: "MAGS",
    description: "Concentrated Magnificent 7 ETF for pure mega-cap platform exposure.",
  },
  {
    name: "VanEck Semiconductor ETF",
    bucket: "Semiconductor",
    benchmarkTicker: "MVSMHTR",
    etfTicker: "SMH",
    chartTicker: "SMH",
    description: "Flagship semi ETF covering leading fabless, foundry, memory, and equipment names.",
  },
];

const currencyMeta = {
  NTD: { label: "NT$", decimals: 1, suffix: "B" },
  USD: { label: "$", decimals: 1, suffix: "B" },
};

const yearColors = ["#2563eb", "#7c3aed", "#f59e0b", "#14b8a6", "#d93025", "#0f172a"];
const SERIES_START_YEAR = 2021;
const SERIES_START_MONTH = 1;
const TOTAL_DASHBOARD_COLOR_BY_KEY = {
  "market:sp500": "#111827",
  "market:nasdaq100": "#2563eb",
  "market:dowjones": "#6b7280",
  "market:russell2000": "#8b5cf6",
  "market:sox": "#dc2626",
  "market:vkospi": "#7c3aed",
  "market:smh": "#dc2626",
  "macro:policy:fed_funds": "#e11d48",
  "macro:policy:inflation_5y": "#f97316",
  "macro:policy:real_5y": "#dc2626",
  "macro:gdp:real_gdp_annualized": "#8b5cf6",
  "macro:gdp:real_gdp_yoy": "#b45309",
  "macro:gdp:nominal_gdp_yoy": "#19748d",
  "macro:rates:us2y": "#0f766e",
  "macro:rates:us5y": "#22c55e",
  "macro:rates:us10y": "#14b8a6",
  "macro:rates:us30y": "#06b6d4",
  "macro:rates:us30y_minus_us10y": "#475569",
  "macro:rates:jp2y": "#f59e0b",
  "macro:rates:jp10y": "#f97316",
  "macro:rates:jp30y": "#ef4444",
  "macro:dxy:dxy": "#7c3aed",
  "macro:energy:wti": "#16a34a",
  "macro:energy:brent": "#65a30d",
  "macro:energy:dubai": "#f97316",
  "macro:natural_gas:henry_hub": "#0f766e",
  "macro:natural_gas:lng_jkm": "#2563eb",
  "macro:metals:gold": "#d4a017",
  "macro:metals:silver": "#94a3b8",
  "macro:metals:copper": "#b45309",
  "macro:strategic:uranium": "#16a34a",
  "macro:strategic:iron_ore": "#b45309",
  "macro:strategic:nickel": "#64748b",
  "macro:strategic:zinc": "#0ea5e9",
  "indicator:headline_cpi_yoy": "#7c3aed",
  "indicator:core_cpi_yoy": "#db2777",
  "indicator:headline_pce_yoy": "#0f766e",
  "indicator:core_pce_yoy": "#14b8a6",
  "indicator:final_demand_ppi_yoy": "#f97316",
  "indicator:core_ppi_yoy": "#dc2626",
};
const MARKET_PRICE_SMA_OPTIONS = [20, 50, 100, 200];
const YIELD_CURVE_WINDOWS = [
  { sessions: 1, label: "1D" },
  { sessions: 5, label: "1W" },
  { sessions: 21, label: "1M" },
  { sessions: 63, label: "3M" },
];
const YIELD_CURVE_REGIMES = {
  bear_steepening: { label: "베어 스티프닝", color: "#c2410c" },
  bear_flattening: { label: "베어 플래트닝", color: "#be123c" },
  bull_steepening: { label: "불 스티프닝", color: "#2563eb" },
  bull_flattening: { label: "불 플래트닝", color: "#0f766e" },
  mixed: { label: "혼합 / 트위스트", color: "#78716c" },
  neutral: { label: "중립 / 평행 이동", color: "#a1a1aa" },
  insufficient: { label: "데이터 부족", color: "#d4d4d8" },
};
const MARKET_TREND_PRICE_CHART_TYPES = [
  { key: "candle", label: "Candle" },
  { key: "line", label: "Line" },
];
const MARKET_PRICE_TREND_INDEX_OPTIONS = [
  { key: "sp500", label: "S&P 500" },
  { key: "dowjones", label: "Dow Jones" },
  { key: "nasdaq", label: "NASDAQ Composite" },
  { key: "nasdaq100", label: "NASDAQ 100" },
  { key: "sox", label: "SOX" },
  { key: "russell2000", label: "Russell 2000" },
  { key: "vkospi", label: "VKOSPI" },
  { key: "vixeq", label: "VIXEQ" },
  { key: "acwiNtrUsd", label: "MSCI ACWI NTR USD" },
];
const BRIEFING_ROTATION_DISTRIBUTION_BENCHMARKS = [
  {
    key: "qqq",
    label: "QQQ",
    itemKey: "nasdaq100",
    couplingLabel: "high QQQ",
    description: "NASDAQ 100 기준입니다. 빅테크/성장주와 같이 움직이는지 보기에 좋습니다.",
  },
  {
    key: "sox",
    label: "SOX",
    itemKey: "sox",
    couplingLabel: "high SOX",
    description: "필라델피아 반도체지수 기준입니다. 반도체 사이클과의 연동성을 봅니다.",
  },
];
const BRIEFING_ROTATION_DISTRIBUTION_X_AXES = [
  { key: "score", label: "Score", title: "Rotation Score", kind: "score", description: "1D/1W/2W/1M 초과수익률을 가중한 기존 Rotation Score입니다." },
  { key: "1w", label: "1W", title: "1W relative return", kind: "return", description: "최근 1주 섹터 혼합수익률에서 선택 지수 수익률을 뺀 값입니다." },
  { key: "2w", label: "2W", title: "2W relative return", kind: "return", description: "최근 2주 섹터 혼합수익률에서 선택 지수 수익률을 뺀 값입니다." },
  { key: "1m", label: "1M", title: "1M relative return", kind: "return", description: "최근 1개월 섹터 혼합수익률에서 선택 지수 수익률을 뺀 값입니다." },
  { key: "3m", label: "3M", title: "3M relative return", kind: "return", description: "최근 3개월 섹터 혼합수익률에서 선택 지수 수익률을 뺀 값입니다." },
  { key: "6m", label: "6M", title: "6M relative return", kind: "return", description: "최근 6개월 섹터 혼합수익률에서 선택 지수 수익률을 뺀 값입니다." },
];
const BRIEFING_ROTATION_DISTRIBUTION_PERIODS = {
  "1w": 5,
  "2w": 10,
  "1m": 21,
  "3m": 63,
  "6m": 126,
};
const BRIEFING_ROTATION_DISTRIBUTION_CORR_WINDOWS = [
  { key: "1m", label: "1M", sessions: 21, description: "최근 21거래일 기준입니다. 짧은 국면 변화를 민감하게 봅니다." },
  { key: "2m", label: "2M", sessions: 42, description: "최근 42거래일 기준입니다. 단기 노이즈와 추세의 균형을 봅니다." },
  { key: "3m", label: "3M", sessions: 63, description: "최근 63거래일 기준입니다. 기본값이며 3개월 동행성을 봅니다." },
];
const BRIEFING_CORRELATION_WINDOWS = [
  { key: "1m", label: "1M", sessions: 21 },
  { key: "2m", label: "2M", sessions: 42 },
  { key: "3m", label: "3M", sessions: 63 },
  { key: "6m", label: "6M", sessions: 126 },
  { key: "1y", label: "1Y", sessions: 252 },
];
const BRIEFING_CORRELATION_INDEXES = [
  { key: "dowjones", label: "다우존스", symbol: "^DJI" },
  { key: "nasdaq", label: "나스닥 종합", symbol: "^IXIC" },
  { key: "nasdaq100", label: "나스닥100", symbol: "^NDX" },
  { key: "sox", label: "필라델피아 반도체(SOX)", symbol: "^SOX" },
  { key: "sp500", label: "S&P500", symbol: "^GSPC" },
  { key: "russell2000", label: "러셀2000", symbol: "^RUT" },
];
const MARKET_RS_CAP_RANGES = [
  { key: "all", label: "All", min: 0, max: Number.POSITIVE_INFINITY },
  { key: "200m-1b", label: "$200M-$1B", min: 200_000_000, max: 1_000_000_000 },
  { key: "1b-10b", label: "$1B-$10B", min: 1_000_000_000, max: 10_000_000_000 },
  { key: "10b-100b", label: "$10B-$100B", min: 10_000_000_000, max: 100_000_000_000 },
  { key: "100b-plus", label: "$100B+", min: 100_000_000_000, max: Number.POSITIVE_INFINITY },
];

const ENABLE_TREND_SCORE_LIMITED_CARDS = true;
const TREND_SCORE_CARD_BATCH_SIZE = 100;
const ENABLE_RS_LIMITED_CARDS = true;
const RS_CARD_BATCH_SIZE = 100;
const ENABLE_CANSLIM_LIMITED_CARDS = true;
const CANSLIM_CARD_BATCH_SIZE = 100;

const FX_CURRENCY_OPTIONS = [
  { key: "KRW", label: "KRW", name: "Korean Won", seriesKey: "krw_usd", quoteConvention: "unitsPerUsd" },
  { key: "USD", label: "USD", name: "US Dollar", seriesKey: null, quoteConvention: "usd" },
  { key: "JPY", label: "JPY", name: "Japanese Yen", seriesKey: "jpy_usd", quoteConvention: "unitsPerUsd" },
  { key: "EUR", label: "EUR", name: "Euro", seriesKey: "eur_usd", quoteConvention: "usdPerUnit" },
  { key: "GBP", label: "GBP", name: "British Pound", seriesKey: "gbp_usd", quoteConvention: "usdPerUnit" },
  { key: "CHF", label: "CHF", name: "Swiss Franc", seriesKey: "chf_usd", quoteConvention: "unitsPerUsd" },
  { key: "CNY", label: "CNY", name: "Chinese Yuan", seriesKey: "cny_usd", quoteConvention: "unitsPerUsd" },
];

const state = {
  tab: "DailyBriefing",
  screeningView: "RS",
  companyTicker: "",
  asiaView: "Taiwan",
  marketView: "Index",
  marketIndexView: "Trend",
  techView: "AIData",
  aiMarketView: "Overview",
  cloudHiddenCompanies: {},
  flowsView: "Cds",
  researchView: "DataCenter",
  currency: "USD",
  sector: "All",
  query: "",
  sort: "marketCapDesc",
  m7PriceMode: "relative",
  m7PriceRange: "3y",
  studyMemoryCapaSection: "dram",
  studyRange: studyData.defaultRange ?? "max",
  studyCdsRange: studyCdsData.defaultRange ?? "1y",
  studyCrwvBondRange: studyCrwvBondData.defaultRange ?? "3m",
  studyCrwvBondCpi: true,
  studyCreditBondTicker: "CRWV",
  studyCreditBondMode: "ytm",
  studyCdsIndexSelection: ["sox"],
  studyCdsCompanySelection: Object.values(studyCdsData.items ?? {}).map((item) => item.ticker),
  studyEtfFlowRange: studyEtfFlowData.defaultRange ?? "ytd",
  studyDataCenterCompany: "All",
  studyDataCenterSort: "dateDesc",
  marketPriceRange: "3y",
  yieldDecompositionRange: "3y",
  yieldDecompositionMode: "stacked",
  yieldDecompositionHidden: [],
  dailyYieldRange: "3y",
  dailyYieldMode: "stacked",
  dailyYieldHidden: [],
  acmYieldHidden: ["expectedRate", "modelYield"],
  yieldDkwOpen: false,
  breadthRange: "max",
  breadthHidden: [],
  marketTrendRange: "3y",
  marketTrendIndex: "sp500",
  marketTrendChartType: "candle",
  marketTrendSmas: [20, 50, 200],
  marketTrendCustomStart: "",
  marketTrendCustomEnd: "",
  marketVixMetricsRange: "3y",
  marketVixMetricsCustomStart: "",
  marketVixMetricsCustomEnd: "",
  marketVixFamilyRange: "3y",
  marketVixFamilyCustomStart: "",
  marketVixFamilyCustomEnd: "",
  marketVixFixedIncomeWindows: {},
  marketMacroRanges: Object.fromEntries(
    Object.keys(marketMacroData?.panels ?? {}).map((key) => [key, key === "liquidity_net" ? "max" : "3y"]),
  ),
  marketMacroCustomRanges: {},
  marketMacroSelections: Object.fromEntries(
    Object.entries(marketMacroData?.panels ?? {}).map(([panelKey, panel]) => [
      panelKey,
      panelKey === "liquidity_net" && panel?.series?.fed_assets
        ? ["fed_assets"]
        : Object.keys(panel?.series ?? {}),
    ]),
  ),
  fxBaseCurrency: "KRW",
  fxQuoteCurrency: "USD",
  marketValuationRange: "3y",
  marketValuationCustomStart: "",
  marketValuationCustomEnd: "",
  marketValuationSelection: ["cape", "dailyCapeProxy", "sp500"],
  totalDashboardRange: "3y",
  totalDashboardSelection: [
    "market:nasdaq100",
    "macro:rates:us10y",
    "macro:rates:us30y",
    "macro:rates:us30y_minus_us10y",
  ],
  totalDashboardCustomStart: "",
  totalDashboardCustomEnd: "",
  totalCurveWindow: 21,
  briefingMapRange: "1d",
  briefingRotationSectorKey: "",
  briefingRotationDistributionBenchmark: "qqq",
  briefingRotationDistributionXAxis: "score",
  briefingRotationDistributionCorrWindow: "3m",
  briefingRotationChartMode: "rotation",
  briefingRsChartOpen: false,
  briefingRsChartTicker: "",
  briefingRsChartList: "buyWatch",
  briefingCorrelationMode: "sector",
  briefingCorrelationStock: "NVDA",
  briefingCorrelationSector: "memory",
  briefingCorrelationPeer: "index:nasdaq100",
  briefingCorrelationWindow: "3m",
  briefingCorrelationPage: 0,
  rsUniverse: "all",
  rsSmallCapLimit: 50,
  rsExcludeUnder1B: true,
  rsHistoryRange: "1y",
  rsSelectedTicker: "",
  rsMonitorSelectedTicker: "",
  rsFilter: "all",
  rsBriefingSector: "briefingAll",
  rsMarketCapRange: "all",
  rsCustomMarketCapMin: "",
  rsCustomMarketCapMax: "",
  rsScoreRange: "all",
  rsCustomScoreMin: "",
  rsCustomScoreMax: "",
  rsNewHighBriefingOnly: true,
  rsNewHighLargeCapOnly: true,
  rsPeriodLeadersBriefingOnly: true,
  rsPeriodLeadersLargeCapOnly: true,
  rsLeaderSort: "rs",
  rsTableSortKey: "rs",
  rsTableSortDirection: "desc",
  rsVisibleCardCount: RS_CARD_BATCH_SIZE,
  rsPriceChartType: "candle",
  rsVolumeVisible: true,
  rsChartSeries: {
    rs: true,
    sma10: false,
    sma20: true,
    sma50: true,
    sma100: false,
    sma200: true,
  },
  trendScoreUniverse: "all",
  trendScoreRange: "max",
  trendScoreSelectedTicker: "",
  trendScoreMarketCapRange: "all",
  trendScoreCustomMarketCapMin: "",
  trendScoreCustomMarketCapMax: "",
  trendScoreScoreRange: "all",
  trendScoreCustomScoreMin: "",
  trendScoreCustomScoreMax: "",
  trendScoreClimaxRange: "all",
  trendScoreCustomClimaxMin: "",
  trendScoreCustomClimaxMax: "",
  trendScoreBriefingSector: "briefingAll",
  trendScoreTableSortKey: "rank",
  trendScoreTableSortDirection: "asc",
  trendScoreVisibleCardCount: TREND_SCORE_CARD_BATCH_SIZE,
  canslimSelectedTicker: "",
  canslimUniverse: "all",
  canslimBriefingSector: "briefingAll",
  canslimSort: "canslimDesc",
  canslimVisibleCardCount: CANSLIM_CARD_BATCH_SIZE,
  macroIndicatorKey: "",
  macroSeriesKey: "",
  macroHistoryMode: "common",
  macroDashboardRange: "3y",
  macroDashboardCustomStart: "",
  macroDashboardCustomEnd: "",
  macroDashboardSelection: [
    "market:sp500",
    "policy:fed_funds",
    "rates:us2y",
    "rates:us10y",
  ],
  memorySpotRanges: {},
  memorySpotSeries: {},
  memoryContractGuideOpen: false,
  infraRanges: Object.fromEntries(
    Object.keys(infraGridData?.panels ?? {}).map((key) => [key, infraGridData.defaultRange ?? "3y"]),
  ),
  infraSelections: Object.fromEntries(
    Object.entries(infraGridData?.panels ?? {}).map(([panelKey, panel]) => [
      panelKey,
      Object.keys(panel?.series ?? {}),
    ]),
  ),
  ornnGpuKey: ornnGpuIndexData.defaultGpu ?? "h100_sxm",
  ornnGpuRange: "3y",
  nebiusSpotRange: "max",
  nebiusSpotSeries: {},
  openrouterLeaderboardView: openrouterRankingsData.defaultLeaderboard ?? "week",
  openrouterOpennessFilter: "all",
  openrouterScale: "linear",
  openrouterUsageCompany: "openai",
  openrouterUsageModel: "all",
  openrouterUsageRange: "1y",
};

const DASHBOARD_ROUTE_META = {
  DailyBriefing: { slug: "daily-briefing" },
  TradeData: { slug: "trade-data" },
  Screening: {
    slug: "screening",
    viewStateKey: "screeningView",
    defaultView: "RS",
    views: {
      VIX: "vix",
      Breadth: "breadth",
      RS: "rs",
      RSSmallCap: "rs-small-cap",
      TrendScore: "trend-score",
      Canslim: "canslim",
      Company: "company",
      AssetReturns: "asset-returns",
      MarketScorecard: "market-scorecard",
    },
  },
  Market: {
    slug: "market",
    viewStateKey: "marketView",
    defaultView: "Index",
    views: {
      Index: "index",
      Macro: "macro",
      Liquidity: "liquidity",
      Valuation: "valuation",
      FxCommodities: "fx-commodities",
    },
    nestedViews: {
      Index: {
        viewStateKey: "marketIndexView",
        defaultView: "Trend",
        views: {
          Trend: "trend",
          Total: "total-dashboard",
        },
      },
    },
  },
  Tech: {
    slug: "tech",
    viewStateKey: "techView",
    defaultView: "AIData",
    views: {
      AIData: "ai-data",
      Cloud: "cloud",
      BigTech: "capex-fcf",
      MemorySpot: "memory-data",
      GPUCloud: "gpu-rental-price",
    },
    nestedViews: {
      AIData: {
        viewStateKey: "aiMarketView", defaultView: "Overview",
        views: { Overview: "overview", Ramp: "ramp", OpenRouter: "openrouter", TokenPrice: "token-price-index", LLM: "llm" },
      },
    },
  },
  Flows: {
    slug: "flows",
    viewStateKey: "flowsView",
    defaultView: "Cds",
    views: {
      Cds: "cds",
      EtfStatus: "etf-status",
    },
  },
  Research: {
    slug: "research",
    viewStateKey: "researchView",
    defaultView: "DataCenter",
    views: {
      DataCenter: "data-center",
      Cybersecurity: "cybersecurity",
      MuseAI: "muse-ai",
      BriefingPrint: "briefing-pdf",
      MemoryCapa: "memory-capa",
      Comparisons: "nvda-vs-memory",
      M7: "m7",
      PowerInfra: "power-infra",
      Calendar: "calendar",
    },
  },
};

let isApplyingDashboardRoute = false;

function findDashboardRouteKey(values, slug) {
  const normalizedSlug = String(slug ?? "").toLowerCase();
  return Object.keys(values ?? {}).find((key) => values[key].toLowerCase() === normalizedSlug) ?? "";
}

function getDashboardRouteParts(hash = window.location.hash) {
  return String(hash ?? "")
    .replace(/^#\/?/, "")
    .split("/")
    .filter(Boolean)
    .map((part) => {
      try {
        return decodeURIComponent(part).toLowerCase();
      } catch {
        return part.toLowerCase();
      }
    });
}

function buildDashboardRouteHash() {
  const tabKey = DASHBOARD_ROUTE_META[state.tab] ? state.tab : "DailyBriefing";
  const route = DASHBOARD_ROUTE_META[tabKey];
  const parts = [route.slug];

  if (route.viewStateKey) {
    const viewKey = route.views[state[route.viewStateKey]] ? state[route.viewStateKey] : route.defaultView;
    parts.push(route.views[viewKey]);
    const nestedRoute = route.nestedViews?.[viewKey];
    if (nestedRoute) {
      const nestedViewKey = nestedRoute.views[state[nestedRoute.viewStateKey]]
        ? state[nestedRoute.viewStateKey]
        : nestedRoute.defaultView;
      parts.push(nestedRoute.views[nestedViewKey]);
    }
  }

  if (tabKey === "Screening" && state.screeningView === "Company" && isCompanyPilotTicker(state.companyTicker)) {
    parts.push(state.companyTicker.toLowerCase());
  }
  return `#/${parts.join("/")}`;
}

function applyDashboardRouteFromHash(hash = window.location.hash) {
  const parts = getDashboardRouteParts(hash);
  if (parts[0] === "ai-data") {
    parts[0] = "tech";
    parts[1] = parts[1] || "token-price-index";
  }
  if (parts[0] === "tech" && parts[1] === "power-infra") {
    parts[0] = "research";
  }
  if (parts[0] === "research" && parts[1] === "ramp") parts.splice(0, 2, "tech", "ai-data", "ramp");
  if (parts[0] === "tech" && ["llm", "openrouter", "token-price-index"].includes(parts[1])) parts.splice(1, 0, "ai-data");
  if (parts[0] === "research" && ["asset-returns", "market-scorecard"].includes(parts[1])) {
    parts[0] = "screening";
  }
  const requestedTab = Object.keys(DASHBOARD_ROUTE_META).find(
    (tabKey) => DASHBOARD_ROUTE_META[tabKey].slug === parts[0],
  );
  const tabKey = requestedTab || "DailyBriefing";
  const route = DASHBOARD_ROUTE_META[tabKey];

  state.tab = tabKey;
  state.currency = tabKey === "Taiwan" ? primaryTabMeta.Taiwan.defaultCurrency : "USD";

  if (route.viewStateKey) {
    const viewKey = findDashboardRouteKey(route.views, parts[1]) || route.defaultView;
    state[route.viewStateKey] = viewKey;
    const nestedRoute = route.nestedViews?.[viewKey];
    if (nestedRoute) {
      const nestedViewKey = findDashboardRouteKey(nestedRoute.views, parts[2]) || nestedRoute.defaultView;
      state[nestedRoute.viewStateKey] = nestedViewKey;
    }
  }

  state.companyTicker = tabKey === "Screening" && state.screeningView === "Company" && isCompanyPilotTicker(parts[2])
    ? parts[2].toUpperCase() : "";
  return buildDashboardRouteHash();
}

function syncDashboardRoute({ replace = false } = {}) {
  if (isApplyingDashboardRoute) {
    return;
  }
  const nextHash = buildDashboardRouteHash();
  if (window.location.hash === nextHash) {
    return;
  }
  const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
  window.history[replace ? "replaceState" : "pushState"]({ dashboardRoute: nextHash }, "", nextUrl);
}

function handleDashboardRouteChange() {
  if (window.location.hash === buildDashboardRouteHash()) {
    return;
  }
  isApplyingDashboardRoute = true;
  const canonicalHash = applyDashboardRouteFromHash();
  render();
  isApplyingDashboardRoute = false;
  if (window.location.hash !== canonicalHash) {
    syncDashboardRoute({ replace: true });
  }
}

const marketCanslimAnalysisCache = new Map();
let marketCanslimDirectionCache = null;
const marketRsRowByTicker = new Map((marketRsData.rows ?? []).map((row) => [row.ticker, row]));

const usScreeningData = { rs: marketRsData, trend: marketTrendScoreData };
const asiaScreeningData = {};
const asiaScreeningLoads = {};
const asiaScreeningErrors = {};
const screeningContextStates = {};
let screeningContext = "us";
const screeningStateKeys = Object.keys(state).filter((key) => key.startsWith("rs") || key.startsWith("trendScore") || key === "query");
const defaultScreeningState = structuredClone(Object.fromEntries(screeningStateKeys.map((key) => [key, state[key]])));

function getAsiaScreeningRegion() {
  if (state.tab !== "Taiwan") return "";
  if (state.asiaView.startsWith("HongKong")) return "hk";
  if (state.asiaView.startsWith("China")) return "cn";
  return "";
}

function setScreeningContext(region = "us") {
  if (screeningContext === region) return;
  screeningContextStates[screeningContext] = structuredClone(Object.fromEntries(screeningStateKeys.map((key) => [key, state[key]])));
  const next = screeningContextStates[region] ?? {
    ...structuredClone(defaultScreeningState), rsBriefingSector: "all", trendScoreBriefingSector: "all",
    rsNewHighBriefingOnly: false, rsPeriodLeadersBriefingOnly: false,
    rsNewHighLargeCapOnly: false, rsPeriodLeadersLargeCapOnly: false,
  };
  Object.assign(state, next);
  const data = region === "us" || region === "us-small" ? usScreeningData : asiaScreeningData[region];
  marketRsData = data.rs;
  marketTrendScoreData = data.trend;
  marketRsRowByTicker.clear();
  marketRsData.rows.forEach((row) => marketRsRowByTicker.set(row.ticker, row));
  screeningContext = region;
  if (searchInput) searchInput.value = state.query;
}

function ensureAsiaScreeningLoaded(region) {
  if (asiaScreeningData[region]) return true;
  if (!asiaScreeningLoads[region] && !asiaScreeningErrors[region]) {
    asiaScreeningLoads[region] = fetch(`./data/asia-${region}-screening.json`, { cache: "no-cache" })
      .then((response) => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json(); })
      .then((data) => {
        if (!data.rs?.rows?.length || !data.trend?.rows?.all?.length) throw new Error("Empty screening data");
        asiaScreeningData[region] = data;
      })
      .catch((error) => { asiaScreeningErrors[region] = error.message; })
      .finally(() => { delete asiaScreeningLoads[region]; if (getAsiaScreeningRegion() === region) render(); });
  }
  return false;
}

function renderAsiaScreening(region) {
  const data = asiaScreeningData[region];
  if (!data) {
    companyGrid.classList.add("hidden");
    usOverviewRoot.classList.remove("hidden");
    usOverviewRoot.innerHTML = `<p>${asiaScreeningErrors[region] ? "데이터를 불러오지 못했습니다." : "종목 데이터를 불러오는 중..."}</p>${asiaScreeningErrors[region] ? '<button type="button" data-asia-retry>다시 시도</button>' : ""}`;
    usOverviewRoot.querySelector("[data-asia-retry]")?.addEventListener("click", () => { delete asiaScreeningErrors[region]; render(); });
    return;
  }
  if (state.asiaView.endsWith("Trend")) renderMarketTrendScoreOverview();
  else renderMarketRsOverview();
  const labels = document.createTreeWalker(usOverviewRoot, NodeFilter.SHOW_TEXT);
  while (labels.nextNode()) {
    labels.currentNode.textContent = labels.currentNode.textContent.replaceAll("Daily Briefing 종목", "관심종목").replaceAll("Daily Briefing", "관심종목").replaceAll("Briefing Sector", "분류").replaceAll("Briefing", "분류");
  }
  const meta = data.meta;
  summaryText.textContent = `${meta.label} · ${meta.covered}/${meta.requested} 종목 · 주가 ${meta.currency} / 시총 USD · 상대추세 기준 ${meta.benchmarkLabel}`;
  const note = document.createElement("details");
  note.className = "asia-screening-sources";
  const provisional = data.rs.rows.filter((row) => row.provisional).length;
  const missing = Object.keys(meta.missing ?? {});
  note.innerHTML = `<summary>구성종목 출처 · 데이터 기준</summary><p>${escapeHtml(meta.benchmarkNote)}. RS는 각 시장의 현재 개별주 유니버스에서 계산하며 ETF는 순위 산출에서 제외합니다. 1년 미만 이력 ${provisional}개는 가용 기간 RS이며, 200거래일 미만 추세스코어는 미산출입니다. 과거 RS도 현재 구성종목 기준입니다.</p><p>${meta.sources.map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)} (${source.count})</a>`).join(" · ")}</p>${missing.length ? `<p>수집 누락: ${escapeHtml(missing.join(", "))}</p>` : ""}`;
  usOverviewRoot.prepend(note);
}

const charts = [];
let marketRsDetailChart = null;
let marketRsVolumeChart = null;
const BRIEFING_RS_CHART_KEYS = ["rsUniverse", "rsSelectedTicker", "rsHistoryRange", "rsPriceChartType", "rsVolumeVisible", "rsChartSeries"];
const BRIEFING_RS_LISTS = { buyWatch: "Buy Watch", earlyRotation: "Early Rotation", trimWatch: "Trim Watch" };
let briefingRsSavedState = null;
let briefingRsChartPreferences = null;
let marketTrendDetailChart = null;

const searchInput = document.querySelector("#search-input");
let rsSearchFocusSnapshot = null;
const sortSelect = document.querySelector("#sort-select");
const sortBox = document.querySelector(".sortbox");
const countrySwitch = document.querySelector("#country-switch");
const subtabSwitch = document.querySelector("#subtab-switch");
const nestedSubtabSwitch = document.querySelector("#nested-subtab-switch");
const nestedSubtabRow = document.querySelector("#nested-subtab-row");
const currencySwitch = document.querySelector("#currency-switch");
const sectorChips = document.querySelector("#sector-chips");
const companyGrid = document.querySelector("#company-grid");
const summaryText = document.querySelector("#summary-text");
const cardTemplate = document.querySelector("#company-card-template");
const usOverviewRoot = document.querySelector("#us-overview");
const toolbarRow = document.querySelector(".toolbar .toolbar-row-filters");
const brandMeta = document.querySelector(".brand-meta");
const headerCalendarLink = document.querySelector("#header-calendar-link");
const headerRefreshButton = document.createElement("button");
headerRefreshButton.type = "button";
headerRefreshButton.className = "header-refresh-button";
headerRefreshButton.title = "최신 데이터 확인";
headerRefreshButton.setAttribute("aria-label", "최신 데이터 확인");
const headerRefreshIcon = document.createElement("span");
headerRefreshIcon.setAttribute("aria-hidden", "true");
headerRefreshIcon.textContent = "\u21bb";
headerRefreshButton.append(headerRefreshIcon);
const headerRefreshStatus = document.createElement("span");
headerRefreshStatus.className = "header-refresh-status";
headerRefreshStatus.setAttribute("role", "status");
const headerRefreshControls = document.createElement("div");
headerRefreshControls.className = "header-refresh-controls";
headerRefreshControls.append(headerRefreshStatus, headerRefreshButton);
headerCalendarLink?.after(headerRefreshControls);
let searchRenderTimer = null;
let headerRefreshChecking = false;
let headerRefreshLastCheckedAt = 0;
let headerRefreshState = "checking";

function resetTrendScoreCardLimit() {
  state.trendScoreVisibleCardCount = TREND_SCORE_CARD_BATCH_SIZE;
}

function resetRsCardLimit() {
  state.rsVisibleCardCount = RS_CARD_BATCH_SIZE;
}

function resetCanslimCardLimit() {
  state.canslimVisibleCardCount = CANSLIM_CARD_BATCH_SIZE;
}

function formatKstDateTime(dateText) {
  if (!dateText) {
    return "";
  }

  const date = new Date(dateText);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

async function refreshBrandMeta() {
  if (!brandMeta) {
    return;
  }

  const fallbackDate = [marketPriceData.updatedAt, m7PriceData.updatedAt].filter(Boolean).sort().slice(-1)[0];
  if (fallbackDate) {
    brandMeta.textContent = `Updated ${fallbackDate} KST`;
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/commits/main`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) {
      return;
    }
    const payload = await response.json();
    const committedAt = payload?.commit?.committer?.date;
    const formatted = formatKstDateTime(committedAt);
    if (formatted) {
      brandMeta.textContent = `Updated ${formatted} KST`;
    }
  } catch (error) {
    console.warn("Failed to refresh brand meta", error);
  }
}

function dashboardAssetSignature(doc) {
  return Array.from(
    doc.querySelectorAll('script[src^="./"], link[rel="stylesheet"][href^="./"]'),
    (element) => element.getAttribute("src") || element.getAttribute("href"),
  ).join("\n");
}

function setHeaderRefreshState(nextState) {
  headerRefreshState = nextState;
  const labels = {
    checking: ["확인 중", "업데이트 확인 중"],
    current: ["최신", "새 버전 확인"],
    available: ["업데이트 있음", "새 버전으로 새로고침"],
    error: ["확인 실패", "다시 확인"],
  };
  const [status, action] = labels[nextState];
  headerRefreshStatus.className = `header-refresh-status is-${nextState}`;
  headerRefreshStatus.textContent = status;
  headerRefreshButton.classList.toggle("has-update", nextState === "available");
  headerRefreshButton.title = action;
  headerRefreshButton.setAttribute("aria-label", action);
}

async function checkForDashboardUpdate({ manual = false } = {}) {
  if (headerRefreshChecking || (!manual && document.visibilityState === "hidden")) return;
  headerRefreshChecking = true;
  headerRefreshLastCheckedAt = Date.now();
  headerRefreshButton.disabled = true;
  headerRefreshButton.classList.add("is-checking");
  setHeaderRefreshState("checking");

  try {
    const url = new URL("./index.html", window.location.href);
    url.searchParams.set("refresh_check", Date.now().toString());
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`Update check failed (${response.status})`);
    const latestPage = new DOMParser().parseFromString(await response.text(), "text/html");
    const latestSignature = dashboardAssetSignature(latestPage);
    if (!latestSignature) throw new Error("Update manifest is unavailable");
    if (latestSignature !== dashboardAssetSignature(document)) {
      setHeaderRefreshState("available");
      if (manual) window.location.reload();
      return;
    }

    setHeaderRefreshState("current");
  } catch (error) {
    console.warn("Failed to check dashboard update", error);
    setHeaderRefreshState("error");
    if (manual) window.location.reload();
  } finally {
    headerRefreshLastCheckedAt = Date.now();
    headerRefreshChecking = false;
    headerRefreshButton.disabled = false;
    headerRefreshButton.classList.remove("is-checking");
  }
}

headerRefreshButton.addEventListener("click", () => {
  if (headerRefreshState === "available") {
    window.location.reload();
    return;
  }
  checkForDashboardUpdate({ manual: true });
});

checkForDashboardUpdate();
window.setInterval(() => checkForDashboardUpdate(), 5 * 60 * 1000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && Date.now() - headerRefreshLastCheckedAt > 60 * 1000) {
    checkForDashboardUpdate();
  }
});

function formatCompactDollarMillions(value) {
  if (!Number.isFinite(value)) {
    return "-";
  }
  if (Math.abs(value) >= 1000) {
    return `$${(value / 1000).toFixed(1)}B`;
  }
  return `$${value.toFixed(0)}M`;
}

function formatShortIsoDate(dateText) {
  if (!dateText) {
    return "-";
  }
  const [year, month] = dateText.split("-");
  return `${year.slice(2)}/${month}`;
}

function normalizeMarketTickerSearch(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\.(us|uw|uq|un|n|o)$/i, "")
    .replace(/\s+(us|equity)$/i, "");
}

function marketTickerSearchTerms(ticker, name = "") {
  const normalizedTicker = normalizeMarketTickerSearch(ticker);
  const terms = [
    normalizedTicker,
    `${normalizedTicker} us`,
    String(ticker ?? "").trim().toLowerCase(),
    String(name ?? "").trim().toLowerCase(),
  ];
  return [...new Set(terms.filter(Boolean))];
}

function formatFullIsoDate(dateText) {
  if (!dateText) {
    return "-";
  }
  const [year, month, day] = dateText.split("-");
  if (!year || !month || !day) {
    return dateText;
  }
  return `${year}-${month}-${day}`;
}

function formatMonthLabel(monthText) {
  if (!monthText) {
    return "-";
  }
  const [year, month] = monthText.split("-");
  if (!year || !month) {
    return monthText;
  }
  return `${year.slice(2)}/${month}`;
}

function toDateKey(dateText) {
  if (!dateText) {
    return "";
  }
  return dateText.length === 7 ? `${dateText}-01` : dateText;
}

function toDateInputValue(dateText) {
  return toDateKey(dateText);
}

function formatRangeAxisDate(dateText, rangeKey) {
  if (!dateText) {
    return "-";
  }
  const [year, month, day] = dateText.split("-");
  if (rangeKey === "1m") {
    return `${month}/${day}`;
  }
  return `${year.slice(2)}/${month}`;
}

function buildMonthlyTickIndexes(labels, maxCount = 10) {
  if (!Array.isArray(labels) || !labels.length) {
    return [];
  }
  const stride = Math.max(1, Math.ceil(labels.length / maxCount));
  const ticks = [];
  for (let index = 0; index < labels.length; index += stride) {
    ticks.push(index);
  }
  const unique = [...new Set(ticks)].sort((a, b) => a - b);
  const deduped = [];
  let lastLabel = "";
  unique.forEach((index) => {
    const label = formatMonthLabel(labels[index]);
    if (label && label !== lastLabel) {
      deduped.push(index);
      lastLabel = label;
    }
  });
  return deduped;
}

function diffUtcDays(startText, endText) {
  const start = new Date(`${startText}T00:00:00Z`);
  const end = new Date(`${endText}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0;
  }
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / 86400000));
}

function diffUtcMonths(startText, endText) {
  const start = new Date(`${startText}T00:00:00Z`);
  const end = new Date(`${endText}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0;
  }
  return Math.max(
    0,
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + (end.getUTCMonth() - start.getUTCMonth()),
  );
}

function getRegularTickStep(labels, rangeKey) {
  if (!labels?.length) {
    return { mode: "none", step: 1 };
  }
  if (rangeKey === "1m") {
    return { mode: "days", step: 7 };
  }
  if (rangeKey === "3m" || rangeKey === "6m") {
    return { mode: "months", step: 1 };
  }
  if (rangeKey === "1y") {
    return { mode: "months", step: 2 };
  }
  if (rangeKey === "ytd") {
    return { mode: "months", step: 1 };
  }
  if (rangeKey === "3y") {
    return { mode: "months", step: 3 };
  }
  if (rangeKey === "5y") {
    return { mode: "months", step: 6 };
  }

  const startLabel = labels[0];
  const endLabel = labels[labels.length - 1];
  const spanDays = diffUtcDays(startLabel, endLabel);
  const spanMonths = diffUtcMonths(startLabel, endLabel);
  if (spanDays <= 45) {
    return { mode: "days", step: 7 };
  }
  if (spanMonths <= 6) {
    return { mode: "months", step: 1 };
  }
  if (spanMonths <= 18) {
    return { mode: "months", step: 2 };
  }
  if (spanMonths <= 48) {
    return { mode: "months", step: 3 };
  }
  if (spanMonths <= 96) {
    return { mode: "months", step: 6 };
  }
  return { mode: "months", step: 12 };
}

function buildRegularDateTickIndexes(labels, rangeKey) {
  if (!labels?.length) {
    return [];
  }

  const config = getRegularTickStep(labels, rangeKey);
  const ticks = [];
  let lastIndex = -1;
  let lastDayTick = null;
  let lastMonthBucket = null;
  const firstDate = new Date(`${labels[0]}T00:00:00Z`);
  const firstMonthBase = firstDate.getUTCFullYear() * 12 + firstDate.getUTCMonth();

  labels.forEach((label, index) => {
    const date = new Date(`${label}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) {
      return;
    }

    if (config.mode === "days") {
      if (!lastDayTick || date.getTime() - lastDayTick >= config.step * 86400000) {
        ticks.push(index);
        lastIndex = index;
        lastDayTick = date.getTime();
      }
      return;
    }

    const monthBucket = date.getUTCFullYear() * 12 + date.getUTCMonth();
    const relativeBucket = monthBucket - firstMonthBase;
    if (relativeBucket % config.step !== 0) {
      return;
    }
    if (monthBucket !== lastMonthBucket) {
      ticks.push(index);
      lastIndex = index;
      lastMonthBucket = monthBucket;
    }
  });

  const uniqueTicks = [...new Set(ticks)];
  const dedupedTicks = [];
  let lastLabel = "";
  uniqueTicks.forEach((index) => {
    const label = formatRangeAxisDate(labels[index], rangeKey);
    if (label && label !== lastLabel) {
      dedupedTicks.push(index);
      lastLabel = label;
    }
  });

  return dedupedTicks;
}

function capDateTickIndexes(labels, indexes, rangeKey, maxCount) {
  if (!Array.isArray(indexes) || indexes.length <= maxCount) {
    return indexes;
  }
  if (!Number.isFinite(maxCount) || maxCount < 2) {
    return indexes;
  }

  const stride = Math.max(1, Math.ceil(indexes.length / maxCount));
  const sampled = indexes.filter((_, index) => index % stride === 0);
  const unique = [...new Set(sampled)].sort((a, b) => a - b);
  const deduped = [];
  let lastLabel = "";
  unique.forEach((index) => {
    const label = formatRangeAxisDate(labels[index], rangeKey);
    if (label && label !== lastLabel) {
      deduped.push(index);
      lastLabel = label;
    }
  });
  return deduped;
}

function getMacroTickIndexes(labels, rangeKey, chartWidth = 0) {
  const baseIndexes = buildRegularDateTickIndexes(labels, rangeKey);
  const width = Number(chartWidth) || 0;
  let maxCount = 7;

  if (width && width < 560) {
    maxCount = 4;
  } else if (width && width < 760) {
    maxCount = 5;
  } else if (width && width < 980) {
    maxCount = 6;
  }

  if (rangeKey === "1m") {
    maxCount = Math.min(maxCount, 5);
  } else if (rangeKey === "3m" || rangeKey === "6m") {
    maxCount = Math.min(maxCount, 6);
  }

  return capDateTickIndexes(labels, baseIndexes, rangeKey, maxCount);
}

function shiftDateByRange(dateText, rangeKey, minStartDate = "2017-01-01", availableDates = []) {
  if (!dateText || rangeKey === "max") {
    return minStartDate;
  }
  const date = new Date(`${dateText}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return minStartDate;
  }
  if (rangeKey === "ytd") {
    const yearStart = `${date.getUTCFullYear()}-01-01`;
    const priorYearClose = [...(availableDates ?? [])]
      .map((value) => toDateKey(value))
      .filter((value) => value && value >= minStartDate && value < yearStart)
      .sort()
      .at(-1);
    return priorYearClose ?? `${date.getUTCFullYear() - 1}-12-31`;
  }

  const rangeMap = {
    "1m": { unit: "month", value: 1 },
    "3m": { unit: "month", value: 3 },
    "6m": { unit: "month", value: 6 },
    "1y": { unit: "year", value: 1 },
    "3y": { unit: "year", value: 3 },
    "5y": { unit: "year", value: 5 },
    "10y": { unit: "year", value: 10 },
  };
  const config = rangeMap[rangeKey];
  if (!config) {
    return minStartDate;
  }

  if (config.unit === "month") {
    date.setUTCMonth(date.getUTCMonth() - config.value);
  } else {
    date.setUTCFullYear(date.getUTCFullYear() - config.value);
  }
  return date.toISOString().slice(0, 10);
}

function buildRelativePriceChartPayload(priceData, rangeKey) {
  const items = Object.entries(priceData?.items ?? {});
  const allDates = [...new Set(items.flatMap(([, item]) => item.dates ?? []))].sort();
  if (!allDates.length) {
    return { labels: [], datasets: [] };
  }

  const latestDate = allDates[allDates.length - 1];
  const startDate = shiftDateByRange(latestDate, rangeKey, priceData?.startDate ?? "2017-01-01", allDates);
  const selectedLabels = allDates.filter((label) => label >= startDate);

  const datasets = items.map(([key, item]) => {
    const dateIndex = new Map();
    (item.dates ?? []).forEach((date, index) => {
      dateIndex.set(date, index);
    });
    const baseDate = selectedLabels.find((label) => dateIndex.has(label));
    const baseIndex = baseDate ? dateIndex.get(baseDate) : null;
    const baseValue = baseIndex !== null && baseIndex !== undefined ? item.values?.[baseIndex] : null;

    const values = selectedLabels.map((label) => {
      if (!Number.isFinite(baseValue)) {
        return null;
      }
      const pointIndex = dateIndex.get(label);
      if (pointIndex === undefined) {
        return null;
      }
      const pointValue = item.values?.[pointIndex];
      if (!Number.isFinite(pointValue)) {
        return null;
      }
      return Number(((pointValue / baseValue) * 100).toFixed(2));
    });

    return {
      key,
      label: item.label,
      data: values,
      borderColor: item.color,
      backgroundColor: item.color,
      borderWidth: item.isIndex ? 3 : 2.2,
      tension: 0.18,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: true,
    };
  });

  return { labels: selectedLabels, datasets };
}

function createRelativePriceChart(canvas, priceData, rangeKey) {
  if (typeof Chart === "undefined") {
    return;
  }

  const payload = buildRelativePriceChartPayload(priceData, rangeKey);
  const allValues = payload.datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 80;
  const maxValue = allValues.length ? Math.max(...allValues) : 180;
  const yMin = Math.floor((minValue - 5) / 10) * 10;
  const yMax = Math.ceil((maxValue + 5) / 10) * 10;

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: payload.datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${context.parsed.y.toFixed(1)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0).map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => formatRangeAxisDate(payload.labels[value], rangeKey),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${value}`,
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: rangeKey === "ytd" ? "Prior-year close = 100" : "Start = 100",
            color: "#8d8d86",
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createM7RelativeChart(canvas, rangeKey) {
  createRelativePriceChart(canvas, m7PriceData, rangeKey);
}

function formatM7MarketCap(value, digits = 1) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return "-";
  }
  if (Math.abs(numeric) >= 1000) {
    return `$${(numeric / 1000).toFixed(digits)}T`;
  }
  return `$${numeric.toFixed(0)}B`;
}

function buildM7MarketCapChartPayload(rangeKey) {
  const items = Object.entries(m7PriceData?.items ?? {});
  const allDates = [...new Set(items.flatMap(([, item]) => item.dates ?? []))].sort();
  if (!allDates.length) {
    return { labels: [], datasets: [] };
  }

  const latestDate = allDates[allDates.length - 1];
  const startDate = shiftDateByRange(latestDate, rangeKey, m7PriceData?.startDate ?? "2017-01-01", allDates);
  const labels = allDates.filter((label) => label >= startDate);
  const datasets = items.map(([key, item]) => {
    const dateIndex = new Map((item.dates ?? []).map((date, index) => [date, index]));
    return {
      key,
      label: item.label,
      data: labels.map((label) => {
        const pointIndex = dateIndex.get(label);
        const value = pointIndex === undefined ? null : item.marketCaps?.[pointIndex];
        return Number.isFinite(value) ? value : null;
      }),
      borderColor: item.color,
      backgroundColor: item.color,
      borderWidth: 2.2,
      tension: 0.18,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: true,
    };
  });
  return { labels, datasets };
}

function createM7MarketCapChart(canvas, rangeKey) {
  if (typeof Chart === "undefined") {
    return;
  }
  const payload = buildM7MarketCapChartPayload(rangeKey);
  const chart = new Chart(canvas, {
    type: "line",
    data: payload,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${formatM7MarketCap(context.parsed.y, 2)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0).map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => formatRangeAxisDate(payload.labels[value], rangeKey),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatM7MarketCap(value),
            maxTicksLimit: 7,
          },
          title: { display: true, text: "Market Cap (USD)", color: "#8d8d86" },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });
  charts.push(chart);
}

function createMarketRelativeChart(canvas, rangeKey) {
  createRelativePriceChart(canvas, marketPriceData, rangeKey);
}

function formatStudyTrillion(value, digits = 2) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric < 0 ? "-" : "";
  return `${sign}$${Math.abs(numeric).toFixed(digits)}T`;
}

function formatStudyRatio(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  return `${Number(value).toFixed(2)}x`;
}

function getStudyMemoryDashboard() {
  return studyData?.dashboards?.memoryVsNvda ?? null;
}

function buildStudyMemoryPayload(rangeKey) {
  const panel = getStudyMemoryDashboard();
  const dates = panel?.dates ?? [];
  if (!panel || !dates.length) {
    return { labels: [], datasets: [] };
  }

  const latestDate = dates[dates.length - 1];
  const startDate = shiftDateByRange(latestDate, rangeKey, studyData?.startDate ?? "2025-01-01", dates);
  const startIndex = Math.max(
    0,
    dates.findIndex((label) => label >= startDate),
  );
  const labels = dates.slice(startIndex >= 0 ? startIndex : 0);
  const series = panel.series ?? {};
  const seriesConfig = [
    { key: "memoryBasket", width: 3.2, order: 1 },
    { key: "nvda", width: 3.2, order: 2 },
    { key: "coreMemoryBasket", width: 1.8, dash: [8, 5], order: 3 },
    { key: "samsung", width: 1.5, dash: [6, 5], order: 4 },
    { key: "skHynix", width: 1.5, dash: [6, 5], order: 5 },
    { key: "micron", width: 1.5, dash: [6, 5], order: 6 },
    { key: "cxmt", width: 1.9, dash: [3, 4], order: 7 },
  ];

  const datasets = seriesConfig
    .map((config) => {
      const item = series[config.key];
      if (!item?.values?.length) {
        return null;
      }
      return {
        label: item.label,
        data: item.values.slice(startIndex >= 0 ? startIndex : 0),
        borderColor: item.color,
        backgroundColor: item.color,
        borderWidth: config.width,
        borderDash: config.dash ?? [],
        tension: 0.22,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHitRadius: 10,
        spanGaps: true,
        order: config.order,
      };
    })
    .filter(Boolean);

  return { labels, datasets };
}

function createStudyMemoryVsNvdaChart(canvas, rangeKey) {
  if (typeof Chart === "undefined" || !canvas) {
    return;
  }

  const payload = buildStudyMemoryPayload(rangeKey);
  const values = payload.datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(Number(value))));
  const minValue = values.length ? Math.min(...values) : 0;
  const maxValue = values.length ? Math.max(...values) : 5;
  const yMin = Math.max(0, Math.floor((minValue - 0.1) * 10) / 10);
  const yMax = Math.ceil((maxValue + 0.15) * 10) / 10;
  const tickIndexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0);
  const tickSet = new Set(tickIndexes);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: payload.datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${formatStudyTrillion(context.parsed.y, 3)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = tickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => (tickSet.has(value) ? formatRangeAxisDate(payload.labels[value], rangeKey) : ""),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatStudyTrillion(value, 1),
            maxTicksLimit: 7,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function buildMemoryCapaYearHeaders(quarters) {
  const groups = [];
  (quarters ?? []).forEach((quarter) => {
    const previous = groups[groups.length - 1];
    if (previous?.year === quarter.year) {
      previous.count += 1;
    } else {
      groups.push({ year: quarter.year, count: 1 });
    }
  });
  return groups
    .map((group) => `<th class="memory-capa-year-head" colspan="${group.count}">${escapeHtml(group.year)}</th>`)
    .join("");
}

function renderMemoryCapaSourceLinks(sources) {
  return (sources ?? [])
    .map(
      (source) => `
        <a class="study-source-link" href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">
          ${escapeHtml(source.label)}
        </a>`,
    )
    .join("");
}

function parseMemoryCapaModelValue(value) {
  const normalized = String(value ?? "").replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  return normalized ? Number(normalized[0]) : null;
}

function renderMemoryCapaModelValue(values, index, showYoy = true, yoyLabels = null) {
  const value = values?.[index] ?? "-";
  const current = parseMemoryCapaModelValue(value);
  const previous = index > 0 ? parseMemoryCapaModelValue(values?.[index - 1]) : null;
  let yoyLabel = index === 0 ? "기준" : "N/A";
  let yoyTone = "base";
  if (Number.isFinite(current) && Number.isFinite(previous) && previous !== 0) {
    const yoy = ((current / previous) - 1) * 100;
    yoyLabel = `YoY ${yoy >= 0 ? "+" : ""}${yoy.toFixed(1)}%`;
    yoyTone = yoy > 0.05 ? "positive" : yoy < -0.05 ? "negative" : "flat";
  }
  if (Array.isArray(yoyLabels) && yoyLabels[index]) {
    yoyLabel = String(yoyLabels[index]);
    yoyTone = yoyLabel.includes("+") ? "positive" : yoyLabel.includes("-") ? "negative" : "base";
  }
  return `
    <td>
      <strong class="memory-capa-model-value">${escapeHtml(value)}</strong>
      ${showYoy ? `<small class="memory-capa-model-yoy memory-capa-model-yoy-${yoyTone}">${escapeHtml(yoyLabel)}</small>` : ""}
    </td>`;
}

function renderMemoryCapaAnnualModel(section) {
  const model = section?.annualModel;
  if (!model?.rows?.length || !model?.years?.length) {
    return "";
  }

  const yearHeadMarkup = model.years.map((year) => `<th>${escapeHtml(year)}</th>`).join("");
  const rowMarkup = model.rows
    .map(
      (row) => `
        <tr class="${row.total ? "memory-capa-model-total" : ""}">
          <th>${escapeHtml(row.label || "-")}</th>
          ${(row.values ?? [])
            .map((_, index) => renderMemoryCapaModelValue(row.values, index, model.showYoy !== false, row.yoy))
            .join("")}
        </tr>`,
    )
    .join("");
  const sourceMarkup = renderMemoryCapaSourceLinks(model.sources);

  return `
    <div class="memory-capa-model">
      <div class="memory-capa-model-head">
        <div>
          <strong>${escapeHtml(model.title || "Annual model")}</strong>
          <span>${escapeHtml(model.unit || "")}</span>
        </div>
        <span class="memory-capa-model-badge">${escapeHtml(model.badge || "Scenario")}</span>
      </div>
      <div class="memory-capa-model-table-wrap">
        <table class="memory-capa-model-table">
          <thead>
            <tr><th>회사</th>${yearHeadMarkup}</tr>
          </thead>
          <tbody>${rowMarkup}</tbody>
        </table>
      </div>
      <div class="memory-capa-model-note">
        <span>${escapeHtml(model.note || "")}</span>
        <div class="study-source-list memory-capa-source-list">${sourceMarkup}</div>
      </div>
    </div>`;
}

function renderMemoryCapaCriteria(section) {
  const criteria = section?.criteria;
  if (!criteria?.length) {
    return "";
  }

  return `
    <div class="memory-capa-criteria" aria-label="표시 기준">
      ${criteria
        .map(
          (item) => `
            <div class="memory-capa-criterion">
              <span>${escapeHtml(item.label || "기준")}</span>
              <strong>${escapeHtml(item.value || "-")}</strong>
              <small>${escapeHtml(item.note || "")}</small>
            </div>`,
        )
        .join("")}
    </div>`;
}

function renderMemoryCapaHbmAllocation(section) {
  const model = section?.hbmAllocation;
  if (!model?.rows?.length || !model?.years?.length) {
    return "";
  }

  const yearHeadMarkup = model.years.map((year) => `<th>${escapeHtml(year)}</th>`).join("");
  const rowMarkup = model.rows
    .map(
      (row) => `
        <tr>
          <th>${escapeHtml(row.label || "-")}</th>
          ${(row.values ?? [])
            .map(
              (value) => `
                <td>
                  <strong class="memory-capa-hbm-share">${escapeHtml(value?.share === "N/D" ? "N/D" : value?.share || "-")}</strong>
                  <small class="memory-capa-hbm-wpm">${escapeHtml(value?.wpm === "N/D" ? "환산 N/D" : `환산 ${value?.wpm || "-"}`)}</small>
                </td>`,
            )
            .join("")}
        </tr>`,
    )
    .join("");
  const sourceMarkup = renderMemoryCapaSourceLinks(model.sources);

  return `
    <div class="memory-capa-model memory-capa-hbm-model">
      <div class="memory-capa-model-head">
        <div>
          <strong>${escapeHtml(model.title || "HBM wafer allocation")}</strong>
          <span>${escapeHtml(model.unit || "")}</span>
        </div>
        <span class="memory-capa-model-badge memory-capa-hbm-badge">${escapeHtml(model.badge || "Estimate")}</span>
      </div>
      <div class="memory-capa-model-table-wrap">
        <table class="memory-capa-model-table memory-capa-hbm-table">
          <thead>
            <tr><th>회사</th>${yearHeadMarkup}</tr>
          </thead>
          <tbody>${rowMarkup}</tbody>
        </table>
      </div>
      <div class="memory-capa-model-note">
        <span>${escapeHtml(model.note || "")}</span>
        <div class="study-source-list memory-capa-source-list">${sourceMarkup}</div>
      </div>
    </div>`;
}

function renderMemoryCapaCompanyRows(sectionKey, section, quarters) {
  return (section?.companyRows ?? [])
    .map((row, rowIndex) => {
      const cellMarkup = (quarters ?? [])
        .map((quarter) => {
          const cell = row.cells?.[quarter.key];
          if (!cell) {
            return `<td class="memory-capa-quarter-cell memory-capa-empty"></td>`;
          }
          const tooltip = [quarter.year, quarter.label, row.company, cell.value, cell.delta, cell.detail].filter(Boolean).join(" · ");
          return `
            <td class="memory-capa-quarter-cell memory-capa-clickable memory-capa-${escapeHtml(cell.status || "planned")}" title="${escapeHtml(tooltip)}">
              <button
                type="button"
                class="memory-capa-cell-button"
                data-memory-capa-section="${escapeHtml(sectionKey)}"
                data-memory-capa-row="${rowIndex}"
                data-memory-capa-quarter="${escapeHtml(quarter.key)}"
                aria-label="${escapeHtml(`${row.company} ${quarter.year} ${quarter.label} ${cell.value || ""} 근거 보기`)}"
              >
                <strong>${escapeHtml(cell.value || "")}</strong>
                <small>${escapeHtml(cell.delta || "")}</small>
                <span class="memory-capa-cell-indicator" aria-hidden="true">ⓘ</span>
              </button>
            </td>`;
        })
        .join("");
      const sourceMarkup = renderMemoryCapaSourceLinks(row.sources);
      return `
        <tr>
          <td class="memory-capa-company-cell">
            <span class="study-company-badge">${escapeHtml(row.company || "-")}</span>
          </td>
          <td class="memory-capa-scope-cell">
            <div class="memory-capa-scope-head">
              <strong>${escapeHtml(row.scope || "-")}</strong>
              ${row.confidence ? `<span class="memory-capa-confidence memory-capa-confidence-${escapeHtml(row.confidenceTone || "reported")}">${escapeHtml(row.confidence)}</span>` : ""}
            </div>
            <small>${escapeHtml(row.summary || "")}</small>
            <div class="study-source-list memory-capa-source-list">${sourceMarkup || "-"}</div>
          </td>
          ${cellMarkup}
        </tr>`;
    })
    .join("");
}

function renderMemoryCapaRows(section, quarters) {
  return (section?.rows ?? [])
    .map((row) => {
      const cellMarkup = (quarters ?? [])
        .map((quarter) => {
          const cell = row.cells?.[quarter.key];
          if (!cell) {
            return `<td class="memory-capa-quarter-cell memory-capa-empty"></td>`;
          }
          return `
            <td class="memory-capa-quarter-cell memory-capa-${escapeHtml(cell.status || "planned")}">
              <strong>${escapeHtml(cell.label || "")}</strong>
              <small>${escapeHtml(cell.note || "")}</small>
            </td>`;
        })
        .join("");
      const sourceMarkup = renderMemoryCapaSourceLinks(row.sources);
      return `
        <tr>
          <td>
            <span class="study-company-badge">${escapeHtml(row.company || "-")}</span>
          </td>
          <td>
            <strong>${escapeHtml(row.fab || "-")}</strong>
            <small>${escapeHtml(row.location || "-")}</small>
          </td>
          <td>
            <strong>${escapeHtml(row.product || "-")}</strong>
            <small>${escapeHtml(row.target || "-")}</small>
          </td>
          <td>
            <span class="memory-capa-confidence">${escapeHtml(row.confidence || "pending")}</span>
            <small>${escapeHtml(row.note || "")}</small>
            <div class="study-source-list memory-capa-source-list">${sourceMarkup || "-"}</div>
          </td>
          ${cellMarkup}
        </tr>`;
    })
    .join("");
}

function renderMemoryCapaSection(sectionKey, section, quarters) {
  const usesCompanyRows = Boolean(section?.companyRows?.length);
  const quarterHeader = (quarters ?? []).map((quarter) => `<th>${escapeHtml(quarter.label)}</th>`).join("");
  const rowMarkup = usesCompanyRows ? renderMemoryCapaCompanyRows(sectionKey, section, quarters) : renderMemoryCapaRows(section, quarters);
  const isPlaceholder = !rowMarkup.trim();
  const criteriaMarkup = renderMemoryCapaCriteria(section);
  const annualModelMarkup = renderMemoryCapaAnnualModel(section);
  const hbmAllocationMarkup = renderMemoryCapaHbmAllocation(section);
  const metricNoteMarkup = section?.metricNote
    ? `<div class="memory-capa-metric-note">${escapeHtml(section.metricNote)}</div>`
    : "";
  const baseHeadMarkup = usesCompanyRows
    ? `
              <th rowspan="2">회사</th>
              <th rowspan="2">Scope / 근거</th>`
    : `
              <th rowspan="2">회사</th>
              <th rowspan="2">Fab / 위치</th>
              <th rowspan="2">제품 / 규모</th>
              <th rowspan="2">근거 / 메모</th>`;
  return `
    <section class="memory-capa-section${isPlaceholder ? " memory-capa-section-placeholder" : ""}">
      <div class="us-section-head">
        <div>
          <h3>${escapeHtml(section?.title || sectionKey)}</h3>
          <p>${escapeHtml(section?.subtitle || "")}</p>
        </div>
      </div>
      ${criteriaMarkup}
      ${annualModelMarkup}
      ${hbmAllocationMarkup}
      ${metricNoteMarkup}
      <div class="memory-capa-roadmap-head">
        <strong>${escapeHtml(section?.roadmapTitle || "분기별 생산 이벤트")}</strong>
        <span>${escapeHtml(section?.roadmapNote || "셀을 클릭하면 상세 근거를 확인할 수 있습니다.")}</span>
      </div>
      <div class="memory-capa-table-wrap">
        <table class="memory-capa-table${usesCompanyRows ? " memory-capa-table-compact" : ""}">
          <thead>
            <tr>
              ${baseHeadMarkup}
              ${buildMemoryCapaYearHeaders(quarters)}
            </tr>
            <tr>${quarterHeader}</tr>
          </thead>
          <tbody>${rowMarkup}</tbody>
        </table>
      </div>
    </section>`;
}

function openMemoryCapaCellDetail(sectionKey, rowIndex, quarterKey) {
  const section = studyMemoryCapaData.sections?.[sectionKey];
  const row = section?.companyRows?.[rowIndex];
  const cell = row?.cells?.[quarterKey];
  const quarter = studyMemoryCapaData.quarters?.find((item) => item.key === quarterKey);
  const dialog = usOverviewRoot.querySelector("[data-memory-capa-dialog]");
  const body = dialog?.querySelector("[data-memory-capa-dialog-body]");
  if (!dialog || !body || !row || !cell || !quarter) {
    return;
  }

  const sources = Array.isArray(cell.sourceIndexes)
    ? cell.sourceIndexes.map((index) => row.sources?.[index]).filter(Boolean)
    : (row.sources ?? []);
  const sourceMarkup = renderMemoryCapaSourceLinks(sources);
  const sourceCaption = Array.isArray(cell.sourceIndexes) ? "이 수치의 직접 근거" : "행 단위 검증 자료";
  body.innerHTML = `
    <div class="memory-capa-dialog-period">${escapeHtml(`${quarter.year} ${quarter.label}`)}</div>
    <h3>${escapeHtml(row.company || "-")}</h3>
    <div class="memory-capa-dialog-value">
      <strong>${escapeHtml(cell.value || "-")}</strong>
      <span>${escapeHtml(cell.delta || "")}</span>
    </div>
    <dl class="memory-capa-dialog-facts">
      <div>
        <dt>대상</dt>
        <dd>${escapeHtml(row.scope || "-")}</dd>
      </div>
      <div>
        <dt>수치 해석</dt>
        <dd>${escapeHtml(cell.detail || "세부 설명이 없습니다.")}</dd>
      </div>
      <div>
        <dt>산정 기준</dt>
        <dd>${escapeHtml(cell.basis || `${row.confidence || "공개자료"} 기반 일정·CAPA 추정`)}</dd>
      </div>
      <div>
        <dt>신뢰도</dt>
        <dd>${escapeHtml(row.confidence || "-")}</dd>
      </div>
    </dl>
    <div class="memory-capa-dialog-sources">
      <span>${escapeHtml(sourceCaption)}</span>
      <div class="study-source-list">${sourceMarkup || "직접 연결된 공개 링크 없음"}</div>
    </div>`;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function bindMemoryCapaCellDetails() {
  const dialog = usOverviewRoot.querySelector("[data-memory-capa-dialog]");
  usOverviewRoot.querySelectorAll("[data-memory-capa-section]").forEach((button) => {
    button.addEventListener("click", () => {
      openMemoryCapaCellDetail(
        button.dataset.memoryCapaSection,
        Number(button.dataset.memoryCapaRow),
        button.dataset.memoryCapaQuarter,
      );
    });
  });
  dialog?.querySelector("[data-memory-capa-dialog-close]")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

function bindMemoryCapaSectionTabs() {
  usOverviewRoot.querySelectorAll("[data-memory-capa-view]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextSection = button.dataset.memoryCapaView;
      if (!studyMemoryCapaData.sections?.[nextSection] || nextSection === state.studyMemoryCapaSection) {
        return;
      }
      state.studyMemoryCapaSection = nextSection;
      renderStudyMemoryCapaOverview();
    });
  });
}

function renderStudyMemoryCapaOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const quarters = studyMemoryCapaData.quarters ?? [];
  const sections = studyMemoryCapaData.sections ?? {};
  if (!quarters.length || !sections.dram) {
    renderPlaceholderOverview("Memory Capa", "Memory capacity roadmap data is not available yet.");
    return;
  }

  const sectionOptions = [
    { key: "dram", label: "DRAM" },
    { key: "nand", label: "NAND" },
    { key: "hdd", label: "HDD" },
  ];
  const activeSectionKey = sections[state.studyMemoryCapaSection] ? state.studyMemoryCapaSection : "dram";
  const activeSection = sections[activeSectionKey];

  const legendMarkup = (studyMemoryCapaData.legend ?? [])
    .map((item) => `<span class="memory-capa-legend-item memory-capa-legend-${escapeHtml(item.tone)}">${escapeHtml(item.label)}</span>`)
    .join("");
  const kpiMarkup = (activeSection?.kpis ?? [])
    .map(
      (item, index) => `
        <article class="study-kpi-card${index === 1 ? " study-kpi-card-green" : ""}">
          <span>${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.value)}</strong>
          <small>${escapeHtml(item.note)}</small>
        </article>`,
    )
    .join("");
  const kpiGridMarkup = kpiMarkup ? `<div class="study-kpi-grid memory-capa-kpi-grid">${kpiMarkup}</div>` : "";
  const sectionTabMarkup = sectionOptions
    .map(
      (option) => `
        <button
          type="button"
          class="memory-capa-subtab${option.key === activeSectionKey ? " active" : ""}"
          data-memory-capa-view="${escapeHtml(option.key)}"
          role="tab"
          aria-selected="${option.key === activeSectionKey ? "true" : "false"}"
        >${escapeHtml(option.label)}</button>`,
    )
    .join("");
  const sectionMarkup = renderMemoryCapaSection(activeSectionKey, activeSection, quarters);

  usOverviewRoot.innerHTML = `
    <section class="market-overview study-overview memory-capa-overview">
      <section class="us-panel study-panel memory-capa-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>Memory Capa</h2>
            <p>DRAM·NAND wafer CAPA와 HDD exabyte 공급능력의 핵심 이벤트를 분기별로 비교합니다. 모델 추정과 회사 공식 일정을 구분해 표시합니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="us-price-updated">Updated ${escapeHtml(studyMemoryCapaData.updatedAt || "-")}</div>
          </div>
        </div>
        <div class="memory-capa-subtabs" role="tablist" aria-label="Memory capacity category">
          ${sectionTabMarkup}
        </div>
        ${kpiGridMarkup}
        <div class="market-trend-meta memory-capa-note">
          <span>${escapeHtml(studyMemoryCapaData.unit || "")}</span>
          <span>${escapeHtml(studyMemoryCapaData.scope || "")}</span>
        </div>
        <div class="memory-capa-legend">${legendMarkup}</div>
        ${sectionMarkup}
      </section>
    </section>
    <dialog class="memory-capa-dialog" data-memory-capa-dialog>
      <div class="memory-capa-dialog-head">
        <strong>CAPA 근거 상세</strong>
        <button type="button" class="memory-capa-dialog-close" data-memory-capa-dialog-close aria-label="닫기">×</button>
      </div>
      <div class="memory-capa-dialog-body" data-memory-capa-dialog-body></div>
    </dialog>
  `;
  bindMemoryCapaSectionTabs();
  bindMemoryCapaCellDetails();
}

function calculateEmaSeries(values, period) {
  if (!Array.isArray(values) || !values.length || !Number.isFinite(period) || period <= 1) {
    return values?.slice?.() ?? [];
  }
  const multiplier = 2 / (period + 1);
  const result = [];
  let ema = null;
  values.forEach((value, index) => {
    if (!Number.isFinite(value)) {
      result.push(null);
      return;
    }
    if (ema === null) {
      const seedWindow = values.slice(Math.max(0, index - period + 1), index + 1).filter((item) => Number.isFinite(item));
      if (seedWindow.length < Math.min(period, index + 1)) {
        result.push(null);
        return;
      }
      ema = seedWindow.reduce((sum, item) => sum + item, 0) / seedWindow.length;
      result.push(Number(ema.toFixed(2)));
      return;
    }
    ema = value * multiplier + ema * (1 - multiplier);
    result.push(Number(ema.toFixed(2)));
  });
  return result;
}

function calculateSmaSeries(values, period) {
  if (!Array.isArray(values) || !Number.isInteger(period) || period < 1) {
    return [];
  }
  let sum = 0;
  let validCount = 0;
  return values.map((value, index) => {
    if (Number.isFinite(value)) {
      sum += value;
      validCount += 1;
    }
    if (index >= period && Number.isFinite(values[index - period])) {
      sum -= values[index - period];
      validCount -= 1;
    }
    return validCount === period ? Number((sum / period).toFixed(4)) : null;
  });
}

function calculateAtrPercentSeries(values, highs, lows, period = 21) {
  if (!Array.isArray(values) || !Array.isArray(highs) || !Array.isArray(lows) || !values.length) {
    return [];
  }
  const trueRangePercents = values.map((close, index) => {
    const high = Number(highs[index]);
    const low = Number(lows[index]);
    const previousClose = index > 0 ? Number(values[index - 1]) : Number(close);
    if (!Number.isFinite(high) || !Number.isFinite(low) || !Number.isFinite(previousClose) || previousClose <= 0) {
      return null;
    }
    const trueRange = Math.max(high - low, Math.abs(high - previousClose), Math.abs(low - previousClose));
    return (trueRange / previousClose) * 100;
  });
  return values.map((close, index) => {
    if (index < period - 1 || !Number.isFinite(Number(close))) {
      return null;
    }
    const window = trueRangePercents.slice(index - period + 1, index + 1).filter((value) => Number.isFinite(value));
    if (window.length < period) {
      return null;
    }
    return Number((window.reduce((sum, value) => sum + Number(value), 0) / period).toFixed(2));
  });
}

function calculateDrawdownPercentSeries(values) {
  let peak = null;
  return (values ?? []).map((value) => {
    const close = Number(value);
    if (!Number.isFinite(close) || close <= 0) {
      return null;
    }
    peak = peak === null ? close : Math.max(peak, close);
    if (!Number.isFinite(peak) || peak <= 0) {
      return null;
    }
    return Number(((close / peak - 1) * 100).toFixed(2));
  });
}

function calculateRollingDrawdownPercentSeries(values, window = 60) {
  return (values ?? []).map((value, index) => {
    const close = Number(value);
    if (!Number.isFinite(close) || close <= 0) {
      return null;
    }
    const windowValues = (values ?? [])
      .slice(Math.max(0, index - window + 1), index + 1)
      .map(Number)
      .filter((item) => Number.isFinite(item) && item > 0);
    if (!windowValues.length) {
      return null;
    }
    const rollingPeak = Math.max(...windowValues);
    if (!Number.isFinite(rollingPeak) || rollingPeak <= 0) {
      return null;
    }
    return Number(((close / rollingPeak - 1) * 100).toFixed(2));
  });
}

function calculateAtrDrawdownMultipleSeries(drawdowns, atrPercents) {
  return (drawdowns ?? []).map((drawdown, index) => {
    const atrPercent = Number(atrPercents?.[index]);
    if (!Number.isFinite(Number(drawdown)) || !Number.isFinite(atrPercent) || atrPercent <= 0) {
      return null;
    }
    return Number((Number(drawdown) / atrPercent).toFixed(2));
  });
}

function getMarketTrendBounds() {
  const trendStart = marketPriceData?.startDate ?? "1980-01-01";
  const selectedItem = marketPriceData?.items?.[state.marketTrendIndex];
  const items = selectedItem
    ? [selectedItem]
    : MARKET_PRICE_TREND_INDEX_OPTIONS.map((option) => marketPriceData?.items?.[option.key]).filter(Boolean);
  const dates = [...new Set(items.flatMap((item) => item.dates ?? []).filter((date) => date >= trendStart))].sort();
  return {
    min: dates[0] ?? trendStart,
    max: dates[dates.length - 1] ?? "",
  };
}

function getMarketTrendDayChange(values, index) {
  const current = values[index];
  const previous = values[index - 1];
  if (current == null || previous == null || !Number.isFinite(Number(current)) || !Number.isFinite(Number(previous)) || Number(previous) <= 0) {
    return null;
  }
  return (Number(current) / Number(previous) - 1) * 100;
}

function buildMarketTrendChartPayload(rangeKey, indexKey, customStart = "", customEnd = "") {
  const trendStart = marketPriceData?.startDate ?? "1980-01-01";
  const item = marketPriceData?.items?.[indexKey];
  if (!item?.dates?.length || !item?.values?.length) {
    return { labels: [], datasets: [], item: null };
  }

  const firstUsableIndex = Math.max(
    0,
    (item.dates ?? []).findIndex((label) => label >= trendStart),
  );
  const fullLabels = (item.dates ?? []).slice(firstUsableIndex);
  const fullValues = (item.values ?? []).slice(firstUsableIndex);
  const fullOpens = (item.opens ?? item.closes ?? item.values ?? []).slice(firstUsableIndex);
  const fullHighs = (item.highs ?? item.values ?? []).slice(firstUsableIndex);
  const fullLows = (item.lows ?? item.values ?? []).slice(firstUsableIndex);
  if (!fullLabels.length || !fullValues.length) {
    return { labels: [], datasets: [], item };
  }

  const latestDate = fullLabels[fullLabels.length - 1];
  const derivedStartDate = shiftDateByRange(latestDate, rangeKey, trendStart, fullLabels);
  const startDate = customStart || derivedStartDate;
  const endDate = customEnd || latestDate;
  const startIndex = Math.max(0, fullLabels.findIndex((label) => label >= startDate));
  const endIndex = fullLabels.findIndex((label) => label > endDate);
  const sliceEnd = endIndex === -1 ? fullLabels.length : Math.max(startIndex + 1, endIndex);
  const labels = fullLabels.slice(startIndex, sliceEnd);
  const priceValues = fullValues.slice(startIndex, sliceEnd);
  const priceOpens = fullOpens.slice(startIndex, sliceEnd);
  const priceHighs = fullHighs.slice(startIndex, sliceEnd);
  const priceLows = fullLows.slice(startIndex, sliceEnd);
  const candlestickData = labels.map((label, index) => ({
    x: label,
    o: Number(priceOpens[index]),
    h: Number(priceHighs[index]),
    l: Number(priceLows[index]),
    c: Number(priceValues[index]),
    changePct: getMarketTrendDayChange(fullValues, startIndex + index),
    previousClose: fullValues[startIndex + index - 1] ?? null,
    previousCloseDate: fullLabels[startIndex + index - 1] ?? null,
  }));
  const useCandlestick = !item.closeOnly && state.marketTrendChartType !== "line"
    && candlestickData.some((candle) => [candle.o, candle.h, candle.l, candle.c].every(Number.isFinite));
  const atrPctFull = item.closeOnly
    ? fullValues.map(() => null)
    : calculateAtrPercentSeries(fullValues, fullHighs, fullLows, 21);
  const drawdownPctFull = calculateDrawdownPercentSeries(fullValues);
  const rollingDrawdown60PctFull = calculateRollingDrawdownPercentSeries(fullValues, 60);
  const rollingDrawdownAtrFull = calculateAtrDrawdownMultipleSeries(rollingDrawdown60PctFull, atrPctFull);
  const smaReferenceSeries = Object.fromEntries(
    MARKET_PRICE_SMA_OPTIONS.map((period) => [period, calculateSmaSeries(fullValues, period).slice(startIndex, sliceEnd)]),
  );
  const smaDatasets = (state.marketTrendSmas ?? [])
    .filter((period) => MARKET_PRICE_SMA_OPTIONS.includes(period))
    .map((period) => {
      return {
        label: `SMA ${period}`,
        data: smaReferenceSeries[period],
        borderColor:
          period === 10
            ? "#dc2626"
            : period === 20
              ? "#d4a017"
              : period === 50
                ? "#2563eb"
                : period === 100
                  ? "#16a34a"
                  : "#7c3aed",
        backgroundColor:
          period === 10
            ? "#dc2626"
            : period === 20
              ? "#d4a017"
              : period === 50
                ? "#2563eb"
                : period === 100
                  ? "#16a34a"
                  : "#7c3aed",
        borderWidth: period >= 100 ? 2.6 : 2.1,
        tension: 0.12,
        pointRadius: 0,
        pointHoverRadius: 3,
        spanGaps: false,
      };
    });

  return {
    labels,
    datasets: [
      useCandlestick
        ? {
            type: "line",
            label: `${item.label} · Candle`,
            data: priceValues,
            borderColor: "#111827",
            backgroundColor: "#111827",
            showLine: false,
            pointRadius: 0,
            pointHoverRadius: 4,
            pointHitRadius: 8,
            pointStyle: "rect",
            isCandlestick: true,
            ohlc: candlestickData,
          }
        : {
            label: `${item.label} · Line`,
            data: priceValues,
            borderColor: "#111827",
            backgroundColor: "#111827",
            borderWidth: 3,
            tension: 0.08,
            pointRadius: 0,
            pointHoverRadius: 4,
            spanGaps: false,
          },
      ...smaDatasets,
    ],
    item,
    candlestickData,
    useCandlestick,
    smaReferenceSeries,
    riskSeries: {
      atrPct: atrPctFull.slice(startIndex, sliceEnd),
      drawdownPct: drawdownPctFull.slice(startIndex, sliceEnd),
      rollingDrawdown60Pct: rollingDrawdown60PctFull.slice(startIndex, sliceEnd),
      rollingDrawdownAtr: rollingDrawdownAtrFull.slice(startIndex, sliceEnd),
    },
  };
}

function calculateMarketTrendGap(indexValue, smaValue) {
  if (!Number.isFinite(indexValue) || !Number.isFinite(smaValue) || smaValue === 0) {
    return null;
  }
  return (indexValue / smaValue - 1) * 100;
}

function formatMarketTrendGap(value) {
  if (value === null || !Number.isFinite(Number(value))) {
    return "-";
  }
  return formatSignedPercent(Number(value));
}

function buildMarketTrendGapSummary() {
  const payload = buildMarketTrendChartPayload(
    state.marketTrendRange,
    state.marketTrendIndex,
    state.marketTrendCustomStart,
    state.marketTrendCustomEnd,
  );
  const indexValues = payload.datasets?.[0]?.data ?? [];
  let latestIndex = -1;
  for (let index = indexValues.length - 1; index >= 0; index -= 1) {
    if (Number.isFinite(indexValues[index])) {
      latestIndex = index;
      break;
    }
  }
  if (latestIndex === -1) {
    return [];
  }
  const latestIndexValue = Number(indexValues[latestIndex]);
  return MARKET_PRICE_SMA_OPTIONS.map((period) => {
    const smaValue = payload.smaReferenceSeries?.[period]?.[latestIndex] ?? null;
    const gap = calculateMarketTrendGap(latestIndexValue, smaValue);
    return {
      period,
      gap,
      smaValue,
      indexValue: latestIndexValue,
      date: payload.labels?.[latestIndex] ?? "",
    };
  });
}

function buildMarketTrendRiskSummary() {
  const payload = buildMarketTrendChartPayload(
    state.marketTrendRange,
    state.marketTrendIndex,
    state.marketTrendCustomStart,
    state.marketTrendCustomEnd,
  );
  const series = payload.riskSeries ?? {};
  let latestIndex = -1;
  for (let index = (payload.labels ?? []).length - 1; index >= 0; index -= 1) {
    if (
      Number.isFinite(Number(series.atrPct?.[index])) ||
      Number.isFinite(Number(series.drawdownPct?.[index])) ||
      Number.isFinite(Number(series.rollingDrawdown60Pct?.[index])) ||
      Number.isFinite(Number(series.rollingDrawdownAtr?.[index]))
    ) {
      latestIndex = index;
      break;
    }
  }
  if (latestIndex === -1) {
    return [];
  }
  const items = [
    { label: "21D ATR", value: series.atrPct?.[latestIndex], formatter: (value) => `${Number(value).toFixed(2)}%`, tone: "neutral" },
    { label: "From High", value: series.drawdownPct?.[latestIndex], formatter: formatSignedPercent, tone: "negative" },
    { label: "60D MDD", value: series.rollingDrawdown60Pct?.[latestIndex], formatter: formatSignedPercent, tone: "negative" },
    { label: "60D MDD / ATR", value: series.rollingDrawdownAtr?.[latestIndex], formatter: (value) => `${Number(value).toFixed(2)}x`, tone: "negative" },
  ];
  return items.map((item) => ({
    ...item,
    date: payload.labels?.[latestIndex] ?? "",
    text: item.value != null && Number.isFinite(Number(item.value)) ? item.formatter(Number(item.value)) : "-",
  }));
}

function getMarketTrendVisibleIndexRange(chart = marketTrendDetailChart) {
  const labelCount = chart?.data?.labels?.length ?? 0;
  if (!labelCount) {
    return { min: 0, max: -1 };
  }
  const xScale = chart?.scales?.x;
  const dataBounds = chart?.$marketTrendDataBounds;
  const firstIndex = Number.isFinite(dataBounds?.firstIndex) ? dataBounds.firstIndex : 0;
  const latestIndex = Number.isFinite(dataBounds?.latestIndex) ? dataBounds.latestIndex : labelCount - 1;
  return {
    min: Number.isFinite(xScale?.min) ? Math.max(firstIndex, Math.ceil(xScale.min)) : firstIndex,
    max: Number.isFinite(xScale?.max) ? Math.min(latestIndex, Math.floor(xScale.max)) : latestIndex,
  };
}

function fitMarketTrendChartYToVisible(chart = marketTrendDetailChart) {
  if (!chart?.data?.datasets?.length || !chart.scales?.x || !chart.options?.scales?.y) {
    return;
  }
  const visibleRange = getMarketTrendVisibleIndexRange(chart);
  if (visibleRange.max < visibleRange.min) {
    return;
  }

  const values = [];
  chart.data.datasets.forEach((dataset, datasetIndex) => {
    if (!chart.isDatasetVisible(datasetIndex)) {
      return;
    }
    for (let index = visibleRange.min; index <= visibleRange.max; index += 1) {
      if (dataset.isCandlestick) {
        const candle = dataset.ohlc?.[index];
        [candle?.o, candle?.h, candle?.l, candle?.c].forEach((value) => {
          const numeric = Number(value);
          if (Number.isFinite(numeric)) {
            values.push(numeric);
          }
        });
        continue;
      }
      const rawValue = dataset.data?.[index];
      const chartValue = rawValue && typeof rawValue === "object" ? rawValue.y : rawValue;
      const numeric = Number(chartValue);
      if (Number.isFinite(numeric)) {
        values.push(numeric);
      }
    }
  });

  if (!values.length) {
    return;
  }
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    const padding = Math.max(1, Math.abs(max) * 0.05);
    min -= padding;
    max += padding;
  } else {
    const padding = (max - min) * 0.07;
    min -= padding;
    max += padding;
  }
  chart.options.scales.y.min = Math.max(0, min);
  chart.options.scales.y.max = max;
  chart.update("none");
}

function attachMarketTrendYAxisDrag(chart) {
  const canvas = chart?.canvas;
  if (!canvas) {
    return;
  }
  canvas.__marketTrendYAxisDragCleanup?.();

  let dragState = null;
  const getPosition = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (chart.width / Math.max(1, rect.width)),
      y: (event.clientY - rect.top) * (chart.height / Math.max(1, rect.height)),
    };
  };
  const getAxisAtPosition = (position) => {
    const scale = chart.scales?.y;
    return scale
      && scale.options?.display !== false
      && position.x >= scale.left
      && position.x <= scale.right
      && position.y >= scale.top
      && position.y <= scale.bottom
      ? scale
      : null;
  };
  const updateCursor = (event) => {
    if (dragState) {
      canvas.style.cursor = "ns-resize";
      return;
    }
    canvas.style.cursor = getAxisAtPosition(getPosition(event)) ? "ns-resize" : "";
  };
  const endDrag = (event) => {
    if (!dragState) {
      return;
    }
    if (event && canvas.hasPointerCapture?.(event.pointerId)) {
      try {
        canvas.releasePointerCapture(event.pointerId);
      } catch {
        // Pointer capture may already be released by the browser.
      }
    }
    dragState = null;
    canvas.style.cursor = "";
  };
  const handlePointerDown = (event) => {
    const position = getPosition(event);
    const scale = getAxisAtPosition(position);
    if (!scale || !Number.isFinite(scale.min) || !Number.isFinite(scale.max) || scale.max <= scale.min) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const span = scale.max - scale.min;
    const anchor = scale.getValueForPixel(position.y);
    dragState = {
      startY: position.y,
      initialSpan: span,
      anchor,
      anchorRatio: Math.max(0, Math.min(1, (anchor - scale.min) / span)),
    };
    try {
      canvas.setPointerCapture?.(event.pointerId);
    } catch {
      // Synthetic or interrupted pointers can be scaled without capture.
    }
    canvas.style.cursor = "ns-resize";
  };
  const handlePointerMove = (event) => {
    if (!dragState) {
      updateCursor(event);
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const position = getPosition(event);
    const minimumSpan = Math.max(0.01, dragState.initialSpan * 0.08);
    const maximumSpan = dragState.initialSpan * 12;
    const scaleFactor = Math.exp((position.y - dragState.startY) / 180);
    const nextSpan = Math.max(minimumSpan, Math.min(maximumSpan, dragState.initialSpan * scaleFactor));
    let nextMin = dragState.anchor - (dragState.anchorRatio * nextSpan);
    let nextMax = nextMin + nextSpan;
    if (nextMin < 0) {
      nextMax -= nextMin;
      nextMin = 0;
    }
    chart.options.scales.y.min = nextMin;
    chart.options.scales.y.max = nextMax;
    chart.update("none");
  };
  const handleDoubleClick = (event) => {
    if (!getAxisAtPosition(getPosition(event))) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    fitMarketTrendChartYToVisible(chart);
  };
  const handlePointerLeave = () => {
    if (!dragState) {
      canvas.style.cursor = "";
    }
  };

  canvas.addEventListener("pointerdown", handlePointerDown, true);
  canvas.addEventListener("pointermove", handlePointerMove, true);
  canvas.addEventListener("pointerup", endDrag, true);
  canvas.addEventListener("pointercancel", endDrag, true);
  canvas.addEventListener("pointerleave", handlePointerLeave, true);
  canvas.addEventListener("dblclick", handleDoubleClick, true);
  canvas.__marketTrendYAxisDragCleanup = () => {
    canvas.removeEventListener("pointerdown", handlePointerDown, true);
    canvas.removeEventListener("pointermove", handlePointerMove, true);
    canvas.removeEventListener("pointerup", endDrag, true);
    canvas.removeEventListener("pointercancel", endDrag, true);
    canvas.removeEventListener("pointerleave", handlePointerLeave, true);
    canvas.removeEventListener("dblclick", handleDoubleClick, true);
    canvas.style.cursor = "";
  };
}

function zoomMarketTrendChartToLatest(direction) {
  const chart = marketTrendDetailChart;
  const xScale = chart?.scales?.x;
  const labelCount = chart?.data?.labels?.length ?? 0;
  if (!chart || !xScale || labelCount < 2) {
    return;
  }
  const firstIndex = chart.$marketTrendDataBounds?.firstIndex ?? 0;
  const latestIndex = chart.$marketTrendDataBounds?.latestIndex ?? labelCount - 1;
  const currentMin = Number.isFinite(xScale.min) ? Math.max(firstIndex, Math.ceil(xScale.min)) : firstIndex;
  const currentMax = Number.isFinite(xScale.max) ? Math.min(latestIndex, Math.floor(xScale.max)) : latestIndex;
  const currentSpan = Math.max(20, currentMax - currentMin + 1);
  const nextSpan = Math.max(
    20,
    Math.min(latestIndex - firstIndex + 1, Math.round(currentSpan * (direction === "in" ? 0.5 : 1.75))),
  );
  const nextRange = {
    min: Math.max(firstIndex, latestIndex - nextSpan + 1),
    max: latestIndex,
  };
  if (typeof chart.zoomScale === "function") {
    chart.zoomScale("x", nextRange, "none");
  } else {
    chart.options.scales.x.min = nextRange.min;
    chart.options.scales.x.max = nextRange.max;
    chart.update("none");
  }
  fitMarketTrendChartYToVisible(chart);
}

function createMarketTrendChart(canvas, rangeKey, indexKey, customStart = "", customEnd = "") {
  if (typeof Chart === "undefined" || !canvas) {
    return;
  }

  const payload = buildMarketTrendChartPayload(rangeKey, indexKey, customStart, customEnd);
  const formatIndexValue = (value, digits = 2) => payload.item?.isIndex
    ? `${Number(value).toFixed(digits)} pt` : formatUsStockPrice(value, digits);
  const allValues = [
    ...payload.datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value))),
    ...(payload.useCandlestick ? payload.candlestickData.flatMap((candle) => [candle.h, candle.l]) : []),
  ].filter((value) => Number.isFinite(value));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 100;
  const yMin = Math.floor(minValue * 0.97);
  const yMax = Math.ceil(maxValue * 1.03);
  const bearBackgroundPlugin = {
    id: "marketTrendBearBackground",
    beforeDatasetsDraw(chart) {
      const { ctx, chartArea, scales } = chart;
      const xScale = scales.x;
      if (!ctx || !chartArea || !xScale) {
        return;
      }
      const sma20 = payload.smaReferenceSeries?.[20] ?? [];
      const sma50 = payload.smaReferenceSeries?.[50] ?? [];
      const sma100 = payload.smaReferenceSeries?.[100] ?? [];
      const sma200 = payload.smaReferenceSeries?.[200] ?? [];
      if (!sma20.length || !sma50.length || !sma100.length || !sma200.length) {
        return;
      }
      let segmentStart = null;

      const drawSegment = (startIndex, endIndex, fillStyle) => {
        if (startIndex === null || endIndex < startIndex) {
          return;
        }
        const startX = startIndex <= 0 ? chartArea.left : (xScale.getPixelForValue(startIndex - 1) + xScale.getPixelForValue(startIndex)) / 2;
        const endX =
          endIndex >= payload.labels.length - 1
            ? chartArea.right
            : (xScale.getPixelForValue(endIndex) + xScale.getPixelForValue(endIndex + 1)) / 2;
        ctx.save();
        ctx.fillStyle = fillStyle;
        ctx.fillRect(startX, chartArea.top, endX - startX, chartArea.bottom - chartArea.top);
        ctx.restore();
      };

      let weakBearStart = null;
      let fullBullStart = null;
      for (let index = 0; index < payload.labels.length; index += 1) {
        const isFullBearish =
          Number.isFinite(sma20[index]) &&
          Number.isFinite(sma50[index]) &&
          Number.isFinite(sma100[index]) &&
          Number(sma20[index]) < Number(sma50[index]) &&
          Number(sma50[index]) < Number(sma100[index]);
        const isWeakBearish =
          Number.isFinite(sma20[index]) &&
          Number.isFinite(sma50[index]) &&
          Number(sma20[index]) < Number(sma50[index]);
        const isFullBullish =
          Number.isFinite(sma20[index]) &&
          Number.isFinite(sma50[index]) &&
          Number.isFinite(sma100[index]) &&
          Number.isFinite(sma200[index]) &&
          Number(sma20[index]) > Number(sma50[index]) &&
          Number(sma50[index]) > Number(sma100[index]) &&
          Number(sma100[index]) > Number(sma200[index]);

        if (isFullBullish && fullBullStart === null) {
          fullBullStart = index;
        } else if (!isFullBullish && fullBullStart !== null) {
          drawSegment(fullBullStart, index - 1, "rgba(107, 114, 128, 0.10)");
          fullBullStart = null;
        }

        if (isFullBearish && segmentStart === null) {
          segmentStart = index;
        } else if (!isFullBearish && segmentStart !== null) {
          drawSegment(segmentStart, index - 1, "rgba(239, 68, 68, 0.11)");
          segmentStart = null;
        }

        const weakOnly = isWeakBearish && !isFullBearish;
        if (weakOnly && weakBearStart === null) {
          weakBearStart = index;
        } else if (!weakOnly && weakBearStart !== null) {
          drawSegment(weakBearStart, index - 1, "rgba(96, 165, 250, 0.11)");
          weakBearStart = null;
        }
      }

      if (segmentStart !== null) {
        drawSegment(segmentStart, payload.labels.length - 1, "rgba(239, 68, 68, 0.16)");
      }

      if (weakBearStart !== null) {
        drawSegment(weakBearStart, payload.labels.length - 1, "rgba(96, 165, 250, 0.11)");
      }

      if (fullBullStart !== null) {
        drawSegment(fullBullStart, payload.labels.length - 1, "rgba(107, 114, 128, 0.10)");
      }
    },
  };

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: payload.datasets,
    },
    plugins: [MARKET_RS_CANDLESTICK_PLUGIN, bearBackgroundPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          titleFont: { size: 14, weight: "bold" },
          callbacks: {
            title: (items) => {
              const index = items?.[0]?.dataIndex;
              const candle = payload.candlestickData[index];
              return [items?.[0]?.label ?? "", `전일 대비 ${formatSignedPercent(candle?.changePct)}`];
            },
            label: (context) => {
              if (context.dataset.isCandlestick) {
                const candle = context.dataset.ohlc?.[context.dataIndex];
                if (candle && [candle.o, candle.h, candle.l, candle.c].every(Number.isFinite)) {
                  return [
                    `Open ${formatIndexValue(candle.o, 2)} · High ${formatIndexValue(candle.h, 2)}`,
                    `Low ${formatIndexValue(candle.l, 2)} · Close ${formatIndexValue(candle.c, 2)}`,
                  ];
                }
              }
              const value = Number(context.parsed.y);
              const baseText = `${context.dataset.label}: ${payload.item?.closeOnly ? `${value.toFixed(2)} pt` : formatIndexValue(value, 2)}`;
              const smaMatch = String(context.dataset.label ?? "").match(/^SMA\s+(\d+)/);
              if (!smaMatch) {
                return baseText;
              }
              const indexValue = Number(payload.datasets?.[0]?.data?.[context.dataIndex]);
              const gap = calculateMarketTrendGap(indexValue, value);
              return `${baseText} / ${formatMarketTrendGap(gap)}`;
            },
          },
        },
        zoom: {
          limits: {
            x: { min: "original", max: "original", minRange: 20 },
          },
          pan: {
            enabled: true,
            mode: "x",
            threshold: 5,
            onPanComplete: ({ chart: activeChart }) => fitMarketTrendChartYToVisible(activeChart),
          },
          zoom: {
            wheel: {
              enabled: true,
              speed: 0.08,
            },
            pinch: {
              enabled: true,
            },
            mode: "x",
            onZoomComplete: ({ chart: activeChart }) => fitMarketTrendChartYToVisible(activeChart),
          },
        },
      },
      scales: {
        x: {
          offset: payload.useCandlestick,
          grid: { display: false },
          afterBuildTicks: (axis) => {
            const minimumIndex = Number.isFinite(axis.min) ? Math.ceil(axis.min) : 0;
            const maximumIndex = Number.isFinite(axis.max) ? Math.floor(axis.max) : payload.labels.length - 1;
            let indexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0)
              .filter((index) => index >= minimumIndex && index <= maximumIndex);
            if (indexes.length < 2 && maximumIndex > minimumIndex) {
              indexes = [...new Set([minimumIndex, Math.round((minimumIndex + maximumIndex) / 2), maximumIndex])];
            }
            axis.ticks = indexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => formatRangeAxisDate(payload.labels[value], rangeKey),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => payload.item?.closeOnly ? `${Number(value).toFixed(2)} pt` : formatIndexValue(Number(value), Number(value) >= 1000 ? 0 : 2),
            maxTicksLimit: 6,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  chart.$marketTrendDataBounds = {
    firstIndex: 0,
    latestIndex: Math.max(0, payload.labels.length - 1),
  };
  marketTrendDetailChart = chart;
  attachMarketTrendYAxisDrag(chart);
  fitMarketTrendChartYToVisible(chart);
  charts.push(chart);
}

function createMarketTrendRiskChart(canvas, rangeKey, indexKey, customStart = "", customEnd = "") {
  if (typeof Chart === "undefined" || !canvas) {
    return;
  }

  const payload = buildMarketTrendChartPayload(rangeKey, indexKey, customStart, customEnd);
  const riskSeries = payload.riskSeries ?? {};
  const riskType = canvas.dataset.marketTrendRisk || "drawdown";
  const riskConfig = {
    atr: {
      label: "21D ATR (%)",
      data: riskSeries.atrPct ?? [],
      color: "#2563eb",
      fillColor: "rgba(37, 99, 235, 0.16)",
      tickSuffix: "%",
      tooltipFormatter: (value) => `${value.toFixed(2)}%`,
      suggestedMin: 0,
    },
    drawdown: {
      label: "MDD from high (%)",
      data: riskSeries.drawdownPct ?? [],
      color: "#dc2626",
      fillColor: "rgba(220, 38, 38, 0.18)",
      tickSuffix: "%",
      tooltipFormatter: formatSignedPercent,
      suggestedMax: 0,
    },
    rollingDrawdown60: {
      label: "60D Rolling MDD (%)",
      data: riskSeries.rollingDrawdown60Pct ?? [],
      color: "#b45309",
      fillColor: "rgba(180, 83, 9, 0.16)",
      tickSuffix: "%",
      tooltipFormatter: formatSignedPercent,
      suggestedMax: 0,
    },
    multiple: {
      label: "60D Rolling MDD / ATR (x)",
      data: riskSeries.rollingDrawdownAtr ?? [],
      color: "#111827",
      fillColor: "rgba(17, 24, 39, 0.14)",
      tickSuffix: "x",
      tooltipFormatter: (value) => `${value.toFixed(2)}x`,
      suggestedMax: 0,
    },
  }[riskType] ?? null;
  if (!riskConfig) {
    return;
  }

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: [
        {
          label: riskConfig.label,
          data: riskConfig.data,
          borderColor: riskConfig.color,
          backgroundColor: riskConfig.fillColor,
          borderWidth: 2.2,
          tension: 0.12,
          pointRadius: 0,
          pointHoverRadius: 3,
          fill: { target: "origin" },
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          display: false,
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => {
              const value = Number(context.parsed.y);
              if (!Number.isFinite(value)) {
                return `${context.dataset.label}: -`;
              }
              return `${context.dataset.label}: ${riskConfig.tooltipFormatter(value)}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0).map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => formatRangeAxisDate(payload.labels[value], rangeKey),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          position: "left",
          suggestedMin: riskConfig.suggestedMin,
          suggestedMax: riskConfig.suggestedMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${Number(value).toFixed(0)}${riskConfig.tickSuffix}`,
            maxTicksLimit: 6,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function formatMacroValue(value, formatterKey) {
  if (!Number.isFinite(value)) {
    return "-";
  }
  switch (formatterKey) {
    case "percent2":
      return `${Number(value).toFixed(2)}%`;
    case "trillion1":
      return `${Number(value).toFixed(1)}T`;
    case "dollar2":
      return `$${Number(value).toFixed(2)}`;
    case "dollar1":
      return `$${Number(value).toFixed(1)}`;
    case "number1":
      return Number(value).toFixed(1);
    default:
      return String(value);
  }
}

function formatVixLevel(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  return Number(value).toFixed(2);
}

function formatVixPercent(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(2)}%`;
}

function getMarketVixUpdatedAt() {
  return [marketVixData.updatedAt, marketPriceData.updatedAt].filter(Boolean).sort().slice(-1)[0] || "-";
}

function getMarketVixBounds(type = "all") {
  const familyDates = Object.values(marketVixData?.family ?? {}).flatMap((item) => item.dates ?? []);
  const fixedIncomeDates = Object.values(marketVixData?.fixedIncome ?? {}).flatMap((item) => item.dates ?? []);
  const metricDates = marketVixData?.curve?.historyDates ?? [];
  const allDates =
    type === "family"
      ? [...new Set(familyDates)].sort()
      : type === "fixedIncome"
        ? [...new Set(fixedIncomeDates)].sort()
      : type === "metrics"
        ? [...new Set(metricDates)].sort()
        : [...new Set([...familyDates, ...fixedIncomeDates, ...metricDates])].sort();
  return {
    min: allDates[0] ?? "",
    max: allDates[allDates.length - 1] ?? "",
  };
}

function getMarketVixSelectedWindow(rangeKey, labels, fallbackStartDate, customStart = "", customEnd = "") {
  if (!labels?.length) {
    return { labels: [], startDate: "", endDate: "" };
  }
  const latestDate = labels[labels.length - 1];
  const derivedStartDate = shiftDateByRange(latestDate, rangeKey, fallbackStartDate, labels);
  const startDate = customStart || derivedStartDate;
  const endDate = customEnd || latestDate;
  return {
    labels: labels.filter((label) => label >= startDate && label <= endDate),
    startDate,
    endDate,
  };
}

function buildMarketVixFamilyPayload(rangeKey) {
  const items = Object.entries(marketVixData?.family ?? {});
  const allDates = [...new Set(items.flatMap(([, item]) => item.dates ?? []))].sort();
  if (!allDates.length) {
    return { labels: [], datasets: [] };
  }

  const selectedWindow = getMarketVixSelectedWindow(
    rangeKey,
    allDates,
    marketVixData?.startDate ?? "2018-01-01",
    state.marketVixFamilyCustomStart,
    state.marketVixFamilyCustomEnd,
  );
  const selectedLabels = selectedWindow.labels;

  const datasets = items.map(([key, item]) => {
    const dateIndex = new Map();
    (item.dates ?? []).forEach((date, index) => {
      dateIndex.set(date, index);
    });

    return {
      key,
      label: item.label,
      data: selectedLabels.map((label) => {
        const pointIndex = dateIndex.get(label);
        return pointIndex === undefined ? null : item.values?.[pointIndex] ?? null;
      }),
      borderColor: item.color,
      backgroundColor: item.color,
      borderWidth: key === "vix" ? 2.8 : 2.2,
      tension: 0.16,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: true,
    };
  });

  return { labels: selectedLabels, datasets };
}

function buildMarketVixNasdaqSeries(labels) {
  const nasdaqItem = marketPriceData?.items?.nasdaq100;
  if (!nasdaqItem?.dates?.length || !labels?.length) {
    return [];
  }

  const dateIndex = new Map();
  (nasdaqItem.dates ?? []).forEach((date, index) => {
    dateIndex.set(date, index);
  });

  let lastKnownIndex = -1;
  return labels.map((label) => {
    const exactIndex = dateIndex.get(label);
    if (exactIndex !== undefined) {
      lastKnownIndex = exactIndex;
      return nasdaqItem.values?.[exactIndex] ?? null;
    }

    while (
      lastKnownIndex + 1 < (nasdaqItem.dates?.length ?? 0) &&
      nasdaqItem.dates[lastKnownIndex + 1] <= label
    ) {
      lastKnownIndex += 1;
    }

    return lastKnownIndex >= 0 ? nasdaqItem.values?.[lastKnownIndex] ?? null : null;
  });
}

function buildMarketVixMetricsPayload(rangeKey) {
  const curve = marketVixData?.curve ?? {};
  const labels = (curve.historyDates ?? []).filter(Boolean);
  if (!labels.length) {
    return { labels: [], datasets: [] };
  }

  const selectedWindow = getMarketVixSelectedWindow(
    rangeKey,
    labels,
    labels[0],
    state.marketVixMetricsCustomStart,
    state.marketVixMetricsCustomEnd,
  );
  const slicedLabels = selectedWindow.labels;
  const startIndex = labels.findIndex((label) => label === slicedLabels[0]);
  const safeStartIndex = startIndex < 0 ? 0 : startIndex;

  const metrics = curve.metrics ?? {};
  const metricSeries = [
    { key: "spot", label: "VIX Spot", color: "#111827", formatter: "number1", values: metrics.spot ?? [], yAxisID: "y" },
    { key: "m1", label: "M1", color: "#dc2626", formatter: "number1", values: metrics.m1 ?? [], yAxisID: "y" },
    { key: "m2", label: "M2", color: "#2563eb", formatter: "number1", values: metrics.m2 ?? [], yAxisID: "y" },
    {
      key: "m1SpotPremiumPct",
      label: "M1 vs Spot",
      color: "#7c3aed",
      formatter: "percent2",
      values: metrics.m1SpotPremiumPct ?? [],
      yAxisID: "yPremium",
    },
    {
      key: "m2M1PremiumPct",
      label: "M2 vs M1",
      color: "#0f766e",
      formatter: "percent2",
      values: metrics.m2M1PremiumPct ?? [],
      yAxisID: "yPremium",
    },
  ];

  const datasets = metricSeries.map((series) => {
    const data = series.values.slice(safeStartIndex, safeStartIndex + slicedLabels.length);
    return {
      key: series.key,
      label: series.label,
      data,
      rawFormatter: series.formatter,
      borderColor: series.color,
      backgroundColor: series.color,
      borderWidth: series.yAxisID === "y" ? 2.4 : 2.1,
      tension: 0.16,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: true,
      yAxisID: series.yAxisID,
    };
  });

  return { labels: slicedLabels, datasets };
}

function getMarketVixFixedIncomeDefaultRange(seriesKey) {
  const item = marketVixData.fixedIncome?.[seriesKey];
  return item?.fredId && item.unit === "%" ? "1y" : marketVixData.defaultRange || "3y";
}

function getMarketVixFixedIncomeWindow(seriesKey) {
  return { range: getMarketVixFixedIncomeDefaultRange(seriesKey), start: "", end: "",
    ...state.marketVixFixedIncomeWindows[seriesKey] };
}

function setMarketVixFixedIncomeWindow(seriesKey, changes) {
  state.marketVixFixedIncomeWindows = {
    ...state.marketVixFixedIncomeWindows,
    [seriesKey]: { ...getMarketVixFixedIncomeWindow(seriesKey), ...changes },
  };
}

function renderVixFixedIncomeControls(seriesKey) {
  const selected = getMarketVixFixedIncomeWindow(seriesKey);
  const item = marketVixData.fixedIncome?.[seriesKey];
  const label = item?.label || seriesKey;
  const dates = item?.dates ?? [];
  const ranges = (marketVixData.ranges ?? []).map((range) => `
    <button type="button" class="m7-range-chip${!selected.start && !selected.end && selected.range === range.key ? " active" : ""}"
      data-market-vix-fixed-income-range="${range.key}" data-vix-series="${seriesKey}"
      aria-pressed="${!selected.start && !selected.end && selected.range === range.key}">${range.label}</button>`).join("");
  return `<div class="vix-fixed-income-controls" data-vix-fixed-income-controls="${seriesKey}">
    <div class="m7-range-row" role="group" aria-label="${label} 기간">${ranges}</div>
    <div class="total-date-row">
      <label class="total-date-field"><span>Start</span><input type="date" aria-label="${label} 시작일"
        data-vix-fixed-income-start min="${dates[0] || ""}" max="${dates.at(-1) || ""}" value="${selected.start}" /></label>
      <label class="total-date-field"><span>End</span><input type="date" aria-label="${label} 종료일"
        data-vix-fixed-income-end min="${dates[0] || ""}" max="${dates.at(-1) || ""}" value="${selected.end}" /></label>
      <div class="total-date-actions">
        <button type="button" class="total-date-button" data-vix-fixed-income-apply>적용</button>
        <button type="button" class="total-date-button total-date-button-secondary" data-vix-fixed-income-reset>초기화</button>
      </div>
    </div>
  </div>`;
}

function buildMarketVixFixedIncomePayload(seriesKey, rangeKey) {
  const sourceItem = marketVixData?.fixedIncome?.[seriesKey];
  const isCredit = Boolean(sourceItem?.fredId) && sourceItem?.unit === "%";
  const scale = isCredit ? 100 : 1;
  const item = sourceItem ? { ...sourceItem, unit: isCredit ? "bp" : sourceItem.unit } : null;
  const ownLabels = sourceItem?.dates ?? [];
  if (!ownLabels.length) {
    return { item, labels: [], datasets: [] };
  }
  const labels = [...new Set(Object.values(marketVixData?.fixedIncome ?? {})
    .flatMap((series) => series?.dates ?? []).filter(Boolean))].sort();

  const selected = getMarketVixFixedIncomeWindow(seriesKey);
  const selectedWindow = getMarketVixSelectedWindow(
    rangeKey,
    labels,
    labels[0],
    selected.start,
    selected.end,
  );
  const selectedLabels = selectedWindow.labels;
  const dateIndex = new Map();
  ownLabels.forEach((date, index) => {
    dateIndex.set(date, index);
  });

  return {
    item,
    labels: selectedLabels,
    datasets: [
      {
        key: seriesKey,
        label: item.label,
        data: selectedLabels.map((label) => {
          const pointIndex = dateIndex.get(label);
          const value = pointIndex === undefined ? null : sourceItem.values?.[pointIndex];
          return value == null || !Number.isFinite(Number(value)) ? null : Number(value) * scale;
        }),
        borderColor: item.color ?? "#111827",
        backgroundColor: item.color ?? "#111827",
        borderWidth: 2.6,
        tension: 0.16,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHitRadius: 10,
        spanGaps: true,
      },
    ],
  };
}

function formatFixedIncomeVixValue(value, unit) {
  if (value == null || !Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  if (unit === "bp") {
    return `${numeric.toFixed(0)}bp`;
  }
  if (unit === "%") {
    return `${numeric.toFixed(2)}%`;
  }
  return numeric.toFixed(2);
}

function renderVixCreditPanel(seriesKey) {
  const source = marketVixData?.fixedIncome?.[seriesKey];
  const payload = buildMarketVixFixedIncomePayload(seriesKey, getMarketVixFixedIncomeWindow(seriesKey).range);
  const values = payload.datasets.flatMap((dataset) => dataset.data.filter(Number.isFinite));
  const latest = source?.latestValue == null ? null : source.latestValue * 100;
  const status = source?.fetchStatus === "stale" ? "수집 실패 · 이전 값 유지"
    : source?.fetchStatus === "error" || !source?.dates?.length ? "미수집" : "공개값 확인";
  return `<div class="vix-credit-panel" data-vix-credit-panel="${seriesKey}">
    <div class="vix-credit-heading">
      <h3 style="color:${source?.color ?? "#66665f"}">${source?.label ?? seriesKey}</h3>
      <strong>${formatFixedIncomeVixValue(latest, "bp")} <small>(${source?.latestDate || "-"})</small></strong>
    </div>
    ${renderVixFixedIncomeControls(seriesKey)}
    <div class="vix-credit-range">선택 구간 ${values.length ? `${formatFixedIncomeVixValue(Math.min(...values), "bp")} ~ ${formatFixedIncomeVixValue(Math.max(...values), "bp")}` : "관측값 없음"}</div>
    <div class="vix-credit-chart">${values.length ? `<canvas data-vix-credit-chart="${seriesKey}"></canvas>` : '<p class="us-price-updated">해당 구간의 공개 데이터가 없습니다.</p>'}</div>
    <div class="vix-credit-source"><a href="https://fred.stlouisfed.org/series/${source?.fredId ?? ""}" target="_blank" rel="noopener noreferrer">ICE BofA / FRED · ${source?.fredId ?? "-"}</a>
      <span>${status} · 확인 ${formatKstDateTime(source?.lastCheckedAt) || "-"} KST</span></div>
  </div>`;
}

function createMarketVixFamilyChart(canvas, rangeKey) {
  if (typeof Chart === "undefined") {
    return;
  }

  const payload = buildMarketVixFamilyPayload(rangeKey);
  const nasdaqData = buildMarketVixNasdaqSeries(payload.labels);
  const vixValues = payload.datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const nasdaqValues = nasdaqData.filter((value) => Number.isFinite(value));

  const minValue = vixValues.length ? Math.min(...vixValues) : 10;
  const maxValue = vixValues.length ? Math.max(...vixValues) : 40;
  const spread = Math.max(maxValue - minValue, 2);
  const yMin = Math.max(0, minValue - spread * 0.12);
  const yMax = maxValue + spread * 0.12;

  const nasdaqMin = nasdaqValues.length ? Math.min(...nasdaqValues) : 15000;
  const nasdaqMax = nasdaqValues.length ? Math.max(...nasdaqValues) : 25000;
  const nasdaqSpread = Math.max(nasdaqMax - nasdaqMin, 250);
  const yNasdaqMin = Math.max(0, nasdaqMin - nasdaqSpread * 0.08);
  const yNasdaqMax = nasdaqMax + nasdaqSpread * 0.08;

  const selectedTickIndexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0);
  const selectedTickSet = new Set(selectedTickIndexes);
  const chartDatasets = [
    ...payload.datasets.map((dataset) => ({
      ...dataset,
      yAxisID: "y",
    })),
    {
      key: "nasdaq100",
      label: "NASDAQ 100",
      data: nasdaqData,
      borderColor: "#f59e0b",
      backgroundColor: "#f59e0b",
      borderWidth: 3.6,
      borderDash: [10, 5],
      tension: 0.16,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: true,
      yAxisID: "yNasdaq",
    },
  ];

  const chart = new Chart(canvas, {
    type: "line",
    data: { labels: payload.labels, datasets: chartDatasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) =>
              context.dataset.yAxisID === "yNasdaq"
                ? `${context.dataset.label}: ${Number(context.parsed.y).toLocaleString("en-US", { maximumFractionDigits: 0 })}`
                : `${context.dataset.label}: ${formatVixLevel(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = selectedTickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => (selectedTickSet.has(value) ? formatRangeAxisDate(payload.labels[value], rangeKey) : ""),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatVixLevel(value),
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: "Index level",
            color: "#8d8d86",
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
        yNasdaq: {
          position: "right",
          min: yNasdaqMin,
          max: yNasdaqMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => Number(value).toLocaleString("en-US", { maximumFractionDigits: 0 }),
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: "NASDAQ 100",
            color: "#8d8d86",
          },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createMarketVixFixedIncomeChart(canvas, seriesKey, rangeKey) {
  if (typeof Chart === "undefined") {
    return;
  }

  const payload = buildMarketVixFixedIncomePayload(seriesKey, rangeKey);
  const values = payload.datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const minValue = values.length ? Math.min(...values) : 0;
  const maxValue = values.length ? Math.max(...values) : payload.item?.unit === "bp" ? 500 : 100;
  const minSpread = payload.item?.unit === "bp" ? 50 : 5;
  const spread = Math.max(maxValue - minValue, minSpread);
  const yMin = Math.max(0, minValue - spread * 0.12);
  const yMax = maxValue + spread * 0.12;

  const selectedTickIndexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0);
  const selectedTickSet = new Set(selectedTickIndexes);

  const chart = new Chart(canvas, {
    type: "line",
    data: { labels: payload.labels, datasets: payload.datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          display: payload.item?.unit !== "bp",
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) =>
              `${context.dataset.label}: ${formatFixedIncomeVixValue(context.parsed.y, payload.item?.unit)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = selectedTickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => (selectedTickSet.has(value) ? formatRangeAxisDate(payload.labels[value], rangeKey) : ""),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatFixedIncomeVixValue(value, payload.item?.unit),
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: payload.item?.unit === "bp" ? "Spread (bp)" : "Index level",
            color: "#8d8d86",
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createMarketVixMetricsChart(canvas, rangeKey) {
  if (typeof Chart === "undefined") {
    return;
  }

  const payload = buildMarketVixMetricsPayload(rangeKey);
  const levelValues = payload.datasets
    .filter((dataset) => dataset.yAxisID === "y")
    .flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const premiumValues = payload.datasets
    .filter((dataset) => dataset.yAxisID === "yPremium")
    .flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));

  const levelMin = levelValues.length ? Math.min(...levelValues) : 10;
  const levelMax = levelValues.length ? Math.max(...levelValues) : 40;
  const levelSpread = Math.max(levelMax - levelMin, 2);
  const premiumMin = premiumValues.length ? Math.min(...premiumValues) : -10;
  const premiumMax = premiumValues.length ? Math.max(...premiumValues) : 15;
  const premiumSpread = Math.max(premiumMax - premiumMin, 4);

  const selectedTickIndexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0);
  const selectedTickSet = new Set(selectedTickIndexes);

  const chart = new Chart(canvas, {
    type: "line",
    data: { labels: payload.labels, datasets: payload.datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) => {
              const suffix = context.dataset.yAxisID === "yPremium" ? "%" : "";
              return `${context.dataset.label}: ${formatVixLevel(context.parsed.y)}${suffix}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = selectedTickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => (selectedTickSet.has(value) ? formatRangeAxisDate(payload.labels[value], rangeKey) : ""),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: Math.max(0, levelMin - levelSpread * 0.12),
          max: levelMax + levelSpread * 0.12,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatVixLevel(value),
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: "VIX level",
            color: "#8d8d86",
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
        yPremium: {
          position: "right",
          min: premiumMin - premiumSpread * 0.12,
          max: premiumMax + premiumSpread * 0.12,
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${Number(value).toFixed(1)}%`,
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: "Premium / discount",
            color: "#8d8d86",
          },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createMarketVixCurveChart(canvas) {
  if (typeof Chart === "undefined") {
    return;
  }

  const curve = marketVixData?.curve ?? {};
  const labels = curve.expiries ?? [];
  const latestCurve = curve.latestCurve ?? [];
  const previousCurve = curve.previousCurve ?? [];
  const allValues = [...latestCurve, ...previousCurve].filter((value) => Number.isFinite(value));
  const minValue = allValues.length ? Math.min(...allValues) : 10;
  const maxValue = allValues.length ? Math.max(...allValues) : 30;
  const spread = Math.max(maxValue - minValue, 2);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: `Latest (${curve.latestDate || "-"})`,
          data: latestCurve,
          borderColor: "#111827",
          backgroundColor: "#111827",
          borderWidth: 2.8,
          tension: 0.18,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
        {
          label: `Previous (${curve.previousDate || "-"})`,
          data: previousCurve,
          borderColor: "#9ca3af",
          backgroundColor: "#9ca3af",
          borderWidth: 2.0,
          borderDash: [6, 4],
          tension: 0.18,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatVixLevel(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#8d8d86", maxRotation: 0, autoSkip: false },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: Math.max(0, minValue - spread * 0.12),
          max: maxValue + spread * 0.12,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatVixLevel(value),
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: "Settlement",
            color: "#8d8d86",
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function getYieldCurveRows(rates = marketMacroData?.panels?.rates?.series ?? {}) {
  const validRate = (value) => value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value));
  const toMap = (item) => new Map((item?.dates ?? []).flatMap((date, index) =>
    validRate(item.values?.[index]) ? [[date, Number(item.values[index])]] : [],
  ));
  const ten = toMap(rates.us10y);
  const thirty = toMap(rates.us30y);
  return [...ten.keys()].filter((date) => thirty.has(date)).sort().map((date) => ({
    date, ten: ten.get(date), thirty: thirty.get(date),
    spread: Number((thirty.get(date) - ten.get(date)).toFixed(3)),
  }));
}

function classifyYieldCurve(delta10, delta30) {
  if (![delta10, delta30].every(Number.isFinite)) {
    return { key: "insufficient", ...YIELD_CURVE_REGIMES.insufficient };
  }
  const slopeBp = Number((delta30 - delta10).toFixed(6));
  // Rates are published to 1bp precision; smaller moves are neutral.
  const direction = (bp) => Math.abs(bp) < 1 - 1e-6 ? 0 : Math.sign(bp);
  const tenDirection = direction(delta10);
  const thirtyDirection = direction(delta30);
  const slopeDirection = direction(slopeBp);
  const shape = slopeDirection > 0 ? "스티프닝" : slopeDirection < 0 ? "플래트닝" : "평행 이동";
  let key;
  let label;
  if (tenDirection * thirtyDirection < 0) {
    key = "mixed";
    label = `혼합 ${shape}`;
  } else {
    const move = tenDirection || thirtyDirection;
    if (!move || !slopeDirection) {
      key = "neutral";
      label = move > 0 ? "베어 평행 이동" : move < 0 ? "불 평행 이동" : "중립";
    } else {
      key = `${move > 0 ? "bear" : "bull"}_${slopeDirection > 0 ? "steepening" : "flattening"}`;
    }
  }
  return { key, ...YIELD_CURVE_REGIMES[key], ...(label ? { label } : {}), delta10, delta30, slopeBp };
}

function buildYieldCurveRegimeSeries(rows, sessions = state.totalCurveWindow) {
  const lookback = YIELD_CURVE_WINDOWS.some((item) => item.sessions === sessions) ? sessions : 21;
  return rows.map((row, index) => {
    const base = rows[index - lookback];
    return {
      ...row, baseDate: base?.date ?? null, sessions: lookback,
      ...classifyYieldCurve(
        base ? Number(((row.ten - base.ten) * 100).toFixed(6)) : null,
        base ? Number(((row.thirty - base.thirty) * 100).toFixed(6)) : null,
      ),
    };
  });
}

function formatYieldCurveBp(value) {
  return Number.isFinite(value) ? `${value > 0 ? "+" : ""}${value.toFixed(1)}bp` : "-";
}

function renderYieldCurveSummary(point) {
  const current = point ?? YIELD_CURVE_REGIMES.insufficient;
  return `<div class="total-curve-summary" aria-live="polite">
    <div class="total-curve-state" style="--regime-color:${current.color}">
      <span>10Y / 30Y 금리 국면</span><strong>${current.label}</strong>
      <small>${point?.baseDate ? `${point.baseDate} → ${point.date}` : point?.date ? `${point.date} · 비교 이력 부족` : "선택 구간 데이터 없음"}</small>
    </div>
    <dl class="total-curve-metrics">
      <div><dt>US 10Y 변화</dt><dd>${formatYieldCurveBp(point?.delta10)}</dd></div>
      <div><dt>US 30Y 변화</dt><dd>${formatYieldCurveBp(point?.delta30)}</dd></div>
      <div><dt>30Y−10Y 금리차 변화</dt><dd>${formatYieldCurveBp(point?.slopeBp)}</dd></div>
    </dl>
  </div>`;
}

function getTotalDashboardSeriesItems() {
  const items = [];

  Object.entries(marketPriceData?.items ?? {}).forEach(([key, item]) => {
    if (key === "dxy") {
      return;
    }
    items.push({
      key: `market:${key}`,
      group: "Market",
      label: item.label,
      color: item.color,
      dates: item.dates ?? [],
      values: item.values ?? [],
      formatter: "number1",
      rawLabel: item.symbol ?? item.label,
      isRate: false,
    });
  });

  Object.entries(marketMacroData?.panels ?? {}).forEach(([panelKey, panel]) => {
    if (panelKey.startsWith("liquidity_")) {
      return;
    }
    Object.entries(panel.series ?? {}).forEach(([seriesKey, item]) => {
      if (panelKey === "fx_dashboard" && seriesKey === "dxy") {
        return;
      }
      const isPercentSeries = panelKey === "rates" || panelKey === "policy" || panelKey === "gdp";
      const published = panelKey === "gdp" ? alignPublishedMacroSeries(item, "gdp") : item;
      items.push({
        key: `macro:${panelKey}:${seriesKey}`,
        group: panel.title,
        label: item.name,
        color: item.color,
        dates: published.dates ?? [],
        values: published.values ?? [],
        releasePoints: published.releasePoints,
        releaseAligned: published.releaseAligned,
        formatter: panel.formatter ?? "number1",
        rawLabel: item.name,
        isRate: isPercentSeries,
        fillForward: panelKey === "gdp" || item.fillForward === true || panel.fillMissing === "forward",
      });
    });
  });

  const curveRows = getYieldCurveRows();
  if (curveRows.length) {
    items.push({
      key: "macro:rates:us30y_minus_us10y",
      group: "Rates",
      label: "US 30Y - 10Y",
      color: "#475569",
      dates: curveRows.map((row) => row.date),
      values: curveRows.map((row) => row.spread),
      formatter: "percent2",
      rawLabel: "US 30Y - 10Y",
      isRate: true,
      chartType: "bar",
    });
  }

  [
    buildMacroIndicatorDashboardItem({
      key: "indicator:headline_cpi_yoy",
      label: "CPI YoY",
      seriesKey: "headline_cpi",
      kind: "yoy",
      color: "#7c3aed",
      historicalReference: true,
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:core_cpi_yoy",
      label: "Core CPI YoY",
      seriesKey: "core_cpi",
      kind: "yoy",
      color: "#db2777",
      historicalReference: true,
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:headline_pce_yoy",
      label: "PCE YoY",
      seriesKey: "headline_pce",
      kind: "yoy",
      color: "#0f766e",
      historicalReference: true,
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:core_pce_yoy",
      label: "Core PCE YoY",
      seriesKey: "core_pce",
      kind: "yoy",
      color: "#14b8a6",
      historicalReference: true,
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:final_demand_ppi_yoy",
      label: "PPI YoY",
      seriesKey: "final_demand_ppi",
      kind: "yoy",
      color: "#f97316",
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:core_ppi_yoy",
      label: "Core PPI YoY",
      seriesKey: "core_ppi",
      kind: "yoy",
      color: "#dc2626",
    }),
  ].filter(Boolean).forEach((item) => {
    items.push({
      key: item.key,
      group: "Macro Indicators",
      label: item.label,
      color: item.color,
      dates: item.dates,
      values: item.values,
      formatter: item.formatter,
      rawLabel: item.label,
      isRate: true,
      fillForward: item.fillForward === true,
      releaseAligned: item.releaseAligned,
      releasePoints: item.releasePoints,
    });
  });

  return items.map((item, index) => ({
    ...item,
    color: TOTAL_DASHBOARD_COLOR_BY_KEY[item.key] ?? item.color ?? yearColors[index % yearColors.length],
  }));
}

function getTotalDashboardSelectedItems() {
  const selected = new Set(state.totalDashboardSelection ?? []);
  return getTotalDashboardSeriesItems().filter((item) => selected.has(item.key));
}

function getTotalDashboardBounds() {
  const items = getTotalDashboardSelectedItems();
  const allDates = [...new Set(items.flatMap((item) => item.dates))].sort();
  return {
    min: allDates[0] ?? "",
    max: allDates[allDates.length - 1] ?? "",
    labels: allDates,
  };
}

function buildTotalDashboardPayload(rangeKey) {
  const items = getTotalDashboardSelectedItems();
  const allDates = [...new Set(items.flatMap((item) => item.dates))].sort();
  if (!allDates.length) {
    return { labels: [], datasets: [] };
  }

  const latestDate = allDates[allDates.length - 1];
  const derivedStartDate = shiftDateByRange(latestDate, rangeKey, allDates[0], allDates);
  const customStart = state.totalDashboardCustomStart || derivedStartDate;
  const customEnd = state.totalDashboardCustomEnd || latestDate;
  const selectedLabels = allDates.filter((label) => label >= customStart && label <= customEnd);

  const datasets = items.filter((item) => item.chartType !== "bar").map((item) => {
    const dateIndex = new Map();
    item.dates.forEach((date, index) => {
      dateIndex.set(date, index);
    });

    const baseDate = selectedLabels.find((label) => dateIndex.has(label));
    const baseIndex = baseDate ? dateIndex.get(baseDate) : null;
    const baseValue = baseIndex !== null && baseIndex !== undefined ? item.values[baseIndex] : null;
    const priorValue = item.fillForward ? macroValueBefore(item, selectedLabels[0]) : null;
    let carriedRawValue = priorValue;

    const data = selectedLabels.map((label) => {
      const pointIndex = dateIndex.get(label);
      const pointValue = pointIndex === undefined ? null : item.values[pointIndex];
      if (Number.isFinite(pointValue) && item.fillForward) {
        carriedRawValue = pointValue;
      }
      if (!Number.isFinite(pointValue)) {
        if (item.fillForward && Number.isFinite(carriedRawValue)) {
          if (item.isRate) {
            return carriedRawValue;
          }
          if (Number.isFinite(baseValue)) {
            return Number(((carriedRawValue / baseValue) * 100).toFixed(2));
          }
        }
        return null;
      }
      if (item.isRate) {
        return pointValue;
      }
      if (!Number.isFinite(baseValue)) {
        return null;
      }
      return Number(((pointValue / baseValue) * 100).toFixed(2));
    });
    carriedRawValue = priorValue;
    const rawDisplayValues = selectedLabels.map((label) => {
      const pointIndex = dateIndex.get(label);
      const pointValue = pointIndex === undefined ? null : item.values[pointIndex];
      if (Number.isFinite(pointValue)) {
        if (item.fillForward) {
          carriedRawValue = pointValue;
        }
        return pointValue;
      }
      return item.fillForward && Number.isFinite(carriedRawValue) ? carriedRawValue : null;
    });
    const estimateDates = new Set((item.releasePoints ?? []).filter((point) => point.estimate).map((point) => point.date));

    return {
      key: item.key,
      label: item.label,
      data,
      rawDates: item.dates,
      rawValues: item.values,
      rawDisplayValues,
      releasePoints: item.releasePoints,
      rawFormatter: item.formatter,
      borderColor: item.color,
      backgroundColor: item.color,
      borderWidth: item.group === "Market" ? 2.6 : 2.2,
      borderDash: item.isRate ? [7, 5] : [],
      stepped: item.releaseAligned ? "before" : false,
      tension: 0.18,
      pointRadius: (context) => estimateDates.has(selectedLabels[context.dataIndex]) ? 4 : 0,
      pointStyle: (context) => estimateDates.has(selectedLabels[context.dataIndex]) ? "triangle" : "circle",
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: true,
      yAxisID: item.isRate ? "yYield" : "y",
      isRate: item.isRate,
    };
  });

  return { labels: selectedLabels, datasets };
}

function buildTotalDashboardBarPayload(rangeKey) {
  const totalPayload = buildTotalDashboardPayload(rangeKey);
  const regimeByDate = new Map(buildYieldCurveRegimeSeries(getYieldCurveRows()).map((point) => [point.date, point]));
  const regimes = totalPayload.labels.map((date) => regimeByDate.get(date) ?? null);
  const barItems = getTotalDashboardSelectedItems().filter((item) => item.chartType === "bar");
  const datasets = barItems.map((item) => {
    const valuesByDate = new Map(
      item.dates.map((date, index) => [date, Number(item.values[index])]),
    );
    const data = totalPayload.labels.map((date) => {
      const value = valuesByDate.get(date);
      return Number.isFinite(value) ? value : null;
    });
    return {
      label: item.label,
      data,
      color: item.color,
      formatter: item.formatter,
    };
  });
  return { labels: totalPayload.labels, datasets, regimes };
}

function fitTotalDashboardDateTicks(indexes, width) {
  const count = Math.min(indexes.length, Math.max(2, Math.floor((width - 100) / 70)));
  if (indexes.length <= count) return indexes;
  return Array.from({ length: count }, (_, index) => indexes[Math.round(index * (indexes.length - 1) / (count - 1))]);
}

function buildDailyYieldPayload(kind) {
  const acm = kind === "acm";
  const data = marketMacroData?.[acm ? "acmTermPremium" : "dailyYieldDecomposition"];
  const components = acm ? [
    { key: "termPremium", label: "ACM 기간 프리미엄", color: "#d97706" },
    { key: "expectedRate", label: "기대 단기금리 평균", color: "#2563eb" },
    { key: "modelYield", label: "ACM 모형 금리", color: "#171717" },
  ] : [
    { key: "real", label: "TIPS 실질금리", color: "#0f766e" },
    { key: "bei", label: "BEI 인플레이션 보상", color: "#2563eb" },
    { key: "nominal", label: "10Y 명목금리", color: "#171717" },
  ];
  const allRows = (data?.dates ?? []).flatMap((date, index) => {
    const values = components.map(({ key }) => data.series?.[key]?.[index]);
    if (!values.every((value) => typeof value === "number" && Number.isFinite(value))) return [];
    return [{ date, ...Object.fromEntries(components.map(({ key }, i) => [key, values[i]])) }];
  });
  const dates = allRows.map((row) => row.date);
  const start = dates.length ? shiftDateByRange(dates.at(-1), state.dailyYieldRange, dates[0], dates) : "";
  const rows = allRows.filter((row) => row.date >= start);
  const stacked = !acm && state.dailyYieldMode === "stacked";
  const hidden = acm ? state.acmYieldHidden : state.dailyYieldHidden;
  const datasets = components.map((item, index) => ({
    label: item.label, componentKey: item.key,
    hidden: !stacked && (hidden ?? []).includes(item.key),
    rawValues: rows.map((row) => row[item.key]),
    data: rows.map((row) => stacked && index === 1 ? row.real + row.bei : row[item.key]),
    borderColor: item.color, backgroundColor: `${item.color}55`,
    borderWidth: index === 2 ? 2 : 1.7,
    fill: stacked && index < 2 ? (index === 0 ? "origin" : 0) : false,
    pointRadius: 0, pointHoverRadius: 3, tension: 0, spanGaps: false,
    order: index === 2 ? 0 : index + 1,
  }));
  return { data, rows, labels: rows.map((row) => row.date), datasets, stacked };
}

function renderDailyYieldPanels() {
  const rangeButtons = (marketMacroData.ranges ?? []).map((range) => `<button type="button" class="m7-range-chip${state.dailyYieldRange === range.key ? " active" : ""}" data-daily-yield-range="${range.key}" aria-pressed="${state.dailyYieldRange === range.key}">${range.label}</button>`).join("");
  return ["daily", "acm"].map((kind) => {
    const acm = kind === "acm";
    const { data, rows, datasets, stacked } = buildDailyYieldPayload(kind);
    const latest = rows.at(-1);
    return `<section class="total-spread-panel yield-decomposition-panel daily-yield-panel">
      <div class="total-spread-head">
        <div><h3>${acm ? "10Y 기간 프리미엄 · ACM" : "10Y 명목금리 · 실질금리 + BEI"}</h3>
          <p>${acm ? "뉴욕 연준 ACM · 일별 추정" : "FRED · 동일 날짜 일별 관측"} · 기준 ${latest?.date || "-"}</p></div>
        <div class="yield-decomposition-controls">
          <div class="m7-range-row" role="group" aria-label="일별 금리 기간">${rangeButtons}</div>
          ${acm ? "" : `<div class="total-curve-window" role="group" aria-label="일별 금리 표시 방식">
            <button type="button" data-daily-yield-mode="stacked" aria-pressed="${stacked}">누적 분해</button>
            <button type="button" data-daily-yield-mode="lines" aria-pressed="${!stacked}">개별 추이</button></div>`}
        </div>
      </div>
      ${latest ? `<dl class="yield-decomposition-metrics">${datasets.map((item) => `<div><dt>${item.label}</dt><dd style="color:${item.borderColor}">${latest[item.componentKey].toFixed(2)}%</dd></div>`).join("")}</dl>
        <div class="total-curve-legend yield-decomposition-legend" role="group" aria-label="${acm ? "ACM" : "일별 금리"} 요소">${datasets.map((item) => stacked
          ? `<span><i style="background:${item.borderColor}"></i>${item.label}</span>`
          : `<label><input type="checkbox" data-daily-yield-component="${item.componentKey}" data-yield-kind="${kind}" style="accent-color:${item.borderColor}" ${item.hidden ? "" : "checked"}><i style="background:${item.borderColor}"></i>${item.label}</label>`).join("")}</div>
        <div class="yield-decomposition-chart"><canvas data-daily-yield="${kind}" role="img" aria-label="${acm ? "10년 ACM 기간 프리미엄 일별 추이" : "10년 명목금리 실질금리와 인플레이션 보상 분해"}"></canvas></div>`
        : `<p class="empty-state">원천 데이터 수신 대기</p>`}
      <details class="yield-decomposition-notes"><summary>산식 · 출처 · 한계</summary>
        ${acm ? `<p>ACM 모형 금리 = 향후 10년 기대 단기금리 평균 + 기간 프리미엄. 기간 프리미엄은 관측값이 아닌 모형 추정치이며 음수가 될 수 있습니다. 과거 값도 재추정될 수 있습니다.</p>
          <p>위의 TIPS + BEI 분해와 독립적인 모형입니다. ACM 기간 프리미엄을 위 구성요소에 다시 더하지 않습니다. ACM 제로쿠폰 모형 금리는 Treasury 파 수익률과 기준이 다릅니다.</p>
          <a href="https://www.newyorkfed.org/research/data_indicators/term-premia-tabs" target="_blank" rel="noopener noreferrer">뉴욕 연준 · ACM</a>
          <a href="https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls" target="_blank" rel="noopener noreferrer">원본 Excel · ACM Daily</a>`
        : `<p>10Y 명목금리(DGS10) = TIPS 실질금리(DFII10) + BEI(T10YIE). BEI는 순수 기대인플레이션이 아니라 인플레이션 위험·유동성 프리미엄 등이 포함된 인플레이션 보상입니다. TIPS 실질금리도 DKW의 기대 실질금리와 다릅니다.</p>
          <p>원천 최신일: 명목 ${data?.sourceDates?.nominal || "-"} · 실질 ${data?.sourceDates?.real || "-"} · BEI ${data?.sourceDates?.bei || "-"}. 세 수치가 모두 공개된 동일 날짜만 합산합니다. 원천 반올림에 따른 미세한 차이는 유지합니다.</p>
          <a href="https://fred.stlouisfed.org/series/DGS10" target="_blank" rel="noopener noreferrer">FRED · 명목금리</a>
          <a href="https://fred.stlouisfed.org/series/DFII10" target="_blank" rel="noopener noreferrer">FRED · TIPS 실질금리</a>
          <a href="https://fred.stlouisfed.org/series/T10YIE" target="_blank" rel="noopener noreferrer">FRED · BEI</a>`}
        <p>미국 영업일 데이터이며 발표 지연·휴일의 미공개 구간은 임의 연장하지 않습니다. 수집 실패 시 마지막 정상 관측일을 유지합니다.</p>
      </details>
    </section>`;
  }).join("");
}

function createDailyYieldChart(canvas) {
  if (typeof Chart === "undefined") return;
  const payload = buildDailyYieldPayload(canvas.dataset.dailyYield);
  const range = state.dailyYieldRange;
  const chart = new Chart(canvas, {
    type: "line", data: { labels: payload.labels, datasets: payload.datasets },
    options: {
      responsive: true, maintainAspectRatio: false, animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: { legend: { display: false }, tooltip: { callbacks: {
        label: (context) => `${context.dataset.label}: ${context.dataset.rawValues[context.dataIndex].toFixed(3)}%`,
      } } },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = fitTotalDashboardDateTicks(buildRegularDateTickIndexes(payload.labels, range), axis.chart.width).map((index) => ({ value: index }));
          },
          ticks: { autoSkip: false, maxRotation: 0, color: "#77776f", callback: (value) => formatRangeAxisDate(payload.labels[value], range) },
        },
        y: { beginAtZero: true, ticks: { maxTicksLimit: 7, callback: (value) => `${Number(value).toFixed(1)}%`, color: "#77776f" }, grid: { color: "rgba(70,70,66,0.10)" } },
      },
    },
  });
  charts.push(chart);
}

function getYieldDecompositionRows(data = marketMacroData?.yieldDecomposition) {
  const fields = ["expectedReal", "expectedInflation", "realTermPremium", "inflationRiskPremium", "marketYield", "modelYield"];
  return (data?.dates ?? []).flatMap((date, index) => {
    const values = fields.map((key) => data.series?.[key]?.[index]);
    if (!values.every((value) => typeof value === "number" && Number.isFinite(value))) return [];
    const row = Object.fromEntries(fields.map((key, position) => [key, values[position]]));
    const termPremium = row.realTermPremium + row.inflationRiskPremium;
    return [{ date, ...row, termPremium, residualBp: (row.marketYield - row.modelYield) * 100 }];
  });
}

function buildYieldDecompositionPayload(rangeKey, mode = state.yieldDecompositionMode) {
  const allRows = getYieldDecompositionRows();
  const allDates = allRows.map((row) => row.date);
  const end = allDates.at(-1);
  const start = end ? shiftDateByRange(end, rangeKey, allDates[0], allDates) : "";
  const rows = allRows.filter((row) => row.date >= start);
  const stacked = mode === "stacked";
  const components = [
    { key: "expectedReal", label: "기대 실질금리", color: "#0f766e", shade: "rgba(15,118,110,0.48)" },
    { key: "expectedInflation", label: "기대 인플레이션", color: "#2563eb", shade: "rgba(37,99,235,0.40)" },
    { key: "termPremium", label: "기간 프리미엄", color: "#d97706", shade: "rgba(217,119,6,0.48)" },
  ];
  const datasets = components.map((item, index) => ({
    label: item.label,
    componentKey: item.key,
    hidden: !stacked && (state.yieldDecompositionHidden ?? []).includes(item.key),
    rawValues: rows.map((row) => row[item.key]),
    // Explicit cumulative boundaries preserve the algebraic sum even when a component is negative.
    data: rows.map((row) => stacked
      ? components.slice(0, index + 1).reduce((sum, component) => sum + row[component.key], 0)
      : row[item.key]),
    borderColor: item.color,
    backgroundColor: item.shade,
    borderWidth: stacked ? 1 : 1.8,
    fill: stacked ? (index === 0 ? "origin" : index - 1) : false,
    pointRadius: 0,
    pointHoverRadius: 3,
    tension: 0,
    spanGaps: false,
    order: index + 1,
  }));
  datasets.push({
    label: "시장금리 (DKW 원본)",
    componentKey: "marketYield",
    hidden: !stacked && (state.yieldDecompositionHidden ?? []).includes("marketYield"),
    data: rows.map((row) => row.marketYield),
    rawValues: rows.map((row) => row.marketYield),
    borderColor: "#171717", backgroundColor: "#171717",
    borderWidth: 2, fill: false, pointRadius: 0, pointHoverRadius: 3, tension: 0, order: 0,
  });
  return { labels: rows.map((row) => row.date), rows, datasets };
}

function renderYieldDecompositionPanel() {
  const data = marketMacroData?.yieldDecomposition;
  const payload = buildYieldDecompositionPayload(state.yieldDecompositionRange);
  const latest = payload.rows.at(-1);
  const rate = (value) => Number.isFinite(value) ? `${value.toFixed(2)}%` : "-";
  const metrics = latest ? [
    ["기대 실질금리", rate(latest.expectedReal), "#0f766e"],
    ["기대 인플레이션", rate(latest.expectedInflation), "#2563eb"],
    ["기간 프리미엄", rate(latest.termPremium), "#d97706"],
    ["모형 합계", rate(latest.modelYield), "#555550"],
    ["시장금리 · 원본", rate(latest.marketYield), "#171717"],
    ["차이 · 시장−모형", formatYieldCurveBp(latest.residualBp), "#555550"],
  ] : [];
  return `<section class="total-spread-panel yield-decomposition-panel" aria-labelledby="yield-decomposition-title">
    <div class="total-spread-head">
      <div>
        <h3 id="yield-decomposition-title">10Y 명목금리 분해</h3>
        <p>DKW 단일 모델 · 관측 기준 ${data?.updatedAt || "-"} · 일별 관측 / 월간 공개</p>
      </div>
      <div class="yield-decomposition-controls">
        <div class="m7-range-row" role="group" aria-label="금리 분해 기간">
          ${(marketMacroData.ranges ?? []).map((range) => `<button type="button" class="m7-range-chip${state.yieldDecompositionRange === range.key ? " active" : ""}" data-yield-range="${range.key}" aria-pressed="${state.yieldDecompositionRange === range.key}">${range.label}</button>`).join("")}
        </div>
        <div class="total-curve-window" role="group" aria-label="금리 분해 표시 방식">
          <button type="button" data-yield-mode="stacked" aria-pressed="${state.yieldDecompositionMode === "stacked"}">누적 분해</button>
          <button type="button" data-yield-mode="lines" aria-pressed="${state.yieldDecompositionMode === "lines"}">개별 추이</button>
        </div>
      </div>
    </div>
    ${latest ? `<dl class="yield-decomposition-metrics">${metrics.map(([label, value, color]) => `<div><dt>${label}</dt><dd style="color:${color}">${value}</dd></div>`).join("")}</dl>
      <div class="total-curve-legend yield-decomposition-legend" role="group" aria-label="금리 분해 요소">${payload.datasets.map((dataset) => state.yieldDecompositionMode === "lines"
        ? `<label><input type="checkbox" data-yield-component="${dataset.componentKey}" style="accent-color:${dataset.borderColor}" ${dataset.hidden ? "" : "checked"}><i style="background:${dataset.borderColor}"></i>${dataset.label}</label>`
        : `<span><i style="background:${dataset.borderColor}"></i>${dataset.label}</span>`).join("")}</div>
      <div class="yield-decomposition-chart"><canvas data-yield-decomposition="10y" role="img" aria-label="10년 명목금리의 기대 실질금리, 기대 인플레이션, 기간 프리미엄 분해"></canvas></div>`
      : `<p class="empty-state">금리 분해 데이터가 아직 없습니다.</p>`}
    <details class="yield-decomposition-notes">
      <summary>산식 · 출처 · 한계</summary>
      <p>모형 금리 = 향후 10년 평균 기대 단기 실질금리 + 기대 인플레이션 + 기간 프리미엄. 기간 프리미엄은 DKW 실질 기간 프리미엄과 인플레이션 위험 프리미엄의 합입니다. 기대 실질금리는 TIPS 금리 자체가 아닙니다.</p>
      <p>시장금리는 DKW 원본의 10년 제로쿠폰 금리로, 상단 Treasury 10Y(파 수익률)와 기준이 다릅니다. 시장−모형 차이는 별도 표시하며 구성요소에 억지로 배분하지 않습니다. 음수 구성요소도 부호를 유지합니다.</p>
      <p>월간 공개 자료로 최신 관측일까지 표시합니다. 최근 미공개 기간은 연장하지 않습니다. 과거 수치도 재추정되는 연구 자료이며 당시 추정치를 복원한 데이터가 아닙니다.</p>
      <a href="https://www.federalreserve.gov/econres/notes/feds-notes/tips-from-tips-update-and-discussions-20190521.html" target="_blank" rel="noopener noreferrer">Federal Reserve · DKW 산식</a>
      <a href="https://www.federalreserve.gov/econres/notes/feds-notes/DKW_updates.csv" target="_blank" rel="noopener noreferrer">원본 CSV</a>
    </details>
  </section>`;
}

function createYieldDecompositionChart(canvas) {
  if (typeof Chart === "undefined") return;
  const range = state.yieldDecompositionRange;
  const payload = buildYieldDecompositionPayload(range);
  const chart = new Chart(canvas, {
    type: "line",
    data: { labels: payload.labels, datasets: payload.datasets },
    options: {
      responsive: true, maintainAspectRatio: false, animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          itemSort: (a, b) => a.datasetIndex - b.datasetIndex,
          callbacks: {
            label: (context) => `${context.dataset.label}: ${context.dataset.rawValues[context.dataIndex].toFixed(3)}%`,
            afterBody: (items) => {
              const row = payload.rows[items[0]?.dataIndex];
              return row ? [
                `모형 합계: ${row.modelYield.toFixed(3)}%`,
                `시장−모형: ${formatYieldCurveBp(row.residualBp)}`,
                `기간 프리미엄 세부: 실질 ${row.realTermPremium.toFixed(3)}%p + 물가위험 ${row.inflationRiskPremium.toFixed(3)}%p`,
              ] : [];
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = fitTotalDashboardDateTicks(buildRegularDateTickIndexes(payload.labels, range), axis.chart.width).map((index) => ({ value: index }));
          },
          ticks: { autoSkip: false, maxRotation: 0, color: "#77776f", callback: (value) => formatRangeAxisDate(payload.labels[value], range) },
        },
        y: {
          beginAtZero: true,
          title: { display: true, text: "금리 / 기여도 (%)", color: "#77776f" },
          ticks: { maxTicksLimit: 7, callback: (value) => `${Number(value).toFixed(1)}%`, color: "#77776f" },
          grid: { color: "rgba(70,70,66,0.10)" },
        },
      },
    },
  });
  charts.push(chart);
}

function createTotalDashboardChart(canvas, rangeKey) {
  if (typeof Chart === "undefined") {
    return;
  }

  const payload = buildTotalDashboardPayload(rangeKey);
  const leftValues = payload.datasets
    .filter((dataset) => !dataset.isRate)
    .flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const rightValues = payload.datasets
    .filter((dataset) => dataset.isRate)
    .flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const hasRightAxis = rightValues.length > 0;
  const minValue = leftValues.length ? Math.min(...leftValues) : 80;
  const maxValue = leftValues.length ? Math.max(...leftValues) : 180;
  const yMin = Math.floor((minValue - 5) / 10) * 10;
  const yMax = Math.ceil((maxValue + 5) / 10) * 10;

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: payload.datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) => {
              const dataset = context.dataset;
              const chartIndex = context.dataIndex;
              const rawValue = dataset.rawDisplayValues?.[chartIndex] ?? null;
              const rawText = Number.isFinite(rawValue) ? formatMacroValue(rawValue, dataset.rawFormatter) : "-";
              if (dataset.isRate) {
                return `${dataset.label}: ${rawText}${macroReleaseTooltip(dataset, context.label)}`;
              }
              const normalized = context.parsed.y;
              return Number.isFinite(normalized)
                ? `${dataset.label}: ${normalized.toFixed(1)} | raw ${rawText}`
                : `${dataset.label}: - | raw ${rawText}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = fitTotalDashboardDateTicks(buildRegularDateTickIndexes(payload.labels, rangeKey), axis.chart.width)
              .map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => formatRangeAxisDate(payload.labels[value], rangeKey),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${value}`,
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: "Start = 100",
            color: "#8d8d86",
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
        yYield: {
          display: hasRightAxis,
          position: "right",
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${Number(value).toFixed(2)}%`,
            maxTicksLimit: 6,
          },
          title: {
            display: hasRightAxis,
            text: "Rate / Inflation (%)",
            color: "#8d8d86",
          },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createTotalDashboardSpreadChart(canvas, rangeKey) {
  if (typeof Chart === "undefined") {
    return;
  }

  const payload = buildTotalDashboardBarPayload(rangeKey);
  const values = payload.datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  if (!payload.labels.length || !values.length) {
    return;
  }

  const maxAbsoluteValue = Math.max(...values.map((value) => Math.abs(value)), 0.05);
  const axisLimit = Math.ceil(maxAbsoluteValue * 1.18 * 100) / 100;
  const tickIndexes = buildRegularDateTickIndexes(payload.labels, rangeKey);

  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: payload.labels,
      datasets: payload.datasets.map((dataset) => ({
        label: dataset.label,
        data: dataset.data,
        backgroundColor: payload.regimes.map((point) => point?.color ?? YIELD_CURVE_REGIMES.insufficient.color),
        borderColor: payload.regimes.map((point) => point?.color ?? YIELD_CURVE_REGIMES.insufficient.color),
        borderWidth: 0.4,
        borderSkipped: false,
        categoryPercentage: 1,
        barPercentage: 0.9,
        maxBarThickness: 10,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${Number(context.parsed.y).toFixed(2)}%p`,
            afterLabel: (context) => {
              const point = payload.regimes[context.dataIndex];
              if (!point) return [];
              if (!point.baseDate) return [point.label];
              return [
                point.label,
                `US 10Y ${point.ten.toFixed(2)}% (${formatYieldCurveBp(point.delta10)})`,
                `US 30Y ${point.thirty.toFixed(2)}% (${formatYieldCurveBp(point.delta30)})`,
                `30Y−10Y 변화 ${formatYieldCurveBp(point.slopeBp)}`,
                `${point.baseDate} 대비 · ${point.sessions}개 공통 관측일`,
              ];
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = fitTotalDashboardDateTicks(tickIndexes, axis.chart.width).map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => formatRangeAxisDate(payload.labels[value], rangeKey),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: -axisLimit,
          max: axisLimit,
          ticks: {
            color: "#8d8d86",
            maxTicksLimit: 5,
            callback: (value) => `${Number(value).toFixed(2)}%p`,
          },
          title: {
            display: true,
            text: "30Y - 10Y (%p)",
            color: "#8d8d86",
          },
          grid: {
            color: (context) =>
              context.tick.value === 0 ? "rgba(72, 72, 66, 0.58)" : "rgba(70, 70, 66, 0.10)",
            lineWidth: (context) => (context.tick.value === 0 ? 1.3 : 1),
          },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function getMarketMacroPanel(panelKey) {
  return marketMacroData?.panels?.[panelKey] ?? null;
}

function getFxCurrencyOption(currencyKey) {
  return FX_CURRENCY_OPTIONS.find((option) => option.key === currencyKey) ?? null;
}

function getFxUsdValue(currencyKey, rawValue) {
  if (currencyKey === "USD") {
    return 1;
  }
  const option = getFxCurrencyOption(currencyKey);
  const numeric = Number(rawValue);
  if (!option || !Number.isFinite(numeric) || numeric <= 0) {
    return null;
  }
  return option.quoteConvention === "unitsPerUsd" ? 1 / numeric : numeric;
}

function buildFxCrossRateChartPayload(rangeKey, customRange = null) {
  const panel = getMarketMacroPanel("fx_dashboard");
  const baseCurrency = state.fxBaseCurrency || "KRW";
  const quoteCurrency = state.fxQuoteCurrency || "USD";
  const baseOption = getFxCurrencyOption(baseCurrency);
  const quoteOption = getFxCurrencyOption(quoteCurrency);
  if (!panel || !baseOption || !quoteOption || baseCurrency === quoteCurrency) {
    return { labels: [], datasets: [], mode: "normalized" };
  }

  const baseSeries = baseOption.seriesKey ? panel.series?.[baseOption.seriesKey] : null;
  const quoteSeries = quoteOption.seriesKey ? panel.series?.[quoteOption.seriesKey] : null;
  const baseMap = new Map((baseSeries?.dates ?? []).map((date, index) => [date, baseSeries.values?.[index]]));
  const quoteMap = new Map((quoteSeries?.dates ?? []).map((date, index) => [date, quoteSeries.values?.[index]]));
  const sourceDates = baseSeries?.dates ?? quoteSeries?.dates ?? [];
  const allDates = [...new Set(sourceDates)].filter((date) => {
    const baseRaw = baseCurrency === "USD" ? 1 : baseMap.get(date);
    const quoteRaw = quoteCurrency === "USD" ? 1 : quoteMap.get(date);
    return Number.isFinite(getFxUsdValue(baseCurrency, baseRaw)) && Number.isFinite(getFxUsdValue(quoteCurrency, quoteRaw));
  }).sort();
  if (!allDates.length) {
    return { labels: [], datasets: [], mode: "normalized" };
  }

  const latestDate = allDates[allDates.length - 1];
  const customStart = customRange?.start || "";
  const customEnd = customRange?.end || "";
  const startDate = customStart || shiftDateByRange(latestDate, rangeKey, marketMacroData?.startDate ?? "1971-01-01", allDates);
  const labels = allDates.filter((date) => date >= startDate && (!customEnd || date <= customEnd));
  const rawCrossRates = labels.map((date) => {
    const baseRaw = baseCurrency === "USD" ? 1 : baseMap.get(date);
    const quoteRaw = quoteCurrency === "USD" ? 1 : quoteMap.get(date);
    const baseUsdValue = getFxUsdValue(baseCurrency, baseRaw);
    const quoteUsdValue = getFxUsdValue(quoteCurrency, quoteRaw);
    if (!Number.isFinite(baseUsdValue) || !Number.isFinite(quoteUsdValue) || quoteUsdValue === 0) {
      return null;
    }
    return baseUsdValue / quoteUsdValue;
  });
  const baseValue = rawCrossRates.find((value) => Number.isFinite(value) && value > 0);
  const data = rawCrossRates.map((value) => (
    Number.isFinite(value) && Number.isFinite(baseValue) && baseValue > 0
      ? Number(((value / baseValue) * 100).toFixed(2))
      : null
  ));

  return {
    labels,
    datasets: [{
      key: `${baseCurrency}_${quoteCurrency}`,
      label: `${baseCurrency} / ${quoteCurrency}`,
      data,
      borderColor: "#111827",
      backgroundColor: "#111827",
      borderWidth: 2.8,
      tension: 0.18,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: true,
    }],
    mode: "normalized",
  };
}

function getMarketMacroRange(panelKey) {
  return state.marketMacroRanges?.[panelKey] ?? marketMacroData.defaultRange ?? "max";
}

function getMarketMacroSelection(panelKey) {
  const selected = state.marketMacroSelections?.[panelKey];
  if (Array.isArray(selected) && selected.length) {
    return selected;
  }
  return Object.keys(getMarketMacroPanel(panelKey)?.series ?? {});
}

function getMarketMacroCustomRange(panelKey) {
  return state.marketMacroCustomRanges?.[panelKey] ?? { start: "", end: "" };
}

function buildMarketMacroPanelCard({ key, canvas = key, className = "" }, rangeSource) {
  const panel = getMarketMacroPanel(key);
  if (!panel) {
    return "";
  }
  const selectedSeries = new Set(getMarketMacroSelection(key));
  const customRange = getMarketMacroCustomRange(key);
  const seriesChips = Object.entries(panel.series ?? {})
    .map(
      ([seriesKey, item]) => `
        <button
          type="button"
          class="m7-range-chip macro-dashboard-chip${selectedSeries.has(seriesKey) ? " active" : ""}"
          data-market-macro-series="${seriesKey}"
          data-market-macro-panel="${key}"
        >
          <i class="macro-series-dot" style="background:${item.color}"></i>
          ${item.name}
        </button>`,
    )
    .join("");
  const customDateMarkup = `
        <div class="total-date-row market-macro-date-row">
          <label class="total-date-field">
            Start
            <input type="date" value="${customRange.start || ""}" data-market-macro-custom-start="${key}">
          </label>
          <label class="total-date-field">
            End
            <input type="date" value="${customRange.end || ""}" data-market-macro-custom-end="${key}">
          </label>
          <div class="total-date-actions">
            <button type="button" class="total-date-button" data-market-macro-custom-apply="${key}">Apply</button>
            <button type="button" class="total-date-button total-date-button-secondary" data-market-macro-custom-reset="${key}">Reset</button>
          </div>
        </div>
      `;
  return `
    <article class="cloud-panel macro-panel ${className}">
      <div class="us-panel-head">
        <div>
          <h3>${panel.title}</h3>
          <p>${panel.subtitle}</p>
        </div>
        <div class="m7-range-row">
          ${rangeSource
            .map(
              (range) => `
                <button
                  type="button"
                  class="m7-range-chip${getMarketMacroRange(key) === range.key ? " active" : ""}"
                  data-market-macro-range="${range.key}"
                  data-market-macro-panel="${key}"
                >
                  ${range.label}
                </button>`,
            )
            .join("")}
        </div>
      </div>
      <div class="macro-panel-meta">
        <span>${panel.source ?? ""}</span>
        <span>${panel.yAxisLabel ?? (panel.mode === "normalized" ? "Start = 100" : "Raw level")}</span>
      </div>
      <div class="market-macro-series-row">
        ${seriesChips}
      </div>
      ${customDateMarkup}
      <div class="macro-chart-wrap">
        <canvas data-market-macro="${canvas}"></canvas>
      </div>
    </article>
  `;
}

function buildDailyDateLabels(startDate, endDate) {
  const labels = [];
  const cursor = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  if (Number.isNaN(cursor.getTime()) || Number.isNaN(end.getTime())) {
    return labels;
  }
  while (cursor <= end) {
    labels.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return labels;
}

function buildMarketMacroChartPayload(panel, rangeKey, selectedKeys = null, customRange = null) {
  const selectedSet = selectedKeys?.length ? new Set(selectedKeys) : null;
  const seriesEntries = Object.entries(panel?.series ?? {}).filter(([key]) => !selectedSet || selectedSet.has(key));
  const rawAllDates = [
    ...new Set(
      seriesEntries.flatMap(([, item]) =>
        (item.dates ?? []).filter((date, index) => Number.isFinite(Number(item.values?.[index]))),
      ),
    ),
  ].sort();
  if (!rawAllDates.length) {
    return { labels: [], datasets: [], mode: panel?.mode ?? "raw" };
  }

  const allDates = panel?.fillMissing === "forward"
    ? buildDailyDateLabels(rawAllDates[0], rawAllDates[rawAllDates.length - 1])
    : rawAllDates;
  const latestDate = allDates[allDates.length - 1];
  const customStart = customRange?.start || "";
  const customEnd = customRange?.end || "";
  const startDate = customStart || shiftDateByRange(latestDate, rangeKey, marketMacroData?.startDate ?? "2017-01-01", allDates);
  const selectedLabels = allDates.filter((label) => label >= startDate && (!customEnd || label <= customEnd));

  const datasets = seriesEntries.map(([key, item]) => {
    if (panel?.fillMissing === "forward") {
      const sourceDates = item.dates ?? [];
      const sourceValues = item.values ?? [];
      let sourceIndex = 0;
      let carriedValue = null;
      const rawData = selectedLabels.map((label) => {
        while (sourceIndex < sourceDates.length && sourceDates[sourceIndex] <= label) {
          const nextValue = sourceValues[sourceIndex];
          if (Number.isFinite(nextValue)) {
            carriedValue = nextValue;
          }
          sourceIndex += 1;
        }
        return Number.isFinite(carriedValue) ? Number(carriedValue) : null;
      });
      const baseValue = rawData.find((value) => Number.isFinite(value));
      const data = rawData.map((pointValue) => {
        if (!Number.isFinite(pointValue)) {
          return null;
        }
        if (panel.mode === "normalized") {
          if (!Number.isFinite(baseValue)) {
            return null;
          }
          return Number(((pointValue / baseValue) * 100).toFixed(2));
        }
        return Number(pointValue);
      });

      return {
        key,
        label: item.name,
        data,
        borderColor: item.color,
        backgroundColor: item.color,
        borderWidth: 2.4,
        tension: 0,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHitRadius: 10,
        spanGaps: false,
        borderDash: item.dash ?? [],
      };
    }

    const dateIndex = new Map();
    (item.dates ?? []).forEach((date, index) => {
      dateIndex.set(date, index);
    });
    const baseDate = selectedLabels.find((label) => dateIndex.has(label));
    const baseIndex = baseDate ? dateIndex.get(baseDate) : null;
    const baseValue = baseIndex !== null && baseIndex !== undefined ? item.values?.[baseIndex] : null;

    const data = selectedLabels.map((label) => {
      const pointIndex = dateIndex.get(label);
      if (pointIndex === undefined) {
        return null;
      }
      const pointValue = item.values?.[pointIndex];
      if (!Number.isFinite(pointValue)) {
        return null;
      }
      if (panel.mode === "normalized") {
        if (!Number.isFinite(baseValue)) {
          return null;
        }
        return Number(((pointValue / baseValue) * 100).toFixed(2));
      }
      return Number(pointValue);
    });

    return {
      key,
      label: item.name,
      data,
      borderColor: item.color,
      backgroundColor: item.color,
      borderWidth: 2.4,
      tension: panel.mode === "normalized" ? 0.18 : 0.12,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: panel.mode === "normalized" || panel.connectGaps === true,
      borderDash: item.dash ?? [],
    };
  });

  return { labels: selectedLabels, datasets, mode: panel.mode ?? "raw" };
}

function createMarketMacroChart(canvas, panelKey, rangeKey) {
  if (typeof Chart === "undefined") {
    return;
  }

  const panel = getMarketMacroPanel(panelKey);
  if (!panel) {
    return;
  }

  const payload = panelKey === "fx_dashboard"
    ? buildFxCrossRateChartPayload(rangeKey, getMarketMacroCustomRange(panelKey))
    : buildMarketMacroChartPayload(
      panel,
      rangeKey,
      getMarketMacroSelection(panelKey),
      getMarketMacroCustomRange(panelKey),
    );
  const allValues = payload.datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 100;

  let yMin;
  let yMax;
  if (panel.mode === "normalized") {
    yMin = Math.floor((minValue - 5) / 10) * 10;
    yMax = Math.ceil((maxValue + 5) / 10) * 10;
  } else {
    const spread = Math.max(maxValue - minValue, Math.abs(maxValue) * 0.15, 1);
    const padding = spread * 0.12;
    yMin = minValue >= 0 ? Math.max(0, minValue - padding) : minValue - padding;
    yMax = maxValue + padding;
  }

  const selectedTickIndexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0);
  const selectedTickSet = new Set(selectedTickIndexes);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: payload.datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${formatMacroValue(context.parsed.y, panel.formatter)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = selectedTickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => {
              if (!selectedTickSet.has(value)) {
                return "";
              }
              return formatRangeAxisDate(payload.labels[value], rangeKey);
            },
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatMacroValue(value, panel.formatter),
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: panelKey === "fx_dashboard" ? "Selected period start = 100" : panel.yAxisLabel ?? "",
            color: "#8d8d86",
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function getMarketValuationSelection() {
  const selected = state.marketValuationSelection;
  if (Array.isArray(selected) && selected.length) {
    return selected.filter((key) => marketValuationData?.series?.[key]);
  }
  return Object.keys(marketValuationData?.series ?? {});
}

function getMarketValuationBounds() {
  const dates = Object.values(marketValuationData?.series ?? {})
    .flatMap((item) => item?.dates ?? [])
    .filter(Boolean)
    .sort();
  return {
    min: dates[0] ?? marketValuationData?.startDate ?? "1981-01-01",
    max: dates[dates.length - 1] ?? marketValuationData?.updatedAt ?? "",
  };
}

function formatValuationValue(value, formatter = "number1") {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return "-";
  }
  if (formatter === "index") {
    return numeric.toFixed(1);
  }
  return numeric.toFixed(1);
}

function buildMarketValuationChartPayload(rangeKey) {
  const selectedSet = new Set(getMarketValuationSelection());
  const entries = Object.entries(marketValuationData?.series ?? {}).filter(([key]) => selectedSet.has(key));
  const allDates = [...new Set(entries.flatMap(([, item]) => item?.dates ?? []))].sort();
  if (!allDates.length) {
    return { labels: [], datasets: [] };
  }

  const latestDate = allDates[allDates.length - 1];
  const customStart = state.marketValuationCustomStart || "";
  const customEnd = state.marketValuationCustomEnd || "";
  const startDate = customStart || shiftDateByRange(latestDate, rangeKey, marketValuationData?.startDate ?? "1981-01-01", allDates);
  const endDate = customEnd || latestDate;
  const selectedLabels = allDates.filter((label) => label >= startDate && label <= endDate);

  const datasets = entries.map(([key, item]) => {
    const dateIndex = new Map();
    (item.dates ?? []).forEach((date, index) => {
      dateIndex.set(date, index);
    });
    const baseDate = selectedLabels.find((label) => dateIndex.has(label) && Number.isFinite(Number(item.values?.[dateIndex.get(label)])));
    const baseValue = baseDate ? Number(item.values?.[dateIndex.get(baseDate)]) : null;
    const normalize = item.normalize === true;
    const data = selectedLabels.map((label) => {
      const pointIndex = dateIndex.get(label);
      if (pointIndex === undefined) {
        return null;
      }
      const pointValue = Number(item.values?.[pointIndex]);
      if (!Number.isFinite(pointValue)) {
        return null;
      }
      if (normalize) {
        if (!Number.isFinite(baseValue) || baseValue === 0) {
          return null;
        }
        return Number(((pointValue / baseValue) * 100).toFixed(2));
      }
      return Number(pointValue.toFixed(4));
    });

    return {
      key,
      label: item.label,
      data,
      borderColor: item.color,
      backgroundColor: item.color,
      borderWidth: item.axis === "right" ? 2.6 : 2.8,
      tension: 0.18,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: true,
      yAxisID: item.axis === "right" ? "y1" : "y",
      formatter: item.formatter ?? "number1",
      normalize,
    };
  });

  return { labels: selectedLabels, datasets };
}

function createMarketValuationChart(canvas, rangeKey) {
  if (typeof Chart === "undefined") {
    return;
  }

  const payload = buildMarketValuationChartPayload(rangeKey);
  const leftValues = payload.datasets
    .filter((dataset) => dataset.yAxisID !== "y1")
    .flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const rightValues = payload.datasets
    .filter((dataset) => dataset.yAxisID === "y1")
    .flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const leftMin = leftValues.length ? Math.min(...leftValues) : 0;
  const leftMax = leftValues.length ? Math.max(...leftValues) : 50;
  const leftPadding = Math.max((leftMax - leftMin) * 0.12, 1);
  const rightMin = rightValues.length ? Math.min(...rightValues) : 80;
  const rightMax = rightValues.length ? Math.max(...rightValues) : 140;
  const rightPadding = Math.max((rightMax - rightMin) * 0.12, 5);
  const selectedTickIndexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0);
  const selectedTickSet = new Set(selectedTickIndexes);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: payload.datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) => {
              const suffix = context.dataset.normalize ? " (Start=100)" : "";
              return `${context.dataset.label}: ${formatValuationValue(context.parsed.y, context.dataset.formatter)}${suffix}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = selectedTickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => {
              if (!selectedTickSet.has(value)) {
                return "";
              }
              return formatRangeAxisDate(payload.labels[value], rangeKey);
            },
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: Math.max(0, leftMin - leftPadding),
          max: leftMax + leftPadding,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatValuationValue(value, "number1"),
            maxTicksLimit: 6,
          },
          title: {
            display: true,
            text: "CAPE ratio",
            color: "#8d8d86",
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
        y1: {
          position: "right",
          min: Math.max(0, rightMin - rightPadding),
          max: rightMax + rightPadding,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatValuationValue(value, "index"),
            maxTicksLimit: 6,
          },
          title: {
            display: rightValues.length > 0,
            text: "Index Start = 100",
            color: "#8d8d86",
          },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function parseCompanyMonth(monthText) {
  const [yy, mm] = monthText.split("/").map((value) => Number(value));
  return { year: 2000 + yy, month: mm };
}

function latestCompanyMonth() {
  return companies.reduce(
    (latest, company) => {
      const parsed = parseCompanyMonth(company.month);
      if (
        parsed.year > latest.year ||
        (parsed.year === latest.year && parsed.month > latest.month)
      ) {
        return parsed;
      }
      return latest;
    },
    { year: SERIES_START_YEAR, month: SERIES_START_MONTH },
  );
}

function buildMonthlyAxis() {
  const labels = [];
  const latest = latestCompanyMonth();
  let year = SERIES_START_YEAR;
  let month = SERIES_START_MONTH;

  while (year < latest.year || (year === latest.year && month <= latest.month)) {
    labels.push(`${String(year).slice(2)}/${String(month).padStart(2, "0")}`);
    month += 1;
    if (month === 13) {
      month = 1;
      year += 1;
    }
  }

  return labels;
}

function buildSeriesForAxis(values, companyMonthText) {
  const labels = buildMonthlyAxis();
  const aligned = new Array(labels.length).fill(null);
  const { year, month } = parseCompanyMonth(companyMonthText);
  const endIndex = (year - SERIES_START_YEAR) * 12 + (month - SERIES_START_MONTH);
  const startIndex = Math.max(0, endIndex - values.length + 1);

  values.forEach((value, index) => {
    const targetIndex = startIndex + index;
    if (targetIndex >= 0 && targetIndex < aligned.length) {
      aligned[targetIndex] = value;
    }
  });

  return { labels, aligned };
}

function formatRevenue(company) {
  const meta = currencyMeta[state.currency];
  const value = company.currency?.[state.currency];
  if (value === undefined || value === null) {
    return "-";
  }
  return `${meta.label}${value.toFixed(meta.decimals)}${meta.suffix}`;
}

function revenueCurrencyRatio(company) {
  if (state.currency === "NTD") {
    return 1;
  }
  const ntdValue = Number(company.currency?.NTD);
  const selectedValue = Number(company.currency?.[state.currency]);
  if (!Number.isFinite(ntdValue) || !Number.isFinite(selectedValue) || ntdValue === 0) {
    return 1;
  }
  return selectedValue / ntdValue;
}

function convertRevenueSeries(company, values) {
  const ratio = revenueCurrencyRatio(company);
  return (values ?? []).map((value) => (value === null || value === undefined ? null : Number((Number(value) * ratio).toFixed(6))));
}

function formatMarketCap(company) {
  const meta = currencyMeta[state.currency];
  const value = company.marketCap?.[state.currency];
  if (value === undefined || value === null) {
    return "-";
  }
  return `${meta.label}${value.toFixed(meta.decimals)}${meta.suffix}`;
}

function formatDelta(value) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}%`;
}

function revenueTickLabel(value) {
  const meta = currencyMeta[state.currency];
  return `${meta.label}${Number(value).toFixed(0)}${meta.suffix}`;
}

function companiesByCountry(country) {
  return companies.filter((company) => company.country === country);
}

function activeDashboardKey() {
  if (state.tab === "Taiwan") {
    return "Taiwan";
  }
  return state.tab;
}

function availableSectors() {
  if (state.tab !== "Taiwan") {
    return ["All"];
  }
  return ["All", ...new Set(companiesByCountry("Taiwan").map((company) => company.sector))];
}

function ensureValidSelection() {
  if (state.tab === "Taiwan") {
    const country = primaryTabMeta.Taiwan;
    if (!country.currencies.includes(state.currency)) {
      state.currency = country.defaultCurrency;
    }
  } else {
    state.currency = "USD";
  }
  const sectors = availableSectors();
  if (!sectors.includes(state.sector)) {
    state.sector = "All";
  }
  if (!state.rsSelectedTicker && Array.isArray(marketRsData.rows) && marketRsData.rows.length) {
    state.rsSelectedTicker = marketRsData.rows[0].ticker;
  }
  if (!state.macroIndicatorKey && Array.isArray(macroIndicatorsData.indicators) && macroIndicatorsData.indicators.length) {
    state.macroIndicatorKey = macroIndicatorsData.indicators[0].key;
  }
  const selectedIndicator = macroIndicatorsData.indicators.find((indicator) => indicator.key === state.macroIndicatorKey);
  if (!selectedIndicator && Array.isArray(macroIndicatorsData.indicators) && macroIndicatorsData.indicators.length) {
    state.macroIndicatorKey = macroIndicatorsData.indicators[0].key;
  }
  const safeIndicator = macroIndicatorsData.indicators.find((indicator) => indicator.key === state.macroIndicatorKey);
  if (safeIndicator && !safeIndicator.series.some((series) => series.key === state.macroSeriesKey)) {
    state.macroSeriesKey = safeIndicator.series[0]?.key ?? "";
  }
  if (!["common", "full"].includes(state.macroHistoryMode)) {
    state.macroHistoryMode = "common";
  }
}

function getMacroIndicatorByKey(key) {
  return (macroIndicatorsData.indicators ?? []).find((indicator) => indicator.key === key) ?? null;
}

function getSelectedMacroIndicator() {
  return getMacroIndicatorByKey(state.macroIndicatorKey) ?? (macroIndicatorsData.indicators ?? [])[0] ?? null;
}

function getSelectedMacroSeries(indicator = getSelectedMacroIndicator()) {
  if (!indicator) {
    return null;
  }
  return indicator.series.find((series) => series.key === state.macroSeriesKey) ?? indicator.series[0] ?? null;
}

const macroKoreanLabels = {
  employment: "고용보고서",
  payems: "비농업 고용",
  unrate: "실업률",
  ahe: "평균 시간당 임금",
  cpi: "소비자물가",
  headline_cpi: "헤드라인 CPI",
  core_cpi: "근원 CPI",
  food_cpi: "식품",
  energy_cpi: "에너지",
  shelter_cpi: "주거비",
  rent_cpi: "임대료",
  oer_cpi: "자가주거비",
  transport_services_cpi: "운송서비스",
  medical_services_cpi: "의료서비스",
  new_vehicles_cpi: "신차",
  used_cars_cpi: "중고차",
  apparel_cpi: "의류",
  pce: "PCE 물가",
  headline_pce: "헤드라인 PCE",
  core_pce: "근원 PCE",
  ppi: "생산자물가",
  final_demand_ppi: "최종수요 PPI",
  core_ppi: "근원 PPI",
  retail_sales: "소매판매",
  retail_sales_total: "소매판매",
  ism_services: "ISM 서비스업",
  services_pmi: "서비스업 PMI",
  services_business_activity: "서비스업 활동",
  services_prices: "서비스업 가격",
  services_employment: "서비스업 고용",
  services_new_orders: "서비스업 신규주문",
  ism_manufacturing: "ISM 제조업",
  manufacturing_pmi: "제조업 PMI",
  manufacturing_new_orders: "제조업 신규주문",
  manufacturing_production: "제조업 생산",
  manufacturing_employment: "제조업 고용",
  manufacturing_prices: "제조업 지불가격",
  jolts: "구인·이직",
  job_openings: "구인건수",
  quits_rate: "자발적 퇴사율",
  hires: "채용건수",
  durable_goods: "내구재 주문",
  durable_orders: "내구재 주문",
  core_capital_goods: "핵심 자본재 주문",
  housing: "주택",
  housing_starts: "주택착공",
  building_permits: "건축허가",
};

const macroKoreanNotes = {
  payems: "월간 고용 증가폭입니다. 노동시장 체력과 소비 여력을 같이 봅니다.",
  unrate: "경제활동인구 중 일자리를 찾는 실업자 비율입니다.",
  ahe: "임금 상승 압력입니다. 서비스 물가와 연준 정책에 중요합니다.",
  headline_cpi: "가계가 체감하는 전체 소비자물가 상승률입니다.",
  core_cpi: "에너지와 식품을 제외한 기조 물가 압력입니다.",
  food_cpi: "식료품 가격 압력을 따로 봅니다.",
  energy_cpi: "유가와 전기·가스 등 에너지 가격 변동을 따로 봅니다.",
  shelter_cpi: "CPI에서 비중이 큰 주거비 물가입니다.",
  rent_cpi: "실제 임차인이 내는 임대료 항목입니다.",
  oer_cpi: "자가 거주자가 집을 임대했다면 낼 것으로 추정되는 주거비입니다.",
  transport_services_cpi: "항공료, 보험, 수리 등 운송서비스 물가입니다.",
  medical_services_cpi: "의료서비스 가격 압력입니다.",
  new_vehicles_cpi: "신차 가격 흐름입니다.",
  used_cars_cpi: "중고차와 트럭 가격 흐름입니다.",
  apparel_cpi: "의류 가격 흐름입니다.",
  headline_pce: "연준이 선호하는 개인소비지출 물가입니다.",
  core_pce: "연준이 가장 중요하게 보는 기조 인플레이션입니다.",
  final_demand_ppi: "기업 판매가격 압력입니다. CPI보다 앞서 움직일 때가 많습니다.",
  core_ppi: "변동성이 큰 항목을 제외한 생산자물가 압력입니다.",
  retail_sales_total: "미국 소비 강도를 보여주는 월간 소매판매입니다.",
  services_pmi: "서비스업 경기 확장·수축을 보여주는 지수입니다.",
  services_business_activity: "서비스 기업의 실제 사업활동·생산 강도를 보여줍니다.",
  services_prices: "서비스업 기업들이 느끼는 가격 압력입니다.",
  services_employment: "서비스업 고용 분위기입니다.",
  services_new_orders: "서비스업 신규 수요의 선행 신호입니다.",
  manufacturing_pmi: "제조업 경기 확장·수축을 보여주는 지수입니다.",
  manufacturing_new_orders: "제조업 신규 수요의 선행 신호입니다.",
  manufacturing_production: "제조업 현장의 생산 활동 강도를 보여줍니다.",
  manufacturing_employment: "제조업 기업들의 고용 확장·축소 흐름입니다.",
  manufacturing_prices: "제조업 원가·가격 압력입니다.",
  job_openings: "기업의 구인 수요입니다. 노동시장 과열 여부를 봅니다.",
  quits_rate: "근로자가 자발적으로 이직·퇴사하는 비율입니다.",
  hires: "기업의 실제 채용 규모입니다.",
  durable_orders: "내구재 신규 주문으로 기업투자와 수요를 봅니다.",
  core_capital_goods: "방산·항공 제외 설비투자 선행지표입니다.",
  housing_starts: "실제 착공된 주택 수로 금리 민감 수요를 봅니다.",
  building_permits: "향후 착공 가능성을 보여주는 선행 주택지표입니다.",
};

function getMacroKoreanLabel(entry) {
  return macroKoreanLabels[entry?.key] ?? "";
}

function getMacroKoreanNote(entry) {
  return macroKoreanNotes[entry?.key] ?? "";
}

function getMacroSeriesChartKind(series) {
  if (!series) {
    return "level";
  }
  if (series.key === "payems") {
    return "mom_change";
  }
  if (["unrate", "quits_rate"].includes(series.key)) {
    return "level";
  }
  if (
    series.key.includes("pmi") ||
    series.key.includes("services_") ||
    series.key.includes("manufacturing_")
  ) {
    return "level";
  }
  return "yoy";
}

function getMacroChartKindLabel(kind) {
  if (kind === "yoy") {
    return "YoY %";
  }
  if (kind === "mom_change") {
    return "MoM change";
  }
  return "Level";
}

function formatMacroIndicatorValue(unit, value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  if (unit === "thousands") {
    if (Math.abs(numeric) >= 1000) {
      return `${(numeric / 1000).toFixed(2)}M`;
    }
    return `${numeric.toFixed(0)}k`;
  }
  if (unit === "usd_millions") {
    return formatCompactDollarMillions(numeric);
  }
  if (unit === "currency") {
    return `$${numeric.toFixed(2)}`;
  }
  if (unit === "percent") {
    return `${numeric.toFixed(2)}%`;
  }
  if (Math.abs(numeric) >= 1000) {
    return numeric.toLocaleString("en-US", { maximumFractionDigits: 1 });
  }
  return numeric.toFixed(2);
}

function formatMacroChangePercent(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  return `${numeric >= 0 ? "+" : ""}${numeric.toFixed(2)}%`;
}

function formatMacroDeltaValue(unit, value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric >= 0 ? "+" : "";
  if (unit === "percent") {
    return `${sign}${numeric.toFixed(2)}%p`;
  }
  if (unit === "currency") {
    return `${sign}$${numeric.toFixed(2)}`;
  }
  if (unit === "usd_millions") {
    return `${sign}${formatCompactDollarMillions(Math.abs(numeric)).replace("$", "$")}`;
  }
  return `${sign}${formatMacroIndicatorValue(unit, Math.abs(numeric))}`;
}

function formatMacroReleaseSurpriseText(release) {
  if (!release?.surprise) {
    return "vs cons -";
  }
  return `vs cons ${release.surprise}`;
}

function formatMacroChartValue(kind, unit, value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  if (kind === "yoy") {
    return formatMacroChangePercent(value);
  }
  if (kind === "mom_change") {
    return formatMacroDeltaValue(unit, value);
  }
  return formatMacroIndicatorValue(unit, value);
}

function formatMacroReleaseNumber(unit, value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  if (unit === "percent") {
    return `${numeric.toFixed(2)}%`;
  }
  if (unit === "thousands") {
    return `${(numeric / 1000).toFixed(0)}K`;
  }
  if (unit === "millions") {
    return `${(numeric / 1000000).toFixed(2)}M`;
  }
  return formatMacroIndicatorValue(unit, numeric);
}

function getMacroReleaseConsensusValue(row) {
  if (row?.actualValue == null || row?.surpriseValue == null) return null;
  const actual = Number(row?.actualValue);
  const surprise = Number(row?.surpriseValue);
  if (!Number.isFinite(actual) || !Number.isFinite(surprise)) {
    return null;
  }
  return actual - surprise;
}

function getMacroReleaseBasis(series, release = series?.latestRelease) {
  const reference = String(release?.reference ?? "").toLowerCase();
  if (reference.includes("yoy") || reference.includes("year")) {
    return "YoY";
  }
  if (reference.includes("mom") || reference.includes("month")) {
    return "MoM";
  }
  if (
    [
      "ahe",
      "headline_cpi",
      "core_cpi",
      "headline_pce",
      "core_pce",
      "final_demand_ppi",
      "core_ppi",
      "retail_sales",
      "durable_goods_orders",
      "core_capex_orders",
    ].includes(series?.key)
  ) {
    return "MoM";
  }
  if (series?.key === "payems") {
    return "Monthly change";
  }
  return "Level";
}

function getMacroDerivedValues(series, kind) {
  const values = series?.values ?? [];
  const valuesByDate = kind === "yoy"
    ? new Map((series?.dates ?? []).map((dateText, index) => [dateText, Number(values[index])]))
    : null;
  return values.map((value, index) => {
    if (value === null || value === undefined) return null;
    const current = Number(value);
    if (!Number.isFinite(current)) {
      return null;
    }
    if (kind === "yoy") {
      const officialYoy = series?.yoyValues?.[index] == null ? NaN : Number(series.yoyValues[index]);
      if (Number.isFinite(officialYoy)) {
        return Number(officialYoy.toFixed(2));
      }
      const dateText = series?.dates?.[index] ?? "";
      const baseDate = dateText ? `${Number(dateText.slice(0, 4)) - 1}-${dateText.slice(5, 7)}` : "";
      const base = Number(valuesByDate?.get(baseDate));
      if (!Number.isFinite(base) || base === 0) {
        return null;
      }
      return Number((((current / base) - 1) * 100).toFixed(2));
    }
    if (kind === "mom_change") {
      const previous = Number(values[index - 1]);
      if (!Number.isFinite(previous)) {
        return null;
      }
      return Number((current - previous).toFixed(2));
    }
    return current;
  });
}

function buildMacroChartPayload(indicator, series, mode) {
  if (!indicator || !series) {
    return { labels: [], values: [], kind: "level", viewLabel: "Level" };
  }
  const startMonth = mode === "common" ? macroIndicatorsData.commonStartMonth ?? indicator.commonStartMonth : indicator.availableStartMonth ?? indicator.startMonth;
  const kind = getMacroSeriesChartKind(series);
  const derivedValues = getMacroDerivedValues(series, kind);
  const labels = [];
  const values = [];
  const estimates = [];
  (series.dates ?? []).forEach((dateText, index) => {
    if (startMonth && dateText < startMonth) {
      return;
    }
    labels.push(dateText);
    values.push(derivedValues[index] ?? null);
    estimates.push(kind === "yoy" ? series.yoyEstimates?.[dateText] ?? null : null);
  });
  return { labels, values, estimates, kind, viewLabel: getMacroChartKindLabel(kind) };
}

function createMacroIndicatorChart(canvas, indicator, series, mode) {
  if (typeof Chart === "undefined" || !canvas || !indicator || !series) {
    return;
  }
  const payload = buildMacroChartPayload(indicator, series, mode);
  const tickIndexes = new Set(buildMonthlyTickIndexes(payload.labels, 9));

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: [
        {
          label: `${series.label} ${payload.viewLabel}`,
          data: payload.values,
          borderColor: series.color ?? "#111827",
          backgroundColor: series.color ?? "#111827",
          borderWidth: 2.5,
          tension: 0.18,
          pointRadius: (context) => payload.estimates[context.dataIndex] ? 4 : 0,
          pointStyle: (context) => payload.estimates[context.dataIndex] ? "triangle" : "circle",
          pointHoverRadius: 4,
          spanGaps: false,
          segment: { borderDash: (context) => payload.estimates[context.p0DataIndex] || payload.estimates[context.p1DataIndex] ? [3, 3] : [] },
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          callbacks: {
            title: (items) => formatMonthLabel(items[0]?.label ?? ""),
            label: (context) => `${series.label}: ${formatMacroChartValue(payload.kind, series.unit, context.parsed.y)}${payload.estimates[context.dataIndex] ? " · 추정 YoY (BLS 공식값 아님)" : ""}`,
            afterLabel: (context) => payload.estimates[context.dataIndex]?.note ?? "",
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (_, index) => (tickIndexes.has(index) ? formatMonthLabel(payload.labels[index]) : ""),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatMacroChartValue(payload.kind, series.unit, Number(value)),
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createMacroReleaseChart(canvas, series) {
  if (typeof Chart === "undefined" || !canvas || !series) {
    return;
  }
  const rows = (series.releaseHistory ?? [])
    .filter((row) => Number.isFinite(Number(row.actualValue)) && Number.isFinite(Number(getMacroReleaseConsensusValue(row))))
    .slice(-12);
  if (!rows.length) {
    return;
  }
  const labels = rows.map((row) => row.reference ?? row.releaseDate ?? "-");
  const unit = rows.at(-1)?.unit ?? series.unit;
  const basis = getMacroReleaseBasis(series, rows.at(-1));
  const actualValues = rows.map((row) => Number(row.actualValue));
  const consensusValues = rows.map((row) => getMacroReleaseConsensusValue(row));
  const surpriseValues = rows.map((row) => Number(row.surpriseValue));

  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          type: "bar",
          label: `Actual (${basis})`,
          data: actualValues,
          backgroundColor: "rgba(36, 36, 33, 0.82)",
          borderRadius: 4,
          yAxisID: "y",
        },
        {
          type: "bar",
          label: `Consensus (${basis})`,
          data: consensusValues,
          backgroundColor: "rgba(37, 99, 235, 0.42)",
          borderRadius: 4,
          yAxisID: "y",
        },
        {
          type: "line",
          label: "Surprise",
          data: surpriseValues,
          borderColor: "#d93025",
          backgroundColor: "#d93025",
          borderWidth: 2.4,
          pointRadius: 3,
          pointHoverRadius: 5,
          tension: 0.18,
          yAxisID: "y1",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatMacroReleaseNumber(unit, context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#8d8d86",
            maxRotation: 35,
            minRotation: 0,
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          position: "left",
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatMacroReleaseNumber(unit, value),
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
        y1: {
          position: "right",
          ticks: {
            color: "#d93025",
            callback: (value) => formatMacroReleaseNumber(unit, value),
          },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function getMacroDashboardSeriesByKey(seriesKey) {
  for (const indicator of macroIndicatorsData.indicators ?? []) {
    const found = (indicator.series ?? []).find((series) => series.key === seriesKey);
    if (found) {
      return found;
    }
  }
  return null;
}

function alignPublishedMacroSeries(series, group, historicalReference = false) {
  const calendar = macroIndicatorsData.releaseCalendar?.groups?.[group] ?? {};
  const firstReleaseReference = Object.keys(calendar).filter((key) => calendar[key]?.releaseDate).sort()[0];
  const points = [];
  (series.dates ?? []).forEach((reference, index) => {
    const value = series.values?.[index];
    const release = calendar[reference.slice(0, 7)];
    if (value === null || value === undefined || !Number.isFinite(Number(value))) return;
    if (release?.releaseDate) {
      points.push({ reference: reference.slice(0, 7), date: release.releaseDate, value: Number(value),
        ...(series.yoyEstimates?.[reference] ? { estimate: series.yoyEstimates[reference] } : {}) });
    } else if (historicalReference && ["cpi", "pce"].includes(group)
      && firstReleaseReference && reference.slice(0, 7) < firstReleaseReference) {
      // Restore old observations without inventing publication dates or filling recent calendar gaps.
      points.push({ reference: reference.slice(0, 7), date: `${reference.slice(0, 7)}-01`, value: Number(value), dateBasis: "reference-month" });
    }
  });
  points.sort((a, b) => a.date.localeCompare(b.date) || a.reference.localeCompare(b.reference));
  // A delayed release may publish two months together. Only the latest month is current.
  const byDate = new Map(points.map((point) => [point.date, point]));
  const releasePoints = [...byDate.values()];
  return {
    dates: releasePoints.map((point) => point.date),
    values: releasePoints.map((point) => point.value),
    releasePoints,
    releaseAligned: true,
  };
}

function macroValueBefore(item, startDate) {
  let result = null;
  for (let i = 0; i < item.dates.length; i += 1) {
    if (item.dates[i] >= startDate) break;
    if (Number.isFinite(item.values[i])) result = item.values[i];
  }
  return result;
}

function macroReleaseTooltip(dataset, date) {
  const point = (dataset.releasePoints ?? []).filter((entry) => entry.date <= date).at(-1);
  if (point?.dateBasis === "reference-month") return ` | 대상 ${point.reference} · 대상월 기준(발표일 미확인)`;
  return point ? ` | 대상 ${point.reference} · 발표 ${point.date} (미국)${point.estimate ? " · 추정 YoY: 전년 기준지수 기하평균 보간, BLS 공식 YoY 아님" : ""}` : "";
}

function renderMacroEstimateNotes(items, endDate = "") {
  return items.map((item) => {
    const point = (item.releasePoints ?? []).filter((entry) => !endDate || entry.date <= endDate).at(-1);
    if (!point?.estimate) return "";
    return `<p class="market-rs-chart-caption" data-macro-estimate-note><strong>${escapeHtml(item.label)} · ${point.reference} ${point.value.toFixed(2)}% 추정</strong> · 2025-10 기준지수를 전후 월 기하평균으로 보간. BLS 공식 YoY가 아닙니다. <a href="${escapeHtml(point.estimate.methodologyUrl)}" target="_blank" rel="noopener noreferrer">산출 근거</a></p>`;
  }).join("");
}

function buildMacroIndicatorDashboardItem({ key, label, seriesKey, kind, color, axis = "percent", formatter = null, historicalReference = false }) {
  const series = getMacroDashboardSeriesByKey(seriesKey);
  if (!series?.dates?.length) {
    return null;
  }
  const values = getMacroDerivedValues(series, kind);
  const group = (macroIndicatorsData.indicators ?? []).find((indicator) =>
    (indicator.series ?? []).some((entry) => entry.key === seriesKey))?.key;
  const published = alignPublishedMacroSeries({ dates: series.dates, values,
    yoyEstimates: kind === "yoy" ? series.yoyEstimates : undefined }, group, historicalReference);
  return {
    key,
    label,
    ...published,
    color,
    axis,
    formatter: formatter ?? (kind === "mom_change" ? "number1" : "percent2"),
    normalize: false,
    dash: [4, 4],
    fillForward: true,
  };
}

function mergeSeriesPreferRecent(primarySeries, fallbackSeries) {
  const merged = new Map();
  (fallbackSeries?.dates ?? []).forEach((date, index) => {
    const value = Number(fallbackSeries?.values?.[index]);
    if (date && Number.isFinite(value)) {
      merged.set(toDateKey(date), value);
    }
  });
  (primarySeries?.dates ?? []).forEach((date, index) => {
    const value = Number(primarySeries?.values?.[index]);
    if (date && Number.isFinite(value)) {
      merged.set(toDateKey(date), value);
    }
  });
  const dates = [...merged.keys()].sort((a, b) => a.localeCompare(b));
  return {
    dates,
    values: dates.map((date) => merged.get(date)),
  };
}

function scaleSeriesValues(series, multiplier) {
  return {
    dates: series?.dates ?? [],
    values: (series?.values ?? []).map((value) => {
      const numberValue = Number(value);
      return Number.isFinite(numberValue) ? Number((numberValue * multiplier).toFixed(4)) : null;
    }),
  };
}

function getMacroDashboardItems() {
  const policySeries = marketMacroData?.panels?.policy?.series ?? {};
  const gdpSeries = marketMacroData?.panels?.gdp?.series ?? {};
  const rateSeries = marketMacroData?.panels?.rates?.series ?? {};
  const marketItems = marketPriceData?.items ?? {};
  const metalSeries = marketMacroData?.panels?.metals?.series ?? {};
  const energySeries = marketMacroData?.panels?.energy?.series ?? {};
  const longCommoditySeries = marketMacroData?.longCommodities?.series ?? {};

  const maybeItems = [
    marketItems.sp500 && {
      key: "market:sp500",
      label: "S&P 500",
      dates: marketItems.sp500.dates ?? [],
      values: marketItems.sp500.values ?? [],
      color: "#111827",
      axis: "index",
      formatter: "number1",
      normalize: true,
    },
    policySeries.fed_funds && {
      key: "policy:fed_funds",
      label: "Fed Funds",
      dates: policySeries.fed_funds.dates ?? [],
      values: policySeries.fed_funds.values ?? [],
      color: "#e11d48",
      axis: "percent",
      formatter: "percent2",
      normalize: false,
    },
    gdpSeries.real_gdp_annualized && {
      key: "gdp:real_gdp_annualized",
      label: "Real GDP QoQ SAAR",
      ...alignPublishedMacroSeries(gdpSeries.real_gdp_annualized, "gdp"),
      color: "#8b5cf6",
      axis: "percent",
      formatter: "percent2",
      normalize: false,
      fillForward: true,
    },
    gdpSeries.nominal_gdp_yoy && {
      key: "gdp:nominal_gdp_yoy",
      label: "Nominal GDP YoY",
      ...alignPublishedMacroSeries(gdpSeries.nominal_gdp_yoy, "gdp"),
      color: "#19748d",
      axis: "percent",
      formatter: "percent2",
      normalize: false,
      fillForward: true,
    },
    gdpSeries.real_gdp_yoy && {
      key: "gdp:real_gdp_yoy",
      label: "Real GDP YoY",
      ...alignPublishedMacroSeries(gdpSeries.real_gdp_yoy, "gdp"),
      color: "#b45309",
      axis: "percent",
      formatter: "percent2",
      normalize: false,
      fillForward: true,
    },
    rateSeries.us2y && {
      key: "rates:us2y",
      label: "US 2Y",
      dates: rateSeries.us2y.dates ?? [],
      values: rateSeries.us2y.values ?? [],
      color: "#0f766e",
      axis: "percent",
      formatter: "percent2",
      normalize: false,
    },
    rateSeries.us5y && {
      key: "rates:us5y",
      label: "US 5Y",
      dates: rateSeries.us5y.dates ?? [],
      values: rateSeries.us5y.values ?? [],
      color: "#22c55e",
      axis: "percent",
      formatter: "percent2",
      normalize: false,
    },
    rateSeries.us10y && {
      key: "rates:us10y",
      label: "US 10Y",
      dates: rateSeries.us10y.dates ?? [],
      values: rateSeries.us10y.values ?? [],
      color: "#14b8a6",
      axis: "percent",
      formatter: "percent2",
      normalize: false,
    },
    rateSeries.us30y && {
      key: "rates:us30y",
      label: "US 30Y",
      dates: rateSeries.us30y.dates ?? [],
      values: rateSeries.us30y.values ?? [],
      color: "#06b6d4",
      axis: "percent",
      formatter: "percent2",
      normalize: false,
    },
    policySeries.real_5y && {
      key: "policy:real_5y",
      label: "Real 5Y",
      dates: policySeries.real_5y.dates ?? [],
      values: policySeries.real_5y.values ?? [],
      color: "#dc2626",
      axis: "percent",
      formatter: "percent2",
      normalize: false,
      dash: [6, 4],
    },
    (energySeries.wti || longCommoditySeries.wti) && {
      key: "commodity:wti",
      label: "WTI",
      dates: mergeSeriesPreferRecent(energySeries.wti, longCommoditySeries.wti).dates,
      values: mergeSeriesPreferRecent(energySeries.wti, longCommoditySeries.wti).values,
      color: "#16a34a",
      axis: "index",
      formatter: "dollar1",
      normalize: true,
    },
    (metalSeries.gold || longCommoditySeries.gold) && {
      key: "commodity:gold",
      label: "Gold",
      dates: mergeSeriesPreferRecent(metalSeries.gold, longCommoditySeries.gold).dates,
      values: mergeSeriesPreferRecent(metalSeries.gold, longCommoditySeries.gold).values,
      color: "#d4a017",
      axis: "index",
      formatter: "dollar1",
      normalize: true,
    },
    (metalSeries.silver || longCommoditySeries.silver) && {
      key: "commodity:silver",
      label: "Silver",
      dates: mergeSeriesPreferRecent(metalSeries.silver, longCommoditySeries.silver).dates,
      values: mergeSeriesPreferRecent(metalSeries.silver, longCommoditySeries.silver).values,
      color: "#64748b",
      axis: "index",
      formatter: "dollar1",
      normalize: true,
    },
    (metalSeries.copper || longCommoditySeries.copper) && {
      key: "commodity:copper",
      label: "Copper",
      dates: mergeSeriesPreferRecent(scaleSeriesValues(metalSeries.copper, 2204.6226), longCommoditySeries.copper).dates,
      values: mergeSeriesPreferRecent(scaleSeriesValues(metalSeries.copper, 2204.6226), longCommoditySeries.copper).values,
      color: "#b45309",
      axis: "index",
      formatter: "dollar1",
      normalize: true,
    },
    buildMacroIndicatorDashboardItem({
      key: "indicator:headline_cpi_yoy",
      label: "CPI YoY",
      seriesKey: "headline_cpi",
      kind: "yoy",
      color: "#7c3aed",
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:core_cpi_yoy",
      label: "Core CPI YoY",
      seriesKey: "core_cpi",
      kind: "yoy",
      color: "#db2777",
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:headline_pce_yoy",
      label: "PCE YoY",
      seriesKey: "headline_pce",
      kind: "yoy",
      color: "#0f766e",
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:core_pce_yoy",
      label: "Core PCE YoY",
      seriesKey: "core_pce",
      kind: "yoy",
      color: "#14b8a6",
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:final_demand_ppi_yoy",
      label: "PPI YoY",
      seriesKey: "final_demand_ppi",
      kind: "yoy",
      color: "#f97316",
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:unrate",
      label: "Unemployment",
      seriesKey: "unrate",
      kind: "level",
      color: "#2563eb",
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:ism_manufacturing_pmi",
      label: "ISM Manufacturing PMI",
      seriesKey: "manufacturing_pmi",
      kind: "level",
      color: "#111827",
      axis: "diffusion",
      formatter: "number1",
    }),
    buildMacroIndicatorDashboardItem({
      key: "indicator:ism_services_pmi",
      label: "ISM Services PMI",
      seriesKey: "services_pmi",
      kind: "level",
      color: "#0f766e",
      axis: "diffusion",
      formatter: "number1",
    }),
  ];

  return maybeItems.filter(Boolean);
}

function getMacroDashboardBounds() {
  const selectedKeys = new Set(state.macroDashboardSelection ?? []);
  const items = getMacroDashboardItems().filter((item) => selectedKeys.has(item.key));
  const allDates = [...new Set(items.flatMap((item) => item.dates))].sort((a, b) => toDateKey(a).localeCompare(toDateKey(b)));
  return {
    min: toDateInputValue(allDates[0] ?? ""),
    max: toDateInputValue(allDates[allDates.length - 1] ?? ""),
  };
}

function buildMacroDashboardChartPayload(rangeKey) {
  const selectedKeys = new Set(state.macroDashboardSelection ?? []);
  const items = getMacroDashboardItems().filter((item) => selectedKeys.has(item.key));
  const allDates = [...new Set(items.flatMap((item) => item.dates))].sort((a, b) => toDateKey(a).localeCompare(toDateKey(b)));
  if (!allDates.length) {
    return { labels: [], datasets: [] };
  }
  const latestDate = toDateKey(allDates[allDates.length - 1]);
  const startDate = shiftDateByRange(
    latestDate,
    rangeKey,
    marketMacroData?.startDate ?? marketPriceData?.startDate ?? "1965-01-01",
    allDates,
  );
  const customStart = state.macroDashboardCustomStart || startDate;
  const customEnd = state.macroDashboardCustomEnd || latestDate;
  const labels = allDates.filter((date) => toDateKey(date) >= toDateKey(customStart) && toDateKey(date) <= toDateKey(customEnd));
  const datasets = items.map((item) => {
    const estimateDates = new Set((item.releasePoints ?? []).filter((point) => point.estimate).map((point) => point.date));
    const dateIndex = new Map();
    item.dates.forEach((date, index) => dateIndex.set(date, index));
    const baseDate = labels.find((date) => dateIndex.has(date) && Number.isFinite(Number(item.values[dateIndex.get(date)])));
    const baseValue = baseDate ? Number(item.values[dateIndex.get(baseDate)]) : null;
    let lastForwardValue = item.fillForward ? macroValueBefore(item, labels[0]) : null;
    const data = labels.map((date) => {
      const index = dateIndex.get(date);
      if (index === undefined) {
        if (item.fillForward && Number.isFinite(lastForwardValue)) {
          return lastForwardValue;
        }
        return null;
      }
      const rawValue = item.values[index] == null ? NaN : Number(item.values[index]);
      const value = Number.isFinite(rawValue) ? rawValue : null;
      if (item.fillForward && Number.isFinite(value)) {
        lastForwardValue = value;
      }
      if (!Number.isFinite(value)) {
        if (item.fillForward && Number.isFinite(lastForwardValue)) {
          return lastForwardValue;
        }
        return null;
      }
      if (!item.normalize) {
        return value;
      }
      if (!Number.isFinite(baseValue) || baseValue === 0) {
        return null;
      }
      return Number(((value / baseValue) * 100).toFixed(2));
    });
    return {
      label: item.label,
      data,
      borderColor: item.color,
      backgroundColor: item.color,
      borderWidth: item.axis === "index" ? 2.6 : 2.2,
      borderDash: item.dash ?? [],
      stepped: item.releaseAligned ? "before" : false,
      releasePoints: item.releasePoints,
      tension: 0.18,
      pointRadius: (context) => estimateDates.has(labels[context.dataIndex]) ? 4 : 0,
      pointStyle: (context) => estimateDates.has(labels[context.dataIndex]) ? "triangle" : "circle",
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: true,
      yAxisID: item.axis === "percent" ? "yPercent" : item.axis === "diffusion" ? "yDiffusion" : "y",
      formatter: item.formatter,
      normalize: item.normalize,
    };
  });
  return { labels, datasets };
}

function createMacroDashboardChart(canvas, rangeKey) {
  if (typeof Chart === "undefined" || !canvas) {
    return;
  }
  const payload = buildMacroDashboardChartPayload(rangeKey);
  const selectedTickIndexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0);
  const selectedTickSet = new Set(selectedTickIndexes);
  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: payload.datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => {
              const dataset = context.dataset;
              const suffix = dataset.normalize ? " (Start=100)" : "";
              return `${dataset.label}: ${formatMacroValue(context.parsed.y, dataset.normalize ? "number1" : dataset.formatter)}${suffix}${macroReleaseTooltip(dataset, context.label)}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = selectedTickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => (selectedTickSet.has(value) ? formatRangeAxisDate(payload.labels[value], rangeKey) : ""),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          position: "left",
          ticks: {
            color: "#8d8d86",
            callback: (value) => Number(value).toFixed(0),
          },
          title: {
            display: true,
            text: "Price / Commodity Start = 100",
            color: "#8d8d86",
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
        yPercent: {
          position: "right",
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${Number(value).toFixed(1)}%`,
          },
          title: {
            display: true,
            text: "Rates / Inflation / Labor",
            color: "#8d8d86",
          },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
        yDiffusion: {
          display: (context) => context.chart.data.datasets.some((dataset) => dataset.yAxisID === "yDiffusion"),
          position: "right",
          suggestedMin: 30,
          suggestedMax: 70,
          ticks: {
            color: "#0f766e",
            callback: (value) => Number(value).toFixed(0),
          },
          title: {
            display: true,
            text: "ISM Diffusion Index",
            color: "#0f766e",
          },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });
  charts.push(chart);
}

function destroyCharts() {
  marketRsDetailChart?.canvas?.__marketRsYAxisDragCleanup?.();
  marketTrendDetailChart?.canvas?.__marketTrendYAxisDragCleanup?.();
  charts.splice(0).forEach((chart) => chart.destroy());
  marketRsDetailChart = null;
  marketRsVolumeChart = null;
  marketTrendDetailChart = null;
}

function parseQuarterLabel(label) {
  const match = /^(\d{2})Q([1-4])$/.exec(label ?? "");
  if (!match) {
    return null;
  }
  return { year: Number(match[1]), quarter: Number(match[2]) };
}

function formatQuarterLabel(year, quarter, prefix = "") {
  return `${prefix}${String(year).padStart(2, "0")}Q${quarter}`;
}

function shiftQuarterLabel(label, quarterOffset, prefix = "") {
  const parsed = parseQuarterLabel(label);
  if (!parsed) {
    return label;
  }

  const absoluteQuarter = parsed.year * 4 + (parsed.quarter - 1) + quarterOffset;
  const year = Math.floor(absoluteQuarter / 4);
  const quarter = (absoluteQuarter % 4) + 1;
  return formatQuarterLabel(year, quarter, prefix);
}

function getCompanyQuarterOffset(company) {
  if (Number.isFinite(company?.quarterOffset)) {
    return company.quarterOffset;
  }
  const companyName = company?.name;
  if (companyName === "Apple") {
    return 1;
  }
  if (companyName === "Microsoft") {
    return 2;
  }
  if (companyName === "NVIDIA") {
    return 3;
  }
  return 0;
}

function getCompanyDisplayQuarterLabels(company, limit = null) {
  const sourceLabels = Array.isArray(company?.labels) ? company.labels : [];
  const selectedLabels = limit ? sourceLabels.slice(-limit) : sourceLabels;
  const quarterOffset = getCompanyQuarterOffset(company);
  const prefix = "FY";
  return selectedLabels.map((label) => shiftQuarterLabel(label, quarterOffset, prefix));
}

function createUsQuarterlyChart(canvas, company) {
  if (typeof Chart === "undefined") {
    return;
  }

  const revenueYoy = company.revenue.map((value, index) => {
    if (Array.isArray(company.revenueYoy) && Number.isFinite(company.revenueYoy[index])) {
      return company.revenueYoy[index];
    }
    if (index < 4) {
      return null;
    }
    return Number((((value - company.revenue[index - 4]) / company.revenue[index - 4]) * 100).toFixed(1));
  });

  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: company.displayLabels ?? company.labels,
      datasets: [
        {
          type: "bar",
          label: "Revenue",
          data: company.revenue,
          backgroundColor: "rgba(74, 74, 70, 0.82)",
          borderRadius: 4,
          borderWidth: 0,
          yAxisID: "yRevenue",
        },
        {
          type: "line",
          label: "Revenue YoY%",
          data: revenueYoy,
          borderColor: "#d93025",
          backgroundColor: "#d93025",
          borderWidth: 2.2,
          tension: 0.25,
          pointRadius: 0,
          yAxisID: "yGrowth",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: { enabled: true },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#8d8d86" },
          border: { color: "#d8d8d2" },
        },
        yRevenue: {
          position: "left",
          ticks: {
            color: "#8d8d86",
            callback: (value) => `$${value}B`,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
        yGrowth: {
          position: "right",
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${value}%`,
          },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function cloudQuarterTickLabel(index, labels, width, minimumStep = 2) {
  const last = labels.length - 1;
  const capacity = Math.max(2, Math.floor((width ?? 800) / 100));
  const step = Math.max(minimumStep, Math.ceil(last / (capacity - 1)));
  return index === 0 || index === last || (index % step === 0 && index <= last - step)
    ? labels[index] ?? "" : "";
}

function getCloudCompanyKey(key) {
  if (key === "aws" || key === "amazon") return "amazon";
  if (key === "azure" || String(key).startsWith("microsoft")) return "microsoft";
  return key === "google" ? "google" : "";
}

function buildCloudCompanyTogglesMarkup(panelKey) {
  const hidden = state.cloudHiddenCompanies[panelKey] ?? [];
  return `<div class="cloud-company-toggles" data-cloud-company-toggles="${panelKey}" role="group" aria-label="표시 기업 선택">
    ${[["amazon", "AMZN"], ["microsoft", "MSFT"], ["google", "GOOGL"]].map(([key, label]) => `
      <label class="cloud-company-toggle" style="--cloud-company-color:${cloudDashboardData.colors[key]}">
        <input type="checkbox" data-cloud-company="${key}" ${hidden.includes(key) ? "" : "checked"}>
        <span class="cloud-company-swatch" aria-hidden="true"></span><span>${label}</span>
      </label>`).join("")}
  </div>`;
}

function bindCloudCompanyToggles() {
  if (typeof Chart === "undefined") return;
  const scales = {
    growth: { step: 5, padding: 5 },
    margin: { step: 5, padding: 5 },
    revenue: { step: 5000, multiplier: 1.1 },
    rpo: { step: 100, multiplier: 1.1 },
    "rpo-ratio": { step: 5, padding: 5 },
  };
  usOverviewRoot.querySelectorAll("[data-cloud-company-toggles]").forEach((controls) => {
    const panelKey = controls.dataset.cloudCompanyToggles;
    const panel = controls.closest(".cloud-panel");
    const canvas = panel.querySelector("[data-cloud-chart]");
    const chart = canvas ? Chart.getChart(canvas) : null;
    const legendHidden = chart?.data.datasets.map((dataset) => dataset.hidden === true) ?? [];
    const initialMax = chart?.options.scales.y.max;
    const update = () => {
      const hidden = state.cloudHiddenCompanies[panelKey] ?? [];
      panel.style.setProperty("--cloud-company-columns", Math.max(1, 3 - hidden.length));
      panel.querySelectorAll("[data-cloud-company-item]").forEach((item) => {
        item.classList.toggle("hidden", hidden.includes(getCloudCompanyKey(item.dataset.cloudCompanyItem)));
      });
      const visibleProviders = Array.from(panel.querySelectorAll(".cloud-gpu-price-item:not(.hidden)"));
      panel.querySelectorAll(".cloud-gpu-price-item").forEach((item) => {
        item.classList.toggle("is-first-visible", item === visibleProviders[0]);
        item.classList.toggle("is-last-visible", item === visibleProviders.at(-1));
      });
      if (chart) {
        chart.data.datasets.forEach((dataset, index) => {
          chart.setDatasetVisibility(index, !hidden.includes(dataset.companyKey) && !legendHidden[index]);
        });
        const values = chart.data.datasets.flatMap((dataset, index) =>
          chart.isDatasetVisible(index) ? dataset.data.filter(Number.isFinite) : []);
        const scale = scales[panelKey];
        if (scale) {
          chart.options.scales.y.max = values.length
            ? Math.ceil((Math.max(...values) * (scale.multiplier ?? 1) + (scale.padding ?? 0)) / scale.step) * scale.step
            : initialMax;
        }
        chart.update("none");
      } else {
        panel.querySelectorAll("[data-cloud-company-item]:not(.hidden) canvas").forEach((canvas) => Chart.getChart(canvas)?.resize());
      }
    };
    controls.querySelectorAll("[data-cloud-company]").forEach((input) => {
      input.addEventListener("change", () => {
        const hidden = new Set(state.cloudHiddenCompanies[panelKey] ?? []);
        if (input.checked) hidden.delete(input.dataset.cloudCompany);
        else hidden.add(input.dataset.cloudCompany);
        state.cloudHiddenCompanies[panelKey] = Array.from(hidden);
        update();
      });
    });
    if (chart) {
      // Keep individual legend choices, including the legacy revenue series, under the company filter.
      chart.options.plugins.legend.onClick = (_, item) => {
        const index = item.datasetIndex;
        const dataset = chart.data.datasets[index];
        if (!dataset || (state.cloudHiddenCompanies[panelKey] ?? []).includes(dataset.companyKey)) return;
        legendHidden[index] = !legendHidden[index];
        update();
      };
    }
    update();
  });
}

function createCloudLineChart(canvas, panel, formatter, minOverride = null) {
  if (typeof Chart === "undefined" || !panel) {
    return;
  }

  const datasets = panel.series.map((series) => ({
    label: series.name,
    data: series.values,
    companyKey: getCloudCompanyKey(series.key),
    basis: series.basis,
    borderColor: cloudDashboardData.colors[series.key],
    backgroundColor: cloudDashboardData.colors[series.key],
    borderWidth: 2.8,
    tension: 0.24,
    pointRadius: 3,
    pointHoverRadius: 4,
    pointHitRadius: 10,
    spanGaps: false,
  }));

  const allValues = panel.series.flatMap((series) => series.values.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 100;
  const yMin = minOverride ?? Math.floor((minValue - 5) / 5) * 5;
  const yMax = Math.ceil((maxValue + 5) / 5) * 5;

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: cloudDashboardData.labels,
      datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatter(context.parsed.y)}`,
            afterLabel: (context) => context.dataset.basis ?? "",
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: function (_, index) {
              return cloudQuarterTickLabel(index, cloudDashboardData.labels ?? [], this.chart?.width);
            },
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatter(value),
            maxTicksLimit: 6,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createCloudRevenueBarChart(canvas, panel) {
  if (typeof Chart === "undefined" || !panel) {
    return;
  }

  const datasets = panel.series.map((series) => ({
    label: series.name,
    data: series.values,
    companyKey: getCloudCompanyKey(series.key),
    hidden: series.hidden ?? false,
    backgroundColor: cloudDashboardData.colors[series.key],
    borderColor: cloudDashboardData.colors[series.key],
    borderWidth: 0,
    borderRadius: 4,
    barPercentage: 0.78,
    categoryPercentage: 0.72,
  }));

  const allValues = panel.series.flatMap((series) => series.values.filter((value) => Number.isFinite(value)));
  const maxValue = allValues.length ? Math.max(...allValues) : 100;
  const yMax = Math.ceil((maxValue * 1.1) / 5000) * 5000;

  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: cloudDashboardData.labels,
      datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatCompactDollarMillions(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          stacked: false,
          grid: { display: false },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: function (_, index) {
              return cloudQuarterTickLabel(index, cloudDashboardData.labels ?? [], this.chart?.width);
            },
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          beginAtZero: true,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatCompactDollarMillions(Number(value)),
            maxTicksLimit: 6,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createCloudBarChart(canvas, panel, formatter, options = {}) {
  if (typeof Chart === "undefined" || !panel) {
    return;
  }

  const labels = options.labels ?? cloudDashboardData.labels ?? [];
  const datasets = panel.series.map((series) => ({
    label: series.name,
    data: series.values,
    companyKey: getCloudCompanyKey(series.key),
    backgroundColor: series.color ?? cloudDashboardData.colors[series.key],
    borderColor: series.color ?? cloudDashboardData.colors[series.key],
    borderWidth: 0,
    borderRadius: 4,
    barPercentage: options.barPercentage ?? 0.78,
    categoryPercentage: options.categoryPercentage ?? 0.72,
  }));

  const allValues = panel.series.flatMap((series) => series.values.filter((value) => Number.isFinite(value)));
  const maxValue = allValues.length ? Math.max(...allValues) : 100;
  const step = options.step ?? 10;
  const yMax = Math.ceil((maxValue * 1.1) / step) * step;
  const tickEvery = options.tickEvery ?? 2;

  const chart = new Chart(canvas, {
    type: "bar",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatter(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: function (_, index) {
              return cloudQuarterTickLabel(index, labels, this.chart?.width, tickEvery);
            },
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          beginAtZero: true,
          min: options.min,
          max: options.max ?? yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatter(Number(value)),
            maxTicksLimit: 6,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createCloudNetNewArrChart(canvas, series) {
  if (typeof Chart === "undefined" || !series) {
    return;
  }

  const labels = cloudDashboardData.labels ?? [];
  const netNewValues = series.values ?? [];
  const arrValues = series.arrValues ?? [];
  const color = cloudDashboardData.colors[series.key] ?? "#2563eb";
  const finiteNetNew = netNewValues.filter((value) => Number.isFinite(value));
  const finiteArr = arrValues.filter((value) => Number.isFinite(value));
  const minNetNew = finiteNetNew.length ? Math.min(...finiteNetNew) : 0;
  const maxNetNew = finiteNetNew.length ? Math.max(...finiteNetNew) : 10000;
  const maxArr = finiteArr.length ? Math.max(...finiteArr) : 100000;
  const netNewMin = minNetNew < 0 ? Math.floor(minNetNew / 1000) * 1000 : 0;
  const netNewMax = Math.ceil((maxNetNew * 1.12) / 5000) * 5000;
  const arrMax = Math.ceil((maxArr * 1.08) / 25000) * 25000;

  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          type: "bar",
          label: "Net New ARR (L)",
          data: netNewValues,
          yAxisID: "yNetNew",
          backgroundColor: color,
          borderColor: color,
          borderWidth: 0,
          borderRadius: 4,
          barPercentage: 0.72,
          categoryPercentage: 0.88,
          order: 2,
        },
        {
          type: "line",
          label: "ARR (R)",
          data: arrValues,
          yAxisID: "yArr",
          borderColor: color,
          backgroundColor: "transparent",
          borderWidth: 2.4,
          borderDash: [7, 5],
          tension: 0.22,
          pointRadius: 2.4,
          pointHoverRadius: 5,
          pointHitRadius: 10,
          fill: false,
          order: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: false,
            boxWidth: 24,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatCompactDollarMillions(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: function (_, index) {
              return cloudQuarterTickLabel(index, labels, this.chart?.width, 4);
            },
          },
          border: { color: "#d8d8d2" },
        },
        yNetNew: {
          type: "linear",
          position: "left",
          min: netNewMin,
          max: netNewMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatCompactDollarMillions(Number(value)),
            maxTicksLimit: 6,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
        yArr: {
          type: "linear",
          position: "right",
          min: 0,
          max: arrMax,
          ticks: {
            color,
            callback: (value) => formatCompactDollarMillions(Number(value)),
            maxTicksLimit: 6,
          },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createCloudGpuPricingChart(canvas, provider, panel) {
  if (typeof Chart === "undefined" || !provider || !panel) {
    return;
  }

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: provider.labels ?? [],
      datasets: (provider.series ?? []).map((series) => ({
        label: series.name,
        data: series.values,
        borderColor: panel.colors?.[series.key] ?? "#111827",
        backgroundColor: panel.colors?.[series.key] ?? "#111827",
        borderWidth: 2.6,
        showLine: provider.chartMode !== "snapshot",
        stepped: provider.chartMode === "step",
        tension: 0,
        pointRadius: provider.chartMode === "snapshot" ? 5 : 3,
        pointHoverRadius: 5,
        pointHitRadius: 10,
        spanGaps: false,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => `${context.dataset.label}: $${Number(context.parsed.y).toFixed(3)} / GPU-hr`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#8d8d86", autoSkip: true, maxTicksLimit: 7, maxRotation: 0 },
          border: { color: "#d8d8d2" },
        },
        y: {
          beginAtZero: true,
          suggestedMax: provider.suggestedMax,
          ticks: { color: "#8d8d86", callback: (value) => `$${Number(value).toFixed(0)}`, maxTicksLimit: 6 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createCloudPointLineChart(canvas, panel, formatter, options = {}) {
  if (typeof Chart === "undefined" || !panel) {
    return;
  }

  const labels = options.labels ?? cloudDashboardData.labels ?? [];
  const datasets = panel.series.map((series) => ({
    label: series.name,
    data: series.values,
    companyKey: getCloudCompanyKey(series.key),
    borderColor: series.color ?? cloudDashboardData.colors[series.key],
    backgroundColor: series.color ?? cloudDashboardData.colors[series.key],
    borderWidth: 2.6,
    borderDash: series.borderDash ?? [],
    tension: series.stepped ? 0 : 0.24,
    stepped: series.stepped ?? false,
    showLine: series.showLine ?? true,
    pointRadius: series.pointRadius ?? 3,
    pointHoverRadius: series.pointHoverRadius ?? 5,
    pointHitRadius: 10,
    spanGaps: series.spanGaps ?? options.spanGaps === true,
  }));

  const allValues = panel.series.flatMap((series) => series.values.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 100;
  const step = options.step ?? 5;
  const yMin = options.min ?? Math.floor((minValue - step) / step) * step;
  const yMax = options.max ?? Math.ceil((maxValue + step) / step) * step;

  const chart = new Chart(canvas, {
    type: "line",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatter(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: function (_, index) {
              return cloudQuarterTickLabel(index, labels, this.chart?.width);
            },
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatter(Number(value)),
            maxTicksLimit: 6,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function buildCloudRpoStatsMarkup(panel) {
  const labels = cloudDashboardData.labels ?? [];
  return (panel?.series ?? [])
    .map((series) => {
      const values = series.values ?? [];
      const latestIndex = values.findLastIndex((value) => Number.isFinite(value));
      const latestValue = latestIndex >= 0 ? values[latestIndex] : null;
      const yearAgoValue = series.values?.[latestIndex - 4];
      const yoy =
        Number.isFinite(latestValue) && Number.isFinite(yearAgoValue) && yearAgoValue !== 0
          ? ((latestValue - yearAgoValue) / yearAgoValue) * 100
          : null;
      return `
        <div class="cloud-rpo-stat" data-cloud-company-item="${series.key}">
          <span>${series.name}</span>
          <strong>${Number.isFinite(latestValue) ? `$${Number(latestValue).toFixed(1)}B` : "-"}</strong>
          <small>${Number.isFinite(yoy) ? `${labels[latestIndex] ?? "-"} · ${yoy >= 0 ? "+" : ""}${yoy.toFixed(1)}% YoY` : "YoY N/A"}</small>
        </div>`;
    })
    .join("");
}

function buildCloudRpoRevenueRatioPanel() {
  const revenueSeries = cloudDashboardData.revenue?.series ?? [];
  const rpoSeries = cloudDashboardData.rpo?.series ?? [];
  const series = rpoSeries.map((rpoItem) => {
    const revenueItem = revenueSeries.find((item) => item.key === rpoItem.key);
    const values = (rpoItem.values ?? []).map((rpoValue, index) => {
      const revenueMillions = revenueItem?.values?.[index];
      if (!Number.isFinite(rpoValue) || !Number.isFinite(revenueMillions) || revenueMillions === 0) {
        return null;
      }
      return Number((rpoValue / (revenueMillions / 1000)).toFixed(1));
    });
    return {
      key: rpoItem.key,
      name: `${rpoItem.name} / Revenue`,
      values,
    };
  });

  return {
    title: "RPO / Cloud Revenue Ratio",
    subtitle: "계약 잔고 ÷ 분기 매출. Microsoft는 Commercial RPO ÷ Azure 공식 매출(CY 3Q24~)로, Azure-only 잔고 비율은 아닙니다. 업체별 RPO 범위가 달라 절대 수준의 직접 비교에는 주의가 필요합니다.",
    series,
  };
}

function buildCloudNetNewArrStatsMarkup(panel) {
  const labels = cloudDashboardData.labels ?? [];
  return (panel?.series ?? [])
    .map((series) => {
      const values = series.values ?? [];
      const latestIndex = values.findLastIndex((value) => Number.isFinite(value));
      const latestValue = latestIndex >= 0 ? values[latestIndex] : null;
      const latestArr = series.arrValues?.[latestIndex];
      const yearAgoValue = values[latestIndex - 4];
      const yoy =
        Number.isFinite(latestValue) && Number.isFinite(yearAgoValue) && yearAgoValue !== 0
          ? ((latestValue - yearAgoValue) / Math.abs(yearAgoValue)) * 100
          : null;
      return `
        <div class="cloud-rpo-stat" data-cloud-company-item="${series.key}">
          <span>${series.name} Net New ARR</span>
          <strong>${Number.isFinite(latestValue) ? formatCompactDollarMillions(latestValue) : "-"}</strong>
          <small>${labels[latestIndex] ?? "-"} · ARR ${Number.isFinite(latestArr) ? formatCompactDollarMillions(latestArr) : "-"}</small>
          <small>${Number.isFinite(yoy) ? `Net New ARR ${yoy >= 0 ? "+" : ""}${yoy.toFixed(1)}% YoY` : "Net New ARR YoY N/A"}</small>
        </div>`;
    })
    .join("");
}

function createCapexLineChart(canvas, labels, panel, formatter, minOverride = null) {
  if (typeof Chart === "undefined" || !panel) {
    return;
  }

  const datasets = panel.series.map((series) => ({
    label: series.name,
    data: series.values,
    borderColor: capexDashboardData.colors[series.key],
    backgroundColor: capexDashboardData.colors[series.key],
    borderWidth: 2.6,
    tension: 0.22,
    pointRadius: 0,
    pointHoverRadius: 4,
    pointHitRadius: 10,
    spanGaps: false,
  }));

  const allValues = panel.series.flatMap((series) => series.values.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 100;
  const yMin = minOverride ?? Math.floor((minValue - 5) / 5) * 5;
  const yMax = Math.ceil((maxValue + 5) / 5) * 5;

  const chart = new Chart(canvas, {
    type: "line",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          enabled: true,
          callbacks: { label: (context) => `${context.dataset.label}: ${formatter(context.parsed.y)}` },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#8d8d86", autoSkip: true, maxTicksLimit: 10, maxRotation: 0 },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: { color: "#8d8d86", callback: (value) => formatter(value), maxTicksLimit: 6 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function isCapexEstimateLabel(label) {
  const text = Array.isArray(label) ? label.join(" ") : String(label ?? "");
  return /^\d{4}\s*\(?E\)?(?:\s|$)/i.test(text);
}

function darkenCapexColor(color, factor = 0.25) {
  const hex = String(color ?? "").replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(hex)) {
    return color;
  }
  const channels = [0, 2, 4].map((offset) => Math.max(0, Math.round(parseInt(hex.slice(offset, offset + 2), 16) * (1 - factor))));
  return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function thinCapexAnnualTicks(scale) {
  const ticks = scale.ticks;
  const count = Math.min(ticks.length, Math.max(2, Math.floor(scale.width / 75)));
  if (ticks.length <= count) return;
  // Keep both endpoints so the estimate year stays visible on narrow screens.
  scale.ticks = Array.from({ length: count }, (_, index) => ticks[Math.round(index * (ticks.length - 1) / (count - 1))]);
}

function createCapexBarChart(canvas, labels, panel, formatter) {
  if (typeof Chart === "undefined" || !panel) {
    return;
  }

  const datasets = panel.series.map((series) => {
    const baseColor = capexDashboardData.colors[series.key];
    const estimateColor = darkenCapexColor(baseColor);
    return {
      label: series.name,
      data: series.values,
      backgroundColor: labels.map((label) => (isCapexEstimateLabel(label) ? estimateColor : baseColor)),
      borderColor: labels.map((label) => (isCapexEstimateLabel(label) ? darkenCapexColor(baseColor, 0.4) : baseColor)),
      borderWidth: labels.map((label) => (isCapexEstimateLabel(label) ? 1.5 : 0)),
      borderRadius: 4,
      barPercentage: 0.78,
      categoryPercentage: 0.72,
    };
  });

  const allValues = panel.series.flatMap((series) => series.values.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 100;
  const yMin = minValue < 0 ? Math.floor((minValue * 1.1) / 10) * 10 : 0;
  const yMax = Math.ceil((maxValue * 1.1) / 10) * 10;
  const hasAnnualEstimate = labels.some(isCapexEstimateLabel);

  const chart = new Chart(canvas, {
    type: "bar",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          enabled: true,
          callbacks: { label: (context) => `${context.dataset.label}: ${formatter(context.parsed.y)}` },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: hasAnnualEstimate ? thinCapexAnnualTicks : undefined,
          ticks: { color: "#8d8d86", autoSkip: !hasAnnualEstimate, maxTicksLimit: 10, maxRotation: 0 },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: { color: "#8d8d86", callback: (value) => formatter(value), maxTicksLimit: 6 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function sumTrailingWindow(values, endIndex, windowSize) {
  let total = 0;
  for (let offset = 0; offset < windowSize; offset += 1) {
    const value = values[endIndex - offset];
    if (!Number.isFinite(value)) {
      return null;
    }
    total += value;
  }
  return total;
}

function buildAnnualBig5CapexPanel() {
  const labels = capexDashboardData.annualLabels ?? [];
  const series = capexDashboardData.annualCapex?.series ?? [];
  const totals = labels.map((_, index) =>
    Number(
      series.reduce((sum, companySeries) => {
        const value = companySeries.values[index];
        return sum + (Number.isFinite(value) ? value : 0);
      }, 0).toFixed(1),
    ),
  );
  const yoy = totals.map((value, index) => {
    const priorIndex = index - 1;
    if (priorIndex < 0 || !Number.isFinite(value)) {
      return null;
    }
    // An estimate excluding ORCL must compare against the same companies in the prior year.
    const priorTotal = series.reduce((sum, companySeries) => {
      const current = companySeries.values[index];
      const prior = companySeries.values[priorIndex];
      return sum + (Number.isFinite(current) && Number.isFinite(prior) ? prior : 0);
    }, 0);
    if (priorTotal === 0) return null;
    return Number((((value - priorTotal) / priorTotal) * 100).toFixed(1));
  });

  return {
    labels,
    totals,
    yoy,
  };
}

function buildTtmCapexToOcfPanel() {
  const labels = capexDashboardData.quarterLabels ?? [];
  const capexSeries = capexDashboardData.quarterlyCapex?.series ?? [];
  const ocfSeries = capexDashboardData.quarterlyOcf?.series ?? [];

  const series = capexSeries
    .map((capexCompanySeries) => {
      const ocfCompanySeries = ocfSeries.find((item) => item.key === capexCompanySeries.key);
      if (!ocfCompanySeries) {
        return null;
      }

      const values = labels.map((_, index) => {
        if (index < 3) {
          return null;
        }
        const capexTtm = sumTrailingWindow(capexCompanySeries.values, index, 4);
        const ocfTtm = sumTrailingWindow(ocfCompanySeries.values, index, 4);
        if (!Number.isFinite(capexTtm) || !Number.isFinite(ocfTtm) || ocfTtm === 0) {
          return null;
        }
        return Number(((capexTtm / ocfTtm) * 100).toFixed(1));
      });

      return {
        key: capexCompanySeries.key,
        name: `${capexCompanySeries.name} TTM`,
        values,
      };
    })
    .filter(Boolean);

  return { labels, series };
}

function createCapexAggregateComboChart(canvas, panel) {
  if (typeof Chart === "undefined" || !panel) {
    return;
  }

  const maxBarValue = Math.max(...panel.totals.filter((value) => Number.isFinite(value)), 0);
  const yoyValues = panel.yoy.filter((value) => Number.isFinite(value));
  const minYoyValue = yoyValues.length ? Math.min(...yoyValues) : 0;
  const maxYoyValue = yoyValues.length ? Math.max(...yoyValues) : 100;

  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: panel.labels,
      datasets: [
        {
          type: "bar",
          label: "BIG5 Capex",
          data: panel.totals,
          backgroundColor: panel.labels.map((label) => (isCapexEstimateLabel(label) ? "rgba(32, 32, 29, 0.96)" : "rgba(74, 74, 70, 0.78)")),
          borderColor: panel.labels.map((label) => (isCapexEstimateLabel(label) ? "rgba(16, 16, 14, 1)" : "rgba(74, 74, 70, 1)")),
          borderWidth: panel.labels.map((label) => (isCapexEstimateLabel(label) ? 1.5 : 0)),
          borderRadius: 4,
          yAxisID: "yCapex",
        },
        {
          type: "line",
          label: "YoY Growth",
          data: panel.yoy,
          borderColor: "#d93025",
          backgroundColor: "#d93025",
          borderWidth: 2.4,
          tension: 0.22,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHitRadius: 10,
          yAxisID: "yYoy",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => {
              if (context.dataset.yAxisID === "yCapex") {
                return `${context.dataset.label}: $${Number(context.parsed.y).toFixed(1)}B`;
              }
              return `${context.dataset.label}: ${Number(context.parsed.y).toFixed(1)}%`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: thinCapexAnnualTicks,
          ticks: { color: "#8d8d86", autoSkip: false, maxTicksLimit: 10, maxRotation: 0 },
          border: { color: "#d8d8d2" },
        },
        yCapex: {
          position: "left",
          beginAtZero: true,
          max: Math.ceil((maxBarValue * 1.1) / 25) * 25,
          ticks: { color: "#8d8d86", callback: (value) => `$${Number(value).toFixed(0)}B`, maxTicksLimit: 6 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
        yYoy: {
          position: "right",
          min: Math.floor((minYoyValue - 10) / 10) * 10,
          max: Math.ceil((maxYoyValue + 10) / 10) * 10,
          ticks: { color: "#8d8d86", callback: (value) => `${Number(value).toFixed(0)}%`, maxTicksLimit: 6 },
          grid: { drawOnChartArea: false },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createLlmRevenueChart(canvas) {
  const panel = llmDashboardData.revenue;
  if (typeof Chart === "undefined" || !panel) {
    return;
  }

  const datasets = (panel.series ?? []).map((series) => ({
    label: series.name,
    data: series.values,
    mode: series.mode,
    sourceLabels: series.sourceLabels,
    observations: series.observations,
    borderColor: llmDashboardData.colors?.[series.key] ?? "#111827",
    backgroundColor: series.mode === "tracking" ? "#ffffff" : llmDashboardData.colors?.[series.key] ?? "#111827",
    borderWidth: series.mode === "tracking" ? 2.5 : 3,
    borderDash: series.mode === "tracking" ? [7, 5] : [],
    tension: 0.18,
    pointRadius: series.mode === "tracking" ? 3.5 : 4,
    pointHoverRadius: 6,
    pointHitRadius: 12,
    spanGaps: true,
  }));

  const chart = new Chart(canvas, {
    type: "line",
    data: { labels: panel.labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "nearest", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => {
              const point = context.dataset.observations?.[panel.labels[context.dataIndex]];
              return `${context.dataset.label}: $${Number(context.parsed.y).toFixed(context.parsed.y < 1 ? 3 : 2)}B${point?.qualifier === "more-than" ? " 초과" : point?.qualifier === "approximately" ? " 내외" : ""}`;
            },
            afterLabel: (context) => {
              const source = context.dataset.sourceLabels?.[context.dataIndex];
              const point = context.dataset.observations?.[panel.labels[context.dataIndex]];
              if (!point) return source ? `출처: ${source}` : "";
              if (point.status === "tracking") {
                return [`출처: ${source}`, point.asOf ? `기준일: ${point.asOf} · 게시일: ${point.publishedAt}` : `게시일: ${point.publishedAt} · 별도 관측일 미공개`, "구분: TickerTrends 추정치 (회사 발표 아님)", point.sourceUrl];
              }
              const basis = point.asOf ? `기준일: ${point.asOf}` : `기준 월: ${point.observationMonth ?? panel.labels[context.dataIndex]} · 정확한 기준일 미공개`;
              const revisions = point.revisions?.map((old) => `이전 보도값 $${old.value}B에서 수정 · 매출 인식 기준 주의`) ?? [];
              return [`출처: ${source}`, `${basis} · 보도일: ${point.reportedAt}`, `구분: 언론 보도값 (공식 공시 아님)`, point.note, ...revisions];
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#8d8d86", autoSkip: true, maxTicksLimit: 8, maxRotation: 0 },
          border: { color: "#d8d8d2" },
        },
        y: {
          beginAtZero: true,
          suggestedMax: 80,
          ticks: { color: "#8d8d86", callback: (value) => `$${value}B`, maxTicksLimit: 6 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function renderLlmOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");
  const refresh = llmDashboardData.arrRefresh;
  const checkedAt = refresh?.checkedAt ? new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul", dateStyle: "short", timeStyle: "short",
  }).format(new Date(refresh.checkedAt)) : "미확인";
  const failed = (refresh?.sources ?? []).filter((source) => source.status !== "ok").length;
  usOverviewRoot.innerHTML = `
    <section class="llm-overview">
      <div class="us-section-head llm-section-head">
        <div>
          <h2>프론티어 모델 대시보드</h2>
          <p>OpenAI와 Anthropic의 연환산 매출 런레이트</p>
        </div>
        <div class="llm-updated">수치·출처 갱신 ${escapeHtml(llmDashboardData.updatedAt)}<br>최근 확인 ${escapeHtml(checkedAt)} KST${failed ? `<br>${failed}개 출처 접속 실패 · 이전 값 유지` : ""}</div>
      </div>
      <div class="llm-snapshot-strip">
        ${(llmDashboardData.snapshots ?? [])
          .map(
            (item) => `
              <div class="llm-snapshot is-${item.tone}">
                <span>${escapeHtml(item.provider)}</span>
                <strong>${escapeHtml(item.value)}</strong>
                <p>${escapeHtml(item.metric)}</p>
                <small>${escapeHtml(item.asOf)}</small>
                ${item.sourceUrl ? `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noreferrer">출처 확인 ↗</a>` : ""}
              </div>`,
          )
          .join("")}
      </div>
      <div class="llm-panel-grid">
        <article class="llm-panel llm-panel-wide">
          <div class="us-panel-head">
            <div>
              <h3>${llmDashboardData.revenue?.title ?? "Revenue Run-Rate"}</h3>
              <p>${llmDashboardData.revenue?.subtitle ?? ""}</p>
            </div>
          </div>
          <div class="llm-chart-wrap llm-chart-wrap-tall">
            <canvas data-llm-chart="revenue"></canvas>
          </div>
          <p class="llm-chart-note">연환산 런레이트는 최근 월 매출을 12배한 속도 지표입니다. 감사된 연간 매출이나 계약 잔고 기준 SaaS ARR과는 다릅니다.</p>
        </article>
        <article class="llm-panel llm-panel-wide llm-method-panel">
          <div>
            <h3>지표 해석</h3>
            <ul>
              ${(llmDashboardData.methodology ?? []).map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div>
            <h3>출처</h3>
            <div class="llm-source-list">
              ${(llmDashboardData.sources ?? [])
                .map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a>`)
                .join("")}
            </div>
          </div>
        </article>
      </div>
    </section>
  `;

  const revenueCanvas = usOverviewRoot.querySelector('[data-llm-chart="revenue"]');
  if (revenueCanvas) createLlmRevenueChart(revenueCanvas);
}

function renderCloudOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");
  const rpoRatioPanel = buildCloudRpoRevenueRatioPanel();

  usOverviewRoot.innerHTML = `
    <section class="cloud-overview">
      <div class="us-section-head cloud-section-head">
        <h2>Cloud Dashboard</h2>
        <p>모든 분기는 CY(달력연도) 기준 · MSFT FY2027 Q1 = CY 2026 Q3 · 실적 확인 ${cloudDashboardData.updatedAt ?? "-"}</p>
      </div>
      <p class="cloud-rpo-note">실적 출처: ${(cloudDashboardData.latestEarnings?.sourceLinks ?? [])
        .map((source) => `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label}</a>`)
        .join(" · ")}</p>
      <div class="cloud-panel-grid">
        <article class="cloud-panel">
          <div class="us-panel-head">
            <div>
              <h3>${cloudDashboardData.yoyGrowth.title}</h3>
              <p>${cloudDashboardData.yoyGrowth.subtitle}</p>
            </div>
          </div>
          ${buildCloudCompanyTogglesMarkup("growth")}
          <div class="cloud-chart-wrap">
            <canvas data-cloud-chart="growth"></canvas>
          </div>
          <p class="cloud-rpo-note">${cloudDashboardData.yoyGrowth.note ?? ""}</p>
        </article>
        <article class="cloud-panel">
          <div class="us-panel-head">
            <div>
              <h3>${cloudDashboardData.margin.title}</h3>
              <p>${cloudDashboardData.margin.subtitle}</p>
            </div>
          </div>
          ${buildCloudCompanyTogglesMarkup("margin")}
          <div class="cloud-chart-wrap">
            <canvas data-cloud-chart="margin"></canvas>
          </div>
          <p class="cloud-rpo-note">${cloudDashboardData.margin.note ?? ""}</p>
        </article>
        <article class="cloud-panel cloud-panel-wide">
          <div class="us-panel-head">
            <div>
              <h3>${cloudDashboardData.revenue.title}</h3>
              <p>${cloudDashboardData.revenue.subtitle}</p>
            </div>
          </div>
          ${buildCloudCompanyTogglesMarkup("revenue")}
          <div class="cloud-chart-wrap cloud-chart-wrap-tall">
            <canvas data-cloud-chart="revenue"></canvas>
          </div>
          <p class="cloud-rpo-note">${cloudDashboardData.revenue.note ?? ""}</p>
        </article>
        <article class="cloud-panel cloud-panel-wide cloud-rpo-panel">
          <div class="us-panel-head">
            <div>
              <h3>${cloudDashboardData.rpo.title}</h3>
              <p>${cloudDashboardData.rpo.subtitle}</p>
            </div>
          </div>
          ${buildCloudCompanyTogglesMarkup("rpo")}
          <div class="cloud-rpo-stats">
            ${buildCloudRpoStatsMarkup(cloudDashboardData.rpo)}
          </div>
          <div class="cloud-chart-wrap cloud-chart-wrap-tall">
            <canvas data-cloud-chart="rpo"></canvas>
          </div>
          <p class="cloud-rpo-note">RPO는 이미 계약됐지만 아직 매출로 인식되지 않은 잔고입니다. AWS는 주로 AWS 장기계약, Microsoft는 Azure-only가 아닌 Commercial RPO입니다. Google은 CY 3Q25부터 Google Cloud 전용 잔고이며, 그 이전은 기존 Alphabet RPO 이력을 유지합니다.</p>
          <p class="cloud-rpo-note">${cloudDashboardData.rpo.note ?? ""}</p>
        </article>
        <article class="cloud-panel cloud-panel-wide">
          <div class="us-panel-head">
            <div>
              <h3>${rpoRatioPanel.title}</h3>
              <p>${rpoRatioPanel.subtitle}</p>
            </div>
          </div>
          ${buildCloudCompanyTogglesMarkup("rpo-ratio")}
          <div class="cloud-chart-wrap cloud-chart-wrap-tall">
            <canvas data-cloud-chart="rpo-ratio"></canvas>
          </div>
        </article>
        <article class="cloud-panel cloud-panel-wide">
          <div class="us-panel-head">
            <div>
              <h3>${cloudDashboardData.netNewArr.title}</h3>
              <p>${cloudDashboardData.netNewArr.subtitle}</p>
            </div>
          </div>
          ${buildCloudCompanyTogglesMarkup("arr")}
          <div class="cloud-rpo-stats cloud-net-new-arr-stats">
            ${buildCloudNetNewArrStatsMarkup(cloudDashboardData.netNewArr)}
          </div>
          <div class="cloud-net-new-arr-grid">
            ${(cloudDashboardData.netNewArr.series ?? [])
              .map(
                (series) => `
                  <section class="cloud-net-new-arr-item" data-cloud-company-item="${series.key}">
                    <h4>${series.name}</h4>
                    <p>${series.basis}</p>
                    <div class="cloud-chart-wrap cloud-net-new-arr-chart">
                      <canvas data-cloud-net-new-arr="${series.key}"></canvas>
                    </div>
                  </section>`,
              )
              .join("")}
          </div>
          <p class="cloud-rpo-note">${cloudDashboardData.netNewArr.note ?? ""}</p>
        </article>
        <article class="cloud-panel cloud-panel-wide cloud-gpu-pricing-panel">
          <div class="us-panel-head">
            <div>
              <h3>${cloudDashboardData.gpuPricing.title}</h3>
              <p>${cloudDashboardData.gpuPricing.subtitle}</p>
            </div>
            <span class="cloud-gpu-updated">Updated ${cloudDashboardData.gpuPricing.updatedAt}</span>
          </div>
          ${buildCloudCompanyTogglesMarkup("gpu-pricing")}
          <div class="cloud-gpu-pricing-grid">
            ${(cloudDashboardData.gpuPricing.providers ?? [])
              .map(
                (provider) => `
                  <section class="cloud-gpu-price-item" data-cloud-company-item="${provider.key}">
                    <div class="cloud-gpu-price-head">
                      <div class="cloud-gpu-price-title-row">
                        <h4>${provider.name}</h4>
                        <span>${provider.observationType ?? "공개가격"}</span>
                      </div>
                      <p>${provider.basis}</p>
                    </div>
                    <div class="cloud-chart-wrap cloud-gpu-price-chart">
                      <canvas data-cloud-gpu-price="${provider.key}"></canvas>
                    </div>
                    <p class="cloud-gpu-price-note">${provider.note}</p>
                    <div class="cloud-gpu-price-detail">
                      <strong>자료 출처</strong>
                      <div class="cloud-gpu-price-source-list">
                        ${(provider.sourceLinks ?? [])
                          .map(
                            (source) =>
                              `<a class="cloud-gpu-price-source" href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label}</a>`,
                          )
                          .join("")}
                      </div>
                    </div>
                    <div class="cloud-gpu-price-detail cloud-gpu-price-limit">
                      <strong>한계</strong>
                      <p>${provider.limitations ?? "공개 가격표의 범위 안에서만 비교할 수 있습니다."}</p>
                    </div>
                  </section>`,
              )
              .join("")}
          </div>
          <p class="cloud-rpo-note"><strong>읽는 법:</strong> VM 또는 UltraServer 전체 공개가격을 공식 GPU 수로 나눈 단순 환산치입니다. 세 업체의 리전, 네트워크, CPU·메모리 구성과 구매 방식이 다르므로 업체 간 절대가격 순위가 아니라 각 가격의 방향과 세대별 격차를 확인하는 용도로 봐야 합니다.</p>
        </article>
      </div>
    </section>
  `;

  const growthCanvas = usOverviewRoot.querySelector('[data-cloud-chart="growth"]');
  const marginCanvas = usOverviewRoot.querySelector('[data-cloud-chart="margin"]');
  const revenueCanvas = usOverviewRoot.querySelector('[data-cloud-chart="revenue"]');
  const rpoCanvas = usOverviewRoot.querySelector('[data-cloud-chart="rpo"]');
  const rpoRatioCanvas = usOverviewRoot.querySelector('[data-cloud-chart="rpo-ratio"]');
  const netNewArrCanvases = usOverviewRoot.querySelectorAll("[data-cloud-net-new-arr]");
  const gpuPricingCanvases = usOverviewRoot.querySelectorAll("[data-cloud-gpu-price]");

  if (growthCanvas) {
    createCloudLineChart(growthCanvas, cloudDashboardData.yoyGrowth, (value) => `${Number(value).toFixed(1)}%`, 0);
  }
  if (marginCanvas) {
    createCloudLineChart(marginCanvas, cloudDashboardData.margin, (value) => `${Number(value).toFixed(1)}%`, -20);
  }
  if (revenueCanvas) {
    createCloudRevenueBarChart(revenueCanvas, cloudDashboardData.revenue);
  }
  if (rpoCanvas) {
    createCloudBarChart(rpoCanvas, cloudDashboardData.rpo, (value) => `$${Number(value).toFixed(0)}B`, { step: 100 });
  }
  if (rpoRatioCanvas) {
    createCloudPointLineChart(rpoRatioCanvas, rpoRatioPanel, (value) => `${Number(value).toFixed(1)}x`, { step: 5, min: 0 });
  }
  netNewArrCanvases.forEach((canvas) => {
    const key = canvas.dataset.cloudNetNewArr;
    const series = cloudDashboardData.netNewArr?.series?.find((item) => item.key === key);
    if (!series) {
      return;
    }
    createCloudNetNewArrChart(canvas, series);
  });
  gpuPricingCanvases.forEach((canvas) => {
    const provider = cloudDashboardData.gpuPricing?.providers?.find((item) => item.key === canvas.dataset.cloudGpuPrice);
    if (provider) {
      createCloudGpuPricingChart(canvas, provider, cloudDashboardData.gpuPricing);
    }
  });
  bindCloudCompanyToggles();
}

function renderPlaceholderOverview(title, description) {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");
  usOverviewRoot.innerHTML = `
    <section class="placeholder-overview">
      <article class="placeholder-panel">
        <h2>${title}</h2>
        <p>${description}</p>
      </article>
    </section>
  `;
}

function formatInfraPrice(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return "-";
  }
  return `$${numeric.toFixed(1)}/MWh`;
}

function formatInfraDate(value) {
  if (!value) {
    return "-";
  }
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return String(value);
  }
  return date.toLocaleDateString("ko-KR", { month: "2-digit", day: "2-digit" });
}

function formatInfraStatusLabel(status) {
  if (status === "stressed") return "스트레스";
  if (status === "elevated") return "주의";
  return "정상";
}

function getInfraPanel(panelKey) {
  return infraGridData?.panels?.[panelKey] ?? null;
}

function getInfraRange(panelKey) {
  return state.infraRanges?.[panelKey] ?? infraGridData.defaultRange ?? "3y";
}

function getInfraSelection(panelKey) {
  const selected = state.infraSelections?.[panelKey];
  if (Array.isArray(selected) && selected.length) {
    return selected;
  }
  return Object.keys(getInfraPanel(panelKey)?.series ?? {});
}

function buildInfraChartPayload(panel, rangeKey, selectedKeys) {
  const selectedSet = new Set(selectedKeys?.length ? selectedKeys : Object.keys(panel?.series ?? {}));
  const entries = Object.entries(panel?.series ?? {}).filter(([key]) => selectedSet.has(key));
  const allDates = [...new Set(entries.flatMap(([, item]) => item?.dates ?? []))].sort();
  if (!allDates.length) {
    return { labels: [], datasets: [] };
  }

  const latestDate = allDates[allDates.length - 1];
  const startDate = shiftDateByRange(latestDate, rangeKey, infraGridData?.startDate ?? "2001-01-01", allDates);
  const selectedLabels = allDates.filter((label) => label >= startDate);

  const datasets = entries.map(([key, item]) => {
    const dateIndex = new Map();
    (item.dates ?? []).forEach((date, index) => dateIndex.set(date, index));
    return {
      key,
      label: item.name,
      data: selectedLabels.map((label) => {
        const index = dateIndex.get(label);
        if (index === undefined) {
          return null;
        }
        const value = Number(item.values?.[index]);
        return Number.isFinite(value) ? value : null;
      }),
      borderColor: item.color,
      backgroundColor: item.color,
      borderWidth: 2.2,
      tension: 0.14,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHitRadius: 10,
      spanGaps: panel.connectGaps === true,
    };
  });

  return { labels: selectedLabels, datasets };
}

function createInfraChart(canvas, panelKey) {
  if (typeof Chart === "undefined") {
    return;
  }
  const panel = getInfraPanel(panelKey);
  if (!panel) {
    return;
  }
  const rangeKey = getInfraRange(panelKey);
  const payload = buildInfraChartPayload(panel, rangeKey, getInfraSelection(panelKey));
  const allValues = payload.datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 100;
  const spread = Math.max(maxValue - minValue, Math.abs(maxValue) * 0.18, 1);
  const yMin = minValue >= 0 ? Math.max(0, minValue - spread * 0.1) : minValue - spread * 0.1;
  const yMax = maxValue + spread * 0.12;
  const tickIndexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0);
  const tickSet = new Set(tickIndexes);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: payload.datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${formatMacroValue(context.parsed.y, panel.formatter)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = tickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => (tickSet.has(value) ? formatRangeAxisDate(payload.labels[value], rangeKey) : ""),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatMacroValue(value, panel.formatter),
            maxTicksLimit: 6,
          },
          title: { display: true, text: panel.yAxisLabel ?? "", color: "#8d8d86" },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });
  charts.push(chart);
}

function buildInfraPanelCard(panelConfig, rangeSource) {
  const panel = getInfraPanel(panelConfig.key);
  if (!panel) {
    return "";
  }
  const selected = new Set(getInfraSelection(panelConfig.key));
  const seriesChips = Object.entries(panel.series ?? {})
    .map(
      ([seriesKey, item]) => `
        <button
          type="button"
          class="m7-range-chip macro-dashboard-chip${selected.has(seriesKey) ? " active" : ""}"
          data-infra-series="${seriesKey}"
          data-infra-panel="${panelConfig.key}"
        >
          <i class="macro-series-dot" style="background:${item.color}"></i>
          ${item.name}
        </button>`,
    )
    .join("");

  return `
    <article class="cloud-panel macro-panel ${panelConfig.className ?? ""}">
      <div class="us-panel-head">
        <div>
          <h3>${panel.title}</h3>
          <p>${panel.subtitle}</p>
        </div>
        <div class="m7-range-row">
          ${rangeSource
            .map(
              (range) => `
                <button
                  type="button"
                  class="m7-range-chip${getInfraRange(panelConfig.key) === range.key ? " active" : ""}"
                  data-infra-range="${range.key}"
                  data-infra-panel="${panelConfig.key}"
                >
                  ${range.label}
                </button>`,
            )
            .join("")}
        </div>
      </div>
      <div class="macro-panel-meta">
        <span>${panel.source ?? ""}</span>
        <span>${panel.yAxisLabel ?? ""}</span>
      </div>
      <div class="market-macro-series-row">${seriesChips}</div>
      <div class="macro-chart-wrap"><canvas data-infra-panel="${panelConfig.key}"></canvas></div>
    </article>`;
}

function bindInfraControls(panelKeys) {
  usOverviewRoot.querySelectorAll("[data-infra-range]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.infraPanel;
      state.infraRanges = { ...state.infraRanges, [panelKey]: button.dataset.infraRange || infraGridData.defaultRange || "3y" };
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-infra-series]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.infraPanel;
      const seriesKey = button.dataset.infraSeries;
      if (!panelKey || !seriesKey) {
        return;
      }
      const selected = new Set(getInfraSelection(panelKey));
      if (selected.has(seriesKey) && selected.size > 1) {
        selected.delete(seriesKey);
      } else {
        selected.add(seriesKey);
      }
      state.infraSelections = { ...state.infraSelections, [panelKey]: [...selected] };
      render();
    });
  });

  panelKeys.forEach((panelKey) => {
    const canvas = usOverviewRoot.querySelector(`canvas[data-infra-panel="${panelKey}"]`);
    if (canvas) {
      createInfraChart(canvas, panelKey);
    }
  });
}

const INFRA_HUB_MAP_META = {
  pjm_west: { x: 70, y: 44, label: "PJM West", note: "Mid-Atlantic / NoVA proxy" },
  indiana: { x: 57, y: 42, label: "Indiana", note: "Midwest / MISO" },
  mass_hub: { x: 82, y: 31, label: "Mass Hub", note: "New England" },
  np15: { x: 16, y: 43, label: "NP15", note: "Northern CA" },
  sp15: { x: 20, y: 59, label: "SP15", note: "Southern CA" },
  palo_verde: { x: 28, y: 59, label: "Palo Verde", note: "Arizona / Southwest" },
  mid_c: { x: 20, y: 25, label: "Mid-C", note: "Pacific Northwest" },
  ercot_north: { x: 50, y: 67, label: "ERCOT North", note: "Texas historical" },
};

function buildInfraMapMarkup(snapshots) {
  const markers = snapshots
    .map((item) => {
      const meta = INFRA_HUB_MAP_META[item.key];
      if (!meta) {
        return "";
      }
      return `
        <button
          type="button"
          class="infra-map-marker ${item.status}"
          style="left:${meta.x}%; top:${meta.y}%"
          title="${meta.label} / ${meta.note} / ${formatInfraPrice(item.price)}"
        >
          <span class="infra-map-dot"></span>
          <span class="infra-map-label">${meta.label}</span>
        </button>`;
    })
    .join("");

  return `
    <article class="infra-explain-panel infra-map-panel">
      <div>
        <h3>전력 허브 지도</h3>
        <p>표시된 지점은 실제 데이터센터 주소가 아니라 공개 전력가격 허브입니다. 어느 지역 전력망에서 가격 압력이 나타나는지 위치감을 잡기 위한 지도입니다.</p>
      </div>
      <div class="infra-map-canvas" aria-label="US power hub map">
        <div class="infra-map-region west">서부</div>
        <div class="infra-map-region midwest">중부</div>
        <div class="infra-map-region east">동부</div>
        ${markers}
      </div>
      <div class="infra-map-legend">
        <span><i class="normal"></i>정상</span>
        <span><i class="elevated"></i>주의</span>
        <span><i class="stressed"></i>스트레스</span>
      </div>
    </article>`;
}

function buildInfraGuideMarkup() {
  return `
    <article class="infra-explain-panel">
      <div>
        <h3>어떻게 볼까</h3>
        <p>AI와 데이터센터 수요가 특정 전력망 지역에서 반복적인 전력가격 스트레스로 나타나는지 보는 대시보드입니다.</p>
      </div>
      <div class="infra-guide-grid">
        <div>
          <strong>최근값</strong>
          <span>EIA가 공개한 최신 ICE 피크 전력가격입니다. 단위는 $/MWh입니다.</span>
        </div>
        <div>
          <strong>1년 평균</strong>
          <span>최근 가격이 높은지 낮은지 비교하기 위한 1년 평균 기준선입니다.</span>
        </div>
        <div>
          <strong>90일 급등</strong>
          <span>최근 90개 관측치 중 전력가격이 $100/MWh 이상이었던 날의 개수입니다.</span>
        </div>
        <div>
          <strong>상태</strong>
          <span>스트레스는 급등일 10일 이상, 주의는 4일 이상을 의미합니다.</span>
        </div>
      </div>
    </article>`;
}

function buildInfraInvestmentGuideMarkup() {
  return `
    <article class="infra-investment-guide">
      <div class="infra-investment-head">
        <h3>투자 관점에서 보는 법</h3>
        <p>이 대시보드는 단독 매매 신호가 아닙니다. AI 인프라 사이클이 GPU 부족에서 지역 전력망 부족으로 번지고 있는지 판단하기 위한 보조 지표입니다.</p>
      </div>
      <div class="infra-investment-grid">
        <div>
          <strong>전력가격 급등이 반복될 때</strong>
          <span>$100/MWh 이상인 날이 반복되면 지역 전력 공급 부족, 송전 병목, 수요 압박을 의심할 수 있습니다. 전력 장비, 발전, 전기 인프라 투자 테마에 우호적인 배경이 될 수 있습니다.</span>
        </div>
        <div>
          <strong>여러 지역이 같이 오르는지</strong>
          <span>PJM West, Mass Hub, Indiana가 동시에 오르면 단일 지역 이벤트보다 넓은 전력 압력으로 볼 수 있습니다. 한 지역만 튀면 우선 지역 이슈로 해석하는 편이 낫습니다.</span>
        </div>
        <div>
          <strong>PJM West가 중요한 이유</strong>
          <span>PJM West는 미드애틀랜틱과 북버지니아 전력 압력을 보는 공개 대용 지표입니다. 북버지니아는 데이터센터 전력 수요 논쟁의 핵심 지역입니다.</span>
        </div>
        <div>
          <strong>30일 최고값과 최근값 비교</strong>
          <span>30일 최고값은 높지만 최근값이 낮으면 일회성 이벤트였을 수 있습니다. 반대로 90일 급등 횟수가 많으면 반복적인 스트레스라 구조적 설비투자 테마와 더 관련이 큽니다.</span>
        </div>
        <div>
          <strong>GPU/클라우드 지표와 같이 보기</strong>
          <span>전력가격 스트레스와 GPU 임대료 상승이 같이 나타나면 컴퓨팅 공급이 여전히 타이트하다는 신호일 수 있습니다. 전력 스트레스가 있는데 하이퍼스케일러 주가가 약하면 투자자들이 CAPEX와 마진 부담을 더 크게 보는 국면일 수 있습니다.</span>
        </div>
        <div>
          <strong>주의할 점</strong>
          <span>날씨, 발전소/송전망 고장, 연료비, 송전 혼잡만으로도 전력가격은 움직입니다. 중요한 것은 하루짜리 급등이 아니라 반복성과 지역 패턴입니다.</span>
        </div>
      </div>
    </article>`;
}

function renderInfraOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");

  const rangeSource = (infraGridData.ranges ?? []).length ? infraGridData.ranges : marketPriceData.ranges ?? [];
  const snapshots = infraGridData.snapshots ?? [];
  const panelKeys = (infraGridData.dashboards ?? []).map((item) => item.key).filter((key) => infraGridData.panels?.[key]);
  const stressedCount = snapshots.filter((item) => item.status === "stressed").length;
  const elevatedCount = snapshots.filter((item) => item.status === "elevated").length;
  const highest = snapshots.reduce((winner, item) => (Number(item.price) > Number(winner?.price ?? -Infinity) ? item : winner), null);
  const cardsMarkup = snapshots
    .map(
      (item) => `
        <article class="infra-grid-card ${item.status}">
          <div class="infra-grid-card-head">
            <div>
              <h3>${item.label}</h3>
              <p>${item.region}</p>
            </div>
            <span class="infra-status-pill">${formatInfraStatusLabel(item.status)}</span>
          </div>
          <div class="infra-grid-metrics">
            <div>
              <span>최근값</span>
              <strong>${formatInfraPrice(item.price)}</strong>
            </div>
            <div>
              <span>1년 평균</span>
              <strong>${formatInfraPrice(item.avg1y)}</strong>
            </div>
            <div>
              <span>90일 급등</span>
              <strong>${Number(item.spikeDays90 ?? 0).toFixed(0)}일</strong>
            </div>
          </div>
          <p class="infra-card-foot">${formatInfraDate(item.date)} / ${Number.isFinite(Number(item.premiumTo1yPct)) ? `1년 평균 대비 ${Number(item.premiumTo1yPct).toFixed(1)}%` : "1년 평균 비교 불가"}</p>
        </article>`,
    )
    .join("");
  const panelMarkup = (infraGridData.dashboards ?? [])
    .map((config, index) => buildInfraPanelCard({ key: config.key, className: index < 2 ? "macro-panel-wide" : "" }, rangeSource))
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview infra-overview">
      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>데이터센터 전력 스트레스</h2>
            <p>데이터센터 전력 수요가 지역 전력망에 부담을 주는지 보기 위한 일별 전력 허브 가격과 급등 지표입니다.</p>
          </div>
          <div class="us-price-controls">
            <a class="market-breadth-link" href="${infraGridData.source?.url ?? "https://www.eia.gov/electricity/wholesale/"}" target="_blank" rel="noreferrer">EIA 원천 열기</a>
            <div class="us-price-updated">업데이트 ${infraGridData.updatedAt || "-"}</div>
          </div>
        </div>
        <div class="market-trend-meta">
          <span>출처: ${infraGridData.source?.name ?? "EIA Wholesale Electricity"}</span>
          <span>EIA는 ICE 일별 전력 허브 가격을 보통 격주 단위로 다시 공개합니다</span>
          <span>PJM West는 북버지니아 전력가격 압력을 보는 공개 대용 지표로 사용합니다</span>
        </div>
        <div class="infra-explain-grid">
          ${buildInfraGuideMarkup()}
          ${buildInfraMapMarkup(snapshots)}
        </div>
        <div class="infra-grid-summary">
          <div>
            <strong>${snapshots.length}</strong>
            <span>추적 허브</span>
          </div>
          <div>
            <strong>${stressedCount}</strong>
            <span>스트레스</span>
          </div>
          <div>
            <strong>${elevatedCount}</strong>
            <span>주의</span>
          </div>
          <div>
            <strong>${highest ? formatInfraPrice(highest.price) : "-"}</strong>
            <span>${highest?.label ?? "최고가 허브"}</span>
          </div>
        </div>
        <div class="infra-card-grid">${cardsMarkup}</div>
        <div class="macro-panel-grid infra-chart-grid">${panelMarkup}</div>
        ${buildInfraInvestmentGuideMarkup()}
      </section>
    </section>
  `;

  bindInfraControls(panelKeys);
}

function buildMarketBreadthPayload() {
  const dates = marketBreadthData.dates ?? [];
  const range = state.breadthRange;
  const start = dates.length ? shiftDateByRange(dates.at(-1), range, dates[0], dates) : "";
  const rows = dates.flatMap((date, index) => {
    const high = marketBreadthData.series?.newHigh?.[index];
    const low = marketBreadthData.series?.newLow?.[index];
    const eligible = marketBreadthData.series?.eligible?.[index];
    return date >= start && [high, low, eligible].every(Number.isFinite) ? [{ date, high, low, eligible }] : [];
  });
  const datasets = [
    { key: "high", label: "52주 종가 신고가", color: "#15803d" },
    { key: "low", label: "52주 종가 신저가", color: "#dc2626" },
  ].map((item) => ({
    label: item.label, componentKey: item.key, data: rows.map((row) => row[item.key]),
    hidden: (state.breadthHidden ?? []).includes(item.key),
    borderColor: item.color, backgroundColor: item.color, borderWidth: 1.8,
    fill: false, tension: 0, pointRadius: 0, pointHoverRadius: 3, spanGaps: false,
  }));
  return { rows, labels: rows.map((row) => row.date), datasets };
}

function renderMarketBreadthChartPanel() {
  const payload = buildMarketBreadthPayload();
  const latest = payload.rows.at(-1);
  const ranges = [{ key: "1m", label: "1M" }, { key: "3m", label: "3M" }, { key: "6m", label: "6M" },
    { key: "ytd", label: "YTD" }, { key: "1y", label: "1Y" }, { key: "max", label: "Since 2025" }];
  return `<section class="market-breadth-counts">
    <div class="total-spread-head">
      <div><h2>52주 종가 신고가 · 신저가</h2>
        <p>RS ALL ${Number(marketBreadthData.universeCount || 0).toLocaleString()}종목 · 기준 ${marketBreadthData.updatedAt || "-"}</p></div>
      <div class="m7-range-row" role="group" aria-label="Breadth 기간">${ranges.map((range) => `<button type="button" class="m7-range-chip${state.breadthRange === range.key ? " active" : ""}" data-breadth-range="${range.key}" aria-pressed="${state.breadthRange === range.key}">${range.label}</button>`).join("")}</div>
    </div>
    ${latest ? `<dl class="breadth-count-metrics">
      <div><dt>신고가</dt><dd class="breadth-high">${latest.high.toLocaleString()}</dd></div>
      <div><dt>신저가</dt><dd class="breadth-low">${latest.low.toLocaleString()}</dd></div>
      <div><dt>집계 대상</dt><dd>${latest.eligible.toLocaleString()}</dd></div>
    </dl>
    <div class="total-curve-legend" role="group" aria-label="Breadth 지표">${payload.datasets.map((item) => `<label><input type="checkbox" data-breadth-component="${item.componentKey}" style="accent-color:${item.borderColor}" ${item.hidden ? "" : "checked"}><i style="background:${item.borderColor}"></i>${item.label}</label>`).join("")}</div>
    <div class="breadth-count-chart"><canvas data-breadth-counts role="img" aria-label="2025년부터 일별 52주 종가 신고가 및 신저가 종목 수"></canvas></div>`
    : `<p class="empty-state">신고가·신저가 집계 데이터 수신 대기</p>`}
    <details class="yield-decomposition-notes"><summary>집계 기준 · 출처</summary>
      <p>당일 포함 최근 252거래일의 최고 종가와 같은 종가를 신고가, 최저 종가와 같은 종가를 신저가로 집계합니다. 동일 최고·최저가 재도달도 포함합니다. 252거래일 종가가 모두 갖춰진 종목만 포함하며, 장중 고가·저가는 사용하지 않습니다.</p>
      <p>현재 RS ALL 유니버스 기준으로 과거를 재계산하며 ETF도 포함합니다. 별도로 추가한 지수는 제외합니다. 당시 시장 전체나 당시 편입 종목을 복원한 통계는 아닙니다.</p>
      <p>2024년 Yahoo Finance 종가를 비교 이력으로 사용하고, 2025년부터는 저장된 RS 종가를 사용합니다. 신규 상장·누락 이력에 따라 날짜별 집계 대상 수가 달라질 수 있습니다.</p>
    </details>
  </section>`;
}

function createMarketBreadthChart(canvas) {
  if (typeof Chart === "undefined") return;
  const payload = buildMarketBreadthPayload();
  const range = state.breadthRange;
  const chart = new Chart(canvas, {
    type: "line", data: { labels: payload.labels, datasets: payload.datasets },
    options: {
      responsive: true, maintainAspectRatio: false, animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: { legend: { display: false }, tooltip: { callbacks: {
        label: (context) => `${context.dataset.label}: ${Number(context.parsed.y).toLocaleString()}개`,
        afterBody: (items) => {
          const row = payload.rows[items[0]?.dataIndex];
          return row ? [`집계 대상: ${row.eligible.toLocaleString()}개`, `신고가−신저가: ${(row.high - row.low).toLocaleString()}개`] : [];
        },
      } } },
      scales: {
        x: { grid: { display: false }, afterBuildTicks: (axis) => {
          axis.ticks = fitTotalDashboardDateTicks(buildRegularDateTickIndexes(payload.labels, range), axis.chart.width).map((index) => ({ value: index }));
        }, ticks: { autoSkip: false, maxRotation: 0, color: "#77776f", callback: (value) => formatRangeAxisDate(payload.labels[value], range) } },
        y: { beginAtZero: true, title: { display: true, text: "종목 수", color: "#77776f" },
          ticks: { precision: 0, maxTicksLimit: 7, color: "#77776f" }, grid: { color: "rgba(70,70,66,0.10)" } },
      },
    },
  });
  charts.push(chart);
}

function renderMarketBreadthOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");
  usOverviewRoot.innerHTML = `
    <section class="market-breadth-overview">
      ${renderMarketBreadthChartPanel()}
      <article class="us-panel">
        <div class="us-section-head">
          <div>
            <h2>Market Breadth</h2>
            <p>Stockbee Primary Indicator 원본 시트를 그대로 표시합니다.</p>
          </div>
          <div class="market-breadth-actions">
            <a class="market-breadth-link" href="${MARKET_BREADTH_SOURCE_URL}" target="_blank" rel="noreferrer">Open Source Page</a>
            <a class="market-breadth-link" href="${MARKET_BREADTH_SHEET_URL}" target="_blank" rel="noreferrer">Open Sheet</a>
          </div>
        </div>
      </article>
      <article class="us-panel market-breadth-frame-panel">
        <iframe
          class="market-breadth-frame"
          src="${MARKET_BREADTH_SHEET_URL}"
          title="Stockbee Market Breadth"
          loading="lazy"
        ></iframe>
      </article>
    </section>
  `;
  const canvas = usOverviewRoot.querySelector("[data-breadth-counts]");
  if (canvas) createMarketBreadthChart(canvas);
  usOverviewRoot.querySelectorAll("[data-breadth-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.breadthRange = button.dataset.breadthRange;
      const position = { left: window.scrollX, top: window.scrollY };
      render();
      window.scrollTo({ ...position, behavior: "instant" });
    });
  });
  usOverviewRoot.querySelectorAll("[data-breadth-component]").forEach((input) => {
    input.addEventListener("change", () => {
      const key = input.dataset.breadthComponent;
      state.breadthHidden = (state.breadthHidden ?? []).filter((item) => item !== key);
      if (!input.checked) state.breadthHidden.push(key);
      const chart = Chart.getChart(canvas);
      const index = chart?.data.datasets.findIndex((dataset) => dataset.componentKey === key);
      if (index >= 0) { chart.setDatasetVisibility(index, input.checked); chart.update("none"); }
    });
  });
}
function formatBriefingTimestamp(value) {
  if (!value) {
    return "-";
  }
  try {
    return new Intl.DateTimeFormat("ko-KR", {
      year: "2-digit",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(value));
  } catch (error) {
    return value;
  }
}

function formatBriefingPrice(item) {
  if (!item || !Number.isFinite(Number(item.price))) {
    return "-";
  }
  if (item.currency === "KRW") {
    return `₩${Number(item.price).toLocaleString("ko-KR", { maximumFractionDigits: 0 })}`;
  }
  return formatUsStockPrice(item.price);
}

function formatMoverBriefingKorean(item) {
  if (!item) {
    return "";
  }
  const directionWord = Number(item.dayChangePct) >= 0 ? "상승" : "하락";
  const moveText = formatSignedPercent(item.dayChangePct);
  const sourceText = item.source ? `${item.source} 보도 기준` : "관련 뉴스 기준";
  if (item.headline) {
    return `${item.label}는 오늘 ${moveText} ${directionWord}했습니다. ${sourceText} 주요 재료는 "${item.headline}" 입니다.`;
  }
  return `${item.label}는 오늘 ${moveText} ${directionWord}했습니다. 아직 연결된 핵심 헤드라인을 찾지 못했습니다.`;
}

function formatSignedPercent(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(2)}%`;
}

function formatOneDecimal(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  return Number(value).toFixed(1);
}

function formatSignedScore(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(2)}`;
}

function formatBriefingIndexValue(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

function getBriefingMapRangeMeta(rangeKey) {
  const fallback = { key: "1d", label: "1D" };
  const ranges = window.marketBriefingData?.mapRanges ?? [];
  return ranges.find((range) => range.key === rangeKey) ?? fallback;
}

function getBriefingOverviewReturn(item, rangeKey) {
  if (!item) {
    return null;
  }
  return item.overviewReturns?.[rangeKey] ?? item.dayChangePct ?? null;
}

function getBriefingIndexReturn(item, rangeKey) {
  if (!item) {
    return null;
  }
  const dates = item.dates ?? [];
  const values = item.values ?? [];
  if (!dates.length || !values.length) {
    return null;
  }

  const latestValue = Number(values.at(-1));
  if (!Number.isFinite(latestValue) || latestValue === 0) {
    return null;
  }

  if (rangeKey === "1d") {
    const previousValue = Number(values.at(-2));
    if (!Number.isFinite(previousValue) || previousValue === 0) {
      return null;
    }
    return ((latestValue - previousValue) / previousValue) * 100;
  }

  if (rangeKey === "ytd") {
    const latestDate = dates.at(-1);
    const latestYear = latestDate ? String(latestDate).slice(0, 4) : "";
    const yearStart = latestYear ? `${latestYear}-01-01` : "";
    let baseIndex = -1;
    dates.forEach((date, index) => {
      if (String(date) < yearStart && Number.isFinite(Number(values[index]))) {
        baseIndex = index;
      }
    });
    if (baseIndex < 0) {
      baseIndex = dates.findIndex((date, index) => String(date).slice(0, 4) === latestYear && Number.isFinite(Number(values[index])));
    }
    if (baseIndex < 0) {
      return null;
    }
    const baseValue = Number(values[baseIndex]);
    if (!Number.isFinite(baseValue) || baseValue === 0) {
      return null;
    }
    return ((latestValue - baseValue) / baseValue) * 100;
  }

  const periodMap = {
    "1w": 5,
    "2w": 10,
    "1m": 21,
    "3m": 63,
    "6m": 126,
    "1y": 252,
  };
  const periods = periodMap[rangeKey];
  if (!periods || values.length <= periods) {
    return null;
  }
  const baseValue = Number(values.at(-(periods + 1)));
  if (!Number.isFinite(baseValue) || baseValue === 0) {
    return null;
  }
  return ((latestValue - baseValue) / baseValue) * 100;
}

function getBriefingIndexAtrPercent(item) {
  if (!item?.values?.length) {
    return null;
  }
  const atrSeries = calculateAtrPercentSeries(
    item.values ?? [],
    item.highs ?? item.values ?? [],
    item.lows ?? item.values ?? [],
    21,
  );
  const latestAtr = atrSeries.at(-1);
  return Number.isFinite(Number(latestAtr)) ? Number(latestAtr) : null;
}

function getBriefingIndexCard(key) {
  return (window.marketBriefingData?.indexCards ?? []).find((item) => item.key === key) ?? null;
}

function getBriefingIndexCardReturn(card, fallbackItem, rangeKey) {
  const directValue = card?.returns?.[rangeKey];
  if (Number.isFinite(Number(directValue))) {
    return Number(directValue);
  }
  return getBriefingIndexReturn(fallbackItem, rangeKey);
}

function getBriefingIndexCardAtrPercent(card, fallbackItem) {
  const directValue = card?.atr21Pct;
  if (Number.isFinite(Number(directValue))) {
    return Number(directValue);
  }
  return getBriefingIndexAtrPercent(fallbackItem);
}

function formatBriefingAtrPercent(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  return `${Number(value).toFixed(2)}%`;
}

function getBriefingOverviewColor(item, rangeKey) {
  if (!item) {
    return "#f3f4f6";
  }
  const change = getBriefingOverviewReturn(item, rangeKey);
  if (!Number.isFinite(change)) {
    return "#eef0eb";
  }
  const magnitude = Math.min(Math.abs(change), 25);
  const strength = magnitude / 25;
  if (change > 0) {
    const lightness = 97 - strength * 18;
    const saturation = 48 + strength * 18;
    return `hsl(145, ${saturation}%, ${lightness}%)`;
  }
  if (change < 0) {
    const lightness = 97 - strength * 18;
    const saturation = 56 + strength * 16;
    return `hsl(6, ${saturation}%, ${lightness}%)`;
  }
  return "#eef0eb";
}

function getRotationScoreColor(score) {
  if (!Number.isFinite(Number(score))) {
    return "#eef0eb";
  }
  const numeric = Number(score);
  const magnitude = Math.min(Math.abs(numeric), 18);
  const strength = magnitude / 18;
  if (numeric > 0) {
    return `hsl(150, ${48 + strength * 22}%, ${95 - strength * 24}%)`;
  }
  if (numeric < 0) {
    return `hsl(8, ${56 + strength * 18}%, ${95 - strength * 22}%)`;
  }
  return "#eef0eb";
}

function getRotationClassLabel(classification) {
  const labels = {
    Leading: "Leading",
    Improving: "Improving",
    Weakening: "Weakening",
    Lagging: "Lagging",
  };
  return labels[classification] ?? "Neutral";
}

function getRotationClassRank(classification) {
  const ranks = {
    Lagging: 0,
    Weakening: 1,
    Improving: 2,
    Leading: 3,
  };
  return ranks[classification] ?? -1;
}

function getRotationClassKorean(classification) {
  const labels = {
    Leading: "주도",
    Improving: "개선",
    Weakening: "둔화",
    Lagging: "소외",
  };
  return labels[classification] ?? "중립";
}

function getRotationClassRule(classification) {
  const rules = {
    Leading: "1W > 0, 2W > 0, 1M > 0",
    Improving: "1W > 0, and not all Leading conditions",
    Weakening: "1W <= 0, 1M 또는 2W > 0",
    Lagging: "그 외",
  };
  return rules[classification] ?? "";
}

function getRotationHistoryShadeColor(classification) {
  const colors = {
    Leading: "rgba(19, 112, 71, 0.20)",
    Improving: "rgba(22, 163, 74, 0.10)",
    Weakening: "rgba(248, 113, 113, 0.12)",
    Lagging: "rgba(180, 35, 24, 0.18)",
  };
  return colors[classification] ?? "rgba(107, 114, 128, 0.08)";
}

function getRotationHistoryBorderColor(classification) {
  const colors = {
    Leading: "#137047",
    Improving: "#16a34a",
    Weakening: "#ef4444",
    Lagging: "#b42318",
  };
  return colors[classification] ?? "#6b7280";
}

function getSignedValueClass(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return "";
  }
  if (numeric > 0) {
    return "is-positive";
  }
  if (numeric < 0) {
    return "is-negative";
  }
  return "";
}

function hasBriefingRsChart(ticker) {
  return marketRsRowByTicker.has(ticker) && Boolean(marketRsData.histories?.[ticker]?.price?.some((value) => Number.isFinite(value)));
}

function getBriefingRsChartSelection() {
  const candidates = window.marketBriefingData?.rotationSignal?.candidates ?? {};
  const available = (key) => [...new Set((candidates[key] ?? []).map((item) => item.ticker))]
    .map((ticker) => marketRsRowByTicker.get(ticker))
    .filter((row) => row && hasBriefingRsChart(row.ticker));
  let list = Object.hasOwn(BRIEFING_RS_LISTS, state.briefingRsChartList) ? state.briefingRsChartList : "buyWatch";
  let rows = available(list);
  if (!rows.length) {
    list = Object.keys(BRIEFING_RS_LISTS).find((key) => available(key).length) ?? list;
    rows = available(list);
  }
  const selected = rows.find((row) => row.ticker === state.briefingRsChartTicker) ?? rows[0] ?? null;
  return { list, rows, selected, navigation: getMarketRsChartNavigation(rows, selected?.ticker) };
}

function prepareBriefingRsChartRender(force = false) {
  if (!briefingRsSavedState || (!force && state.tab === "DailyBriefing" && state.briefingRsChartOpen)) return;
  briefingRsChartPreferences = Object.fromEntries(BRIEFING_RS_CHART_KEYS.slice(2).map((key) => [key, structuredClone(state[key])]));
  Object.assign(state, briefingRsSavedState);
  briefingRsSavedState = null;
}

function enterBriefingRsChartContext(ticker) {
  // Shared RS callbacks read global chart settings; restore the screening state on exit.
  if (!briefingRsSavedState) {
    briefingRsSavedState = Object.fromEntries(BRIEFING_RS_CHART_KEYS.map((key) => [key, structuredClone(state[key])]));
    Object.assign(state, structuredClone(briefingRsChartPreferences ?? {
      rsHistoryRange: "1y", rsPriceChartType: "candle", rsVolumeVisible: true,
      rsChartSeries: { rs: true, sma10: false, sma20: true, sma50: true, sma100: false, sma200: true },
    }));
  }
  state.rsUniverse = "all";
  state.rsSelectedTicker = ticker;
}

function destroyBriefingRsCharts(root) {
  for (let i = charts.length - 1; i >= 0; i -= 1) {
    const chart = charts[i];
    if (!root.contains(chart.canvas)) continue;
    chart.canvas?.__marketRsYAxisDragCleanup?.();
    if (chart === marketRsDetailChart) marketRsDetailChart = null;
    if (chart === marketRsVolumeChart) marketRsVolumeChart = null;
    chart.destroy();
    charts.splice(i, 1);
  }
}

function renderBriefingRsChart() {
  const root = usOverviewRoot.querySelector("[data-briefing-rs-chart]");
  if (!root) return;
  destroyBriefingRsCharts(root);
  const content = root.querySelector("[data-briefing-rs-chart-content]");
  const toggle = root.querySelector("[data-briefing-rs-toggle]");
  const open = state.briefingRsChartOpen;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "종목 차트 접기" : "종목 차트 펼치기");
  toggle.title = open ? "종목 차트 접기" : "종목 차트 펼치기";
  toggle.innerHTML = open ? "&#8722;" : "+";
  content.hidden = !open;
  content.innerHTML = "";
  if (!open) {
    prepareBriefingRsChartRender();
  } else {
    const { list, rows, selected, navigation } = getBriefingRsChartSelection();
    state.briefingRsChartList = list;
    state.briefingRsChartTicker = selected?.ticker ?? "";
    if (!selected) {
      content.innerHTML = '<p class="market-rs-empty">목록에 표시할 RS 차트 데이터가 없습니다.</p>';
    } else {
      enterBriefingRsChartContext(selected.ticker);
      const navigationMarkup = `<div class="market-rs-chart-navigation" role="group" aria-label="${BRIEFING_RS_LISTS[list]} 종목 이동">
        <span class="market-rs-chart-navigation-count">${navigation.position} / ${rows.length}</span>
        <button type="button" data-briefing-rs-navigate="previous" aria-label="이전 종목" title="${navigation.previous ? `이전 종목: ${navigation.previous}` : "이전 종목 없음"}" ${navigation.previous ? "" : "disabled"}>&#8592;</button>
        <button type="button" data-briefing-rs-navigate="next" aria-label="다음 종목" title="${navigation.next ? `다음 종목: ${navigation.next}` : "다음 종목 없음"}" ${navigation.next ? "" : "disabled"}>&#8594;</button>
      </div>`;
      content.innerHTML = `<div class="briefing-rs-chart-heading">
        <div><span class="briefing-rs-chart-list">${BRIEFING_RS_LISTS[list]}</span><h3>${escapeHtml(selected.ticker)} US <small>${escapeHtml(selected.name)}</small></h3></div>
        <div class="briefing-rs-chart-summary"><span>Price <b>${formatUsStockPrice(selected.price)}</b></span><span>RS <b>${formatRsNumber(selected.rsRatingAll)}</b></span><span>ATR 21D <b>${formatAtrPercent(selected.atr21Pct)}</b></span></div>
      </div>${renderMarketRsChartControls(selected, navigationMarkup)}${renderMarketRsChartPanels(selected)}`;
      content.querySelectorAll("[data-rs-range]").forEach((button) => button.addEventListener("click", () => {
        state.rsHistoryRange = button.dataset.rsRange;
        renderBriefingRsChart();
      }));
      content.querySelectorAll("[data-rs-price-chart-type]").forEach((button) => button.addEventListener("click", () => {
        state.rsPriceChartType = button.dataset.rsPriceChartType;
        renderBriefingRsChart();
      }));
      content.querySelectorAll("[data-rs-chart-series]").forEach((button) => button.addEventListener("click", () => {
        const key = button.dataset.rsChartSeries;
        state.rsChartSeries = { ...state.rsChartSeries, [key]: !isMarketRsChartSeriesVisible(key) };
        renderBriefingRsChart();
      }));
      content.querySelector("[data-rs-volume-toggle]").addEventListener("change", (event) => {
        state.rsVolumeVisible = event.target.checked;
        renderBriefingRsChart();
      });
      content.querySelectorAll("[data-briefing-rs-navigate]").forEach((button) => button.addEventListener("click", () => {
        const direction = button.dataset.briefingRsNavigate;
        if (!navigation[direction]) return;
        state.briefingRsChartTicker = navigation[direction];
        renderBriefingRsChart();
        content.querySelector(`[data-briefing-rs-navigate="${direction}"]:not(:disabled)`)?.focus({ preventScroll: true });
      }));
      content.querySelectorAll("[data-rs-chart-zoom]").forEach((button) => button.addEventListener("click", () => {
        const action = button.dataset.rsChartZoom;
        if (action === "reset") {
          marketRsDetailChart?.resetZoom?.();
          fitMarketRsChartYToVisible(marketRsDetailChart);
          syncMarketRsVolumeChartX(marketRsDetailChart);
        } else zoomMarketRsChartToLatest(action);
      }));
      createMarketRsChart(content.querySelector('[data-rs-chart="detail"]'), selected);
      createMarketRsVolumeChart(content.querySelector('[data-rs-chart="volume"]'), selected);
      createMarketRsMddChart(content.querySelector('[data-rs-chart="mdd"]'), selected);
      createMarketRsAtrChart(content.querySelector('[data-rs-chart="atr"]'), selected);
    }
  }
  usOverviewRoot.querySelectorAll("[data-briefing-candidate-ticker]").forEach((button) => {
    const active = open && button.dataset.briefingCandidateTicker === state.briefingRsChartTicker
      && button.dataset.briefingCandidateList === state.briefingRsChartList;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function bindBriefingRsChart() {
  usOverviewRoot.querySelector("[data-briefing-rs-toggle]")?.addEventListener("click", () => {
    state.briefingRsChartOpen = !state.briefingRsChartOpen;
    renderBriefingRsChart();
  });
  usOverviewRoot.querySelectorAll("[data-briefing-candidate-ticker]").forEach((button) => button.addEventListener("click", () => {
    state.briefingRsChartList = button.dataset.briefingCandidateList;
    state.briefingRsChartTicker = button.dataset.briefingCandidateTicker;
    state.briefingRsChartOpen = true;
    renderBriefingRsChart();
    usOverviewRoot.querySelector("[data-briefing-rs-chart]")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  renderBriefingRsChart();
}

function renderRotationCandidateList(items, emptyText, list) {
  if (!items?.length) {
    return `<p class="market-rs-empty">${emptyText}</p>`;
  }
  return items
    .map(
      (item) => `
        <button type="button" class="briefing-rotation-name" data-briefing-candidate-ticker="${escapeHtml(item.ticker)}" data-briefing-candidate-list="${list}" aria-controls="briefing-rs-chart-content" aria-pressed="false" title="${hasBriefingRsChart(item.ticker) ? `${escapeHtml(item.label)} 차트` : "RS 차트 데이터 없음"}" ${hasBriefingRsChart(item.ticker) ? "" : "disabled"}>
          <span>
            <strong>${item.label}</strong>
            <span>${item.sectorLabel}</span>
          </span>
          <span class="briefing-rotation-name-stats">
            <b class="${getSignedValueClass(item.score)}">Score ${formatSignedScore(item.score)}</b>
            <span class="${getSignedValueClass(item.excessReturns?.["1w"])}">1W vs QQQ ${formatSignedPercent(item.excessReturns?.["1w"])}</span>
          </span>
        </button>
      `,
    )
    .join("");
}

function createBriefingRotationHistoryChart(canvas, sector, history) {
  if (typeof Chart === "undefined" || !canvas || !history?.length) {
    return;
  }
  const labels = history.map((item) => item.date);
  const values = history.map((item) => (Number.isFinite(Number(item.score)) ? Number(item.score) : null));
  const finiteValues = values.filter((value) => Number.isFinite(value));
  const minValue = finiteValues.length ? Math.min(...finiteValues, 0) : -5;
  const maxValue = finiteValues.length ? Math.max(...finiteValues, 0) : 5;
  const spread = Math.max(maxValue - minValue, 4);
  const tickIndexes = getMacroTickIndexes(labels, "1y", canvas.clientWidth ?? 0);
  const tickSet = new Set(tickIndexes);
  const bandsPlugin = {
    id: `briefingRotationBands-${sector?.key ?? "selected"}`,
    beforeDatasetsDraw(chart) {
      const { ctx, chartArea, scales } = chart;
      const xScale = scales.x;
      if (!chartArea || !xScale) {
        return;
      }
      ctx.save();
      history.forEach((item, index) => {
        const center = xScale.getPixelForValue(index);
        const previousCenter = index > 0 ? xScale.getPixelForValue(index - 1) : chartArea.left;
        const nextCenter = index < history.length - 1 ? xScale.getPixelForValue(index + 1) : chartArea.right;
        const left = index > 0 ? (previousCenter + center) / 2 : chartArea.left;
        const right = index < history.length - 1 ? (center + nextCenter) / 2 : chartArea.right;
        ctx.fillStyle = getRotationHistoryShadeColor(item.classification);
        ctx.fillRect(left, chartArea.top, Math.max(right - left, 1), chartArea.bottom - chartArea.top);
      });
      ctx.restore();
    },
  };

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: `${sector?.label ?? "Sector"} score`,
          data: values,
          borderColor: getRotationHistoryBorderColor(sector?.classification),
          backgroundColor: getRotationHistoryBorderColor(sector?.classification),
          borderWidth: 2.4,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHitRadius: 10,
          tension: 0.22,
          spanGaps: true,
          segment: {
            borderColor: (context) => getRotationHistoryBorderColor(
              history[context.p1DataIndex]?.classification
                ?? history[context.p0DataIndex]?.classification
                ?? sector?.classification,
            ),
          },
        },
        {
          label: "Zero line",
          data: labels.map(() => 0),
          borderColor: "rgba(31, 41, 55, 0.34)",
          borderDash: [5, 5],
          borderWidth: 1,
          pointRadius: 0,
          pointHoverRadius: 0,
        },
      ],
    },
    plugins: [bandsPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => {
              const point = items?.[0];
              const date = history[point?.dataIndex]?.date ?? point?.label;
              return formatFullIsoDate(date);
            },
            label: (context) => {
              if (context.datasetIndex === 1) {
                return "Zero line";
              }
              const item = history[context.dataIndex] ?? {};
              return [
                `Score ${formatSignedScore(context.parsed.y)}`,
                `${getRotationClassLabel(item.classification)} / ${getRotationClassKorean(item.classification)}`,
                `1W ${formatSignedPercent(item.excessReturns?.["1w"])}`,
                `1M ${formatSignedPercent(item.excessReturns?.["1m"])}`,
              ];
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = tickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => (tickSet.has(value) ? formatRangeAxisDate(labels[value], "1y") : ""),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: minValue - spread * 0.14,
          max: maxValue + spread * 0.14,
          ticks: {
            color: "#8d8d86",
            callback: (value) => formatSignedScore(value),
            maxTicksLimit: 6,
          },
          title: { display: true, text: "Rotation Score", color: "#8d8d86" },
          grid: { color: "rgba(70, 70, 66, 0.12)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });
  charts.push(chart);
}

function calculatePearsonCorrelation(leftValues, rightValues) {
  const pairs = leftValues
    .map((left, index) => [Number(left), Number(rightValues[index])])
    .filter(([left, right]) => Number.isFinite(left) && Number.isFinite(right));
  if (pairs.length < 10) {
    return null;
  }
  const leftMean = pairs.reduce((sum, [left]) => sum + left, 0) / pairs.length;
  const rightMean = pairs.reduce((sum, [, right]) => sum + right, 0) / pairs.length;
  let numerator = 0;
  let leftVariance = 0;
  let rightVariance = 0;
  pairs.forEach(([left, right]) => {
    const leftDelta = left - leftMean;
    const rightDelta = right - rightMean;
    numerator += leftDelta * rightDelta;
    leftVariance += leftDelta ** 2;
    rightVariance += rightDelta ** 2;
  });
  const denominator = Math.sqrt(leftVariance * rightVariance);
  if (!denominator) {
    return null;
  }
  return numerator / denominator;
}

function getBriefingCorrelationIndexHistory(item, sessionDates) {
  const dates = item?.dates ?? [];
  const values = item?.values ?? [];
  const positions = new Map(dates.map((date, index) => [date, index]));
  return sessionDates.map((date, sessionIndex) => {
    const index = positions.get(date);
    const current = values[index];
    const previous = values[index - 1];
    // A missing session must not turn a multi-day index return into a daily one.
    const aligned = sessionIndex === 0 || dates[index - 1] === sessionDates[sessionIndex - 1];
    const dailyReturn = aligned && Number.isFinite(current) && Number.isFinite(previous) && previous > 0 && current > 0
      ? (current / previous - 1) * 100
      : null;
    return { date, returns: { "1d": dailyReturn } };
  });
}

function getBriefingCorrelationStocks(panels) {
  const stocks = new Map();
  panels.forEach((panel) => (panel.items ?? []).forEach((item) => {
    if (!item.ticker || item.ticker.endsWith(".KS") || (item.currency && item.currency !== "USD")) return;
    if (!stocks.has(item.ticker)) stocks.set(item.ticker, {
      key: item.ticker, label: item.label || `${item.ticker} US`, name: item.name || item.ticker,
    });
  }));
  return [...stocks.values()].sort((a, b) => a.key.localeCompare(b.key, "en"));
}

function getBriefingCorrelationStockHistories(data, stocks) {
  const dates = data?.dates ?? [];
  return Object.fromEntries(stocks.map((stock) => [stock.key, dates.map((date, index) => {
    const value = data?.returns?.[stock.key]?.[index];
    return { date, returns: { "1d": Number.isFinite(value) ? value : null } };
  })]));
}

function buildBriefingCorrelationModel(leftHistory, rightHistory, sessions, allowShortHistory = false, latestOnly = false) {
  const left = new Map(leftHistory.filter((item) => item.date).map((item) => [item.date, item.returns?.["1d"]]));
  const right = new Map(rightHistory.filter((item) => item.date).map((item) => [item.date, item.returns?.["1d"]]));
  const dates = [...new Set([...left.keys(), ...right.keys()])].sort();
  const rows = dates.map((date) => ({ date, x: left.get(date), y: right.get(date) }));
  const firstAvailable = rows.findIndex((row) => Number.isFinite(row.x));
  // Rankings need only the final window; the selected chart keeps the rolling history.
  const rollingRows = latestOnly ? rows.slice(-1) : rows;
  const rolling = rollingRows.map((row, offset) => {
    const index = latestOnly ? rows.length - 1 : offset;
    const startIndex = Math.max(0, index - sessions + 1, allowShortHistory ? firstAvailable : 0);
    const windowRows = rows.slice(startIndex, index + 1);
    const pairs = windowRows.filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));
    // Short listing histories may use fewer sessions; internal gaps may not.
    const required = allowShortHistory ? windowRows.length : sessions;
    const value = pairs.length >= 10 && pairs.length === required
      ? calculatePearsonCorrelation(pairs.map((point) => point.x), pairs.map((point) => point.y))
      : null;
    return {
      date: row.date,
      start: windowRows[0]?.date ?? null,
      sampleSize: pairs.length,
      isPartial: allowShortHistory && required < sessions,
      correlation: Number.isFinite(value) ? Math.max(-1, Math.min(1, value)) : null,
    };
  });
  return {
    rolling: rolling.slice(Math.min(sessions - 1, Math.max(0, rolling.length - 1))),
    latest: rolling.at(-1) ?? { date: null, start: null, sampleSize: 0, correlation: null },
    pairs: rows.slice(-sessions).filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y)),
  };
}

function getBriefingCorrelationPeerHistory(peer, history, indexItems) {
  const dates = [...new Set(Object.values(history).flatMap((rows) => rows.map((row) => row.date)).filter(Boolean))].sort();
  if (peer.kind === "index") return getBriefingCorrelationIndexHistory(indexItems?.[peer.key], dates);
  const byDate = new Map((history[peer.key] ?? []).map((row) => [row.date, row]));
  return dates.map((date) => byDate.get(date) ?? { date, returns: { "1d": null } });
}

function buildBriefingCorrelationRanking(sectors, history, peer, rightHistory, sessions, allowShortHistory = false) {
  // All candidates use the same reference dates and window, independent of the left selection.
  const reference = allowShortHistory ? rightHistory : rightHistory.slice(-sessions);
  return sectors.filter((sector) => peer.kind !== "sector" || sector.key !== peer.key).map((sector) => {
    const rows = new Map((history[sector.key] ?? []).map((row) => [row.date, row]));
    const left = reference.map((row) => rows.get(row.date) ?? { date: row.date });
    return { key: sector.key, label: sector.label, ...buildBriefingCorrelationModel(left, reference, sessions, allowShortHistory, true).latest };
  }).sort((a, b) => {
    const leftValid = Number.isFinite(a.correlation);
    const rightValid = Number.isFinite(b.correlation);
    if (leftValid !== rightValid) return leftValid ? -1 : 1;
    return (leftValid ? b.correlation - a.correlation : 0) || a.label.localeCompare(b.label, "ko");
  });
}

function buildBriefingRiskMetrics(leftHistory, rightHistory, riskFree, allowShortHistory = false, captureSessions = 252) {
  const left = new Map(leftHistory.map((row) => [row.date, row.returns?.["1d"]]));
  const cash = new Map((riskFree?.dates ?? []).map((date, i) => [date, riskFree.dailyReturnPct?.[i]]));
  const windowRows = (sessions) => {
    let rows = rightHistory.slice(-sessions).map((row) => ({ date: row.date, x: left.get(row.date), y: row.returns?.["1d"], rf: cash.get(row.date) }));
    if (allowShortHistory) {
      const first = rows.findIndex((row) => Number.isFinite(row.x));
      rows = first < 0 ? [] : rows.slice(first);
    }
    return rows;
  };
  const complete = (rows, sessions) => rows.length > 0 && rows.every((row) => Number.isFinite(row.x))
    && (allowShortHistory || rows.length === sessions);
  const rows = windowRows(252);
  const captureRows = windowRows(captureSessions);
  const count = rows.filter((row) => Number.isFinite(row.x)).length;
  const down = captureRows.filter((row) => Number.isFinite(row.x) && Number.isFinite(row.y) && row.y < 0);
  const result = {
    start: rows[0]?.date ?? null, end: rows.at(-1)?.date ?? null,
    sampleSize: count, isPartial: allowShortHistory && rows.length < 252,
    captureStart: captureRows[0]?.date ?? null, captureEnd: captureRows.at(-1)?.date ?? null,
    captureSampleSize: captureRows.filter((row) => Number.isFinite(row.x)).length,
    captureIsPartial: allowShortHistory && captureRows.length < captureSessions,
    captureSessions, captureLowSample: false,
    downDays: down.length, sharpe: null, downsideCapture: null,
    sharpeReason: "", captureReason: "",
  };
  if (!complete(rows, 252)) result.sharpeReason = "수익률 이력 누락";
  else if (count < 63) result.sharpeReason = "최소 63거래일 필요";
  else if (rows.some((row) => !Number.isFinite(row.rf))) result.sharpeReason = "무위험금리 이력 누락";
  else {
    const excess = rows.map((row) => row.x - row.rf);
    const mean = excess.reduce((sum, value) => sum + value, 0) / count;
    const variance = excess.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (count - 1);
    if (variance > 1e-16) result.sharpe = Math.sqrt(252) * mean / Math.sqrt(variance);
    else result.sharpeReason = "초과수익률 변동 없음";
  }
  // A gap outside the selected capture window must not invalidate its result.
  if (!complete(captureRows, captureSessions)) result.captureReason = "수익률 이력 누락";
  else if (captureRows.some((row) => !Number.isFinite(row.y))) result.captureReason = "비교 대상 이력 누락";
  else if (down.length < 5) result.captureReason = "하락일 최소 5개 필요";
  else {
    // Ratio of arithmetic means on benchmark-down days, not mean of daily ratios.
    const benchmarkSum = down.reduce((sum, row) => sum + row.y, 0);
    result.downsideCapture = 100 * down.reduce((sum, row) => sum + row.x, 0) / benchmarkSum;
    result.captureLowSample = down.length < 10;
  }
  return result;
}

function createBriefingCorrelationCharts(root, model, leftLabel, rightLabel, windowMeta) {
  const chartBase = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    plugins: { legend: { display: false } },
  };
  const axisBase = {
    border: { color: "#d8d8d2" },
    grid: { color: (context) => context.tick.value === 0 ? "#92958d" : "rgba(70, 70, 66, 0.10)" },
    ticks: { color: "#74746e", font: { size: 11 } },
  };
  const line = new Chart(root.querySelector("[data-briefing-correlation-line]"), {
    type: "line",
    data: {
      labels: model.rolling.map((point) => point.date),
      datasets: [{
        label: `${windowMeta.label} 상관계수`,
        data: model.rolling.map((point) => point.correlation),
        borderColor: "#087f8c",
        backgroundColor: "rgba(8, 127, 140, 0.08)",
        borderWidth: 2,
        pointRadius: model.rolling.length === 1 ? 3 : 0,
        pointHoverRadius: 4,
        fill: { target: "origin" },
        tension: 0,
        spanGaps: false,
      }],
    },
    options: {
      ...chartBase,
      interaction: { mode: "index", intersect: false },
      plugins: {
        ...chartBase.plugins,
        tooltip: { callbacks: {
          title: (items) => formatFullIsoDate(items[0]?.label),
          label: (context) => `상관계수 r ${context.parsed.y.toFixed(3)}`,
          afterLabel: (context) => {
            const row = model.rolling[context.dataIndex];
            return `${row.start} ~ ${row.date} · ${row.sampleSize}거래일`;
          },
        } },
      },
      scales: {
        x: {
          ...axisBase, grid: { display: false },
          afterBuildTicks: (axis) => {
            const last = model.rolling.length - 1;
            const count = Math.min(6, Math.max(2, Math.floor(axis.chart.width / 100)));
            axis.ticks = last < 0 ? [] : [...new Set(Array.from({ length: count }, (_, i) => Math.round(i * last / (count - 1))))]
              .map((value) => ({ value }));
          },
          ticks: {
            ...axisBase.ticks, autoSkip: false, maxRotation: 0,
            callback: (value) => formatShortIsoDate(model.rolling[value]?.date),
          },
        },
        y: { ...axisBase, min: -1, max: 1, ticks: {
          ...axisBase.ticks, stepSize: 0.5, callback: (value) => Number(value).toFixed(1),
        } },
      },
    },
  });
  const scatter = new Chart(root.querySelector("[data-briefing-correlation-scatter]"), {
    type: "scatter",
    data: { datasets: [{
      label: "일간수익률",
      data: model.pairs,
      backgroundColor: "rgba(210, 125, 37, 0.65)",
      borderColor: "#bd721f",
      pointRadius: 3,
      pointHoverRadius: 5,
    }] },
    options: {
      ...chartBase,
      plugins: {
        ...chartBase.plugins,
        tooltip: { callbacks: {
          title: (items) => formatFullIsoDate(items[0]?.raw?.date),
          label: (context) => [
            `${leftLabel} ${formatSignedPercent(context.raw.x)}`,
            `${rightLabel} ${formatSignedPercent(context.raw.y)}`,
          ],
        } },
      },
      scales: Object.fromEntries(["x", "y"].map((axis, index) => [axis, {
        ...axisBase,
        title: { display: true, text: `${index ? rightLabel : leftLabel} (%)`, color: "#74746e", font: { size: 11 } },
        ticks: { ...axisBase.ticks, maxTicksLimit: 5, callback: (value) => `${Number(value).toFixed(1)}%` },
      }])),
    },
  });
  charts.push(line, scatter);
}

function renderBriefingCorrelationMetrics(item, peer, windowMeta) {
  const valid = Number.isFinite(item.correlation);
  const value = valid ? `${item.correlation > 0 ? "+" : ""}${item.correlation.toFixed(3)}` : "미산출";
  const risk = item.risk;
  const sharpeValid = Number.isFinite(risk.sharpe);
  const captureValid = Number.isFinite(risk.downsideCapture);
  const riskPeriod = `${risk.start ?? "-"} ~ ${risk.end ?? "-"} · ${risk.sampleSize}/252거래일${risk.isPartial ? " · 부분 이력" : ""}`;
  const capturePeriod = `${risk.captureStart ?? "-"} ~ ${risk.captureEnd ?? "-"} · ${risk.captureSampleSize}/${risk.captureSessions}거래일${risk.captureIsPartial ? " · 부분 이력" : ""}`;
  const sharpeText = sharpeValid ? risk.sharpe.toFixed(2) : "-";
  const captureText = captureValid ? `${risk.downsideCapture.toFixed(1)}%` : "-";
  const captureMeaning = !captureValid ? risk.captureReason : risk.downsideCapture < 0
    ? "비교 대상 하락일에 평균적으로 상승"
    : risk.downsideCapture === 0 ? "비교 대상 하락일에 평균적으로 보합"
    : risk.downsideCapture < 100 ? "비교 대상보다 평균 낙폭이 작음"
    : risk.downsideCapture === 100 ? "비교 대상과 평균 낙폭이 같음"
    : "비교 대상보다 평균 낙폭이 큼";
  return `<span class="briefing-correlation-rank-metrics">
    <span><small>${windowMeta.label} 상관계수</small><strong data-risk-correlation class="${!valid ? "is-unavailable" : item.correlation < 0 ? "is-inverse" : "is-positive"}">${value}</strong><small>${item.sampleSize}거래일${item.isPartial ? " · 부분" : ""}</small></span>
    <span title="${escapeHtml(`${riskPeriod} · ${risk.sharpeReason || "현금수익률 차감 · 연율화"}`)}"><small>${risk.isPartial ? `샤프 · ${risk.sampleSize}일` : "1Y 샤프"}</small><strong data-risk-sharpe class="${!sharpeValid ? "is-unavailable" : risk.sharpe < 0 ? "is-inverse" : "is-positive"}">${sharpeText}</strong><small>${risk.isPartial ? "부분 추정" : "연율화"}</small></span>
    <span title="${escapeHtml(`${captureMeaning} · ${peer.label} 하락일의 평균수익률 비율 · ${capturePeriod} · 하락일 ${risk.downDays}개${risk.captureLowSample ? " · 표본 적음" : ""}`)}"><small>하락참여율</small><strong data-risk-capture class="${!captureValid ? "is-unavailable" : risk.downsideCapture > 100 ? "is-inverse" : "is-positive"}">${captureText}</strong><small class="${risk.captureLowSample ? "is-caution" : ""}">${risk.captureLowSample ? `표본 적음 · ${risk.downDays}일` : `${risk.downDays} 하락일 · ${risk.captureIsPartial ? "부분" : windowMeta.label}`}</small></span>
  </span>`;
}

function renderBriefingCorrelation(root, sectors, history) {
  if (!root || sectors.length < 1) return;
  const previousGrid = root.querySelector("[data-briefing-correlation-ranking]");
  const previousGridScroll = previousGrid?.scrollTop ?? 0;
  const previousPage = previousGrid?.dataset.page;
  root.querySelectorAll("canvas").forEach((canvas) => {
    const chart = Chart.getChart(canvas);
    if (!chart) return;
    const index = charts.indexOf(chart);
    if (index >= 0) charts.splice(index, 1);
    chart.destroy();
  });
  const panels = window.marketBriefingData?.sectorPanels ?? [];
  const stockMode = state.briefingCorrelationMode === "stock";
  const stocks = getBriefingCorrelationStocks(panels);
  const candidates = stockMode ? stocks : sectors;
  const candidateHistory = stockMode ? getBriefingCorrelationStockHistories(window.marketBriefingData?.stockCorrelation, stocks) : history;
  const selectionKey = stockMode ? "briefingCorrelationStock" : "briefingCorrelationSector";
  const sector = candidates.find((item) => item.key === state[selectionKey]) ?? candidates[0];
  if (!sector) return;
  const peers = [
    ...sectors.filter((item) => stockMode || item.key !== sector.key).map((item) => ({ ...item, value: `sector:${item.key}`, kind: "sector" })),
    ...BRIEFING_CORRELATION_INDEXES.map((item) => ({ ...item, value: `index:${item.key}`, kind: "index" })),
  ];
  const peer = peers.find((item) => item.value === state.briefingCorrelationPeer) ?? peers[0];
  const windowMeta = BRIEFING_CORRELATION_WINDOWS.find((item) => item.key === state.briefingCorrelationWindow)
    ?? BRIEFING_CORRELATION_WINDOWS[2];
  state[selectionKey] = sector.key;
  state.briefingCorrelationPeer = peer.value;
  state.briefingCorrelationWindow = windowMeta.key;
  const leftHistory = candidateHistory[sector.key] ?? [];
  const rightHistory = getBriefingCorrelationPeerHistory(peer, history, window.marketPriceData?.items);
  const model = buildBriefingCorrelationModel(leftHistory, rightHistory, windowMeta.sessions, stockMode);
  const riskFree = window.marketBriefingData?.correlationRiskFree;
  const ranking = buildBriefingCorrelationRanking(candidates, candidateHistory, peer, rightHistory, windowMeta.sessions, stockMode)
    .map((item) => ({ ...item, risk: buildBriefingRiskMetrics(candidateHistory[item.key] ?? [], rightHistory, riskFree, stockMode, windowMeta.sessions) }));
  const pageSize = 28;
  const pageCount = Math.max(1, Math.ceil(ranking.length / pageSize));
  const page = Math.max(0, Math.min(state.briefingCorrelationPage, pageCount - 1));
  state.briefingCorrelationPage = page;
  const offset = page * pageSize;
  const visibleRanking = ranking.slice(offset, offset + pageSize);
  const latest = model.latest;
  const selectedMetrics = ranking.find((item) => item.key === sector.key)
    ?? { ...latest, risk: buildBriefingRiskMetrics(leftHistory, rightHistory, riskFree, stockMode, windowMeta.sessions) };
  const correlationText = Number.isFinite(latest.correlation) ? latest.correlation.toFixed(3) : "-";
  const availability = Number.isFinite(latest.correlation) ? ""
    : latest.sampleSize < windowMeta.sessions ? "표본 부족" : "수익률 변동 없음";
  const members = (key) => {
    const panel = panels.find((item) => item.key === key);
    return panel?.scoreTickers?.length ? panel.scoreTickers : (panel?.items ?? []).map((item) => item.ticker);
  };
  const rightMembers = new Set(peer.kind === "sector" ? members(peer.key) : []);
  const overlap = (stockMode ? [sector.key] : members(sector.key)).filter((ticker) => rightMembers.has(ticker));
  root.innerHTML = `
    <div class="briefing-correlation-head">
      <div><h3>${stockMode ? "종목 · 섹터" : "섹터"} 상관관계</h3><span>일간수익률 · Pearson r · ${windowMeta.sessions}거래일</span></div>
      <div class="briefing-correlation-value" aria-live="polite">
        <span>상관계수 r</span><strong>${correlationText}</strong>
        <span>${availability ? `${availability} · ${latest.sampleSize}/${windowMeta.sessions}거래일` : `${latest.isPartial ? `보유 이력 ${latest.sampleSize}/${windowMeta.sessions}` : latest.sampleSize}거래일 · ${escapeHtml(latest.date ?? "-")}`}</span>
      </div>
    </div>
    <div class="briefing-correlation-mode" role="group" aria-label="상관관계 기준 유형">
      ${["sector", "stock"].map((mode) => `<button type="button" data-briefing-correlation-mode="${mode}" aria-pressed="${mode === state.briefingCorrelationMode}">${mode === "sector" ? "섹터" : "종목"}</button>`).join("")}
    </div>
    <div class="briefing-correlation-controls">
      <label>기준 ${stockMode ? "종목" : "섹터"}<select ${stockMode ? "data-briefing-correlation-stock" : "data-briefing-correlation-sector"} data-briefing-correlation-base>
        ${candidates.map((item) => `<option value="${escapeHtml(item.key)}"${item.key === sector.key ? " selected" : ""}>${escapeHtml(stockMode ? `${item.label} · ${item.name}` : item.label)}</option>`).join("")}
      </select></label>
      <label>비교 대상<select data-briefing-correlation-peer>
        ${["sector", "index"].map((kind) => `<optgroup label="${kind === "sector" ? "섹터" : "주요 지수"}">${peers.filter((item) => item.kind === kind).map((item) => `<option value="${escapeHtml(item.value)}"${item.value === peer.value ? " selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}</optgroup>`).join("")}
      </select></label>
      <div class="briefing-correlation-window"><span>비교 기간</span><div role="group" aria-label="상관계수와 하락참여율 비교 기간">
        ${BRIEFING_CORRELATION_WINDOWS.map((item) => `<button type="button" data-briefing-correlation-window="${item.key}" aria-pressed="${item.key === windowMeta.key}">${item.label}</button>`).join("")}
      </div></div>
    </div>
    <div class="briefing-correlation-plots">
      <div><h4>${windowMeta.label} 롤링 상관계수${windowMeta.sessions === 252 && model.rolling.length === 1 ? " <small>저장 이력상 현재값 1개</small>" : ""}</h4><div class="briefing-correlation-canvas"><canvas data-briefing-correlation-line role="img" aria-label="${escapeHtml(`${sector.label}와 ${peer.label}의 롤링 상관계수`)}"></canvas></div></div>
      <div><h4>일간수익률 분포 <small>${latest.sampleSize} / ${windowMeta.sessions}거래일</small></h4><div class="briefing-correlation-canvas"><canvas data-briefing-correlation-scatter role="img" aria-label="두 비교 대상의 일간수익률 산점도"></canvas></div></div>
    </div>
    <div class="briefing-correlation-meta">
      <span>산출 기간 ${escapeHtml(latest.start ?? "-")} ~ ${escapeHtml(latest.date ?? "-")}${availability ? ` · ${availability}` : ""}</span>
      ${peer.kind === "sector" ? `<span title="${escapeHtml(overlap.join(", ") || "없음")}">${stockMode ? `비교 섹터에 ${overlap.length ? "포함" : "미포함"}` : `중복 구성 ${overlap.length}종목`}</span>` : `<span>${escapeHtml(peer.label)} (${escapeHtml(peer.symbol)})</span>`}
    </div>
    <section class="briefing-correlation-selected" data-briefing-correlation-selected aria-label="선택한 기준 요약">
      <div class="briefing-correlation-selected-name">
        <span>선택한 기준 ${stockMode ? "종목" : "섹터"}</span>
        <h4>${escapeHtml(sector.label)}${stockMode ? ` <small>${escapeHtml(sector.name)}</small>` : ""}</h4>
        <span>비교 대상 ${escapeHtml(peer.label)} · ${windowMeta.label}</span>
      </div>
      ${renderBriefingCorrelationMetrics(selectedMetrics, peer, windowMeta)}
    </section>
    <details class="briefing-correlation-basis"><summary>산출 기준</summary>
      <p>종목은 Daily Briefing 미국 상장 종목의 수정종가 기준 일간수익률입니다. 삼성전자·SK하이닉스는 제외합니다. 섹터 일간수익률은 시총가중 50% + 동일가중 50%이며 기존 Rotation 집계 대상과 같습니다. 지수는 Index Trend 종가의 전일 대비 수익률입니다. 현재 구성종목·시총 가중치로 재계산한 이력이며 당시 구성 기준은 아닙니다. 두 대상의 같은 날짜 수익률만 사용하며, 누락값을 0으로 채우지 않습니다. 종목 이력이 선택 기간보다 짧으면 최초 유효 수익률 이후 보유 기간만 사용합니다(최소 10거래일). 이력 이전과 중간 누락 구간은 비워둡니다. 표본 수가 다른 종목의 순위 비교에는 주의가 필요합니다. 비교 섹터에 포함된 종목도 구성에서 제거하지 않습니다.</p>
      <p>상관계수와 일간 하락참여율은 선택한 비교 기간을 사용하고, 샤프비율은 최근 252거래일(1Y)을 사용합니다. 샤프 = 일간 초과수익률 평균 / 표본 표준편차 × √252. 무위험금리는 <a href="https://fred.stlouisfed.org/series/DGS3MO" target="_blank" rel="noopener noreferrer">FRED DGS3MO 미국 3개월 국채금리</a>이며, 전 거래일 이하의 마지막 관측치를 실제 경과일수/365로 단리 환산한 현금수익률 근사치입니다. 7일 넘게 오래된 금리는 사용하지 않습니다. 금리 최종 관측 ${escapeHtml(riskFree?.latestObservationDate ?? "미수집")}${riskFree?.status === "cached" ? " · 수집 실패로 저장 이력 사용" : ""}. 지연 공표·수정치는 사후 반영되므로 실시간 투자 백테스트는 아닙니다.</p>
      <p>일간 하락참여율 = 비교 대상 하락일의 해당 종목·섹터 평균수익률 / 같은 날 비교 대상 평균수익률 × 100. 두 수익률의 산술평균을 각각 구한 뒤 나누며, 일별 비율을 평균내지는 않습니다. 비교 대상이 상승하거나 보합인 날은 제외하지만, 비교 대상 하락일에 해당 종목·섹터가 상승한 수익률은 포함합니다. 무위험금리는 차감하지 않습니다. 100%는 같은 평균 낙폭, 50%는 절반, 0%는 평균 보합, 음수는 하락일 평균 상승, 100% 초과는 더 큰 평균 낙폭입니다. 하락 확률이나 누적수익률이 아니며, 모든 급락일에 방어했다는 뜻도 아닙니다. 하락일 5개 미만은 미산출, 5~9개는 '표본 적음'으로 표시합니다. 이는 대시보드 운영 기준이며 통계적 신뢰도를 보장하는 기준은 아닙니다. 표의 하락일 수는 계산에 사용한 비교 대상 하락일의 개수입니다. 선택 기간보다 짧은 종목 이력은 실제 거래일 수를 표시하며 샤프는 최소 63일 이후 연율화한 부분 추정치입니다. 중간·최신일 누락은 계산하지 않습니다. 섹터는 현재 구성·가중치의 재구성 수익률이며 투자 가능한 과거 포트폴리오의 실현 샤프비율은 아닙니다.</p>
    </details>
    <section class="briefing-correlation-ranking-section">
      <div class="briefing-correlation-ranking-head">
        <div><h4>${stockMode ? "종목" : "섹터"} 상관관계 &amp; 샤프비율</h4><span>${escapeHtml(peer.label)} 대비 ${windowMeta.label} 상관순 · 하락참여율 ${windowMeta.label} · 샤프 1Y · ${escapeHtml(latest.date ?? "-")}</span></div>
        <div class="briefing-correlation-pagination">
          <span>${ranking.length ? offset + 1 : 0}-${offset + visibleRanking.length} / ${ranking.length}</span>
          <button type="button" data-briefing-correlation-page="${page - 1}"${page === 0 ? " disabled" : ""} aria-label="상관관계 순위 이전 페이지">이전</button>
          <button type="button" data-briefing-correlation-page="${page + 1}"${page + 1 >= pageCount ? " disabled" : ""} aria-label="상관관계 순위 다음 페이지">다음</button>
        </div>
      </div>
      <div class="briefing-correlation-risk-guide" data-briefing-capture-guide>
        <p><strong>일간 하락참여율</strong>은 최근 ${windowMeta.label}(최대 ${windowMeta.sessions}거래일) 중 <strong>${escapeHtml(peer.label)}</strong>의 하락일만 골라, 같은 날의 종목·섹터 평균수익률을 비교한 값입니다.</p>
        <p><strong>100%</strong> 같은 평균 낙폭 · <strong>50%</strong> 낙폭 절반 · <strong>0%</strong> 평균 보합 · <strong>음수</strong> 평균 상승 · <strong>100% 초과</strong> 더 큰 평균 낙폭</p>
        <p>예: 비교 대상 평균이 -1%일 때, 종목·섹터 평균이 -0.5%면 50%, +0.5%면 -50%입니다. 하락 확률이나 누적수익률이 아닙니다. 짧은 이력은 '부분', 하락일 5~9개는 '표본 적음'으로 표시하며 5개 미만은 미산출입니다.</p>
      </div>
      <div class="briefing-correlation-ranking" data-briefing-correlation-ranking data-page="${page}">
        ${visibleRanking.map((item, index) => {
          const valid = Number.isFinite(item.correlation);
          const value = valid ? `${item.correlation > 0 ? "+" : ""}${item.correlation.toFixed(3)}` : "미산출";
          const risk = item.risk;
          const riskPeriod = `${risk.start ?? "-"} ~ ${risk.end ?? "-"} · ${risk.sampleSize}/252거래일${risk.isPartial ? " · 부분 이력" : ""}`;
          const title = `${item.label} / ${peer.label} · r ${value} · ${item.sampleSize}/${windowMeta.sessions}거래일 · ${riskPeriod}`;
          return `<button type="button" class="briefing-correlation-rank${item.key === sector.key ? " is-selected" : ""}" data-briefing-correlation-rank="${escapeHtml(item.key)}" aria-pressed="${item.key === sector.key}" title="${escapeHtml(title)}">
            <span class="briefing-correlation-rank-number">${offset + index + 1}</span>
            <span class="briefing-correlation-rank-name">${escapeHtml(item.label)}</span>
            ${renderBriefingCorrelationMetrics(item, peer, windowMeta)}
          </button>`;
        }).join("")}
      </div>
    </section>
  `;
  root.querySelector("[data-briefing-correlation-base]").addEventListener("change", (event) => {
    state[selectionKey] = event.target.value;
    renderBriefingCorrelation(root, sectors, history);
  });
  root.querySelectorAll("[data-briefing-correlation-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.briefingCorrelationMode = button.dataset.briefingCorrelationMode;
      state.briefingCorrelationPage = 0;
      renderBriefingCorrelation(root, sectors, history);
    });
  });
  root.querySelector("[data-briefing-correlation-peer]").addEventListener("change", (event) => {
    state.briefingCorrelationPeer = event.target.value;
    state.briefingCorrelationPage = 0;
    renderBriefingCorrelation(root, sectors, history);
  });
  root.querySelectorAll("[data-briefing-correlation-window]").forEach((button) => {
    button.addEventListener("click", () => {
      state.briefingCorrelationWindow = button.dataset.briefingCorrelationWindow;
      state.briefingCorrelationPage = 0;
      renderBriefingCorrelation(root, sectors, history);
    });
  });
  root.querySelectorAll("[data-briefing-correlation-rank]").forEach((button) => {
    button.addEventListener("click", () => {
      state[selectionKey] = button.dataset.briefingCorrelationRank;
      renderBriefingCorrelation(root, sectors, history);
    });
  });
  root.querySelectorAll("[data-briefing-correlation-page]").forEach((button) => {
    button.addEventListener("click", () => {
      state.briefingCorrelationPage = Number(button.dataset.briefingCorrelationPage);
      renderBriefingCorrelation(root, sectors, history);
    });
  });
  if (previousPage === String(page)) root.querySelector("[data-briefing-correlation-ranking]").scrollTop = previousGridScroll;
  createBriefingCorrelationCharts(root, model, sector.label, peer.label, windowMeta);
}

function getBriefingDistributionBenchmarkMeta(benchmarkKey = state.briefingRotationDistributionBenchmark) {
  return (
    BRIEFING_ROTATION_DISTRIBUTION_BENCHMARKS.find((item) => item.key === benchmarkKey) ??
    BRIEFING_ROTATION_DISTRIBUTION_BENCHMARKS[0]
  );
}

function getBriefingDistributionXAxisMeta(axisKey = state.briefingRotationDistributionXAxis) {
  return (
    BRIEFING_ROTATION_DISTRIBUTION_X_AXES.find((item) => item.key === axisKey) ??
    BRIEFING_ROTATION_DISTRIBUTION_X_AXES[0]
  );
}

function getBriefingDistributionCorrWindowMeta(windowKey = state.briefingRotationDistributionCorrWindow) {
  return (
    BRIEFING_ROTATION_DISTRIBUTION_CORR_WINDOWS.find((item) => item.key === windowKey) ??
    BRIEFING_ROTATION_DISTRIBUTION_CORR_WINDOWS.at(-1)
  );
}

function getBriefingIndexDailyReturnsByDate(itemKey) {
  const item = window.marketPriceData?.items?.[itemKey];
  const dates = item?.dates ?? [];
  const values = item?.values ?? [];
  const returns = new Map();
  for (let index = 1; index < dates.length; index += 1) {
    const current = Number(values[index]);
    const previous = Number(values[index - 1]);
    if (!dates[index] || !Number.isFinite(current) || !Number.isFinite(previous) || previous === 0) {
      continue;
    }
    returns.set(dates[index], ((current / previous) - 1) * 100);
  }
  return returns;
}

function getBriefingIndexPeriodReturn(itemKey, periodKey) {
  const period = BRIEFING_ROTATION_DISTRIBUTION_PERIODS[periodKey];
  if (!period) {
    return null;
  }
  const item = window.marketPriceData?.items?.[itemKey];
  const values = item?.values ?? [];
  const finiteValues = values.map(Number).filter(Number.isFinite);
  if (finiteValues.length <= period) {
    return null;
  }
  const current = finiteValues.at(-1);
  const base = finiteValues.at(-(period + 1));
  if (!Number.isFinite(current) || !Number.isFinite(base) || base === 0) {
    return null;
  }
  return ((current / base) - 1) * 100;
}

function getBriefingSectorMixedReturnFromPanels(sectorKey, periodKey) {
  const sector = (window.marketBriefingData?.sectorPanels ?? []).find((panel) => panel.key === sectorKey);
  const items = sector?.items ?? [];
  const values = [];
  let weightedSum = 0;
  let weightSum = 0;
  items.forEach((item) => {
    const value = Number(item?.overviewReturns?.[periodKey] ?? item?.returns?.[periodKey]);
    if (!Number.isFinite(value)) {
      return;
    }
    const weight = Number(item?.marketCapUsd ?? item?.marketCap);
    if (Number.isFinite(weight) && weight > 0) {
      weightedSum += value * weight;
      weightSum += weight;
    }
    values.push(value);
  });
  if (!values.length) {
    return null;
  }
  const equalWeighted = values.reduce((sum, value) => sum + value, 0) / values.length;
  if (weightSum > 0) {
    return (weightedSum / weightSum) * 0.5 + equalWeighted * 0.5;
  }
  return equalWeighted;
}

function getBriefingSectorDistributionReturn(sector, periodKey) {
  const directValue = Number(sector?.returns?.[periodKey]);
  if (Number.isFinite(directValue)) {
    return directValue;
  }
  return getBriefingSectorMixedReturnFromPanels(sector?.key, periodKey);
}

function getBriefingRotationDistributionXValue(sector, benchmarkMeta, xAxisMeta) {
  if (xAxisMeta.kind === "score") {
    const score = Number(sector?.score);
    return Number.isFinite(score) ? score : null;
  }
  const sectorReturn = getBriefingSectorDistributionReturn(sector, xAxisMeta.key);
  const benchmarkReturn = getBriefingIndexPeriodReturn(benchmarkMeta.itemKey, xAxisMeta.key);
  if (!Number.isFinite(sectorReturn) || !Number.isFinite(benchmarkReturn)) {
    return null;
  }
  return sectorReturn - benchmarkReturn;
}

function buildBriefingRotationDistribution(
  sectors,
  historyBySector,
  benchmarkKey = state.briefingRotationDistributionBenchmark,
  xAxisKey = state.briefingRotationDistributionXAxis,
  corrWindowKey = state.briefingRotationDistributionCorrWindow,
) {
  const benchmarkMeta = getBriefingDistributionBenchmarkMeta(benchmarkKey);
  const xAxisMeta = getBriefingDistributionXAxisMeta(xAxisKey);
  const corrWindowMeta = getBriefingDistributionCorrWindowMeta(corrWindowKey);
  const qqqReturnsByDate = getBriefingIndexDailyReturnsByDate("nasdaq100");
  const benchmarkReturnsByDate = getBriefingIndexDailyReturnsByDate(benchmarkMeta.itemKey);
  const seenSectorKeys = new Set();
  const rawPoints = (sectors ?? [])
    .map((sector) => {
      if (!sector?.key || seenSectorKeys.has(sector.key)) {
        return null;
      }
      seenSectorKeys.add(sector.key);
      const history = (historyBySector?.[sector.key] ?? []).slice(-corrWindowMeta.sessions);
      const sectorReturns = [];
      const benchmarkReturns = [];
      history.forEach((item) => {
        const benchmarkReturn = benchmarkReturnsByDate.get(item.date);
        let sectorReturn = Number(item.returns?.["1d"]);
        if (!Number.isFinite(sectorReturn)) {
          const qqqReturn = qqqReturnsByDate.get(item.date);
          const excessReturn = Number(item.excessReturns?.["1d"]);
          sectorReturn = Number.isFinite(qqqReturn) && Number.isFinite(excessReturn) ? qqqReturn + excessReturn : NaN;
        }
        if (!Number.isFinite(sectorReturn) || !Number.isFinite(benchmarkReturn)) {
          return;
        }
        benchmarkReturns.push(benchmarkReturn);
        sectorReturns.push(sectorReturn);
      });
      const correlation = calculatePearsonCorrelation(sectorReturns, benchmarkReturns);
      if (!Number.isFinite(correlation)) {
        return null;
      }
      const sectorPeriodReturn =
        xAxisMeta.kind === "return" ? getBriefingSectorDistributionReturn(sector, xAxisMeta.key) : null;
      const xValue = getBriefingRotationDistributionXValue(sector, benchmarkMeta, xAxisMeta);
      if (!Number.isFinite(xValue)) {
        return null;
      }
      const score = Number(sector.score);
      const rawCorrelationPct = correlation * 100;
      return {
        x: xValue,
        y: Math.max(rawCorrelationPct, -25),
        key: sector.key,
        label: sector.label,
        classification: sector.classification,
        score: Number.isFinite(score) ? score : null,
        xValue,
        xAxisKey: xAxisMeta.key,
        xAxisKind: xAxisMeta.kind,
        xAxisLabel: xAxisMeta.label,
        sampleSize: sectorReturns.length,
        correlation,
        rawCorrelationPct,
        corrWindowKey: corrWindowMeta.key,
        corrWindowLabel: corrWindowMeta.label,
        corrWindowSessions: corrWindowMeta.sessions,
        benchmarkLabel: benchmarkMeta.label,
        benchmarkReturn:
          xAxisMeta.kind === "return"
            ? getBriefingIndexPeriodReturn(benchmarkMeta.itemKey, xAxisMeta.key)
            : null,
        sectorPeriodReturn,
        excessReturns: sector.excessReturns ?? {},
        returns: sector.returns ?? {},
      };
    })
    .filter(Boolean);
  const occupiedBuckets = new Map();
  const points = rawPoints.map((point) => {
    const bucketKey = `${Math.round(point.x * 10)}|${Math.round(point.y * 2)}`;
    const bucketCount = occupiedBuckets.get(bucketKey) ?? 0;
    occupiedBuckets.set(bucketKey, bucketCount + 1);
    if (!bucketCount) {
      return point;
    }
    const offsetDirection = bucketCount % 2 === 0 ? 1 : -1;
    const offsetMagnitude = Math.ceil(bucketCount / 2);
    return {
      ...point,
      x: point.x + offsetDirection * offsetMagnitude * 0.16,
      y: Math.min(100, Math.max(-25, point.y + offsetDirection * offsetMagnitude * 2.2)),
      isJittered: true,
    };
  });

  const scores = points.map((point) => point.x).filter(Number.isFinite);
  const minScore = scores.length ? Math.min(...scores, -2) : -6;
  const maxScore = scores.length ? Math.max(...scores, 2) : 6;
  const scoreSpread = Math.max(maxScore - minScore, 4);
  return {
    points,
    xMin: minScore - scoreSpread * 0.16,
    xMax: maxScore + scoreSpread * 0.16,
    benchmark: benchmarkMeta,
    xAxis: xAxisMeta,
    corrWindow: corrWindowMeta,
  };
}

function createBriefingRotationDistributionChart(canvas, distribution) {
  if (typeof Chart === "undefined" || !canvas || !distribution?.points?.length) {
    return;
  }
  const getDistributionLabel = (raw) => {
    const label = String(raw?.label ?? "");
    const cleaned = label.replace(/\s*\([^)]*\)\s*/g, "").trim();
    if (cleaned.length <= 8) {
      return cleaned;
    }
    return `${cleaned.slice(0, 8)}…`;
  };
  const getDistributionPointRadius = (raw) => {
    const value = Math.abs(Number(raw?.x));
    if (!Number.isFinite(value)) {
      return 6;
    }
    return Math.max(5, Math.min(10, 5 + value / 2.8));
  };
  const labelPlugin = {
    id: "briefingRotationDistributionLabels",
    afterDatasetsDraw(chart) {
      const { ctx, chartArea } = chart;
      const dataset = chart.data.datasets?.[0];
      const meta = chart.getDatasetMeta(0);
      if (!chartArea || !dataset || !meta?.data?.length) {
        return;
      }
      const occupiedRects = [];
      const pointObstacles = meta.data
        .map((element, index) => {
          const raw = dataset.data[index];
          if (!element || !raw) {
            return null;
          }
          const radius = getDistributionPointRadius(raw) + 7;
          return {
            left: element.x - radius,
            right: element.x + radius,
            top: element.y - radius,
            bottom: element.y + radius,
          };
        })
        .filter(Boolean);
      const candidates = [
        { x: 0, y: 24, align: "center" },
        { x: 0, y: -24, align: "center" },
        { x: 32, y: 0, align: "left" },
        { x: -32, y: 0, align: "right" },
        { x: 30, y: 22, align: "left" },
        { x: -30, y: 22, align: "right" },
        { x: 30, y: -22, align: "left" },
        { x: -30, y: -22, align: "right" },
        { x: 0, y: 42, align: "center" },
        { x: 0, y: -42, align: "center" },
        { x: 46, y: 16, align: "left" },
        { x: -46, y: 16, align: "right" },
        { x: 46, y: -16, align: "left" },
        { x: -46, y: -16, align: "right" },
        { x: 62, y: 0, align: "left" },
        { x: -62, y: 0, align: "right" },
        { x: 62, y: 32, align: "left" },
        { x: -62, y: 32, align: "right" },
        { x: 62, y: -32, align: "left" },
        { x: -62, y: -32, align: "right" },
        { x: 0, y: 60, align: "center" },
        { x: 0, y: -60, align: "center" },
      ];
      const orderedElements = meta.data
        .map((element, index) => ({ element, raw: dataset.data[index], index }))
        .filter((item) => item.element && item.raw)
        .sort((a, b) => Number(b.raw.x ?? 0) - Number(a.raw.x ?? 0));
      const rectIntersects = (rect, other) =>
        rect.left < other.right &&
        rect.right > other.left &&
        rect.top < other.bottom &&
        rect.bottom > other.top;
      const countIntersections = (rect, rects) =>
        rects.reduce((count, other) => count + (rectIntersects(rect, other) ? 1 : 0), 0);
      const clampRect = (rect) => ({
        ...rect,
        outside:
          rect.left < chartArea.left + 4 ||
          rect.right > chartArea.right - 4 ||
          rect.top < chartArea.top + 4 ||
          rect.bottom > chartArea.bottom - 4,
      });
      ctx.save();
      ctx.font = "700 10px Inter, sans-serif";
      ctx.textBaseline = "middle";
      orderedElements.forEach(({ element, raw }) => {
        const label = getDistributionLabel(raw);
        if (!label) {
          return;
        }
        const pointX = element.x;
        const pointY = element.y;
        const textWidth = Math.min(74, ctx.measureText(label).width);
        const pillWidth = textWidth + 12;
        const pillHeight = 17;
        let best = null;
        candidates.forEach((candidate, candidateIndex) => {
          const centerX =
            candidate.align === "left"
              ? pointX + candidate.x + pillWidth / 2
              : candidate.align === "right"
                ? pointX + candidate.x - pillWidth / 2
                : pointX + candidate.x;
          const centerY = pointY + candidate.y;
          const unclampedLeft = centerX - pillWidth / 2;
          const unclampedTop = centerY - pillHeight / 2;
          const adjustedLeft = Math.max(chartArea.left + 4, Math.min(unclampedLeft, chartArea.right - pillWidth - 4));
          const adjustedTop = Math.max(chartArea.top + 4, Math.min(unclampedTop, chartArea.bottom - pillHeight - 4));
          const rect = clampRect({
            left: adjustedLeft,
            right: adjustedLeft + pillWidth,
            top: adjustedTop,
            bottom: adjustedTop + pillHeight,
            centerX,
            centerY,
            candidate,
            wasShifted: Math.abs(adjustedLeft - unclampedLeft) > 0.5 || Math.abs(adjustedTop - unclampedTop) > 0.5,
          });
          const labelOverlapPenalty = countIntersections(rect, occupiedRects) * 6000;
          const bubbleOverlapPenalty = countIntersections(rect, pointObstacles) * 4500;
          const outsidePenalty = rect.outside || rect.wasShifted ? 500 : 0;
          const score =
            labelOverlapPenalty +
            bubbleOverlapPenalty +
            outsidePenalty +
            candidateIndex * 4 +
            Math.abs(candidate.y) +
            Math.abs(candidate.x) * 0.35;
          if (!best || score < best.score) {
            best = { ...rect, score };
          }
        });
        if (!best) {
          return;
        }
        const rect = {
          left: best.left,
          right: best.right,
          top: best.top,
          bottom: best.bottom,
          centerX: best.left + pillWidth / 2,
          centerY: best.top + pillHeight / 2,
        };
        occupiedRects.push(rect);
        const needsLeader = Math.hypot(rect.centerX - pointX, rect.centerY - pointY) > 19;
        if (needsLeader) {
          ctx.strokeStyle = "rgba(75, 85, 99, 0.42)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(pointX, pointY);
          ctx.lineTo(rect.centerX, rect.centerY);
          ctx.stroke();
        }
        ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
        ctx.strokeStyle = getRotationHistoryBorderColor(raw.classification);
        ctx.lineWidth = 0.8;
        if (typeof ctx.roundRect === "function") {
          ctx.beginPath();
          ctx.roundRect(rect.left, rect.top, pillWidth, pillHeight, 8);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillRect(rect.left, rect.top, pillWidth, pillHeight);
          ctx.strokeRect(rect.left, rect.top, pillWidth, pillHeight);
        }
        ctx.fillStyle = "#1f2937";
        ctx.textAlign = "center";
        ctx.fillText(label, rect.centerX, rect.centerY + 0.5, pillWidth - 8);
      });
      ctx.restore();
    },
  };
  const alignmentPlugin = {
    id: "briefingRotationDistributionGuides",
    beforeDatasetsDraw(chart) {
      const { ctx, chartArea, scales } = chart;
      if (!chartArea || !scales.x || !scales.y) {
        return;
      }
      ctx.save();
      const zeroX = scales.x.getPixelForValue(0);
      const negativeZoneRight = Math.max(chartArea.left, Math.min(zeroX, chartArea.right));
      const positiveZoneLeft = Math.max(chartArea.left, Math.min(zeroX, chartArea.right));
      if (negativeZoneRight > chartArea.left) {
        ctx.fillStyle = "rgba(248, 113, 113, 0.075)";
        ctx.fillRect(chartArea.left, chartArea.top, negativeZoneRight - chartArea.left, chartArea.bottom - chartArea.top);
      }
      if (positiveZoneLeft < chartArea.right) {
        ctx.fillStyle = "rgba(22, 163, 74, 0.075)";
        ctx.fillRect(positiveZoneLeft, chartArea.top, chartArea.right - positiveZoneLeft, chartArea.bottom - chartArea.top);
      }
      if (zeroX >= chartArea.left && zeroX <= chartArea.right) {
        ctx.strokeStyle = "rgba(31, 41, 55, 0.40)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(zeroX, chartArea.top);
        ctx.lineTo(zeroX, chartArea.bottom);
        ctx.stroke();
      }
      const zeroY = scales.y.getPixelForValue(0);
      if (zeroY >= chartArea.top && zeroY <= chartArea.bottom) {
        ctx.strokeStyle = "rgba(31, 41, 55, 0.22)";
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(chartArea.left, zeroY);
        ctx.lineTo(chartArea.right, zeroY);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(31, 41, 55, 0.34)";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.moveTo(chartArea.left, chartArea.bottom);
      ctx.lineTo(chartArea.right, chartArea.top);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(31, 41, 55, 0.62)";
      ctx.font = "700 11px Inter, sans-serif";
      ctx.textAlign = "right";
      const guideLabel =
        distribution.xAxis?.kind === "score"
          ? `Score-${distribution.benchmark?.label ?? "QQQ"} alignment`
          : `${distribution.xAxis?.label ?? ""} rel return-${distribution.benchmark?.label ?? "QQQ"} alignment`;
      ctx.fillText(guideLabel, chartArea.right - 4, chartArea.top + 14);
      ctx.restore();
    },
  };

  const chart = new Chart(canvas, {
    type: "scatter",
    data: {
      datasets: [
        {
          label: "Rotation sectors",
          data: distribution.points,
          borderColor: (context) => getRotationHistoryBorderColor(context.raw?.classification),
          backgroundColor: (context) => getRotationHistoryShadeColor(context.raw?.classification),
          borderWidth: 1.7,
          pointRadius: (context) => getDistributionPointRadius(context.raw),
          pointHoverRadius: (context) => getDistributionPointRadius(context.raw) + 2,
          pointHitRadius: (context) => getDistributionPointRadius(context.raw) + 2,
        },
      ],
    },
    plugins: [alignmentPlugin, labelPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      parsing: false,
      interaction: { mode: "nearest", intersect: true },
      hover: { mode: "nearest", intersect: true },
      onClick: (_event, elements) => {
        const point = elements?.[0];
        const raw = point ? chart.data.datasets[point.datasetIndex]?.data?.[point.index] : null;
        if (!raw?.key) {
          return;
        }
        state.briefingRotationSectorKey = raw.key;
        render();
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.raw?.label ?? "",
            label: (context) => {
              const item = context.raw ?? {};
              const xAxisMeta = distribution.xAxis ?? getBriefingDistributionXAxisMeta();
              const lines = [
                `${xAxisMeta.kind === "score" ? "Score" : `${xAxisMeta.label} vs ${item.benchmarkLabel ?? distribution.benchmark?.label ?? "QQQ"}`} ${xAxisMeta.kind === "score" ? formatSignedScore(item.x) : formatSignedPercent(item.x)}`,
                `${item.benchmarkLabel ?? distribution.benchmark?.label ?? "QQQ"} ${item.corrWindowLabel ?? distribution.corrWindow?.label ?? "3M"} corr ${formatOneDecimal(Number(item.rawCorrelationPct))}% (${item.sampleSize} sessions)`,
                `${getRotationClassLabel(item.classification)} / ${getRotationClassKorean(item.classification)}`,
              ];
              if (xAxisMeta.kind === "return") {
                lines.push(`Rotation Score ${formatSignedScore(item.score)}`);
                lines.push(`Sector ${item.xAxisLabel ?? ""} ${formatSignedPercent(item.sectorPeriodReturn)}`);
                lines.push(`Benchmark ${item.xAxisLabel ?? ""} ${formatSignedPercent(item.benchmarkReturn)}`);
              } else {
                ["1w", "1m"].forEach((periodKey) => {
                  const sectorReturn = Number(item.returns?.[periodKey]);
                  const benchmarkReturn = getBriefingIndexPeriodReturn(distribution.benchmark?.itemKey, periodKey);
                  const relativeReturn =
                    Number.isFinite(sectorReturn) && Number.isFinite(benchmarkReturn)
                      ? sectorReturn - benchmarkReturn
                      : null;
                  lines.push(`${periodKey.toUpperCase()} vs ${item.benchmarkLabel ?? distribution.benchmark?.label ?? "QQQ"} ${formatSignedPercent(relativeReturn)}`);
                });
              }
              return lines;
            },
          },
        },
      },
      scales: {
        x: {
          min: distribution.xMin,
          max: distribution.xMax,
          title: {
            display: true,
            text:
              distribution.xAxis?.kind === "score"
                ? "Rotation Score"
                : `${distribution.xAxis?.title ?? "Relative return"} vs ${distribution.benchmark?.label ?? "QQQ"}`,
            color: "#6b6b64",
          },
          ticks: {
            color: "#8d8d86",
            callback: (value) =>
              distribution.xAxis?.kind === "score" ? formatSignedScore(value) : formatSignedPercent(value),
            maxTicksLimit: 7,
          },
          grid: { color: "rgba(70, 70, 66, 0.12)" },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: -25,
          max: 100,
          title: {
            display: true,
            text: `${distribution.corrWindow?.label ?? "3M"} correlation with ${distribution.benchmark?.label ?? "QQQ"}`,
            color: "#6b6b64",
          },
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${Math.round(value)}%`,
            maxTicksLimit: 7,
          },
          grid: { color: "rgba(70, 70, 66, 0.12)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });
  charts.push(chart);
}

function getBriefingOverviewSizeClass(items, item) {
  if (!item) {
    return "cap-sm";
  }
  const maxCap = Math.max(...(items ?? []).map((entry) => Number(entry.marketCapUsd) || 0), 0);
  const itemCap = Number(item.marketCapUsd) || 0;
  if (maxCap <= 0 || itemCap <= 0) {
    return "cap-sm";
  }
  const ratio = itemCap / maxCap;
  if (ratio >= 0.5) {
    return "cap-xl";
  }
  if (ratio >= 0.18) {
    return "cap-lg";
  }
  if (ratio >= 0.06) {
    return "cap-md";
  }
  return "cap-sm";
}

function getBriefingSectorSizeClass(sectors, sector) {
  const totals = (sectors ?? []).map(
    (entry) => (entry.items ?? []).reduce((sum, item) => sum + (Number(item.marketCapUsd) || 0), 0),
  );
  const maxTotal = Math.max(...totals, 0);
  const sectorTotal = (sector?.items ?? []).reduce((sum, item) => sum + (Number(item.marketCapUsd) || 0), 0);
  if (maxTotal <= 0 || sectorTotal <= 0) {
    return "sector-sm";
  }
  const ratio = sectorTotal / maxTotal;
  if (ratio >= 0.7) {
    return "sector-xl";
  }
  if (ratio >= 0.35) {
    return "sector-lg";
  }
  if (ratio >= 0.14) {
    return "sector-md";
  }
  return "sector-sm";
}

function getBriefingOverviewTileSpan(sizeClass) {
  switch (sizeClass) {
    case "cap-xl":
      return { cols: 6, rows: 4, area: 24 };
    case "cap-lg":
      return { cols: 4, rows: 3, area: 12 };
    case "cap-md":
      return { cols: 3, rows: 2, area: 6 };
    default:
      return { cols: 2, rows: 2, area: 4 };
  }
}

function getBriefingSectorLayout(sectors, sector) {
  return { sizeClass: "sector-uniform", cols: 3 };
}

function getMarketRsRowByTicker(ticker) {
  const normalized = String(ticker ?? "").trim().toUpperCase();
  if (!normalized) {
    return null;
  }
  return (marketRsData.rows ?? []).find((row) => String(row.ticker ?? "").toUpperCase() === normalized) ?? null;
}

function getBriefingRsTicker(item) {
  const rawCandidates = [
    item?.ticker,
    String(item?.label ?? "").split(/\s+/)[0],
  ];
  const candidates = rawCandidates
    .map((value) => String(value ?? "").trim().toUpperCase())
    .filter(Boolean)
    .flatMap((ticker) => [ticker, ticker.replace(".", "-")]);

  for (const ticker of candidates) {
    const row = getMarketRsRowByTicker(ticker);
    if (row) {
      return row.ticker;
    }
  }
  return "";
}

function getBriefingRsLinkAttrs(item) {
  const ticker = getBriefingRsTicker(item);
  if (!ticker) {
    return "";
  }
  return `data-briefing-rs-ticker="${ticker}" role="button" tabindex="0" aria-label="Open ${ticker} in RS"`;
}

function openMarketRsTicker(ticker) {
  const row = getMarketRsRowByTicker(ticker);
  if (!row) {
    return;
  }
  prepareBriefingRsChartRender(true);

  state.tab = "Screening";
  state.screeningView = "RS";
  state.rsUniverse = "all";
  state.rsFilter = "all";
  state.rsBriefingSector = "briefingAll";
  state.rsMarketCapRange = "all";
  state.rsCustomMarketCapMin = "";
  state.rsCustomMarketCapMax = "";
  state.rsSelectedTicker = row.ticker;
  state.query = row.ticker;
  if (searchInput) {
    searchInput.value = row.ticker;
  }

  render();
  requestAnimationFrame(() => {
    usOverviewRoot.querySelector(".market-rs-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function renderMarketBriefingOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const briefing = window.marketBriefingData ?? null;
  if (!briefing) {
    renderPlaceholderOverview("Daily Market Briefing", "브리핑 데이터가 아직 준비되지 않았습니다.");
    return;
  }

  const selectedBriefingRangeMeta = getBriefingMapRangeMeta(state.briefingMapRange);
  const briefingRangeChips = (briefing.mapRanges ?? [])
    .map(
      (range) => `
        <button
          type="button"
          class="market-rs-chip briefing-range-chip${state.briefingMapRange === range.key ? " active" : ""}"
          data-briefing-range="${range.key}"
        >${range.label}</button>
      `,
    )
    .join("");

  const sectorPanels = (briefing.sectorPanels ?? [])
    .map((sector) => {
      const tiles = (sector.items ?? [])
        .map((item) => {
          const changeClass = Number(item.dayChangePct) > 0 ? "is-up" : Number(item.dayChangePct) < 0 ? "is-down" : "";
          const rsLinkAttrs = getBriefingRsLinkAttrs(item);
          return `
            <article
              class="briefing-tile ${item.tileClass ?? "sm"} ${changeClass}${rsLinkAttrs ? " is-rs-linked" : ""}"
              style="background:${item.mapColor ?? "#f3f4f6"}"
              title="${item.name} / ${formatSignedPercent(item.dayChangePct)}"
              ${rsLinkAttrs}
            >
              <span class="briefing-tile-ticker">${item.label}</span>
              <strong class="briefing-tile-name">${item.name}</strong>
              <span class="briefing-tile-cap">${formatMarketCapCompact(item.marketCapUsd)}</span>
              <span class="briefing-tile-change">${formatSignedPercent(item.dayChangePct)}</span>
            </article>
          `;
        })
        .join("");

      return `
        <article class="us-panel briefing-sector-panel">
          <div class="us-section-head">
            <div>
              <h3>${sector.label}</h3>
              <p>${(sector.items ?? []).length} names</p>
            </div>
          </div>
          <div class="briefing-heatmap-grid">${tiles}</div>
        </article>
      `;
    })
    .join("");

  const combinedSectorMarkup = (briefing.sectorPanels ?? [])
    .map((sector) => {
      const sectorLayout = getBriefingSectorLayout(briefing.sectorPanels ?? [], sector);
      const sectorTiles = (sector.items ?? [])
        .slice()
        .sort((left, right) => (right.marketCapUsd ?? 0) - (left.marketCapUsd ?? 0))
        .map((item) => {
          const overviewChange = getBriefingOverviewReturn(item, state.briefingMapRange);
          const oneDayChange = getBriefingOverviewReturn(item, "1d");
          const oneWeekChange = getBriefingOverviewReturn(item, "1w");
          const oneMonthChange = getBriefingOverviewReturn(item, "1m");
          const changeClass = Number(overviewChange) > 0 ? "is-up" : Number(overviewChange) < 0 ? "is-down" : "";
          const sizeClass = getBriefingOverviewSizeClass(sector.items ?? [], item);
          const rsLinkAttrs = getBriefingRsLinkAttrs(item);
          return `
            <article
              class="briefing-tile briefing-tile-overview ${sizeClass} ${changeClass}${rsLinkAttrs ? " is-rs-linked" : ""}"
              style="background:${getBriefingOverviewColor(item, state.briefingMapRange)}"
              ${rsLinkAttrs}
            >
              <span class="briefing-tile-ticker">${item.label}</span>
              <span class="briefing-tile-change">${formatSignedPercent(overviewChange)}</span>
              <div class="briefing-tile-tooltip">
                <strong>${item.name}</strong>
                <span>${sector.label}</span>
                <div class="briefing-tooltip-grid">
                  <span>1D</span><b>${formatSignedPercent(oneDayChange)}</b>
                  <span>1W</span><b>${formatSignedPercent(oneWeekChange)}</b>
                  <span>1M</span><b>${formatSignedPercent(oneMonthChange)}</b>
                  <span>Price</span><b>${formatBriefingPrice(item)}</b>
                  <span>Market Cap</span><b>${formatMarketCapCompact(item.marketCapUsd)}</b>
                </div>
                <small>Color: ${selectedBriefingRangeMeta.label} ${formatSignedPercent(overviewChange)}</small>
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <section
          class="briefing-total-sector-block ${sectorLayout.sizeClass}"
        >
          <div class="briefing-total-sector-head">
            <strong>${sector.label}</strong>
            <span>${(sector.items ?? []).length} names</span>
          </div>
          <div class="briefing-heatmap-grid briefing-heatmap-grid-total-sector">${sectorTiles}</div>
        </section>
      `;
    })
    .join("");

  const briefingIndexConfigs = [
    { key: "dowjones", label: "Dow Jones" },
    { key: "sp500", label: "S&P 500" },
    { key: "nasdaq", label: "NASDAQ Composite" },
    { key: "nasdaq100", label: "NASDAQ 100" },
    { key: "sox", label: "필라델피아 반도체 (SOX)" },
    { key: "russell2000", label: "Russell 2000" },
  ];

  const indexMarkup = briefingIndexConfigs
    .map(({ key, label }) => {
      const card = getBriefingIndexCard(key);
      const item = window.marketPriceData?.items?.[key];
      const latestValue = card?.price ?? item?.values?.at(-1);
      const latestDate = card?.updatedAt ?? item?.dates?.at(-1);
      const rangeReturn = getBriefingIndexCardReturn(card, item, state.briefingMapRange);
      const atr21Pct = getBriefingIndexCardAtrPercent(card, item);
      const fixedReturnMarkup = [
        { key: "1d", label: "1D" },
        { key: "1w", label: "1W" },
        { key: "1m", label: "1M" },
      ]
        .map((range) => {
          const value = getBriefingIndexCardReturn(card, item, range.key);
          return `
            <span class="briefing-index-return-pill">
              <small>${range.label}</small>
              <b class="${getSignedValueClass(value)}">${formatSignedPercent(value)}</b>
            </span>
          `;
        })
        .join("") + `
          <span class="briefing-index-return-pill briefing-index-return-pill-atr">
            <small>ATR21D</small>
            <b>${formatBriefingAtrPercent(atr21Pct)}</b>
          </span>
        `;
      const changeClass =
        Number(rangeReturn) > 0 ? "is-up" : Number(rangeReturn) < 0 ? "is-down" : "";

      return `
        <article class="briefing-index-card ${changeClass}">
          <div class="briefing-index-head">
            <span class="briefing-index-label">${label}</span>
            <span class="briefing-index-date">${formatShortIsoDate(latestDate)}</span>
          </div>
          <strong class="briefing-index-value">${formatBriefingIndexValue(latestValue)}</strong>
          <div class="briefing-index-change-row">
            <span class="briefing-index-change">${formatSignedPercent(rangeReturn)}</span>
            <span class="briefing-index-caption">${selectedBriefingRangeMeta.label} return</span>
          </div>
          <div class="briefing-index-return-grid">${fixedReturnMarkup}</div>
        </article>
      `;
    })
    .join("");
  const fedWatch = briefing.fedWatch ?? null;
  const fedWatchColumns = fedWatch?.columns ?? [];
  const fedWatchRows = fedWatch?.rows ?? [];
  const fedWatchSourceUpdated = fedWatch?.sourceUpdatedAt ? formatFullIsoDate(fedWatch.sourceUpdatedAt) : null;
  const fedWatchRefreshed = fedWatch?.refreshedAt ? formatFullIsoDate(fedWatch.refreshedAt) : null;
  const fedWatchMarkup = fedWatchRows.length
    ? `
      <div class="briefing-fedwatch-scroll">
        <table class="briefing-fedwatch-table">
          <thead>
            <tr>
              <th>Meeting</th>
              ${fedWatchColumns.map((column) => `<th>${column}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${fedWatchRows
              .map((row) => {
                const maxRange = row.maxRange;
                return `
                  <tr>
                    <th>${formatShortIsoDate(row.meetingDate)}</th>
                    ${(row.probabilities ?? [])
                      .map((value, index) => {
                        const range = fedWatchColumns[index];
                        return `<td class="${range === maxRange ? "is-max" : ""}">${formatOneDecimal(value)}%</td>`;
                      })
                      .join("")}
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `
    : '<p class="market-rs-empty">FedWatch data is not available.</p>';

  const rotationSignal = briefing.rotationSignal ?? {};
  const allRotationSectors = rotationSignal.sectors ?? [];
  const rotationSectors = allRotationSectors;
  const rotationHistory = rotationSignal.history ?? {};
  const selectedRotationSectorKey = allRotationSectors.some((sector) => sector.key === state.briefingRotationSectorKey)
    ? state.briefingRotationSectorKey
    : rotationSectors[0]?.key ?? allRotationSectors[0]?.key ?? "";
  state.briefingRotationSectorKey = selectedRotationSectorKey;
  const selectedRotationSector = allRotationSectors.find((sector) => sector.key === selectedRotationSectorKey) ?? rotationSectors[0] ?? null;
  const selectedRotationHistory = rotationHistory[selectedRotationSectorKey] ?? [];
  const rotationHistoryLatest = selectedRotationHistory.at(-1) ?? {};
  const selectedDistributionBenchmark = getBriefingDistributionBenchmarkMeta(state.briefingRotationDistributionBenchmark);
  state.briefingRotationDistributionBenchmark = selectedDistributionBenchmark.key;
  const selectedDistributionXAxis = getBriefingDistributionXAxisMeta(state.briefingRotationDistributionXAxis);
  state.briefingRotationDistributionXAxis = selectedDistributionXAxis.key;
  const selectedDistributionCorrWindow = getBriefingDistributionCorrWindowMeta(state.briefingRotationDistributionCorrWindow);
  state.briefingRotationDistributionCorrWindow = selectedDistributionCorrWindow.key;
  const rotationDistribution = buildBriefingRotationDistribution(
    allRotationSectors,
    rotationHistory,
    selectedDistributionBenchmark.key,
    selectedDistributionXAxis.key,
    selectedDistributionCorrWindow.key,
  );
  const highBenchmarkCouplingCount = rotationDistribution.points.filter((point) => point.correlation >= 0.65).length;
  const independentLeaderCount = rotationDistribution.points.filter((point) => point.x > 0 && point.correlation < 0.35).length;
  const averageBenchmarkCorrelation = rotationDistribution.points.length
    ? rotationDistribution.points.reduce((sum, point) => sum + point.correlation, 0) / rotationDistribution.points.length
    : null;
  const distributionBenchmarkControls = BRIEFING_ROTATION_DISTRIBUTION_BENCHMARKS.map(
    (benchmark) => `
      <button
        type="button"
        class="briefing-rotation-distribution-benchmark${selectedDistributionBenchmark.key === benchmark.key ? " active" : ""}"
        data-briefing-rotation-distribution-benchmark="${benchmark.key}"
      >
        ${benchmark.label}
      </button>
    `,
  ).join("");
  const distributionXAxisControls = BRIEFING_ROTATION_DISTRIBUTION_X_AXES.map(
    (axis) => `
      <button
        type="button"
        class="briefing-rotation-distribution-benchmark${selectedDistributionXAxis.key === axis.key ? " active" : ""}"
        data-briefing-rotation-distribution-x-axis="${axis.key}"
      >
        ${axis.label}
      </button>
    `,
  ).join("");
  const distributionCorrWindowControls = BRIEFING_ROTATION_DISTRIBUTION_CORR_WINDOWS.map(
    (windowMeta) => `
      <button
        type="button"
        class="briefing-rotation-distribution-benchmark${selectedDistributionCorrWindow.key === windowMeta.key ? " active" : ""}"
        data-briefing-rotation-distribution-corr-window="${windowMeta.key}"
      >
        ${windowMeta.label}
      </button>
    `,
  ).join("");
  const distributionXAxisDescription =
    selectedDistributionXAxis.kind === "score"
      ? `X축은 기존 가중 Rotation Score입니다. Score = QQQ 대비 초과수익률 가중합이며 섹터 수익률은 시총가중 50% + 동일가중 50% 혼합입니다.`
      : `X축은 ${selectedDistributionXAxis.label} 섹터 혼합수익률에서 ${selectedDistributionBenchmark.label} ${selectedDistributionXAxis.label} 수익률을 뺀 초과수익률입니다.`;
  const distributionXAxisLabel =
    selectedDistributionXAxis.kind === "score"
      ? "Rotation Score"
      : `${selectedDistributionXAxis.label} vs ${selectedDistributionBenchmark.label}`;
  const distributionMetricDescription =
    selectedDistributionXAxis.kind === "score"
      ? "Score 선택 시 가로축은 자체 로테이션 점수입니다. 1W~6M 선택 시 가로축은 선택 지수 대비 해당 기간 초과수익률입니다."
      : `${selectedDistributionXAxis.label} 선택 중입니다. 가로축 0%보다 오른쪽이면 해당 기간에 ${selectedDistributionBenchmark.label}보다 강했다는 뜻입니다.`;
  const rotationDistributionMarkup = rotationDistribution.points.length
    ? `
      <article class="briefing-rotation-distribution-panel">
        <div class="briefing-rotation-distribution-head">
          <div>
            <strong>Rotation Score Distribution</strong>
            <span>${distributionXAxisDescription} Y축은 ${selectedDistributionCorrWindow.label}=${selectedDistributionCorrWindow.sessions}거래일 ${selectedDistributionBenchmark.label} 일간수익률 상관계수입니다. 점을 누르면 해당 섹터 히스토리로 이동합니다.</span>
          </div>
          <div class="briefing-rotation-distribution-side">
            <div class="briefing-rotation-distribution-control-block">
              <div class="briefing-rotation-distribution-control-label">
                <span>비교 지수</span>
                <em>Y축 상관계수와 기간별 초과수익률 기준</em>
              </div>
              <div class="briefing-rotation-distribution-controls">
                ${distributionBenchmarkControls}
              </div>
            </div>
            <div class="briefing-rotation-distribution-control-block">
              <div class="briefing-rotation-distribution-control-label">
                <span>상관기간</span>
                <em>섹터와 선택 지수의 일간수익률 동행성 측정 기간</em>
              </div>
              <div class="briefing-rotation-distribution-controls is-corr">
                ${distributionCorrWindowControls}
              </div>
            </div>
            <div class="briefing-rotation-distribution-control-block is-axis">
              <div class="briefing-rotation-distribution-control-label">
                <span>가로축</span>
                <em>Score 또는 기간별 상대성과 선택</em>
              </div>
              <div class="briefing-rotation-distribution-controls is-axis">
                ${distributionXAxisControls}
              </div>
            </div>
            <div class="briefing-rotation-distribution-stats">
              <span><b>${formatOneDecimal(Number(averageBenchmarkCorrelation) * 100)}%</b> avg corr</span>
              <span><b>${highBenchmarkCouplingCount}</b> ${selectedDistributionBenchmark.couplingLabel}</span>
              <span><b>${independentLeaderCount}</b> independent positives</span>
            </div>
          </div>
        </div>
        <div class="briefing-rotation-distribution-explainer">
          <span><b>비교 지수</b>${selectedDistributionBenchmark.description}</span>
          <span><b>상관기간</b>${selectedDistributionCorrWindow.description}</span>
          <span><b>가로축</b>${distributionMetricDescription}</span>
        </div>
        <div class="briefing-rotation-distribution-guide">
          <span><b>-100%</b> ${selectedDistributionBenchmark.label}와 반대로 움직인다는 뜻입니다. 방어/헤지 성격이 강하지만 지속성 확인이 필요합니다.</span>
          <span><b>0%</b> 같이 움직인 정도가 낮다는 뜻입니다. Rotation Score가 양수면 분산효과가 있는 주도 후보로 볼 수 있습니다.</span>
          <span><b>100%</b> ${selectedDistributionBenchmark.label}와 거의 같이 움직인다는 뜻입니다. 지수 베타가 높아 분산효과는 낮습니다.</span>
        </div>
        <div class="briefing-rotation-distribution-legend">
          <span><i class="is-leading"></i>주도</span>
          <span><i class="is-improving"></i>개선</span>
          <span><i class="is-weakening"></i>둔화</span>
          <span><i class="is-lagging"></i>소외</span>
          <em>배경색은 ${distributionXAxisLabel} 0 기준입니다. 붉은 영역은 음수, 초록 영역은 양수입니다. 대각선은 회귀선이 아니라 X축 방향과 ${selectedDistributionBenchmark.label} 연동성의 정렬 정도를 보는 시각 보조선입니다.</em>
        </div>
        <div class="briefing-rotation-distribution-chart-wrap">
          <canvas data-briefing-rotation-distribution></canvas>
        </div>
      </article>
    `
    : "";
  const rotationHistoryLegend = ["Leading", "Improving", "Weakening", "Lagging"]
    .map(
      (classification) => `
        <span class="briefing-rotation-history-legend-item">
          <i style="background:${getRotationHistoryShadeColor(classification)};border-color:${getRotationHistoryBorderColor(classification)}"></i>
          ${getRotationClassLabel(classification)}
        </span>
      `,
    )
    .join("");
  const rotationSectorMarkup = rotationSectors
    .map(
      (sector) => `
        <button
          type="button"
          class="briefing-rotation-sector is-${String(sector.classification ?? "neutral").toLowerCase()}${sector.key === selectedRotationSectorKey ? " active" : ""}"
          data-rotation-sector="${sector.key}"
        >
          <div class="briefing-rotation-sector-head">
            <strong>${sector.label}</strong>
            <span>${getRotationClassKorean(sector.classification)}</span>
          </div>
          <b class="${getSignedValueClass(sector.score)}">Score ${formatSignedScore(sector.score)}</b>
          <div class="briefing-rotation-sector-metrics">
            <span class="${getSignedValueClass(sector.excessReturns?.["1w"])}">1W ${formatSignedPercent(sector.excessReturns?.["1w"])}</span>
            <span class="${getSignedValueClass(sector.excessReturns?.["2w"])}">2W ${formatSignedPercent(sector.excessReturns?.["2w"])}</span>
            <span class="${getSignedValueClass(sector.excessReturns?.["1m"])}">1M ${formatSignedPercent(sector.excessReturns?.["1m"])}</span>
          </div>
        </button>
      `,
    )
    .join("");
  const rotationDailyLeaders = rotationSignal.dailyLeaders ?? [];
  const rotationDailyLeaderMarkup = rotationDailyLeaders
    .map((sector, index) => {
      const topNames = (sector.top ?? [])
        .map((item) => `${item.ticker} ${formatSignedPercent(item.returns?.["1d"] ?? item.overviewReturns?.["1d"] ?? item.excessReturns?.["1d"])}`)
        .join(" · ");
      return `
        <button
          type="button"
          class="briefing-daily-leader-card is-${String(sector.classification ?? "neutral").toLowerCase()}${sector.key === selectedRotationSectorKey ? " active" : ""}"
          data-rotation-sector="${sector.key}"
          data-rotation-scroll-history="true"
        >
          <span>#${index + 1}</span>
          <div>
            <strong>${sector.label}</strong>
            <small class="briefing-daily-stock-label">섹터 상위 종목 수익률</small>
            <small>${topNames || getRotationClassKorean(sector.classification)}</small>
          </div>
          <b class="${getSignedValueClass(sector.excessReturn1d)}">${formatSignedPercent(sector.excessReturn1d)} <em>(vs QQQ)</em></b>
        </button>
      `;
    })
    .join("");
  const rotationDailyLaggards = rotationSignal.dailyLaggards ?? [];
  const rotationDailyLaggardMarkup = rotationDailyLaggards
    .map((sector, index) => {
      const bottomNames = (sector.bottom ?? sector.top ?? [])
        .map((item) => `${item.ticker} ${formatSignedPercent(item.returns?.["1d"] ?? item.overviewReturns?.["1d"] ?? item.excessReturns?.["1d"])}`)
        .join(" · ");
      return `
        <button
          type="button"
          class="briefing-daily-leader-card is-${String(sector.classification ?? "neutral").toLowerCase()} is-laggard${sector.key === selectedRotationSectorKey ? " active" : ""}"
          data-rotation-sector="${sector.key}"
          data-rotation-scroll-history="true"
        >
          <span>#${index + 1}</span>
          <div>
            <strong>${sector.label}</strong>
            <small class="briefing-daily-stock-label">섹터 하위 종목 수익률</small>
            <small>${bottomNames || getRotationClassKorean(sector.classification)}</small>
          </div>
          <b class="${getSignedValueClass(sector.excessReturn1d)}">${formatSignedPercent(sector.excessReturn1d)} <em>(vs QQQ)</em></b>
        </button>
      `;
    })
    .join("");
  const rotationClassImprovers = allRotationSectors
    .map((sector) => {
      const history = rotationHistory[sector.key] ?? [];
      const previous = history.length >= 2 ? history[history.length - 2] : null;
      const latest = history.at(-1) ?? null;
      const fromRank = getRotationClassRank(previous?.classification);
      const toRank = getRotationClassRank(latest?.classification ?? sector.classification);
      return {
        ...sector,
        previousClassification: previous?.classification,
        latestClassification: latest?.classification ?? sector.classification,
        latestScore: latest?.score ?? sector.score,
        improvementSteps: toRank - fromRank,
        latestDate: latest?.date,
      };
    })
    .filter((sector) => sector.improvementSteps > 0)
    .sort((a, b) => {
      const stepDiff = Number(b.improvementSteps) - Number(a.improvementSteps);
      if (stepDiff !== 0) {
        return stepDiff;
      }
      const scoreA = Number.isFinite(Number(a.latestScore)) ? Number(a.latestScore) : -999;
      const scoreB = Number.isFinite(Number(b.latestScore)) ? Number(b.latestScore) : -999;
      return scoreB - scoreA;
    });
  const rotationClassImproverMarkup = rotationClassImprovers
    .map(
      (sector, index) => `
        <article class="briefing-rotation-improver-card is-${String(sector.latestClassification ?? "neutral").toLowerCase()}">
          <span>#${index + 1}</span>
          <div>
            <strong>${sector.label}</strong>
            <small>${getRotationClassKorean(sector.previousClassification)} -> ${getRotationClassKorean(sector.latestClassification)} · ${formatShortIsoDate(sector.latestDate)}</small>
          </div>
          <b class="${getSignedValueClass(sector.latestScore)}">${formatSignedScore(sector.latestScore)}</b>
        </article>
      `,
    )
    .join("");
  const rotationHistoryMarkup = selectedRotationSector && selectedRotationHistory.length
    ? `
      <article class="briefing-rotation-history-panel${state.briefingRotationChartMode === "correlation" ? " hidden" : ""}" data-briefing-rotation-content="rotation">
        <div class="briefing-rotation-history-head">
          <div>
            <strong>${selectedRotationSector.label}</strong>
            <span>${formatShortIsoDate(selectedRotationHistory[0]?.date)} - ${formatShortIsoDate(rotationHistoryLatest.date)}</span>
          </div>
          <div class="briefing-rotation-history-stats">
            <b class="${getSignedValueClass(rotationHistoryLatest.score)}">Score ${formatSignedScore(rotationHistoryLatest.score)}</b>
            <span>${getRotationClassLabel(rotationHistoryLatest.classification)} / ${getRotationClassKorean(rotationHistoryLatest.classification)}</span>
          </div>
        </div>
        <div class="briefing-rotation-history-legend">${rotationHistoryLegend}</div>
        <div class="briefing-rotation-history-chart-wrap">
          <canvas data-briefing-rotation-history></canvas>
        </div>
      </article>
    `
    : `
      <article class="briefing-rotation-history-panel${state.briefingRotationChartMode === "correlation" ? " hidden" : ""}" data-briefing-rotation-content="rotation">
        <p class="market-rs-empty">선택한 섹터의 Rotation Score 히스토리가 아직 없습니다.</p>
      </article>
    `;
  const rotationQuadrantMarkup = ["Leading", "Improving", "Weakening", "Lagging"]
    .map((classification) => {
      const sectors = allRotationSectors.filter((sector) => sector.classification === classification);
      return `
        <article class="briefing-rotation-quadrant is-${classification.toLowerCase()}">
          <div class="briefing-rotation-quadrant-head">
            <strong>${getRotationClassLabel(classification)}</strong>
            <span>${getRotationClassKorean(classification)} ${sectors.length}</span>
          </div>
          <span class="briefing-rotation-rule">${getRotationClassRule(classification)}</span>
          <p>${sectors.map((sector) => sector.label).join(" · ") || "해당 섹터 없음"}</p>
        </article>
      `;
    })
    .join("");
  const rotationCandidates = rotationSignal.candidates ?? {};
  const rotationCandidateMarkup = `
    <article class="briefing-rotation-candidate-card">
      <div class="briefing-rotation-candidate-head">
        <strong>Buy Watch</strong>
        <span>섹터와 종목 모두 QQQ 대비 강세</span>
      </div>
      <div class="briefing-rotation-name-list">
        ${renderRotationCandidateList(rotationCandidates.buyWatch, "아직 뚜렷한 편입 후보가 없습니다.", "buyWatch")}
      </div>
    </article>
    <article class="briefing-rotation-candidate-card">
      <div class="briefing-rotation-candidate-head">
        <strong>Early Rotation</strong>
        <span>단기 개선, 중기 회복 초입</span>
      </div>
      <div class="briefing-rotation-name-list">
        ${renderRotationCandidateList(rotationCandidates.earlyRotation, "초기 로테이션 후보가 없습니다.", "earlyRotation")}
      </div>
    </article>
    <article class="briefing-rotation-candidate-card">
      <div class="briefing-rotation-candidate-head">
        <strong>Trim Watch</strong>
        <span>QQQ 대비 약세 전환 경계</span>
      </div>
      <div class="briefing-rotation-name-list">
        ${renderRotationCandidateList(rotationCandidates.trimWatch, "축소 경계 후보가 없습니다.", "trimWatch")}
      </div>
    </article>
  `;

  const newsMarkup = (briefing.majorNews ?? [])
    .map(
      (item) => `
        <a class="briefing-news-card" href="${item.link}" target="_blank" rel="noreferrer">
          <span class="briefing-news-bucket">${item.bucket}</span>
          <strong>${item.title}</strong>
          <div class="briefing-news-meta">
            <span>${item.source || "Source"}</span>
            <span>${formatBriefingTimestamp(item.publishedAt)}</span>
          </div>
        </a>
      `,
    )
    .join("");

  const moversMarkup = (briefing.movers ?? [])
    .map(
      (item) => {
        const summaryMarkup = (item.summaryLines ?? [])
          .map((line) => `<span>${line}</span>`)
          .join("");
        return `
        <article class="briefing-mover-card ${item.direction === "up" ? "is-up" : "is-down"}">
          <div class="briefing-mover-head">
            <div>
              <h3>${item.label}</h3>
              <p>${item.sectorLabel}</p>
            </div>
            <div class="briefing-mover-stats">
              <strong>${formatSignedPercent(item.dayChangePct)}</strong>
              <span>${formatBriefingPrice(item)}</span>
            </div>
          </div>
          <p class="briefing-mover-cap">Market Cap ${formatMarketCapCompact(item.marketCapUsd)}</p>
          <p class="briefing-mover-brief">${formatMoverBriefingKorean(item)}</p>
          <div class="briefing-mover-summary">
            ${summaryMarkup || `<span>${item.headline || "관련 뉴스 핵심 내용을 아직 찾지 못했습니다."}</span>`}
          </div>
          <div class="briefing-news-meta">
            <span>${item.source || "Source"}</span>
            <span>${formatBriefingTimestamp(item.publishedAt)}</span>
          </div>
          ${item.link ? `<a class="briefing-mover-link" href="${item.link}" target="_blank" rel="noreferrer">Open source news</a>` : ""}
        </article>
      `;
      },
    )
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-briefing-overview">
      <article class="us-panel">
        <div class="us-section-head">
          <div>
            <h2>Daily Market Briefing</h2>
            <p>주요 지수 흐름, 섹터별 종목 맵, 핵심 뉴스, 급등락 종목 브리핑을 한 화면에서 빠르게 확인합니다.</p>
          </div>
          <div class="market-rs-summary-pills">
            <span class="market-rs-pill">As of ${briefing.updatedAt ?? "-"}</span>
          </div>
        </div>
        <div class="briefing-legend">
          <span>${briefing.mapLegend?.positive ?? ""}</span>
          <span>${briefing.mapLegend?.negative ?? ""}</span>
          <span>${briefing.mapLegend?.size ?? ""}</span>
        </div>
      </article>

      <section class="briefing-market-row">
      <article class="us-panel briefing-index-panel">
        <div class="us-section-head">
          <div>
            <h2>미국 주요 지수</h2>
            <p>다우, S&amp;P 500, 나스닥 종합, 나스닥 100, SOX, 러셀 2000</p>
          </div>
        </div>
        <div class="briefing-index-grid">${indexMarkup}</div>
      </article>

      <article class="us-panel briefing-fedwatch-panel">
        <div class="us-section-head">
          <div>
            <h2>CME FedWatch</h2>
            <p>Conditional meeting probabilities by target rate range.</p>
          </div>
          <div class="market-rs-summary-pills">
            <span class="market-rs-pill">As of ${fedWatch?.asOf ?? "-"}</span>
          </div>
        </div>
        ${fedWatchMarkup}
        <div class="briefing-fedwatch-source">
          <span>Source: ${fedWatch?.source ?? "CME FedWatch"}${fedWatchSourceUpdated ? ` · source updated ${fedWatchSourceUpdated}` : ""}${fedWatchRefreshed ? ` · refreshed ${fedWatchRefreshed}` : ""}</span>
          ${fedWatch?.sourceUrl ? `<a href="${fedWatch.sourceUrl}" target="_blank" rel="noreferrer">Open CME</a>` : ""}
        </div>
        ${fedWatch?.sourceNote ? `<p class="briefing-fedwatch-note">${fedWatch.sourceNote}</p>` : ""}
      </article>
      </section>

      <article class="us-panel briefing-rotation-panel">
        <div class="us-section-head">
          <div>
            <h2>Rotation Signal</h2>
            <p>US 브리핑 종목군을 NASDAQ 100 (QQQ) 대비 초과수익률로 비교해 포트 편입 후보와 약화 후보를 추적합니다.</p>
            <p class="briefing-rotation-formula">Score = QQQ 대비 초과수익률 가중합: 1D 20% · 1W 40% · 2W 20% · 1M 20%. 섹터 수익률은 시총가중 50% + 동일가중 50% 혼합.</p>
          </div>
          <div class="market-rs-summary-pills">
            <span class="market-rs-pill">Benchmark ${rotationSignal.benchmark?.label ?? "QQQ"}</span>
          </div>
        </div>
        <div class="briefing-daily-leader-panel">
          <div class="briefing-daily-leader-head">
            <strong>Yesterday Sector Leaders</strong>
            <span>섹터 숫자: 1D vs QQQ 초과수익률 · 아래 종목: 실제 1D 수익률</span>
          </div>
          <div class="briefing-daily-leader-grid">${rotationDailyLeaderMarkup || '<p class="market-rs-empty">전일 초과수익률 데이터를 아직 계산하지 못했습니다.</p>'}</div>
          <div class="briefing-daily-leader-head is-laggard">
            <strong>Yesterday Sector Laggards</strong>
            <span>섹터 숫자: 1D vs QQQ 초과수익률 · 아래 종목: 실제 1D 수익률</span>
          </div>
          <div class="briefing-daily-leader-grid">${rotationDailyLaggardMarkup || '<p class="market-rs-empty">전일 약세 섹터 데이터를 아직 계산하지 못했습니다.</p>'}</div>
          <div class="briefing-daily-leader-head is-improver">
            <strong>Daily Rotation Improvers</strong>
            <span>Classification improved versus the previous trading day, sorted by improvement and score</span>
          </div>
          <div class="briefing-rotation-improver-grid">${rotationClassImproverMarkup || '<p class="market-rs-empty">No sectors improved classification versus the previous trading day.</p>'}</div>        </div>
        <div class="briefing-rotation-grid">${rotationSectorMarkup}</div>
        <section class="briefing-rotation-analysis">
          <div class="briefing-rotation-view-switch" role="group" aria-label="차트 선택">
            <button type="button" data-briefing-rotation-view="rotation" aria-pressed="${state.briefingRotationChartMode !== "correlation"}">Rotation Score</button>
            <button type="button" data-briefing-rotation-view="correlation" aria-pressed="${state.briefingRotationChartMode === "correlation"}">섹터 상관관계</button>
          </div>
          <div data-briefing-rotation-content="rotation" class="${state.briefingRotationChartMode === "correlation" ? "hidden" : ""}">${rotationDistributionMarkup}</div>
          <section class="briefing-correlation${state.briefingRotationChartMode === "correlation" ? "" : " hidden"}" data-briefing-rotation-content="correlation" data-briefing-correlation></section>
        </section>
        ${rotationHistoryMarkup}
        <div class="briefing-rotation-bottom">
          <div class="briefing-rotation-quadrants">${rotationQuadrantMarkup}</div>
          <div class="briefing-rotation-candidates">${rotationCandidateMarkup}</div>
        </div>
        <section class="briefing-rs-chart" data-briefing-rs-chart>
          <div class="briefing-rs-chart-toggle-row">
            <h3>종목 차트</h3>
            <button type="button" data-briefing-rs-toggle aria-expanded="false" aria-controls="briefing-rs-chart-content" aria-label="종목 차트 펼치기" title="종목 차트 펼치기">+</button>
          </div>
          <div id="briefing-rs-chart-content" class="market-rs-detail" data-briefing-rs-chart-content hidden></div>
        </section>
      </article>

      <article class="us-panel briefing-total-map-panel">
        <div class="us-section-head">
          <div>
            <h2>전체 맵</h2>
            <p>Finviz처럼 섹터 경계를 먼저 나누고, 각 섹터 안 종목의 수익률 흐름을 한눈에 비교합니다.</p>
          </div>
          <div class="briefing-range-chip-row">${briefingRangeChips}</div>
        </div>
        <p class="briefing-mini-map-caption">Mini map basis: ${selectedBriefingRangeMeta.label} 수익률</p>
        <div class="briefing-total-sector-grid">${combinedSectorMarkup}</div>
      </article>
      <section class="briefing-news-layout">
        <article class="us-panel">
          <div class="us-section-head">
            <div>
              <h2>주요 뉴스</h2>
              <p>오늘 시장 흐름에 영향을 줄 만한 3~5개 핵심 헤드라인입니다.</p>
            </div>
          </div>
          <div class="briefing-news-grid">${newsMarkup || '<p class="market-rs-empty">뉴스를 아직 불러오지 못했습니다.</p>'}</div>
        </article>

        <article class="us-panel">
          <div class="us-section-head">
            <div>
              <h2>종목 브리핑</h2>
              <p>맵 안에서 크게 오른 종목과 많이 빠진 종목을 함께 묶어, 연결된 재료를 한글 문장으로 정리했습니다.</p>
            </div>
          </div>
          <div class="briefing-mover-grid">${moversMarkup || '<p class="market-rs-empty">급등락 종목 브리핑을 아직 불러오지 못했습니다.</p>'}</div>
        </article>
      </section>
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-briefing-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.briefingMapRange = button.dataset.briefingRange;
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-briefing-rs-ticker]").forEach((element) => {
    element.addEventListener("click", () => {
      openMarketRsTicker(element.dataset.briefingRsTicker);
    });
    element.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }
      event.preventDefault();
      openMarketRsTicker(element.dataset.briefingRsTicker);
    });
  });
  usOverviewRoot.querySelectorAll("[data-rotation-sector]").forEach((button) => {
    button.addEventListener("click", () => {
      state.briefingRotationSectorKey = button.dataset.rotationSector || "";
      const shouldScrollHistory = button.dataset.rotationScrollHistory === "true";
      render();
      if (shouldScrollHistory && state.briefingRotationChartMode !== "correlation") {
        requestAnimationFrame(() => {
          document.querySelector(".briefing-rotation-history-panel")?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        });
      }
    });
  });
  usOverviewRoot.querySelectorAll("[data-briefing-rotation-distribution-benchmark]").forEach((button) => {
    button.addEventListener("click", () => {
      state.briefingRotationDistributionBenchmark = button.dataset.briefingRotationDistributionBenchmark || "qqq";
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-briefing-rotation-distribution-x-axis]").forEach((button) => {
    button.addEventListener("click", () => {
      state.briefingRotationDistributionXAxis = button.dataset.briefingRotationDistributionXAxis || "score";
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-briefing-rotation-distribution-corr-window]").forEach((button) => {
    button.addEventListener("click", () => {
      state.briefingRotationDistributionCorrWindow = button.dataset.briefingRotationDistributionCorrWindow || "3m";
      render();
    });
  });
  const rotationHistoryCanvas = usOverviewRoot.querySelector("canvas[data-briefing-rotation-history]");
  const rotationDistributionCanvas = usOverviewRoot.querySelector("canvas[data-briefing-rotation-distribution]");
  const correlationRoot = usOverviewRoot.querySelector("[data-briefing-correlation]");
  const updateRotationView = () => {
    const mode = state.briefingRotationChartMode === "correlation" ? "correlation" : "rotation";
    usOverviewRoot.querySelectorAll("[data-briefing-rotation-content]").forEach((panel) => {
      panel.classList.toggle("hidden", panel.dataset.briefingRotationContent !== mode);
    });
    usOverviewRoot.querySelectorAll("[data-briefing-rotation-view]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.briefingRotationView === mode));
    });
    if (mode === "correlation") {
      if (!correlationRoot.children.length) renderBriefingCorrelation(correlationRoot, allRotationSectors, rotationHistory);
      correlationRoot.querySelectorAll("canvas").forEach((canvas) => Chart.getChart(canvas)?.resize());
    } else {
      if (rotationHistoryCanvas && selectedRotationSector && selectedRotationHistory.length) {
        if (!Chart.getChart(rotationHistoryCanvas)) createBriefingRotationHistoryChart(rotationHistoryCanvas, selectedRotationSector, selectedRotationHistory);
        else Chart.getChart(rotationHistoryCanvas).resize();
      }
      if (rotationDistributionCanvas && rotationDistribution.points.length) {
        if (!Chart.getChart(rotationDistributionCanvas)) createBriefingRotationDistributionChart(rotationDistributionCanvas, rotationDistribution);
        else Chart.getChart(rotationDistributionCanvas).resize();
      }
    }
  };
  usOverviewRoot.querySelectorAll("[data-briefing-rotation-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.briefingRotationChartMode = button.dataset.briefingRotationView;
      updateRotationView();
    });
  });
  updateRotationView();
  bindBriefingRsChart();
}

function formatRsNumber(value, digits = 0) {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) {
    return "-";
  }
  return Number(value).toFixed(digits);
}

function renderMarketRsProvisionalBadge(row) {
  if (!row?.rsProvisional) {
    return "";
  }
  const sessions = Number.isFinite(Number(row.historySessions)) ? ` · ${Number(row.historySessions)}거래일` : "";
  return `<span class="market-rs-provisional-badge" title="상장 이력 부족으로 새로 활성화되는 기간 비중을 21거래일 동안 점진 적용 중입니다${sessions}">잠정 RS</span>`;
}

function formatRsPercent(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(2)}%`;
}

function formatRsGapPercent(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  return `${Number(value).toFixed(2)}%`;
}

function formatAtrPercent(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  return `${Number(value).toFixed(2)}%`;
}

function formatAtrMultiple(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(2)}x`;
}

function formatSignedSigma(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(2)}σ`;
}

function formatDollarPrice(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  return getAsiaScreeningRegion() ? formatUsStockPrice(value) : `$${Number(value).toFixed(2)}`;
}

function getExtensionZoneLabel(zone) {
  if (zone === "extreme") {
    return "Extreme";
  }
  if (zone === "stretched") {
    return "Stretched";
  }
  if (zone === "watch") {
    return "Watch";
  }
  if (zone === "normal") {
    return "Normal";
  }
  return "N/A";
}

function renderExtensionTick(label, value, maxRange) {
  if (!Number.isFinite(Number(value)) || !Number.isFinite(Number(maxRange)) || Number(maxRange) <= 0) {
    return "";
  }
  const position = Math.max(0, Math.min(100, ((Number(value) + Number(maxRange)) / (Number(maxRange) * 2)) * 100));
  return `<span class="market-rs-extension-tick" style="left:${position}%"><i></i><b>${label}</b></span>`;
}

function renderMarketRsExtensionGauge(metric, isIndex = false) {
  if (!metric || !Number.isFinite(Number(metric.atrMultiple))) {
    return "";
  }
  const atrPct = Number(metric.atrPct);
  const atrLabel = Number.isFinite(atrPct)
    ? { label: "ATR%", value: formatAtrPercent(atrPct) }
    : { label: "ATR", value: formatDollarPrice(metric.atr) };
  const thresholds = metric.sigmaThresholds ?? {};
  const sigma1 = Number(thresholds["1"]);
  const sigma2 = Number(thresholds["2"]);
  const sigma3 = Number(thresholds["3"]);
  const atrMultiple = Number(metric.atrMultiple);
  const maxRange = Math.max(
    Number.isFinite(sigma3) ? sigma3 * 1.15 : 4,
    Math.abs(atrMultiple) * 1.15,
    1,
  );
  const markerPosition = Math.max(0, Math.min(100, ((atrMultiple + maxRange) / (maxRange * 2)) * 100));
  const ticks = [
    renderExtensionTick("-3σ", -sigma3, maxRange),
    renderExtensionTick("-2σ", -sigma2, maxRange),
    renderExtensionTick("-1σ", -sigma1, maxRange),
    renderExtensionTick("0", 0, maxRange),
    renderExtensionTick("+1σ", sigma1, maxRange),
    renderExtensionTick("+2σ", sigma2, maxRange),
    renderExtensionTick("+3σ", sigma3, maxRange),
  ].join("");

  return `
    <article class="market-rs-extension-card is-${metric.zone ?? "na"}">
      <div class="market-rs-extension-head">
        <div>
          <strong>${metric.label ?? "-"}</strong>
          <span>${metric.direction === "below" ? "Below anchor" : "Above anchor"}</span>
        </div>
        <b>${getExtensionZoneLabel(metric.zone)}</b>
      </div>
      <div class="market-rs-extension-scale">
        <div class="market-rs-extension-track">
          ${ticks}
          <span class="market-rs-extension-marker" style="left:${markerPosition}%"></span>
        </div>
      </div>
      <div class="market-rs-extension-stats">
        <span>ATR Multiple <strong>${formatAtrMultiple(metric.atrMultiple)}</strong></span>
        <span>Gap <strong>${formatSignedPercent(metric.deviationPct)}</strong></span>
        <span>Sigma <strong>${formatSignedSigma(metric.signedSigma)}</strong></span>
        <span>Anchor <strong>${isIndex ? `${Number(metric.anchor).toFixed(2)} pt` : formatDollarPrice(metric.anchor)}</strong></span>
        <span>${atrLabel.label} <strong>${atrLabel.value}</strong></span>
      </div>
    </article>
  `;
}

function formatMarketCapCompact(value) {
  if (value == null || !Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  if (numeric >= 1_000_000_000_000) {
    return `$${(numeric / 1_000_000_000_000).toFixed(2)}T`;
  }
  return `$${(numeric / 1_000_000_000).toFixed(1)}B`;
}

function formatLargeNumber(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  if (Math.abs(numeric) >= 1_000_000_000) {
    return `${(numeric / 1_000_000_000).toFixed(1)}B`;
  }
  if (Math.abs(numeric) >= 1_000_000) {
    return `${(numeric / 1_000_000).toFixed(1)}M`;
  }
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(numeric);
}

function financialCurrencyPrefix(currency = "USD") {
  return currency === "USD" ? "$" : `${String(currency).replace(/[^A-Z]/g, "").slice(0, 3)} `;
}

function formatRsFinancialUsd(value, currency = "USD") {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric < 0 ? "-" : "";
  const absolute = Math.abs(numeric);
  const prefix = financialCurrencyPrefix(currency);
  if (absolute >= 1_000_000_000) {
    return `${sign}${prefix}${(absolute / 1_000_000_000).toFixed(1)}B`;
  }
  if (absolute >= 1_000_000) {
    return `${sign}${prefix}${(absolute / 1_000_000).toFixed(0)}M`;
  }
  return `${sign}${prefix}${absolute.toFixed(0)}`;
}

function formatRsFinancialPercent(value) {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(1)}%`;
}

function formatRsFinancialMargin(value) {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) {
    return "-";
  }
  return `${Number(value).toFixed(1)}%`;
}

function formatRsFinancialPp(value) {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(1)}pp`;
}

function formatRsFinancialEps(value, currency = "USD") {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric < 0 ? "-" : "";
  return `${sign}${financialCurrencyPrefix(currency)}${Math.abs(numeric).toFixed(2)}`;
}

function formatRsFinancialPeriodRange(start, end) {
  const startText = formatShortIsoDate(start);
  const endText = formatShortIsoDate(end);
  if (startText && endText) {
    return `${startText} - ${endText}`;
  }
  return startText || endText || "-";
}

function renderMarketRsFinancials(row) {
  if (!row) {
    return "";
  }

  const ticker = row.ticker;
  const item = marketRsFinancialsData.financials?.[ticker];
  const currency = item?.currency ?? "USD";
  const profileUpdatedAt = item?.financialUpdatedAt;
  const updatedAt = profileUpdatedAt ? formatKstDateTime(profileUpdatedAt) : "";
  const scopeText = escapeHtml(item?.basis ?? marketRsFinancialsData.scope?.basis ?? "SEC GAAP/XBRL proxy.");

  if (!item?.quarters?.length) {
    return `
      <div class="market-rs-financial-panel">
        <div class="market-rs-financial-head">
          <strong>Quarterly Financials</strong>
          <span>${updatedAt ? `Updated ${updatedAt}` : "SEC EDGAR"}</span>
        </div>
        <p class="market-rs-empty">Official IR/SEC quarterly financials are unavailable or not applicable for this ticker.</p>
      </div>
    `;
  }

  const metricSource = (quarter, key) => escapeHtml(quarter.metricSources?.[key] ?? "Derived from official SEC filing data");
  const adjustedQuarterCount = item.quarters.filter((quarter) =>
    Object.values(quarter.metricSources ?? {}).some((source) => /non-gaap|adjusted/i.test(String(source))),
  ).length;
  const basisLabel = adjustedQuarterCount
    ? `IR Adjusted ${adjustedQuarterCount}/${item.quarters.length}Q`
    : "Reported";
  const latestRelease = item.quarters.find((quarter) => quarter.irReleaseUrl)?.irReleaseUrl ?? item.statementSourceUrl;
  const basisMarkup = latestRelease
    ? `<a href="${escapeHtml(latestRelease)}" target="_blank" rel="noreferrer">${basisLabel}</a>`
    : `<span>${basisLabel}</span>`;

  const rows = item.quarters
    .map((quarter) => `
      <tr>
        <td>${quarter.period ?? "-"}</td>
        <td>${formatRsFinancialPeriodRange(quarter.periodStart, quarter.periodEnd)}</td>
        <td title="${metricSource(quarter, "revenue")}">${formatRsFinancialUsd(quarter.revenue, currency)}</td>
        <td title="${metricSource(quarter, "revenueYoyPct")}"><span class="${getSignedValueClass(quarter.revenueYoyPct)}">${formatRsFinancialPercent(quarter.revenueYoyPct)}</span></td>
        <td title="${metricSource(quarter, "grossMarginPct")}">${formatRsFinancialMargin(quarter.grossMarginPct)}</td>
        <td title="${metricSource(quarter, "operatingMarginPct")}">${formatRsFinancialMargin(quarter.operatingMarginPct)}</td>
        <td title="${metricSource(quarter, "operatingMarginYoyPp")}"><span class="${getSignedValueClass(quarter.operatingMarginYoyPp)}">${formatRsFinancialPp(quarter.operatingMarginYoyPp)}</span></td>
        <td title="${metricSource(quarter, "epsDiluted")}">${formatRsFinancialEps(quarter.epsDiluted, currency)}</td>
        <td title="${metricSource(quarter, "ocf")}">${formatRsFinancialUsd(quarter.ocf, currency)}</td>
        <td title="${metricSource(quarter, "fcf")}">${formatRsFinancialUsd(quarter.fcf, currency)}</td>
      </tr>
    `)
    .join("");

  return `
    <div class="market-rs-financial-panel">
      <div class="market-rs-financial-head">
        <div>
          <strong>Quarterly Financials</strong>
          <p>최근 ${item.quarters.length}개 분기 · 재무통화 ${escapeHtml(currency)} · Revenue YoY / OPM YoY</p>
        </div>
        <div class="market-rs-financial-basis">${basisMarkup}<span>${updatedAt ? `Updated ${updatedAt}` : "SEC EDGAR"}</span></div>
      </div>
      <div class="market-canslim-financial-chart-wrap">
        <canvas data-canslim-chart="financials" aria-label="Quarterly revenue, margin, and revenue growth chart"></canvas>
      </div>
      <div class="market-rs-financial-table-wrap">
        <table class="market-rs-financial-table">
          <thead>
            <tr>
              <th>Quarter</th>
              <th>FY Dates</th>
              <th>Revenue</th>
              <th>Rev YoY</th>
              <th>GPM</th>
              <th>OPM</th>
              <th>OPM YoY</th>
              <th>EPS</th>
              <th>OCF</th>
              <th>FCF</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="market-rs-financial-note">${scopeText} Hover a value to see its metric-level source.</p>
    </div>
  `;
}

function createMarketCanslimFinancialChart(canvas, financialItem) {
  if (typeof Chart === "undefined" || !canvas || !financialItem?.quarters?.length) {
    return;
  }

  const quarters = [...financialItem.quarters].slice(0, 8).reverse();
  const currencyPrefix = financialCurrencyPrefix(financialItem.currency ?? "USD");
  const finiteOrNull = (value) => {
    if (value === null || value === undefined || value === "") {
      return null;
    }
    return Number.isFinite(Number(value)) ? Number(value) : null;
  };
  const revenueValues = quarters.map((quarter) => {
    const revenue = finiteOrNull(quarter.revenue);
    return revenue === null ? null : Number((revenue / 1_000_000_000).toFixed(2));
  });
  const grossMarginValues = quarters.map((quarter) => finiteOrNull(quarter.grossMarginPct));
  const operatingMarginValues = quarters.map((quarter) => finiteOrNull(quarter.operatingMarginPct));
  const revenueGrowthValues = quarters.map((quarter) => finiteOrNull(quarter.revenueYoyPct));
  const percentValues = [...grossMarginValues, ...operatingMarginValues, ...revenueGrowthValues].filter((value) => value !== null);
  const minimumPercent = percentValues.length ? Math.min(...percentValues) : 0;
  const maximumPercent = percentValues.length ? Math.max(...percentValues) : 100;
  const percentAxisMin = minimumPercent < 0 ? Math.floor((minimumPercent - 5) / 10) * 10 : 0;
  const percentAxisMax = Math.max(10, Math.ceil((maximumPercent + 5) / 10) * 10);
  const maximumRevenue = Math.max(...revenueValues.filter((value) => value !== null), 0);
  const revenueMagnitude = maximumRevenue > 0 ? 10 ** Math.floor(Math.log10(maximumRevenue)) : 10;
  const revenueStep = revenueMagnitude / 2;
  const revenueAxisMax = maximumRevenue > 0
    ? Math.ceil((maximumRevenue * 1.12) / revenueStep) * revenueStep
    : 10;
  const revenueAxisMin = percentAxisMin < 0
    ? revenueAxisMax * (percentAxisMin / percentAxisMax)
    : 0;

  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: quarters.map((quarter) => quarter.period ?? "-"),
      datasets: [
        {
          type: "bar",
          label: "Revenue",
          data: revenueValues,
          backgroundColor: "rgba(17, 24, 39, 0.78)",
          borderColor: "#111827",
          borderWidth: 1,
          borderRadius: 3,
          categoryPercentage: 0.78,
          barPercentage: 0.86,
          yAxisID: "yRevenue",
          order: 2,
        },
        {
          type: "bar",
          label: "GPM",
          data: grossMarginValues,
          backgroundColor: "rgba(22, 163, 74, 0.46)",
          borderColor: "#15803d",
          borderWidth: 1,
          borderRadius: 3,
          categoryPercentage: 0.78,
          barPercentage: 0.86,
          yAxisID: "yPercent",
          order: 2,
        },
        {
          type: "bar",
          label: "OPM",
          data: operatingMarginValues,
          backgroundColor: "rgba(217, 119, 6, 0.52)",
          borderColor: "#b45309",
          borderWidth: 1,
          borderRadius: 3,
          categoryPercentage: 0.78,
          barPercentage: 0.86,
          yAxisID: "yPercent",
          order: 2,
        },
        {
          type: "line",
          label: "Revenue YoY",
          data: revenueGrowthValues,
          borderColor: "#dc2626",
          backgroundColor: "#dc2626",
          borderWidth: 2.4,
          pointRadius: 3,
          pointHoverRadius: 5,
          pointHitRadius: 12,
          pointBackgroundColor: "#ffffff",
          pointBorderColor: "#dc2626",
          pointBorderWidth: 2,
          tension: 0.22,
          spanGaps: false,
          yAxisID: "yPercent",
          order: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
            padding: 14,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            afterTitle: (items) => {
              const quarter = quarters[items?.[0]?.dataIndex];
              return quarter ? formatRsFinancialPeriodRange(quarter.periodStart, quarter.periodEnd) : "";
            },
            label: (context) => {
              if (context.parsed.y === null) {
                return `${context.dataset.label}: -`;
              }
              if (context.dataset.yAxisID === "yRevenue") {
                return `${context.dataset.label}: ${currencyPrefix}${Number(context.parsed.y).toFixed(1)}B`;
              }
              return `${context.dataset.label}: ${Number(context.parsed.y).toFixed(1)}%`;
            },
          },
        },
      },
      scales: {
        x: {
          stacked: false,
          grid: { display: false },
          ticks: { color: "#777770", maxRotation: 0, autoSkip: false, font: { size: 10 } },
          border: { color: "#d8d8d2" },
        },
        yRevenue: {
          position: "left",
          min: revenueAxisMin,
          max: revenueAxisMax,
          title: { display: true, text: `Revenue (${currencyPrefix}B)`, color: "#111827", font: { weight: "700" } },
          ticks: {
            color: "#111827",
            callback: (value) => (Number(value) < 0 ? "" : `${currencyPrefix}${Number(value).toFixed(0)}B`),
            maxTicksLimit: 6,
          },
          grid: {
            color: (context) => (Number(context.tick.value) === 0 ? "rgba(17, 24, 39, 0.28)" : "rgba(70, 70, 66, 0.10)"),
            lineWidth: (context) => (Number(context.tick.value) === 0 ? 1.4 : 1),
          },
          border: { color: "#111827" },
        },
        yPercent: {
          position: "right",
          min: percentAxisMin,
          max: percentAxisMax,
          title: { display: true, text: "Margins / Growth (%)", color: "#b45309", font: { weight: "700" } },
          ticks: {
            color: "#8a5a0a",
            callback: (value) => `${Number(value).toFixed(0)}%`,
            maxTicksLimit: 7,
          },
          grid: { drawOnChartArea: false },
          border: { color: "#b45309" },
        },
      },
    },
  });

  charts.push(chart);
}

function normalizeCanslimTicker(ticker) {
  const normalized = String(ticker ?? "").toUpperCase();
  if (normalized === "GOOG") {
    return "GOOGL";
  }
  return normalized;
}

function getMarketCanslimProfile(ticker) {
  const normalized = normalizeCanslimTicker(ticker);
  const direct = marketCanslimData.profiles?.[normalized];
  if (direct) {
    return direct;
  }
  return Object.values(marketCanslimData.profiles ?? {}).find((profile) =>
    (profile.aliases ?? []).map((alias) => String(alias).toUpperCase()).includes(normalized),
  );
}

function getMarketCanslimEarningsProfile(ticker) {
  const normalized = normalizeCanslimTicker(ticker);
  return marketCanslimEarningsData.profiles?.[normalized] ?? marketCanslimEarningsData.profiles?.[ticker] ?? null;
}

function formatCanslimEarningsPercent(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(1)}%`;
}

function formatCanslimEarningsValue(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(2)}`;
}

function getCanslimEarningsTone(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return "";
  }
  if (numeric > 0) {
    return " is-positive";
  }
  if (numeric < 0) {
    return " is-negative";
  }
  return "";
}

function renderMarketCanslimEarningsSurprise(row) {
  const earningsProfile = getMarketCanslimEarningsProfile(row?.ticker);
  const quarters = earningsProfile?.quarters ?? [];
  const sourceText = "Yahoo Finance / yfinance EPS consensus proxy";
  const coverageText = marketCanslimEarningsData.scope?.tickerCount
    ? `${marketCanslimEarningsData.scope.coveredCount ?? 0}/${marketCanslimEarningsData.scope.tickerCount} EPS coverage names covered`
    : "EPS surprise coverage";
  if (!quarters.length) {
    return `
      <div class="market-rs-financial-panel market-canslim-surprise-panel">
        <div class="market-rs-financial-head">
          <div>
            <strong>Earnings Surprise</strong>
            <p>${sourceText}. ${coverageText}</p>
          </div>
        </div>
        <p class="market-rs-empty">EPS estimate vs actual 데이터가 아직 없습니다.</p>
      </div>
    `;
  }

  const rows = quarters
    .map((quarter) => {
      const eps = quarter.eps ?? {};
      return `
        <tr>
          <td>${quarter.period ?? "-"}</td>
          <td>${formatFullIsoDate(quarter.releaseDate)}</td>
          <td>${formatRsFinancialEps(eps.estimate)}</td>
          <td>${formatRsFinancialEps(eps.actual)}</td>
          <td><span class="${getCanslimEarningsTone(eps.surpriseValue)}">${formatCanslimEarningsValue(eps.surpriseValue)}</span></td>
          <td><span class="${getCanslimEarningsTone(eps.surprisePct)}">${formatCanslimEarningsPercent(eps.surprisePct)}</span></td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="market-rs-financial-panel market-canslim-surprise-panel">
      <div class="market-rs-financial-head">
        <div>
          <strong>Earnings Surprise</strong>
          <p>최근 4개 발표 분기 EPS 실제치 vs 컨센서스만 표시합니다. ${sourceText}. ${coverageText}</p>
        </div>
        <span>Updated ${formatShortIsoDate(marketCanslimEarningsData.updatedAt)}</span>
      </div>
      <div class="market-rs-financial-table-wrap">
        <table class="market-rs-financial-table market-canslim-surprise-table">
          <thead>
            <tr>
              <th>Quarter</th>
              <th>Release</th>
              <th>EPS Est</th>
              <th>EPS Actual</th>
              <th>EPS Beat</th>
              <th>EPS %</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="market-rs-financial-note">${marketCanslimEarningsData.scope?.basis ?? ""} Source: ${sourceText}; GAAP/Non-GAAP is not explicitly classified by this feed.</p>
    </div>
  `;
}

function getCanslimStatusLabel(status) {
  if (status === "pass") {
    return "Pass";
  }
  if (status === "watch") {
    return "Watch";
  }
  if (status === "fail") {
    return "Fail";
  }
  return "Pending";
}

function getCanslimStatusClass(status) {
  if (status === "pass") {
    return " pass";
  }
  if (status === "watch") {
    return " watch";
  }
  if (status === "fail") {
    return " fail";
  }
  return " pending";
}

function canslimFiniteNumber(value) {
  if (value === null || value === undefined || value === "") return NaN;
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : NaN;
}

function buildCanslimC(row, financialItem) {
  const latest = financialItem?.quarters?.[0];
  if (!latest) {
    return {
      key: "C",
      title: "Current Earnings",
      status: "pending",
      summary: "최근 분기 재무 데이터 없음",
      detail: "O'Neil식 C는 최근 분기 EPS YoY가 핵심입니다. 해당 데이터가 들어오면 EPS YoY와 매출 YoY를 같이 판정합니다.",
    };
  }
  const revenueYoy = canslimFiniteNumber(latest.revenueYoyPct);
  const opmYoy = canslimFiniteNumber(latest.operatingMarginYoyPp);
  const eps = canslimFiniteNumber(latest.epsDiluted);
  let status = "pending";
  if (Number.isFinite(eps) && eps > 0 && Number.isFinite(revenueYoy)) {
    if (revenueYoy >= 25 && (!Number.isFinite(opmYoy) || opmYoy >= 0)) {
      status = "pass";
    } else if (revenueYoy >= 10 || (Number.isFinite(opmYoy) && opmYoy > 0)) {
      status = "watch";
    } else {
      status = "fail";
    }
  }
  return {
    key: "C",
    title: "Current Earnings",
    status,
    summary: `${latest.period ?? "Latest"} Rev YoY ${formatRsFinancialPercent(latest.revenueYoyPct)} / EPS ${formatRsFinancialEps(latest.epsDiluted, financialItem?.currency)}`,
    detail:
      "EPS YoY는 아직 별도 산출 전이라 Revenue YoY, EPS 흑자 여부, OPM YoY를 보조로 보는 proxy입니다. 엄밀한 C 판정은 EPS YoY 추가 후 확정해야 합니다.",
  };
}

function buildAutoMarketCanslimProfile(row, financialItem) {
  const quarters = financialItem?.quarters ?? [];
  const revenueYoyValues = quarters
    .map((quarter) => canslimFiniteNumber(quarter.revenueYoyPct))
    .filter((value) => Number.isFinite(value));
  const averageRevenueYoy = revenueYoyValues.length
    ? revenueYoyValues.reduce((sum, value) => sum + value, 0) / revenueYoyValues.length
    : null;
  const positiveEpsCount = quarters.filter((quarter) => Number(quarter.epsDiluted) > 0).length;
  return {
    ticker: row?.ticker,
    generated: true,
    catalyst: "No manual catalyst tag yet. Add a company-specific product, management, industry, or regulatory catalyst before scoring N strictly.",
    annualNote: quarters.length
      ? `Proxy only: last ${quarters.length} quarters loaded, ${positiveEpsCount} quarters with positive EPS, average revenue YoY ${
          averageRevenueYoy === null ? "-" : `${averageRevenueYoy.toFixed(1)}%`
        }. Strict O'Neil A still needs 3-5Y annual EPS growth.`
      : "Quarterly financials are not loaded yet. Strict O'Neil A needs 3-5Y annual EPS growth.",
    institutionNote:
      "Institutional sponsorship is pending. Add 13F holder count, fund ownership quality, and QoQ ownership trend before scoring I strictly.",
    ratings: {
      n: "pending",
      i: "pending",
    },
  };
}

function buildCanslimA(profile, financialItem) {
  const quarters = financialItem?.quarters ?? [];
  const ttmQuarters = quarters.slice(0, 4);
  const epsValues = ttmQuarters
    .map((quarter) => canslimFiniteNumber(quarter.epsDiluted))
    .filter((value) => Number.isFinite(value));
  const revenueYoyValues = quarters
    .map((quarter) => canslimFiniteNumber(quarter.revenueYoyPct))
    .filter((value) => Number.isFinite(value));
  const averageRevenueYoy = revenueYoyValues.length
    ? revenueYoyValues.reduce((sum, value) => sum + value, 0) / revenueYoyValues.length
    : null;
  const ttmSpanDays = ttmQuarters.length === 4
    ? (Date.parse(ttmQuarters[0].periodEnd) - Date.parse(ttmQuarters[3].periodEnd)) / 86_400_000
    : NaN;
  const epsBases = new Set(ttmQuarters.map((quarter) => /non-gaap/i.test(quarter.metricSources?.epsDiluted ?? "")));
  const ttmEps = epsValues.length === 4 && ttmSpanDays >= 240 && ttmSpanDays <= 315 && epsBases.size === 1
    ? epsValues.reduce((sum, value) => sum + value, 0) : null;
  let status = "pending";
  if (epsValues.length >= 4 && ttmEps !== null && averageRevenueYoy !== null) {
    if (ttmEps > 0 && averageRevenueYoy >= 25) {
      status = "pass";
    } else if (ttmEps > 0 && averageRevenueYoy >= 10) {
      status = "watch";
    } else {
      status = "fail";
    }
  }
  if (!profile?.generated) {
    status = "pending";
  }
  return {
    key: "A",
    title: "Annual Earnings",
    status,
    summary: ttmEps === null ? "TTM EPS: 비교 가능한 최근 4분기 필요" : `TTM EPS proxy ${formatRsFinancialEps(ttmEps, financialItem?.currency)} / Avg Rev YoY ${formatRsFinancialPercent(averageRevenueYoy)}`,
    detail: profile?.annualNote ?? "최근 3~5년 연간 EPS 성장률 데이터가 아직 연결되지 않았습니다.",
  };
}

function buildCanslimN(row, profile) {
  const status = profile?.ratings?.n ?? "pending";
  const confirmations = [
    row?.priceNewHigh1y ? "1Y price high" : "",
    row?.rsNewHigh1yAll ? "1Y RS high" : "",
  ].filter(Boolean);
  return {
    key: "N",
    title: "New Catalyst",
    status,
    summary: profile?.catalyst ?? "수동 catalyst 태그 없음",
    detail: confirmations.length
      ? `Price confirmation: ${confirmations.join(" / ")}. 신고가는 catalyst의 확인 신호로만 사용합니다.`
      : "Price confirmation 없음. 신고가는 catalyst의 핵심 점수가 아니라 확인 신호로만 사용합니다.",
  };
}

function buildCanslimS(row) {
  const shares = Number(row?.sharesOutstanding);
  let status = "pending";
  if (Number.isFinite(shares)) {
    if (shares <= 1_000_000_000) {
      status = "pass";
    } else if (shares <= 5_000_000_000) {
      status = "watch";
    } else {
      status = "fail";
    }
  }
  return {
    key: "S",
    title: "Supply / Demand",
    status,
    summary: `Shares ${Number.isFinite(shares) ? formatLargeNumber(shares) : "-"} / MCap ${formatMarketCapCompact(row?.marketCap)}`,
    detail:
      "O'Neil식 S는 제한된 공급과 강한 수요를 봅니다. M7은 유동성은 좋지만 shares outstanding이 커서 strict supply 관점에서는 불리하게 표시될 수 있습니다.",
  };
}

function buildCanslimL(row) {
  const universe = state.screeningView === "Canslim" ? state.canslimUniverse : state.rsUniverse;
  const score = Number(getMarketRsUniverseScore(row ?? {}, universe) ?? row?.rsRatingAll);
  let status = "pending";
  if (Number.isFinite(score)) {
    if (score >= 80) {
      status = "pass";
    } else if (score >= 70) {
      status = "watch";
    } else {
      status = "fail";
    }
  }
  return {
    key: "L",
    title: "Leader / Laggard",
    status,
    summary: `RS ${formatRsNumber(score)} / 1M ${formatRsNumber(row?.rsPeriods?.["1m"])} / 3M ${formatRsNumber(row?.rsPeriods?.["3m"])}`,
    detail: "RS 탭과 중복을 줄이기 위해 L은 80 이상 리더 조건 충족 여부만 간단히 확인합니다.",
  };
}

function buildCanslimI(profile) {
  return {
    key: "I",
    title: "Institutional Sponsorship",
    status: profile?.ratings?.i ?? "pending",
    summary: "13F ownership trend pending",
    detail: profile?.institutionNote ?? "13F 기반 보유 기관 수와 QoQ 보유 변화가 아직 연결되지 않았습니다.",
  };
}

function buildCanslimM() {
  if (marketCanslimDirectionCache) {
    return marketCanslimDirectionCache;
  }
  const spy = marketPriceData.items?.sp500 ?? marketPriceData.items?.spy;
  const values = spy?.values ?? [];
  const latest = Number(values.at?.(-1));
  const ema50 = calculateEmaSeries(values, 50).at(-1);
  const ema200 = calculateEmaSeries(values, 200).at(-1);
  let status = "pending";
  if (Number.isFinite(latest) && Number.isFinite(ema50) && Number.isFinite(ema200)) {
    if (latest > ema50 && latest > ema200 && ema50 > ema200) {
      status = "pass";
    } else if (latest > ema200) {
      status = "watch";
    } else {
      status = "fail";
    }
  }
  marketCanslimDirectionCache = {
    key: "M",
    title: "Market Direction",
    status,
    summary: Number.isFinite(latest) ? `S&P 500 vs 50/200 EMA: ${getCanslimStatusLabel(status)}` : "Market trend pending",
    detail: "1차 구현은 S&P 500의 50/200 EMA 위치만 사용합니다. 추후 Breadth/VIX/Distribution day를 결합하는 편이 좋습니다.",
  };
  return marketCanslimDirectionCache;
}

function getCanslimScoreFromChecks(checks) {
  const score = checks.reduce((sum, item) => {
    if (item.status === "pass") {
      return sum + 1;
    }
    if (item.status === "watch") {
      return sum + 0.5;
    }
    return sum;
  }, 0);
  return {
    score,
    maxScore: checks.length,
    passCount: checks.filter((item) => item.status === "pass").length,
    watchCount: checks.filter((item) => item.status === "watch").length,
    pendingCount: checks.filter((item) => item.status === "pending").length,
  };
}

function buildMarketCanslimAnalysis(row) {
  if (!row) {
    return null;
  }
  const cacheKey = `${state.canslimUniverse || "all"}:${row.ticker}`;
  const cached = marketCanslimAnalysisCache.get(cacheKey);
  if (cached) {
    return cached;
  }
  const ticker = normalizeCanslimTicker(row.ticker);
  const financialItem = marketRsFinancialsData.financials?.[ticker] ?? marketRsFinancialsData.financials?.[row.ticker];
  const profile = getMarketCanslimProfile(row.ticker) ?? buildAutoMarketCanslimProfile(row, financialItem);
  const checks = [
    buildCanslimC(row, financialItem),
    buildCanslimA(profile, financialItem),
    buildCanslimN(row, profile),
    buildCanslimS(row),
    buildCanslimL(row),
    buildCanslimI(profile),
    buildCanslimM(),
  ];
  const analysis = {
    profile,
    financialItem,
    checks,
    score: getCanslimScoreFromChecks(checks),
  };
  marketCanslimAnalysisCache.set(cacheKey, analysis);
  return analysis;
}

function formatCanslimScore(score) {
  if (!score || !Number.isFinite(Number(score.score))) {
    return "-";
  }
  return `${Number(score.score).toFixed(1)}/${score.maxScore}`;
}

function renderMarketRsCanslim(row) {
  const analysis = buildMarketCanslimAnalysis(row);
  if (!analysis) {
    return "";
  }
  const { profile, checks, score } = analysis;
  const earningsSurpriseMarkup = renderMarketCanslimEarningsSurprise(row);
  const rows = checks.map((item) => `
    <div class="market-canslim-item${getCanslimStatusClass(item.status)}">
      <div class="market-canslim-letter">${item.key}</div>
      <div>
        <div class="market-canslim-title">
          <strong>${item.title}</strong>
          <span>${getCanslimStatusLabel(item.status)}</span>
        </div>
        <p>${item.summary}</p>
        <small>${item.detail}</small>
      </div>
    </div>
  `).join("");

  return `
    <div class="market-rs-financial-panel market-canslim-panel">
      <div class="market-rs-financial-head">
        <div>
          <strong>CANSLIM Check</strong>
          <p>${profile.generated ? "S&P500 auto proxy. C/S/L/M are calculated; A/N/I require stricter annual, catalyst, and 13F data." : "Momentum is kept mostly in RS; this panel emphasizes earnings, catalyst, supply, institutions, and market direction."}</p>
        </div>
        <span>${formatCanslimScore(score)} proxy</span>
      </div>
      <div class="market-canslim-grid">${rows}</div>
      <p class="market-rs-financial-note">${profile.generated ? "Auto proxy uses RS data and the existing S&P500/NASDAQ100 financial dataset. Do not treat Pending N/I/A as a fail." : marketCanslimData.scope?.basis ?? ""}</p>
    </div>
    ${earningsSurpriseMarkup}
  `;
}

function getMarketCanslimRows(briefingSectorData = getMarketRsBriefingSectorData()) {
  const query = normalizeMarketTickerSearch(state.query);
  const universe = state.canslimUniverse || "all";
  return (marketRsData.rows ?? [])
    .filter((row) => {
      if (universe === "sp500") {
        return Boolean(row.memberships?.sp500);
      }
      if (universe === "nasdaq100") {
        return Boolean(row.memberships?.nasdaq100);
      }
      if (universe === "dowjones") {
        return Boolean(row.memberships?.dowjones);
      }
      if (universe === "russell2000") {
        return Boolean(row.memberships?.russell2000);
      }
      return true;
    })
    .filter((row) => matchesBriefingSectorKey(row, state.canslimBriefingSector, briefingSectorData))
    .map((row) => {
      const profile = getMarketCanslimProfile(row.ticker);
      const analysis = buildMarketCanslimAnalysis(row);
      return {
        ticker: row.ticker,
        profile,
        analysis,
        canslimScore: analysis?.score?.score ?? 0,
        canslimMaxScore: analysis?.score?.maxScore ?? 0,
        row,
        name: row.name ?? row.ticker,
        marketCap: row.marketCap,
        rsRating: getMarketRsUniverseScore(row, universe),
      };
    })
    .filter((entry) => {
      if (!query) {
        return true;
      }
      return [
        ...marketTickerSearchTerms(entry.ticker, entry.name),
        entry.profile?.catalyst,
      ]
        .map((value) => String(value ?? "").toLowerCase())
        .some((value) => value.includes(query));
    })
    .sort((left, right) => {
      if (state.canslimSort === "marketCapDesc") {
        return (Number(right.marketCap) || 0) - (Number(left.marketCap) || 0);
      }
      if (state.canslimSort === "marketCapAsc") {
        return (Number(left.marketCap) || 0) - (Number(right.marketCap) || 0);
      }
      if (state.canslimSort === "rsDesc") {
        return (Number(right.rsRating) || 0) - (Number(left.rsRating) || 0);
      }
      if (state.canslimSort === "rsAsc") {
        return (Number(left.rsRating) || 0) - (Number(right.rsRating) || 0);
      }
      if (state.canslimSort === "canslimAsc") {
        const scoreDiff = (Number(left.canslimScore) || 0) - (Number(right.canslimScore) || 0);
        if (scoreDiff !== 0) {
          return scoreDiff;
        }
      } else {
        const scoreDiff = (Number(right.canslimScore) || 0) - (Number(left.canslimScore) || 0);
        if (scoreDiff !== 0) {
          return scoreDiff;
        }
      }
      const leftScore = Number(left.rsRating);
      const rightScore = Number(right.rsRating);
      if (Number.isFinite(leftScore) && Number.isFinite(rightScore) && leftScore !== rightScore) {
        return rightScore - leftScore;
      }
      return String(left.ticker).localeCompare(String(right.ticker));
    });
}

function getSelectedMarketCanslimRow(rows) {
  return rows.find((entry) => entry.ticker === state.canslimSelectedTicker) ?? rows[0] ?? null;
}

function getCanslimSortField(sortKey = state.canslimSort) {
  if (String(sortKey).startsWith("marketCap")) {
    return "marketCap";
  }
  if (String(sortKey).startsWith("rs")) {
    return "rs";
  }
  return "canslim";
}

function getCanslimSortDirection(sortKey = state.canslimSort) {
  return String(sortKey).endsWith("Asc") ? "asc" : "desc";
}

function buildCanslimSortKey(field, direction) {
  const suffix = direction === "asc" ? "Asc" : "Desc";
  return `${field}${suffix}`;
}

function renderMarketCanslimOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");

  if (!marketRsData.universes?.[state.canslimUniverse]) {
    state.canslimUniverse = "all";
  }
  const briefingSectorData = getMarketRsBriefingSectorData();
  if (
    state.canslimBriefingSector !== "all" &&
    state.canslimBriefingSector !== "briefingAll" &&
    !briefingSectorData.groups.some((sector) => sector.key === state.canslimBriefingSector)
  ) {
    state.canslimBriefingSector = "all";
  }
  const rows = getMarketCanslimRows(briefingSectorData);
  const selected = getSelectedMarketCanslimRow(rows);
  if (selected) {
    state.canslimSelectedTicker = selected.ticker;
  }
  const selectedRow = selected?.row ?? (selected ? { ticker: selected.ticker, name: selected.name } : null);
  const canslimMarkup = renderMarketRsCanslim(selectedRow);
  const financialMarkup = renderMarketRsFinancials(selectedRow);
  const profileCoveredCount = rows.filter((entry) => entry.profile).length;
  const financialCoveredCount = rows.filter((entry) => {
    const ticker = normalizeCanslimTicker(entry.ticker);
    return Boolean(marketRsFinancialsData.financials?.[ticker] ?? marketRsFinancialsData.financials?.[entry.ticker]);
  }).length;
  const universeChips = Object.entries(marketRsData.universes ?? {})
    .map(
      ([key, meta]) => `
        <button
          type="button"
          class="market-rs-chip${state.canslimUniverse === key ? " active" : ""}"
          data-canslim-universe="${key}"
        >${meta.label}</button>
      `,
    )
    .join("");
  const briefingSectorChips = [
    { key: "all", label: "All CANSLIM", count: marketRsData.rows?.length ?? 0 },
    { key: "briefingAll", label: "Daily Briefing 전체", count: briefingSectorData.allTickers.length },
    ...briefingSectorData.groups.map((sector) => ({
      key: sector.key,
      label: sector.label,
      count: sector.tickers.length,
    })),
  ]
    .map(
      (sector) => `
        <button
          type="button"
          class="market-rs-chip market-rs-sector-chip${state.canslimBriefingSector === sector.key ? " active" : ""}"
          data-canslim-briefing-sector="${sector.key}"
        >${sector.label}<small>${sector.count}</small></button>
      `,
    )
    .join("");
  const activeSortField = getCanslimSortField();
  const activeSortDirection = getCanslimSortDirection();
  const sortChips = [
    { field: "canslim", label: "CANSLIM" },
    { field: "rs", label: "RS" },
    { field: "marketCap", label: "Market Cap" },
  ]
    .map(
      (item) => {
        const active = activeSortField === item.field;
        const arrow = active ? (activeSortDirection === "asc" ? "↑" : "↓") : "↕";
        return `
        <button
          type="button"
          class="market-rs-chip${active ? " active" : ""}"
          data-canslim-sort-field="${item.field}"
        >${item.label} ${arrow}</button>
      `;
      },
    )
    .join("");
  const canslimCardLimit = ENABLE_CANSLIM_LIMITED_CARDS
    ? Math.max(CANSLIM_CARD_BATCH_SIZE, Number(state.canslimVisibleCardCount) || CANSLIM_CARD_BATCH_SIZE)
    : rows.length;
  const canslimCardRows = ENABLE_CANSLIM_LIMITED_CARDS ? rows.slice(0, canslimCardLimit) : rows;
  const hasMoreCanslimCards = ENABLE_CANSLIM_LIMITED_CARDS && canslimCardRows.length < rows.length;
  const cards = canslimCardRows
    .map((entry) => `
      <button
        type="button"
        class="market-rs-card${state.canslimSelectedTicker === entry.ticker ? " active" : ""}"
        data-canslim-ticker="${entry.ticker}"
      >
        <div class="market-rs-card-top">
          <span class="market-rs-card-ticker">${entry.ticker}</span>
          <span class="market-rs-card-score">${formatRsNumber(entry.rsRating)}</span>
        </div>
        <p class="market-rs-card-name">${entry.name}</p>
        <p class="market-rs-card-cap">${formatMarketCapCompact(entry.marketCap)}</p>
        <div class="market-rs-card-meta">
          <span>CANSLIM</span>
          <strong>${formatCanslimScore(entry.analysis?.score)}</strong>
        </div>
        <div class="market-rs-card-meta">
          <span>Source</span>
          <strong>${entry.profile ? "Profile" : "Auto"}</strong>
        </div>
      </button>
    `)
    .join("");
  const cardsMoreMarkup = hasMoreCanslimCards
    ? `
      <div class="market-rs-card-more">
        <span>${canslimCardRows.length} / ${rows.length} names</span>
        <button type="button" class="total-date-button" data-canslim-show-more>더 보기 +${Math.min(CANSLIM_CARD_BATCH_SIZE, rows.length - canslimCardRows.length)}</button>
      </div>
    `
    : ENABLE_CANSLIM_LIMITED_CARDS && rows.length
      ? `<p class="market-rs-empty market-rs-card-count">${rows.length} names all loaded.</p>`
      : "";

  usOverviewRoot.innerHTML = `
    <section class="market-rs-overview">
      <article class="us-panel">
        <div class="us-section-head market-rs-head">
          <div>
            <h2>CANSLIM</h2>
            <p>${marketCanslimData.scope?.basis ?? "CANSLIM checklist and investor-facing quarterly financial data."}</p>
          </div>
          <div class="market-rs-summary-pills">
            <span class="market-rs-pill">As of ${marketRsData.updatedAt ?? "-"}</span>
            <span class="market-rs-pill">${getMarketRsUniverseLabel(state.canslimUniverse)}</span>
            <span class="market-rs-pill">${getMarketRsBriefingSectorLabel(state.canslimBriefingSector, briefingSectorData).replace("RS", "CANSLIM")}</span>
            <span class="market-rs-pill">${rows.length} RS names</span>
            <span class="market-rs-pill">${financialCoveredCount} financials</span>
            <span class="market-rs-pill">${profileCoveredCount} manual profiles</span>
            <span class="market-rs-pill">Financials separated from RS</span>
          </div>
        </div>
        <div class="market-rs-controls">
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Universe</span>
            <div class="market-rs-chip-row">${universeChips}</div>
          </div>
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Daily Briefing Sector</span>
            <div class="market-rs-chip-row market-rs-briefing-sector-row">${briefingSectorChips}</div>
          </div>
        </div>
      </article>

      <section class="market-rs-layout">
        <article class="us-panel market-rs-leaders">
          <div class="us-section-head">
            <div>
              <h2>CANSLIM Coverage</h2>
              <p>RS 유니버스를 그대로 사용합니다. 수동 프로필이 없는 종목도 재무/RS 기반 자동 proxy 체크를 표시합니다.</p>
            </div>
            <div class="market-rs-chip-row">${sortChips}</div>
          </div>
          <div class="market-rs-card-grid">${cards || '<p class="market-rs-empty">검색 결과가 없습니다.</p>'}</div>
          ${cardsMoreMarkup}
        </article>

        <article class="us-panel market-rs-detail">
          <div class="us-section-head">
            <div>
              <h2>${selected?.ticker ?? "-"}</h2>
              <p>${selected?.name ?? "Select a ticker from the CANSLIM coverage list."}</p>
            </div>
            <span class="market-rs-detail-score">${formatRsNumber(selected?.rsRating)}</span>
          </div>
          <div class="market-rs-metrics">
            <div class="market-rs-metric">
              <span>RS Rating</span>
              <strong>${formatRsNumber(selected?.rsRating)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>Market Cap</span>
              <strong>${formatMarketCapCompact(selected?.marketCap)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>CANSLIM Score</span>
              <strong>${formatCanslimScore(selected?.analysis?.score)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>RS Link</span>
              <strong>${selected?.row ? "Available" : "Pending"}</strong>
            </div>
          </div>
          ${canslimMarkup || '<p class="market-rs-empty">CANSLIM profile is not available for this ticker yet. RS universe membership and quarterly financials still remain available here.</p>'}
          ${financialMarkup}
        </article>
      </section>
    </section>
  `;

  createMarketCanslimFinancialChart(
    usOverviewRoot.querySelector('[data-canslim-chart="financials"]'),
    selected?.analysis?.financialItem,
  );

  usOverviewRoot.querySelectorAll("[data-canslim-ticker]").forEach((button) => {
    button.addEventListener("click", () => {
      state.canslimSelectedTicker = button.dataset.canslimTicker;
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-canslim-universe]").forEach((button) => {
    button.addEventListener("click", () => {
      state.canslimUniverse = button.dataset.canslimUniverse || "all";
      state.canslimSelectedTicker = "";
      resetCanslimCardLimit();
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-canslim-briefing-sector]").forEach((button) => {
    button.addEventListener("click", () => {
      state.canslimBriefingSector = button.dataset.canslimBriefingSector || "all";
      state.canslimSelectedTicker = "";
      resetCanslimCardLimit();
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-canslim-sort-field]").forEach((button) => {
    button.addEventListener("click", () => {
      const field = button.dataset.canslimSortField || "canslim";
      const currentField = getCanslimSortField();
      const currentDirection = getCanslimSortDirection();
      const nextDirection = currentField === field && currentDirection === "desc" ? "asc" : "desc";
      state.canslimSort = buildCanslimSortKey(field, nextDirection);
      state.canslimSelectedTicker = "";
      resetCanslimCardLimit();
      render();
    });
  });
  const canslimShowMoreButton = usOverviewRoot.querySelector("[data-canslim-show-more]");
  if (canslimShowMoreButton) {
    canslimShowMoreButton.addEventListener("click", () => {
      state.canslimVisibleCardCount = Math.min(
        rows.length,
        Math.max(CANSLIM_CARD_BATCH_SIZE, Number(state.canslimVisibleCardCount) || CANSLIM_CARD_BATCH_SIZE) + CANSLIM_CARD_BATCH_SIZE,
      );
      render();
    });
  }
}

function formatUsStockPrice(value, maximumFractionDigits = 2) {
  if (value == null || !Number.isFinite(Number(value))) {
    return "-";
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: getAsiaScreeningRegion() === "hk" ? "HKD" : getAsiaScreeningRegion() === "cn" ? "CNY" : "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(Number(value));
}

function getMarketRsUniverseLabel(key) {
  return marketRsData?.universes?.[key]?.label ?? "All";
}

function getMarketRsUniverseScore(row, universeKey) {
  if (universeKey === "sp500") {
    return row.rsRatingSp500;
  }
  if (universeKey === "nasdaq100") {
    return row.rsRatingNasdaq100;
  }
  if (universeKey === "dowjones") {
    return row.rsRatingDowjones;
  }
  if (universeKey === "russell2000") {
    return row.rsRatingRussell2000;
  }
  return row.rsRatingAll;
}

function getMarketRsNewHighSuffix(universeKey) {
  if (universeKey === "sp500") {
    return "Sp500";
  }
  if (universeKey === "nasdaq100") {
    return "Nasdaq100";
  }
  if (universeKey === "dowjones") {
    return "Dowjones";
  }
  if (universeKey === "russell2000") {
    return "Russell2000";
  }
  return "All";
}

function getMarketRsFilterNewHighWindow(filterKey = state.rsFilter) {
  if (filterKey === "newHigh3m") {
    return "3m";
  }
  if (filterKey === "newHigh1y" || filterKey === "newHigh") {
    return "1y";
  }
  if (filterKey === "priceNewHigh3m") {
    return "3m";
  }
  if (filterKey === "priceNewHigh1y") {
    return "1y";
  }
  return null;
}

function getMarketRsFilterNewHighKind(filterKey = state.rsFilter) {
  if (filterKey === "newHigh3m" || filterKey === "newHigh1y" || filterKey === "newHigh") {
    return "rs";
  }
  if (filterKey === "priceNewHigh3m" || filterKey === "priceNewHigh1y") {
    return "price";
  }
  return null;
}

function getMarketRsUniverseNewHigh(row, universeKey, windowKey = "1y") {
  const suffix = getMarketRsNewHighSuffix(universeKey);
  if (windowKey === "3m") {
    return Boolean(row[`rsNewHigh3m${suffix}`]);
  }
  const value = row[`rsNewHigh1y${suffix}`] ?? row[`rsNewHigh${suffix}`];
  return Boolean(value ?? (suffix === "All" ? row.rsNewHigh : false));
}

function getMarketRsPriceNewHigh(row, windowKey = "1y") {
  if (windowKey === "3m") {
    return Boolean(row.priceNewHigh3m);
  }
  return Boolean(row.priceNewHigh1y ?? row.priceNewHigh);
}

function getMarketRsNewHighLabel(windowKey = getMarketRsFilterNewHighWindow() ?? "1y", kind = getMarketRsFilterNewHighKind() ?? "rs") {
  const prefix = kind === "price" ? "Price NH" : "RS NH";
  return windowKey === "3m" ? `${prefix} 3M` : `${prefix} 1Y`;
}

function matchesMarketRsNewHighFilter(row, universeKey, filterKey = state.rsFilter) {
  const kind = getMarketRsFilterNewHighKind(filterKey);
  const windowKey = getMarketRsFilterNewHighWindow(filterKey);
  if (!kind || !windowKey) {
    return true;
  }
  if (kind === "price") {
    return getMarketRsPriceNewHigh(row, windowKey);
  }
  return getMarketRsUniverseNewHigh(row, universeKey, windowKey);
}

function getMarketRsBriefingSectorData() {
  const region = getAsiaScreeningRegion();
  if (region && asiaScreeningData[region]) {
    const data = asiaScreeningData[region];
    const groups = [
      ...data.meta.sources.map((source) => ({ key: source.label, label: source.label, tickers: data.rs.rows.filter((row) => row.groups?.includes(source.label === "Hang Seng Composite" ? "HSCI" : source.label)).map((row) => row.ticker) })),
      { key: "etf", label: "ETF", tickers: data.rs.rows.filter((row) => row.assetType === "ETF").map((row) => row.ticker) },
      ...[".HK", ".SS", ".SZ"].map((suffix) => ({ key: suffix, label: { ".HK": "Hong Kong", ".SS": "Shanghai", ".SZ": "Shenzhen" }[suffix], tickers: data.rs.rows.filter((row) => row.ticker.endsWith(suffix)).map((row) => row.ticker) })),
    ].filter((group) => group.tickers.length);
    const tickerToSectors = new Map(data.rs.rows.map((row) => [row.ticker, [{ key: row.assetType, label: row.provisional ? `${row.assetType} · 이력 ${row.historySessions}일` : row.assetType }]]));
    return { groups, tickerToSectors, allTickers: data.meta.watchlist };
  }
  const groups = (window.marketBriefingData?.sectorPanels ?? [])
    .map((sector) => {
      const tickers = [
        ...new Set(
          (sector.items ?? [])
            .map((item) => getBriefingRsTicker(item))
            .filter(Boolean),
        ),
      ];
      return {
        key: sector.key,
        label: sector.label ?? sector.key,
        tickers,
      };
    })
    .filter((sector) => sector.key && sector.tickers.length);
  const tickerToSectors = new Map();
  groups.forEach((sector) => {
    sector.tickers.forEach((ticker) => {
      const current = tickerToSectors.get(ticker) ?? [];
      current.push({ key: sector.key, label: sector.label });
      tickerToSectors.set(ticker, current);
    });
  });
  const allTickers = [...new Set(groups.flatMap((sector) => sector.tickers))];
  return { groups, tickerToSectors, allTickers };
}

function getMarketRsBriefingSectorLabel(sectorKey, sectorData = getMarketRsBriefingSectorData()) {
  if (sectorKey === "all") {
    return "All RS";
  }
  if (sectorKey === "briefingAll") {
    return "Daily Briefing 전체";
  }
  return sectorData.groups.find((sector) => sector.key === sectorKey)?.label ?? "Daily Briefing";
}

function getMarketRsBriefingSectorLabels(row, sectorData) {
  const labels = sectorData?.tickerToSectors?.get(row?.ticker) ?? [];
  return labels.map((item) => item.label);
}

function formatMarketRsBriefingSectorLabels(row, sectorData, limit = 2) {
  const labels = getMarketRsBriefingSectorLabels(row, sectorData);
  if (!labels.length) {
    return "-";
  }
  const visible = labels.slice(0, limit).join(", ");
  return labels.length > limit ? `${visible} +${labels.length - limit}` : visible;
}

function matchesBriefingSectorKey(row, sectorKey, sectorData) {
  if (sectorKey === "all") {
    return true;
  }
  if (sectorKey === "briefingAll") {
    return sectorData.allTickers.includes(row.ticker);
  }
  const sector = sectorData.groups.find((item) => item.key === sectorKey);
  if (!sector) {
    return true;
  }
  return sector.tickers.includes(row.ticker);
}

function matchesMarketRsBriefingSector(row, sectorData) {
  return matchesBriefingSectorKey(row, state.rsBriefingSector, sectorData);
}

function hasFiniteSeriesValue(values) {
  return Array.isArray(values) && values.some((value) => Number.isFinite(value));
}

function getLastFiniteSeriesIndex(values) {
  if (!Array.isArray(values)) {
    return -1;
  }
  for (let index = values.length - 1; index >= 0; index -= 1) {
    if (Number.isFinite(values[index])) {
      return index;
    }
  }
  return -1;
}

function getMarketRsHistoryRatingSeries(history, universeKey) {
  if (!history) {
    return { values: [], universeKey: "all", fallback: false };
  }
  const fallbackValues = history.rsRatingAll ?? history.rsRating ?? [];
  const seriesByUniverse = {
    sp500: history.rsRatingSp500,
    nasdaq100: history.rsRatingNasdaq100,
    dowjones: history.rsRatingDowjones,
    russell2000: history.rsRatingRussell2000,
    all: fallbackValues,
  };
  const selectedValues = seriesByUniverse[universeKey] ?? fallbackValues;
  if (hasFiniteSeriesValue(selectedValues)) {
    return { values: selectedValues, universeKey, fallback: false };
  }
  return {
    values: fallbackValues,
    universeKey: "all",
    fallback: universeKey !== "all" && hasFiniteSeriesValue(fallbackValues),
  };
}

function getMarketRsHistoryRatings(history, universeKey) {
  return getMarketRsHistoryRatingSeries(history, universeKey).values;
}

const MARKET_RS_SCORE_RANGES = [
  { key: "all", label: "All", min: 1, max: 100 },
  { key: "90", label: "90-99", min: 90, max: 100 },
  { key: "80", label: "80-89", min: 80, max: 90 },
  { key: "70", label: "70-79", min: 70, max: 80 },
  { key: "50", label: "50-69", min: 50, max: 70 },
  { key: "under50", label: "<50", min: 1, max: 50 },
];

const TREND_SCORE_RANGES = [
  { key: "all", label: "All", min: 0, max: 10.01 },
  { key: "10", label: "10", min: 10, max: 10.01 },
  { key: "8", label: "8-9", min: 8, max: 10 },
  { key: "6", label: "6-7", min: 6, max: 8 },
  { key: "4", label: "4-5", min: 4, max: 6 },
  { key: "under4", label: "<4", min: 0, max: 4 },
];

const CLIMAX_SCORE_RANGES = [
  { key: "all", label: "All", min: 0, max: Number.POSITIVE_INFINITY },
  { key: "8plus", label: "8+", min: 8, max: Number.POSITIVE_INFINITY },
  { key: "5", label: "5-7", min: 5, max: 8 },
  { key: "4", label: "4", min: 4, max: 5 },
  { key: "1", label: "1-3", min: 1, max: 4 },
  { key: "0", label: "0", min: 0, max: 1 },
];

function getMarketRsCapRangeMeta(key) {
  return MARKET_RS_CAP_RANGES.find((range) => range.key === key) ?? MARKET_RS_CAP_RANGES[0];
}

function getScoreRangeMeta(ranges, key) {
  return ranges.find((range) => range.key === key) ?? ranges[0];
}

function parseMarketCapInput(value) {
  const text = String(value ?? "").trim().replace(/[$,\s]/g, "").toLowerCase();
  if (!text) {
    return null;
  }
  const match = text.match(/^(\d+(?:\.\d+)?)([mbt])?$/);
  if (!match) {
    return null;
  }
  const numeric = Number(match[1]);
  if (!Number.isFinite(numeric) || numeric < 0) {
    return null;
  }
  const multiplier = match[2] === "t" ? 1_000_000_000_000 : match[2] === "b" ? 1_000_000_000 : match[2] === "m" ? 1_000_000 : 1;
  return numeric * multiplier;
}

function matchesMarketCapRange(row, rangeKey, customMinValue = "", customMaxValue = "") {
  const marketCap = Number(row.marketCap);
  if (!Number.isFinite(marketCap)) {
    return false;
  }
  const customMin = parseMarketCapInput(customMinValue);
  const customMax = parseMarketCapInput(customMaxValue);
  if (customMin !== null && marketCap < customMin) {
    return false;
  }
  if (customMax !== null && marketCap > customMax) {
    return false;
  }
  if (customMin !== null || customMax !== null) {
    return true;
  }
  const range = getMarketRsCapRangeMeta(rangeKey);
  return marketCap >= range.min && marketCap < range.max;
}

function parseScoreInput(value) {
  const text = String(value ?? "").trim();
  if (!text) {
    return null;
  }
  const numeric = Number(text);
  return Number.isFinite(numeric) ? numeric : null;
}

function matchesScoreRange(score, ranges, rangeKey, customMinValue = "", customMaxValue = "") {
  const numeric = Number(score);
  if (!Number.isFinite(numeric)) {
    return false;
  }
  const customMin = parseScoreInput(customMinValue);
  const customMax = parseScoreInput(customMaxValue);
  if (customMin !== null && numeric < customMin) {
    return false;
  }
  if (customMax !== null && numeric > customMax) {
    return false;
  }
  if (customMin !== null || customMax !== null) {
    return true;
  }
  const range = getScoreRangeMeta(ranges, rangeKey);
  return numeric >= range.min && numeric < range.max;
}

function matchesMarketRsCapRange(row) {
  return matchesMarketCapRange(row, state.rsMarketCapRange, state.rsCustomMarketCapMin, state.rsCustomMarketCapMax);
}

function matchesMarketRsScoreRange(row) {
  return matchesScoreRange(
    getMarketRsUniverseScore(row, state.rsUniverse),
    MARKET_RS_SCORE_RANGES,
    state.rsScoreRange,
    state.rsCustomScoreMin,
    state.rsCustomScoreMax,
  );
}

function matchesTrendScoreCapRange(row) {
  return matchesMarketCapRange(
    row,
    state.trendScoreMarketCapRange,
    state.trendScoreCustomMarketCapMin,
    state.trendScoreCustomMarketCapMax,
  );
}

function matchesTrendScoreScoreRange(row) {
  return matchesScoreRange(
    row.score,
    TREND_SCORE_RANGES,
    state.trendScoreScoreRange,
    state.trendScoreCustomScoreMin,
    state.trendScoreCustomScoreMax,
  );
}

function matchesTrendScoreClimaxRange(row) {
  return matchesScoreRange(
    row.climaxScore,
    CLIMAX_SCORE_RANGES,
    state.trendScoreClimaxRange,
    state.trendScoreCustomClimaxMin,
    state.trendScoreCustomClimaxMax,
  );
}

const RS_SMALL_CAP_LIMITS = [1, 10, 20, 50];

function getMarketRsScopeRows() {
  const rows = marketRsData.rows ?? [];
  if (screeningContext !== "us-small") return rows;
  const ceiling = state.rsSmallCapLimit * 1e9;
  const floor = state.rsExcludeUnder1B && state.rsSmallCapLimit > 1 ? 1e9 : 0;
  return rows.filter(({marketCap}) => Number.isFinite(marketCap) && marketCap > 0 && marketCap >= floor && marketCap < ceiling);
}

function getMarketRsBaseRows(briefingSectorData = getMarketRsBriefingSectorData()) {
  return getMarketRsScopeRows()
    .filter((row) => {
      if (!matchesMarketRsCapRange(row)) {
        return false;
      }
      if (!matchesMarketRsScoreRange(row)) {
        return false;
      }
      if (state.rsUniverse === "sp500" && !row.memberships?.sp500) {
        return false;
      }
      if (state.rsUniverse === "nasdaq100" && !row.memberships?.nasdaq100) {
        return false;
      }
      if (state.rsUniverse === "dowjones" && !row.memberships?.dowjones) {
        return false;
      }
      if (state.rsUniverse === "russell2000" && !row.memberships?.russell2000) {
        return false;
      }
      if (!matchesMarketRsBriefingSector(row, briefingSectorData)) {
        return false;
      }
      return true;
    });
}

function getVisibleMarketRsRows(briefingSectorData = getMarketRsBriefingSectorData()) {
  const query = normalizeMarketTickerSearch(state.query);
  return getMarketRsBaseRows(briefingSectorData)
    .filter((row) => {
      if (!query) {
        return matchesMarketRsNewHighFilter(row, state.rsUniverse);
      }
      const matchesQuery = marketTickerSearchTerms(row.ticker, row.name).some((term) => term.includes(query));
      if (!matchesQuery) {
        return false;
      }
      return matchesMarketRsNewHighFilter(row, state.rsUniverse);
    })
    .sort((left, right) => {
      if (query) {
        const leftTicker = normalizeMarketTickerSearch(left.ticker);
        const rightTicker = normalizeMarketTickerSearch(right.ticker);
        const scoreMatch = (ticker) => {
          if (ticker === query) {
            return 3;
          }
          if (ticker.startsWith(query)) {
            return 2;
          }
          if (ticker.includes(query)) {
            return 1;
          }
          return 0;
        };
        const leftMatchScore = scoreMatch(leftTicker);
        const rightMatchScore = scoreMatch(rightTicker);
        if (rightMatchScore !== leftMatchScore) {
          return rightMatchScore - leftMatchScore;
        }
      }
      const leftScore = getMarketRsUniverseScore(left, state.rsUniverse) ?? -Infinity;
      const rightScore = getMarketRsUniverseScore(right, state.rsUniverse) ?? -Infinity;
      if (rightScore !== leftScore) {
        return rightScore - leftScore;
      }
      return String(left.ticker).localeCompare(String(right.ticker));
    });
}

function getSelectedMarketRsRow(rows) {
  return rows.find((row) => row.ticker === state.rsSelectedTicker) ?? rows[0] ?? null;
}

function getMarketRsTableSortValue(row, sortKey) {
  switch (sortKey) {
    case "ticker":
      return row.ticker ?? "";
    case "name":
      return row.name ?? "";
    case "marketCap":
      return row.marketCap ?? Number.NEGATIVE_INFINITY;
    case "rs":
      return getMarketRsUniverseScore(row, state.rsUniverse) ?? Number.NEGATIVE_INFINITY;
    case "rs1w":
      return row.rsPeriods?.["1w"] ?? Number.NEGATIVE_INFINITY;
    case "rs2w":
      return row.rsPeriods?.["2w"] ?? Number.NEGATIVE_INFINITY;
    case "rs1m":
      return row.rsPeriods?.["1m"] ?? Number.NEGATIVE_INFINITY;
    case "rs3m":
      return row.rsPeriods?.["3m"] ?? Number.NEGATIVE_INFINITY;
    case "rs6m":
      return row.rsPeriods?.["6m"] ?? Number.NEGATIVE_INFINITY;
    case "atr21Pct":
      return row.atr21Pct ?? Number.NEGATIVE_INFINITY;
    case "gap52w":
      return row.distanceTo52wHighPct ?? Number.POSITIVE_INFINITY;
    case "rsNewHigh":
      return getMarketRsUniverseNewHigh(row, state.rsUniverse, getMarketRsFilterNewHighWindow() ?? "1y") ? 1 : 0;
    case "priceNewHigh":
      return getMarketRsPriceNewHigh(row, getMarketRsFilterNewHighKind() === "price" ? getMarketRsFilterNewHighWindow() : "1y") ? 1 : 0;
    default:
      return getMarketRsUniverseScore(row, state.rsUniverse) ?? Number.NEGATIVE_INFINITY;
  }
}

function sortMarketRsTableRows(rows) {
  const direction = state.rsTableSortDirection === "asc" ? 1 : -1;
  const sortKey = state.rsTableSortKey ?? "rs";
  return [...rows].sort((left, right) => {
    const leftValue = getMarketRsTableSortValue(left, sortKey);
    const rightValue = getMarketRsTableSortValue(right, sortKey);

    if (typeof leftValue === "string" || typeof rightValue === "string") {
      const comparison = String(leftValue).localeCompare(String(rightValue));
      if (comparison !== 0) {
        return comparison * direction;
      }
    } else if (rightValue !== leftValue) {
      return (leftValue < rightValue ? -1 : 1) * direction;
    }

    const leftScore = getMarketRsUniverseScore(left, state.rsUniverse) ?? Number.NEGATIVE_INFINITY;
    const rightScore = getMarketRsUniverseScore(right, state.rsUniverse) ?? Number.NEGATIVE_INFINITY;
    if (rightScore !== leftScore) {
      return rightScore - leftScore;
    }

    return (left.ticker ?? "").localeCompare(right.ticker ?? "");
  });
}

function sortMarketRsLeaderRows(rows) {
  const sortKey = state.rsLeaderSort ?? "rs";
  return [...rows].sort((left, right) => {
    if (sortKey === "marketCapDesc" || sortKey === "marketCapAsc") {
      const leftCap = Number(left.marketCap);
      const rightCap = Number(right.marketCap);
      if (Number.isFinite(leftCap) && Number.isFinite(rightCap) && leftCap !== rightCap) {
        return sortKey === "marketCapAsc" ? leftCap - rightCap : rightCap - leftCap;
      }
    }

    const leftScore = getMarketRsUniverseScore(left, state.rsUniverse) ?? Number.NEGATIVE_INFINITY;
    const rightScore = getMarketRsUniverseScore(right, state.rsUniverse) ?? Number.NEGATIVE_INFINITY;
    if (rightScore !== leftScore) {
      return rightScore - leftScore;
    }
    return String(left.ticker ?? "").localeCompare(String(right.ticker ?? ""));
  });
}

function renderMarketRsSortHeader(label, sortKey) {
  const active = state.rsTableSortKey === sortKey;
  const arrow = !active ? "" : state.rsTableSortDirection === "asc" ? " ↑" : " ↓";
  return `<button type="button" class="market-rs-sort${active ? " active" : ""}" data-rs-sort="${sortKey}">${label}${arrow}</button>`;
}

function calculateEmaSeries(values, period) {
  const multiplier = 2 / (period + 1);
  let ema = null;
  return values.map((value) => {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) {
      return null;
    }
    ema = ema === null ? numeric : numeric * multiplier + ema * (1 - multiplier);
    return Number(ema.toFixed(4));
  });
}

const MARKET_RS_CHART_SERIES = [
  { key: "rs", label: "RS Rating(L)", color: "#d93025" },
  { key: "sma10", label: "10SMA", period: 10, color: "#2563eb" },
  { key: "sma20", label: "20SMA", period: 20, color: "#d97706" },
  { key: "sma50", label: "50SMA", period: 50, color: "#16a34a" },
  { key: "sma100", label: "100SMA", period: 100, color: "#0f766e" },
  { key: "sma200", label: "200SMA", period: 200, color: "#7c3aed" },
];

const MARKET_RS_PRICE_CHART_TYPES = [
  { key: "candle", label: "Candle" },
  { key: "line", label: "Line" },
];

const MARKET_RS_CANDLESTICK_PLUGIN = {
  id: "marketRsCandlestick",
  beforeDatasetsDraw(chart) {
    chart.data.datasets.forEach((dataset, datasetIndex) => {
      if (!dataset.isCandlestick || !chart.isDatasetVisible(datasetIndex)) {
        return;
      }
      const meta = chart.getDatasetMeta(datasetIndex);
      const yScale = meta.yScale;
      if (!yScale || !meta.data?.length) {
        return;
      }
      const visiblePoints = meta.data.filter((point) => Number.isFinite(point?.x));
      const spacing = visiblePoints.length > 1
        ? Math.abs(visiblePoints[1].x - visiblePoints[0].x)
        : chart.chartArea.width;
      const pixelRatio = Number(chart.currentDevicePixelRatio) || 1;
      const snapToPixel = (value) => Math.round(value * pixelRatio) / pixelRatio;
      const bodyWidth = snapToPixel(Math.max(2, Math.min(14, spacing * 0.88)));
      const wickWidth = spacing >= 4 ? 1.5 : 1.15;

      chart.ctx.save();
      chart.ctx.beginPath();
      chart.ctx.rect(
        chart.chartArea.left,
        chart.chartArea.top,
        chart.chartArea.width,
        chart.chartArea.height,
      );
      chart.ctx.clip();
      meta.data.forEach((point, index) => {
        const candle = dataset.ohlc?.[index];
        const open = candle?.o;
        const high = candle?.h;
        const low = candle?.l;
        const close = candle?.c;
        if (![point?.x, open, high, low, close].every(Number.isFinite)) {
          return;
        }

        const isUp = close > open;
        const isDown = close < open;
        const color = isUp ? (dataset.candleColors?.up ?? "#089981") : isDown ? (dataset.candleColors?.down ?? "#f23645") : (dataset.candleColors?.unchanged ?? "#6b7280");
        const yOpen = yScale.getPixelForValue(open);
        const yHigh = yScale.getPixelForValue(high);
        const yLow = yScale.getPixelForValue(low);
        const yClose = yScale.getPixelForValue(close);
        const centerX = snapToPixel(point.x);
        const bodyTop = snapToPixel(Math.min(yOpen, yClose));
        const bodyHeight = snapToPixel(Math.max(2.2, Math.abs(yClose - yOpen)));

        chart.ctx.strokeStyle = color;
        chart.ctx.fillStyle = color;
        chart.ctx.lineWidth = wickWidth;
        chart.ctx.beginPath();
        chart.ctx.moveTo(centerX, snapToPixel(yHigh));
        chart.ctx.lineTo(centerX, snapToPixel(yLow));
        chart.ctx.stroke();
        chart.ctx.fillRect(snapToPixel(centerX - bodyWidth / 2), bodyTop, bodyWidth, bodyHeight);
      });
      chart.ctx.restore();
    });
  },
};

function isMarketRsChartSeriesVisible(key) {
  return state.rsChartSeries?.[key] !== false;
}

function isMarketRsVolumeVisible() {
  return state.rsVolumeVisible !== false;
}

function renderMarketRsChartControls(selected, navigationMarkup = "") {
  const historyRangeByKey = new Map((marketRsData.historyRanges ?? []).map((range) => [range.key, range]));
  const ranges = ["1m", "3m", "6m", "1y", "3y", "ytd"].map((key) => historyRangeByKey.get(key) ?? { key, label: key.toUpperCase() });
  return `<div class="market-rs-chart-controls">
    <div class="market-rs-chart-control-row market-rs-chart-range-row">
      <span>Chart Range</span>
      <div class="market-rs-chip-row">${ranges.map((range) => `<button type="button" class="market-rs-chip${state.rsHistoryRange === range.key ? " active" : ""}" data-rs-range="${range.key}" aria-pressed="${state.rsHistoryRange === range.key}">${range.label}</button>`).join("")}</div>
      ${navigationMarkup}
    </div>
    <div class="market-rs-chart-control-row">
      <span>Price</span>
      <div class="market-rs-price-style-toggle" role="group" aria-label="Price chart style">${MARKET_RS_PRICE_CHART_TYPES.map((type) => `<button type="button" class="market-rs-price-style-button${state.rsPriceChartType === type.key ? " active" : ""}" data-rs-price-chart-type="${type.key}" aria-pressed="${state.rsPriceChartType === type.key}">${type.label}</button>`).join("")}</div>
    </div>
    <div class="market-rs-chart-control-row">
      <span>Volume</span>
      <label class="market-rs-volume-toggle"><input type="checkbox" data-rs-volume-toggle ${selected?.isIndex ? "disabled" : isMarketRsVolumeVisible() ? "checked" : ""} /><span>${selected?.isIndex ? "지수 거래량 없음" : "Show volume"}</span></label>
    </div>
    <div class="market-rs-chart-control-row">
      <span>Chart Lines</span>
      <div class="market-rs-chip-row">${MARKET_RS_CHART_SERIES.map((series) => `<button type="button" class="market-rs-chip market-rs-chart-series-chip${isMarketRsChartSeriesVisible(series.key) ? " active" : ""}" data-rs-chart-series="${series.key}" aria-pressed="${isMarketRsChartSeriesVisible(series.key)}" style="--series-color:${series.color}"><i></i>${series.label}</button>`).join("")}</div>
    </div>
    <div class="market-rs-chart-zoom-controls" role="group" aria-label="RS chart zoom controls">
      <button type="button" data-rs-chart-zoom="in" aria-label="Zoom in" title="Zoom in">+</button>
      <button type="button" data-rs-chart-zoom="out" aria-label="Zoom out" title="Zoom out">-</button>
      <button type="button" class="market-rs-chart-zoom-reset" data-rs-chart-zoom="reset">Reset</button>
    </div>
  </div>`;
}

function renderMarketRsChartPanels(selected) {
  return `<div class="chart-wrap market-rs-chart-wrap">
    <div class="market-rs-sma-readout" data-rs-sma-readout aria-label="Selected SMA values"></div>
    <canvas data-rs-chart="detail" aria-label="${escapeHtml(selected?.ticker ?? "")} 가격 및 RS 차트"></canvas>
  </div>
  ${isMarketRsVolumeVisible() && !selected?.isIndex ? `<div class="chart-wrap market-rs-volume-chart-wrap">
    <div class="market-rs-volume-head"><strong>Volume</strong><span>Daily shares</span></div>
    <canvas data-rs-chart="volume"></canvas>
  </div>` : ""}
  <div class="market-rs-risk-chart-grid">
    <div><div class="chart-wrap market-rs-mdd-chart-wrap"><canvas data-rs-chart="mdd"></canvas></div></div>
    <div><div class="chart-wrap market-rs-mdd-chart-wrap"><canvas data-rs-chart="atr"></canvas></div></div>
  </div>`;
}

function refreshMarketRsChartOnly() {
  const detailCanvas = usOverviewRoot.querySelector('[data-rs-chart="detail"]');
  const volumeCanvas = usOverviewRoot.querySelector('[data-rs-chart="volume"]');
  const mddCanvas = usOverviewRoot.querySelector('[data-rs-chart="mdd"]');
  const atrCanvas = usOverviewRoot.querySelector('[data-rs-chart="atr"]');
  const selected = marketRsRowByTicker.get(state.rsSelectedTicker) ?? marketRsData.rows?.[0] ?? null;
  if (!detailCanvas || !selected) {
    return;
  }
  destroyCharts();
  createMarketRsChart(detailCanvas, selected);
  createMarketRsVolumeChart(volumeCanvas, selected);
  createMarketRsMddChart(mddCanvas, selected);
  createMarketRsAtrChart(atrCanvas, selected);
}

function syncMarketRsChartSeriesButtons() {
  usOverviewRoot.querySelectorAll("[data-rs-chart-series]").forEach((button) => {
    const seriesKey = button.dataset.rsChartSeries;
    button.classList.toggle("active", isMarketRsChartSeriesVisible(seriesKey));
    button.setAttribute("aria-pressed", isMarketRsChartSeriesVisible(seriesKey) ? "true" : "false");
  });
}

function syncMarketRsPriceChartTypeButtons() {
  usOverviewRoot.querySelectorAll("[data-rs-price-chart-type]").forEach((button) => {
    const isActive = button.dataset.rsPriceChartType === state.rsPriceChartType;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

function syncMarketRsChartRangeButtons() {
  usOverviewRoot.querySelectorAll("[data-rs-range]").forEach((button) => {
    const isActive = button.dataset.rsRange === state.rsHistoryRange;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

function updateMarketRsSmaReadout(labels, smaSeries, priceSeries, index) {
  const readout = usOverviewRoot.querySelector("[data-rs-sma-readout]");
  if (!readout) {
    return;
  }
  const selectedSeries = MARKET_RS_CHART_SERIES.filter(
    (series) => series.period && isMarketRsChartSeriesVisible(series.key),
  );
  if (!selectedSeries.length) {
    readout.hidden = true;
    return;
  }

  const firstPriceIndex = priceSeries.findIndex((value) => value != null && Number.isFinite(Number(value)));
  const lastPriceIndex = priceSeries.findLastIndex((value) => value != null && Number.isFinite(Number(value)));
  const safeIndex = Math.max(Math.max(0, firstPriceIndex), Math.min(Math.max(0, lastPriceIndex), Number.isFinite(index) ? index : lastPriceIndex));
  const stockPrice = priceSeries?.[safeIndex] == null ? NaN : Number(priceSeries[safeIndex]);
  const items = selectedSeries.map((series) => {
    const rawValue = smaSeries[series.key]?.[safeIndex];
    const value = rawValue == null ? NaN : Number(rawValue);
    const gap = Number.isFinite(stockPrice) && stockPrice > 0 && Number.isFinite(value) && value > 0
      ? ((stockPrice / value) - 1) * 100
      : null;
    const gapClass = Number(gap) > 0 ? "positive" : Number(gap) < 0 ? "negative" : "neutral";
    return `
      <span class="market-rs-sma-readout-item" style="--sma-color:var(--rs-${series.key}-color,${series.color})">
        <i></i><b>${series.label}</b>
        <span>${Number.isFinite(value) ? (marketRsRowByTicker.get(state.rsSelectedTicker)?.isIndex ? `${value.toFixed(2)} pt` : formatUsStockPrice(value)) : "-"}</span>
        <em class="market-rs-sma-gap ${gapClass}">Gap ${Number.isFinite(gap) ? formatSignedPercent(gap) : "-"}</em>
      </span>
    `;
  }).join("");
  readout.hidden = false;
  readout.innerHTML = `<time>${labels[safeIndex] ?? "-"}</time>${items}`;
}

function getMarketRsVisibleIndexRange(chart) {
  const labelCount = chart?.data?.labels?.length ?? 0;
  if (!labelCount) {
    return { min: 0, max: -1 };
  }
  const xScale = chart?.scales?.x;
  const dataBounds = chart?.$marketRsDataBounds;
  const firstIndex = Number.isFinite(dataBounds?.firstIndex) ? dataBounds.firstIndex : 0;
  const latestIndex = Number.isFinite(dataBounds?.latestIndex) ? dataBounds.latestIndex : labelCount - 1;
  const min = Number.isFinite(xScale?.min)
    ? Math.max(firstIndex, Math.ceil(xScale.min))
    : firstIndex;
  const max = Number.isFinite(xScale?.max)
    ? Math.min(latestIndex, Math.floor(xScale.max))
    : latestIndex;
  return { min, max };
}

function fitMarketRsChartYToVisible(chart = marketRsDetailChart) {
  if (!chart?.data?.datasets?.length || !chart.scales?.x) {
    return;
  }
  const visibleRange = getMarketRsVisibleIndexRange(chart);
  if (visibleRange.max < visibleRange.min) {
    return;
  }

  const ratingValues = [];
  const priceValues = [];
  chart.data.datasets.forEach((dataset, datasetIndex) => {
    if (!chart.isDatasetVisible(datasetIndex) || dataset.isEarningsSurprise) {
      return;
    }
    const target = dataset.yAxisID === "y" ? ratingValues : dataset.yAxisID === "y1" ? priceValues : null;
    if (!target) {
      return;
    }
    for (let index = visibleRange.min; index <= visibleRange.max; index += 1) {
      if (dataset.isCandlestick) {
        const candle = dataset.ohlc?.[index];
        [candle?.o, candle?.h, candle?.l, candle?.c].forEach((value) => {
          const numeric = Number(value);
          if (Number.isFinite(numeric)) {
            target.push(numeric);
          }
        });
      } else {
        const rawValue = dataset.data?.[index];
        const chartValue = rawValue && typeof rawValue === "object" ? rawValue.y : rawValue;
        if (chartValue === null || chartValue === undefined || chartValue === "") {
          continue;
        }
        const numeric = Number(chartValue);
        if (Number.isFinite(numeric)) {
          target.push(numeric);
        }
      }
    }
  });

  if (ratingValues.length && chart.options.scales?.y) {
    let min = Math.floor((Math.min(...ratingValues) - 3) / 5) * 5;
    let max = Math.ceil((Math.max(...ratingValues) + 3) / 5) * 5;
    if (max - min < 12) {
      const midpoint = (max + min) / 2;
      min = Math.floor((midpoint - 6) / 5) * 5;
      max = Math.ceil((midpoint + 6) / 5) * 5;
    }
    min = Math.max(1, min);
    max = Math.min(99, max);
    chart.options.scales.y.min = min;
    chart.options.scales.y.max = max;
    chart.options.scales.y.ticks.stepSize = max - min <= 20 ? 5 : 10;
  }

  if (priceValues.length && chart.options.scales?.y1) {
    let min = Math.min(...priceValues);
    let max = Math.max(...priceValues);
    if (min === max) {
      const pad = Math.max(1, Math.abs(max) * 0.05);
      min -= pad;
      max += pad;
    } else {
      const pad = (max - min) * 0.07;
      min -= pad;
      max += pad;
    }
    chart.options.scales.y1.min = Math.max(0, min);
    chart.options.scales.y1.max = max;
  }
  chart.update("none");
}

function attachMarketRsYAxisDrag(chart) {
  const canvas = chart?.canvas;
  if (!canvas) {
    return;
  }
  canvas.__marketRsYAxisDragCleanup?.();

  let dragState = null;
  const getPosition = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (chart.width / Math.max(1, rect.width)),
      y: (event.clientY - rect.top) * (chart.height / Math.max(1, rect.height)),
    };
  };
  const getAxisAtPosition = (position) => [chart.scales?.y, chart.scales?.y1].find(
    (scale) => scale
      && scale.options?.display !== false
      && position.x >= scale.left
      && position.x <= scale.right
      && position.y >= scale.top
      && position.y <= scale.bottom,
  ) ?? null;
  const updateCursor = (event) => {
    if (dragState) {
      canvas.style.cursor = "ns-resize";
      return;
    }
    canvas.style.cursor = getAxisAtPosition(getPosition(event)) ? "ns-resize" : "";
  };
  const endDrag = (event) => {
    if (!dragState) {
      return;
    }
    if (event && canvas.hasPointerCapture?.(event.pointerId)) {
      try {
        canvas.releasePointerCapture(event.pointerId);
      } catch {
        // Pointer capture may already be released by the browser.
      }
    }
    dragState = null;
    canvas.style.cursor = "";
  };
  const handlePointerDown = (event) => {
    const position = getPosition(event);
    const scale = getAxisAtPosition(position);
    if (!scale || !Number.isFinite(scale.min) || !Number.isFinite(scale.max) || scale.max <= scale.min) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const span = scale.max - scale.min;
    const anchor = scale.getValueForPixel(position.y);
    dragState = {
      axisId: scale.id,
      startY: position.y,
      initialSpan: span,
      anchor,
      anchorRatio: Math.max(0, Math.min(1, (anchor - scale.min) / span)),
    };
    try {
      canvas.setPointerCapture?.(event.pointerId);
    } catch {
      // Synthetic or interrupted pointers can be scaled without capture.
    }
    canvas.style.cursor = "ns-resize";
  };
  const handlePointerMove = (event) => {
    if (!dragState) {
      updateCursor(event);
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const position = getPosition(event);
    const isRatingAxis = dragState.axisId === "y";
    const minimumSpan = isRatingAxis ? 5 : Math.max(0.01, dragState.initialSpan * 0.08);
    const maximumSpan = isRatingAxis ? 98 : dragState.initialSpan * 12;
    const scaleFactor = Math.exp((position.y - dragState.startY) / 180);
    const nextSpan = Math.max(minimumSpan, Math.min(maximumSpan, dragState.initialSpan * scaleFactor));
    let nextMin = dragState.anchor - (dragState.anchorRatio * nextSpan);
    let nextMax = nextMin + nextSpan;

    if (isRatingAxis) {
      if (nextMin < 1) {
        nextMax += 1 - nextMin;
        nextMin = 1;
      }
      if (nextMax > 99) {
        nextMin -= nextMax - 99;
        nextMax = 99;
      }
      nextMin = Math.max(1, nextMin);
      chart.options.scales.y.ticks.stepSize = nextMax - nextMin <= 15 ? 2 : nextMax - nextMin <= 35 ? 5 : 10;
    } else if (nextMin < 0) {
      nextMax -= nextMin;
      nextMin = 0;
    }
    chart.options.scales[dragState.axisId].min = nextMin;
    chart.options.scales[dragState.axisId].max = nextMax;
    chart.update("none");
  };
  const handleDoubleClick = (event) => {
    if (!getAxisAtPosition(getPosition(event))) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    fitMarketRsChartYToVisible(chart);
  };
  const handlePointerLeave = () => {
    if (!dragState) {
      canvas.style.cursor = "";
    }
  };

  canvas.addEventListener("pointerdown", handlePointerDown, true);
  canvas.addEventListener("pointermove", handlePointerMove, true);
  canvas.addEventListener("pointerup", endDrag, true);
  canvas.addEventListener("pointercancel", endDrag, true);
  canvas.addEventListener("pointerleave", handlePointerLeave, true);
  canvas.addEventListener("dblclick", handleDoubleClick, true);
  canvas.__marketRsYAxisDragCleanup = () => {
    canvas.removeEventListener("pointerdown", handlePointerDown, true);
    canvas.removeEventListener("pointermove", handlePointerMove, true);
    canvas.removeEventListener("pointerup", endDrag, true);
    canvas.removeEventListener("pointercancel", endDrag, true);
    canvas.removeEventListener("pointerleave", handlePointerLeave, true);
    canvas.removeEventListener("dblclick", handleDoubleClick, true);
    canvas.style.cursor = "";
  };
}

function zoomMarketRsChartToLatest(direction) {
  const chart = marketRsDetailChart;
  const xScale = chart?.scales?.x;
  const labelCount = chart?.data?.labels?.length ?? 0;
  if (!chart || !xScale || labelCount < 2) {
    return;
  }

  const firstIndex = chart.$marketRsDataBounds?.firstIndex ?? 0;
  const latestIndex = chart.$marketRsDataBounds?.latestIndex ?? labelCount - 1;
  const edgePaddingCount = chart.$marketRsDataBounds?.edgePaddingCount ?? 0;
  const currentMin = Number.isFinite(xScale.min) ? Math.max(firstIndex, Math.ceil(xScale.min)) : firstIndex;
  const currentMax = Number.isFinite(xScale.max) ? Math.min(latestIndex, Math.floor(xScale.max)) : latestIndex;
  const currentSpan = Math.max(20, currentMax - currentMin + 1);
  const scaleFactor = direction === "in" ? 0.5 : 1.75;
  const dataPointCount = Math.max(1, latestIndex - firstIndex + 1);
  const nextSpan = Math.max(20, Math.min(dataPointCount, Math.round(currentSpan * scaleFactor)));
  const nextRange = {
    min: Math.max(firstIndex, latestIndex - nextSpan + 1),
    max: Math.min(labelCount - 1, latestIndex + edgePaddingCount),
  };

  if (typeof chart.zoomScale === "function") {
    chart.zoomScale("x", nextRange, "none");
  } else {
    chart.options.scales.x.min = nextRange.min;
    chart.options.scales.x.max = nextRange.max;
    chart.update("none");
  }
  fitMarketRsChartYToVisible(chart);
  syncMarketRsVolumeChartX(chart);
}

const MARKET_RS_INTERACTION_MODE = "marketRsEarningsAware";

function isMarketRsPointerInsideDataBounds(chart, event) {
  const bounds = chart?.$marketRsDataBounds;
  const xScale = chart?.scales?.x;
  const pointerX = Number(event?.x);
  if (!bounds || !xScale || !Number.isFinite(pointerX)) {
    return true;
  }

  const firstPixel = xScale.getPixelForValue(bounds.firstIndex);
  const latestPixel = xScale.getPixelForValue(bounds.latestIndex);
  if (!Number.isFinite(firstPixel) || !Number.isFinite(latestPixel)) {
    return true;
  }

  const dataSpan = Math.max(1, bounds.latestIndex - bounds.firstIndex);
  const halfStep = Math.abs(latestPixel - firstPixel) / dataSpan / 2;
  return pointerX >= firstPixel - halfStep && pointerX <= latestPixel + halfStep;
}

function ensureMarketRsInteractionMode() {
  const modes = Chart?.Interaction?.modes;
  if (!modes) {
    return "index";
  }
  if (!modes[MARKET_RS_INTERACTION_MODE]) {
    modes[MARKET_RS_INTERACTION_MODE] = (chart, event, options, useFinalPosition) => {
      if (!isMarketRsPointerInsideDataBounds(chart, event)) {
        return [];
      }
      const directItems = modes.nearest(
        chart,
        event,
        { ...options, axis: "xy", intersect: true },
        useFinalPosition,
      );
      const earningsItems = directItems.filter(
        (item) => chart.data.datasets[item.datasetIndex]?.isEarningsSurprise,
      );
      if (earningsItems.length) {
        return earningsItems;
      }

      const xScale = chart.scales?.x;
      const bounds = chart.$marketRsDataBounds;
      const pointerX = Number(event?.x);
      if (!xScale || !bounds || !Number.isFinite(pointerX)) {
        return [];
      }
      const hoveredIndex = Math.round(Number(xScale.getValueForPixel(pointerX)));
      if (
        !Number.isFinite(hoveredIndex)
        || hoveredIndex < bounds.firstIndex
        || hoveredIndex > bounds.latestIndex
      ) {
        return [];
      }

      return chart.data.datasets.flatMap((dataset, datasetIndex) => {
        if (dataset.isEarningsSurprise || dataset.hidden) {
          return [];
        }
        const meta = chart.getDatasetMeta(datasetIndex);
        const element = meta?.data?.[hoveredIndex];
        const parsed = meta?.controller?.getParsed?.(hoveredIndex);
        if (!element || meta.hidden || parsed?.y === null || parsed?.y === undefined) {
          return [];
        }
        return [{ element, datasetIndex, index: hoveredIndex }];
      });
    };
  }
  return MARKET_RS_INTERACTION_MODE;
}

function buildMarketRsEarningsMarkers(row, selectedLabels, selectedPrice) {
  const earningsProfile = getMarketCanslimEarningsProfile(row?.ticker);
  const quarters = earningsProfile?.quarters ?? [];
  if (!quarters.length || !selectedLabels.length) {
    return { data: [], byIndex: new Map() };
  }
  const byIndex = new Map();
  const rotations = [];
  const colors = [];
  const data = quarters
    .map((quarter) => {
      const releaseDate = quarter.releaseDate;
      if (!releaseDate) {
        return null;
      }
      let index = selectedLabels.findIndex((label) => label >= releaseDate);
      if (index < 0) {
        index = selectedLabels.length - 1;
      }
      if (index < 0) {
        return null;
      }
      byIndex.set(index, quarter);
      const surprisePct = Number(quarter.eps?.surprisePct);
      rotations.push(Number.isFinite(surprisePct) && surprisePct < 0 ? 180 : 0);
      colors.push(Number.isFinite(surprisePct) && surprisePct < 0 ? "#dc2626" : "#16a34a");
      return {
        x: selectedLabels[index],
        y: 0.08,
        chartDate: selectedLabels[index],
        stockPrice: Number.isFinite(Number(selectedPrice?.[index])) ? Number(selectedPrice[index]) : null,
        releaseDate,
        earningsEvent: quarter,
      };
    })
    .filter(Boolean);
  return { data, byIndex, rotations, colors };
}

function calculateDrawdownSeries(values = []) {
  let runningHigh = null;
  return values.map((value) => {
    const numeric = Number(value);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      return null;
    }
    runningHigh = runningHigh === null ? numeric : Math.max(runningHigh, numeric);
    if (!runningHigh) {
      return null;
    }
    return Number(((numeric / runningHigh - 1) * 100).toFixed(2));
  });
}

function calculateAtrPctSeries(highValues = [], lowValues = [], closeValues = [], window = 21) {
  const trueRangePercents = closeValues.map((closeValue, index) => {
    const high = Number(highValues[index]);
    const low = Number(lowValues[index]);
    if (!Number.isFinite(high) || !Number.isFinite(low)) {
      return null;
    }
    const previousClose = index > 0 ? Number(closeValues[index - 1]) : Number(closeValue);
    if (!Number.isFinite(previousClose) || previousClose <= 0) {
      return null;
    }
    const ranges = [high - low];
    ranges.push(Math.abs(high - previousClose), Math.abs(low - previousClose));
    const trueRange = Math.max(...ranges.filter((value) => Number.isFinite(value)));
    if (!Number.isFinite(trueRange)) {
      return null;
    }
    return (trueRange / previousClose) * 100;
  });

  return closeValues.map((closeValue, index) => {
    const close = Number(closeValue);
    if (!Number.isFinite(close) || close <= 0) {
      return null;
    }
    const windowValues = trueRangePercents
      .slice(Math.max(0, index - window + 1), index + 1)
      .filter((value) => Number.isFinite(value));
    if (windowValues.length < window) {
      return null;
    }
    return Number((windowValues.reduce((sum, value) => sum + value, 0) / window).toFixed(2));
  });
}

function createMarketRsChart(canvas, row) {
  if (typeof Chart === "undefined" || !row) {
    return;
  }
  const formatPrice = (value, digits = 2) => row.isIndex
    ? `${Number(value).toFixed(digits)} pt` : formatUsStockPrice(value, digits);
  const history = marketRsData.histories?.[row.ticker];
  const labels = marketRsData.historyDates ?? [];
  if (!history || !labels.length) {
    return;
  }

  const minStart = labels[0];
  const latestDate = labels[labels.length - 1];
  const startDate = shiftDateByRange(latestDate, state.rsHistoryRange, minStart, labels);
  const startIndex = Math.max(0, labels.findIndex((label) => label >= startDate));
  const selectedLabels = labels.slice(startIndex);
  const ratingSeries = getMarketRsHistoryRatingSeries(history, state.rsUniverse);
  const selectedRatings = ratingSeries.values.slice(startIndex);
  const fullPrice = history.price ?? [];
  const selectedPrice = fullPrice.slice(startIndex);
  const selectedOpen = (history.open ?? []).slice(startIndex);
  const selectedHigh = (history.high ?? []).slice(startIndex);
  const selectedLow = (history.low ?? []).slice(startIndex);
  const finiteCandleValue = (value) => {
    if (value === null || value === undefined || value === "") {
      return null;
    }
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  };
  const candlestickData = selectedLabels.map((label, index) => ({
    x: label,
    o: finiteCandleValue(selectedOpen[index]),
    h: finiteCandleValue(selectedHigh[index]),
    l: finiteCandleValue(selectedLow[index]),
    c: finiteCandleValue(selectedPrice[index]),
    changePct: (() => {
      const currentClose = finiteCandleValue(fullPrice[startIndex + index]);
      const previousClose = finiteCandleValue(fullPrice[startIndex + index - 1]);
      return Number.isFinite(currentClose) && Number.isFinite(previousClose) && previousClose !== 0
        ? ((currentClose / previousClose) - 1) * 100
        : null;
    })(),
  }));
  const useCandlestick = state.rsPriceChartType !== "line"
    && candlestickData.some((candle) => [candle.o, candle.h, candle.l, candle.c].every(Number.isFinite));
  const smaSeries = Object.fromEntries(
    MARKET_RS_CHART_SERIES.filter((series) => series.period).map((series) => [
      series.key,
      calculateSmaSeries(fullPrice, series.period).slice(startIndex),
    ]),
  );
  const edgePaddingCount = Math.max(1, Math.min(10, Math.round(selectedLabels.length * 0.012)));
  const padSeries = (values) => [
    ...Array(edgePaddingCount).fill(null),
    ...values,
    ...Array(edgePaddingCount).fill(null),
  ];
  const chartLabels = [
    ...Array.from({ length: edgePaddingCount }, (_, index) => `__rs_left_${index}`),
    ...selectedLabels,
    ...Array.from({ length: edgePaddingCount }, (_, index) => `__rs_right_${index}`),
  ];
  const paddedSmaSeries = Object.fromEntries(
    Object.entries(smaSeries).map(([key, values]) => [key, padSeries(values)]),
  );
  const paddedPrice = padSeries(selectedPrice);
  const firstDataIndex = edgePaddingCount;
  const latestDataIndex = firstDataIndex + selectedLabels.length - 1;
  const ratingValues = selectedRatings.filter((value) => Number.isFinite(value));
  const priceValues = [
    ...selectedPrice,
    ...(useCandlestick ? selectedHigh : []),
    ...(useCandlestick ? selectedLow : []),
    ...MARKET_RS_CHART_SERIES.filter((series) => series.period && isMarketRsChartSeriesVisible(series.key)).flatMap((series) => smaSeries[series.key] ?? []),
  ].filter((value) => Number.isFinite(value));
  let ratingMin = ratingValues.length ? Math.floor((Math.min(...ratingValues) - 3) / 5) * 5 : 1;
  let ratingMax = ratingValues.length ? Math.ceil((Math.max(...ratingValues) + 3) / 5) * 5 : 99;
  if (ratingMax - ratingMin < 12) {
    const mid = (ratingMax + ratingMin) / 2;
    ratingMin = Math.floor((mid - 6) / 5) * 5;
    ratingMax = Math.ceil((mid + 6) / 5) * 5;
  }
  ratingMin = Math.max(1, ratingMin);
  ratingMax = Math.min(99, ratingMax);
  let priceMin = priceValues.length ? Math.min(...priceValues) : (row.price ?? 0);
  let priceMax = priceValues.length ? Math.max(...priceValues) : (row.price ?? 0);
  if (Number.isFinite(priceMin) && Number.isFinite(priceMax)) {
    if (priceMin === priceMax) {
      const pad = Math.max(1, priceMax * 0.05);
      priceMin -= pad;
      priceMax += pad;
    } else {
      const pad = (priceMax - priceMin) * 0.08;
      priceMin = Math.max(0, priceMin - pad);
      priceMax += pad;
    }
  }
  const earningsMarkers = buildMarketRsEarningsMarkers(row, selectedLabels, selectedPrice);
  const interactionMode = ensureMarketRsInteractionMode();
  const ratingLatestIndex = getLastFiniteSeriesIndex(selectedRatings);
  const priceLatestIndex = getLastFiniteSeriesIndex(selectedPrice);
  const ratingLabelUniverse = getMarketRsUniverseLabel(ratingSeries.universeKey);

  const priceDataset = useCandlestick
    ? {
        type: "line",
        label: `${row.isIndex ? "Index Level" : "Stock Price"}(R) · Candle`,
        data: paddedPrice,
        borderColor: "#111827",
        backgroundColor: "#111827",
        showLine: false,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHitRadius: 8,
        pointStyle: "rect",
        yAxisID: "y1",
        isCandlestick: true,
        ohlc: padSeries(candlestickData),
      }
    : {
        type: "line",
        label: `${row.isIndex ? "Index Level" : "Stock Price"}(R) · Line`,
        data: paddedPrice,
        borderColor: "#111827",
        backgroundColor: "#111827",
        borderWidth: 2,
        tension: 0.18,
        spanGaps: true,
        pointRadius: (context) => (context.dataIndex === priceLatestIndex + firstDataIndex ? 3 : 0),
        pointHoverRadius: 4,
        yAxisID: "y1",
      };
  const dailyReturnDataset = useCandlestick
    ? {
        type: "line",
        label: "1D Return",
        data: paddedPrice,
        borderColor: "transparent",
        backgroundColor: "transparent",
        borderWidth: 0,
        showLine: false,
        pointRadius: 0,
        pointHoverRadius: 0,
        pointHitRadius: 0,
        yAxisID: "y1",
        isDailyReturn: true,
        dailyReturns: padSeries(candlestickData.map((candle) => candle.changePct)),
      }
    : null;

  const chartDatasets = [
    {
      label: `RS Rating(L) (${ratingLabelUniverse})`,
      data: padSeries(selectedRatings),
      borderColor: "#d93025",
      backgroundColor: "#d93025",
      borderWidth: 2.6,
      tension: 0.18,
      spanGaps: true,
      pointRadius: (context) => (context.dataIndex === ratingLatestIndex + firstDataIndex ? 3 : 0),
      pointHoverRadius: 4,
      yAxisID: "y",
      hidden: !isMarketRsChartSeriesVisible("rs"),
    },
    priceDataset,
    ...(dailyReturnDataset ? [dailyReturnDataset] : []),
    ...MARKET_RS_CHART_SERIES.filter((series) => series.period).map((series) => ({
      label: series.label,
      data: paddedSmaSeries[series.key] ?? [],
      borderColor: series.color,
      backgroundColor: series.color,
      borderWidth: series.period >= 50 ? 1.8 : 1.6,
      borderDash: [],
      tension: 0.18,
      spanGaps: true,
      pointRadius: (context) => (context.dataIndex === getLastFiniteSeriesIndex(smaSeries[series.key]) + firstDataIndex ? 2 : 0),
      pointHoverRadius: 3,
      yAxisID: "y1",
      hidden: !isMarketRsChartSeriesVisible(series.key),
      isMovingAverage: true,
    })),
    {
      type: "scatter",
      label: "EPS Surprise",
      data: earningsMarkers.data,
      borderColor: earningsMarkers.colors,
      backgroundColor: earningsMarkers.colors,
      pointStyle: "triangle",
      pointRotation: earningsMarkers.rotations,
      pointRadius: earningsMarkers.data.length ? 7 : 0,
      pointHoverRadius: 9,
      pointHitRadius: 12,
      yAxisID: "yEarnings",
      showLine: false,
      order: -1,
      isEarningsSurprise: true,
    },
  ];

  const chart = new Chart(canvas, {
    type: "line",
    plugins: [MARKET_RS_CANDLESTICK_PLUGIN],
    data: {
      labels: chartLabels,
      datasets: chartDatasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      layout: {
        padding: { left: 16, right: 16 },
      },
      interaction: { mode: interactionMode, axis: "x", intersect: false },
      onHover: (_, activeElements) => {
        const activeElement = activeElements?.[0];
        const activeDataset = chart.data.datasets[activeElement?.datasetIndex];
        const earningsDate = activeDataset?.isEarningsSurprise
          ? activeDataset.data?.[activeElement?.index]?.chartDate
          : "";
        const hoveredIndex = earningsDate ? chartLabels.indexOf(earningsDate) : activeElement?.index;
        updateMarketRsSmaReadout(chartLabels, paddedSmaSeries, paddedPrice, hoveredIndex);
      },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
            filter: (legendItem, chartData) => !chartData.datasets[legendItem.datasetIndex]?.isDailyReturn,
          },
        },
        tooltip: {
          position: "nearest",
          mode: interactionMode,
          intersect: false,
          filter: (context) => !context.dataset.isMovingAverage,
          itemSort: (left, right) => Number(Boolean(right.dataset.isDailyReturn)) - Number(Boolean(left.dataset.isDailyReturn)),
          callbacks: {
            title: (items) => {
              const earningsItem = items?.find((item) => item.dataset.isEarningsSurprise);
              const releaseDate = earningsItem?.raw?.releaseDate;
              return releaseDate ? `Earnings Release ${releaseDate}` : items?.[0]?.label ?? "";
            },
            labelTextColor: (context) => {
              if (!context.dataset.isDailyReturn) {
                return "#f8fafc";
              }
              const changePct = Number(context.dataset.dailyReturns?.[context.dataIndex]);
              return changePct > 0 ? "#34d399" : changePct < 0 ? "#fb7185" : "#cbd5e1";
            },
            label: (context) => {
              if (context.dataset.isDailyReturn) {
                const changePct = Number(context.dataset.dailyReturns?.[context.dataIndex]);
                if (!Number.isFinite(changePct)) {
                  return null;
                }
                const marker = changePct > 0 ? "▲" : changePct < 0 ? "▼" : "•";
                return `${marker} 1D ${formatSignedPercent(changePct)}`;
              }
              if (context.dataset.isEarningsSurprise) {
                const event = context.raw?.earningsEvent;
                const eps = event?.eps ?? {};
                const surprisePct = Number(eps.surprisePct);
                const label = Number.isFinite(surprisePct) && surprisePct < 0 ? "EPS Shock" : "EPS Beat";
                return [
                  `${label} ${formatCanslimEarningsPercent(eps.surprisePct)}`,
                  `Actual ${formatRsFinancialEps(eps.actual)} / Est ${formatRsFinancialEps(eps.estimate)}`,
                  `Diff ${formatCanslimEarningsValue(eps.surpriseValue)}`,
                  Number.isFinite(Number(context.raw?.stockPrice))
                    ? `Stock Price ${context.raw.chartDate}: ${formatUsStockPrice(Number(context.raw.stockPrice))}`
                    : "Stock Price: N/A",
                ];
              }
              if (context.dataset.isCandlestick) {
                const candle = context.dataset.ohlc?.[context.dataIndex];
                if (candle && [candle.o, candle.h, candle.l, candle.c].every(Number.isFinite)) {
                  return [
                    `Open ${formatPrice(candle.o)} · High ${formatPrice(candle.h)}`,
                    `Low ${formatPrice(candle.l)} · Close ${formatPrice(candle.c)}`,
                  ];
                }
              }
              if (context.dataset.yAxisID === "y") {
                return `${context.dataset.label}: ${Number(context.parsed.y).toFixed(0)}`;
              }
              return `${context.dataset.label}: ${formatPrice(Number(context.parsed.y))}`;
            },
          },
        },
        zoom: {
          limits: {
            x: { min: "original", max: "original", minRange: 20 },
          },
          pan: {
            enabled: true,
            mode: "x",
            threshold: 5,
            onPanComplete: ({ chart: activeChart }) => {
              fitMarketRsChartYToVisible(activeChart);
              syncMarketRsVolumeChartX(activeChart);
            },
          },
          zoom: {
            wheel: {
              enabled: true,
              speed: 0.08,
            },
            pinch: {
              enabled: true,
            },
            mode: "x",
            onZoomComplete: ({ chart: activeChart }) => {
              fitMarketRsChartYToVisible(activeChart);
              syncMarketRsVolumeChartX(activeChart);
            },
          },
        },
      },
      scales: {
        x: {
          offset: true,
          grid: { display: false },
          afterBuildTicks: (axis) => {
            const minimumIndex = Number.isFinite(axis.min) ? Math.ceil(axis.min) : 0;
            const maximumIndex = Number.isFinite(axis.max) ? Math.floor(axis.max) : chartLabels.length - 1;
            const indexes = buildRegularDateTickIndexes(selectedLabels, state.rsHistoryRange)
              .map((index) => index + firstDataIndex)
              .filter((index) => index >= minimumIndex && index <= maximumIndex);
            axis.ticks = indexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8a8a83",
            autoSkip: false,
            maxRotation: 0,
            callback: (_, index, ticks) => {
              const labelIndex = ticks?.[index]?.value;
              return formatRangeAxisDate(selectedLabels[labelIndex - firstDataIndex], state.rsHistoryRange);
            },
          },
        },
        y: {
          display: isMarketRsChartSeriesVisible("rs"),
          position: "left",
          min: ratingMin,
          max: ratingMax,
          grid: { color: "rgba(28,28,26,0.08)" },
          ticks: {
            color: "#a12620",
            stepSize: ratingMax - ratingMin <= 20 ? 5 : 10,
            callback: (value) => value,
          },
        },
        y1: {
          position: "right",
          min: priceMin,
          max: priceMax,
          grid: { drawOnChartArea: false },
          ticks: {
            color: "#111827",
            callback: (value) => formatPrice(Number(value), value >= 100 ? 0 : 2),
          },
        },
        yEarnings: {
          display: false,
          min: 0,
          max: 1,
          grid: { display: false },
          ticks: { display: false },
          border: { display: false },
        },
      },
    },
  });

  chart.$marketRsDataBounds = {
    firstIndex: firstDataIndex,
    latestIndex: latestDataIndex,
    edgePaddingCount,
  };
  marketRsDetailChart = chart;
  attachMarketRsYAxisDrag(chart);
  updateMarketRsSmaReadout(chartLabels, paddedSmaSeries, paddedPrice, latestDataIndex);
  charts.push(chart);
}

function formatMarketRsVolume(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return "-";
  }
  if (Math.abs(numeric) >= 1_000_000_000) {
    return `${(numeric / 1_000_000_000).toFixed(2)}B`;
  }
  if (Math.abs(numeric) >= 1_000_000) {
    return `${(numeric / 1_000_000).toFixed(1)}M`;
  }
  if (Math.abs(numeric) >= 1_000) {
    return `${(numeric / 1_000).toFixed(0)}K`;
  }
  return numeric.toFixed(0);
}

function syncMarketRsVolumeChartX(priceChart = marketRsDetailChart) {
  const sourceX = priceChart?.scales?.x;
  const targetX = marketRsVolumeChart?.options?.scales?.x;
  if (!sourceX || !targetX) {
    return;
  }
  const nextMin = Number.isFinite(sourceX.min) ? sourceX.min : undefined;
  const nextMax = Number.isFinite(sourceX.max) ? sourceX.max : undefined;
  if (targetX.min === nextMin && targetX.max === nextMax) {
    return;
  }
  if (nextMin === undefined) {
    delete targetX.min;
  } else {
    targetX.min = nextMin;
  }
  if (nextMax === undefined) {
    delete targetX.max;
  } else {
    targetX.max = nextMax;
  }
  marketRsVolumeChart.update("none");
}

function createMarketRsVolumeChart(canvas, row) {
  if (typeof Chart === "undefined" || !canvas || !row || !isMarketRsVolumeVisible()) {
    return;
  }
  const history = marketRsData.histories?.[row.ticker];
  const labels = marketRsData.historyDates ?? [];
  if (!history || !labels.length) {
    return;
  }

  const minStart = labels[0];
  const latestDate = labels[labels.length - 1];
  const startDate = shiftDateByRange(latestDate, state.rsHistoryRange, minStart, labels);
  const startIndex = Math.max(0, labels.findIndex((label) => label >= startDate));
  const selectedLabels = labels.slice(startIndex);
  const fullPrice = history.price ?? [];
  const selectedVolume = (history.volume ?? []).slice(startIndex).map((value) => {
    const numeric = Number(value);
    return Number.isFinite(numeric) && numeric >= 0 ? numeric : null;
  });
  if (!selectedVolume.some((value) => Number.isFinite(value))) {
    return;
  }

  const edgePaddingCount = Math.max(1, Math.min(10, Math.round(selectedLabels.length * 0.012)));
  const padSeries = (values, paddingValue = null) => [
    ...Array(edgePaddingCount).fill(paddingValue),
    ...values,
    ...Array(edgePaddingCount).fill(paddingValue),
  ];
  const chartLabels = [
    ...Array.from({ length: edgePaddingCount }, (_, index) => `__rs_left_${index}`),
    ...selectedLabels,
    ...Array.from({ length: edgePaddingCount }, (_, index) => `__rs_right_${index}`),
  ];
  const barColors = selectedLabels.map((_, index) => {
    const close = Number(fullPrice[startIndex + index]);
    const previousClose = Number(fullPrice[startIndex + index - 1]);
    if (!Number.isFinite(close) || !Number.isFinite(previousClose)) {
      return "rgba(100, 116, 139, 0.58)";
    }
    return close >= previousClose ? "rgba(8, 153, 129, 0.72)" : "rgba(242, 54, 69, 0.72)";
  });

  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: chartLabels,
      datasets: [
        {
          label: "Volume",
          data: padSeries(selectedVolume),
          backgroundColor: padSeries(barColors, "transparent"),
          borderWidth: 0,
          borderRadius: 1,
          maxBarThickness: 16,
          categoryPercentage: 0.9,
          barPercentage: 0.92,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      layout: { padding: { left: 16, right: 16 } },
      interaction: { mode: "index", axis: "x", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          displayColors: false,
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => `Volume ${formatMarketRsVolume(context.parsed.y)} shares`,
          },
        },
      },
      scales: {
        x: {
          offset: true,
          display: false,
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          position: "right",
          grid: { color: "rgba(28, 28, 26, 0.07)" },
          ticks: {
            color: "#69706a",
            maxTicksLimit: 3,
            callback: (value) => formatMarketRsVolume(value),
          },
        },
      },
    },
  });
  marketRsVolumeChart = chart;
  charts.push(chart);
  syncMarketRsVolumeChartX();
}

function createMarketRsMddChart(canvas, row) {
  if (typeof Chart === "undefined" || !canvas || !row) {
    return;
  }
  const history = marketRsData.histories?.[row.ticker];
  const labels = marketRsData.historyDates ?? [];
  if (!history || !labels.length) {
    return;
  }

  const minStart = labels[0];
  const latestDate = labels[labels.length - 1];
  const startDate = shiftDateByRange(latestDate, state.rsHistoryRange, minStart, labels);
  const startIndex = Math.max(0, labels.findIndex((label) => label >= startDate));
  const selectedLabels = labels.slice(startIndex);
  const selectedPrice = (history.price ?? []).slice(startIndex);
  const drawdownSeries = calculateDrawdownSeries(selectedPrice);
  const drawdownValues = drawdownSeries.filter((value) => Number.isFinite(value));
  const latestDrawdownIndex = getLastFiniteSeriesIndex(drawdownSeries);
  let minDrawdown = drawdownValues.length ? Math.floor((Math.min(...drawdownValues) - 2) / 5) * 5 : -10;
  minDrawdown = Math.min(-5, minDrawdown);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: selectedLabels,
      datasets: [
        {
          label: "Stock MDD",
          data: drawdownSeries,
          borderColor: "#b42318",
          backgroundColor: "rgba(220, 38, 38, 0.13)",
          borderWidth: 2.2,
          fill: "origin",
          tension: 0.16,
          spanGaps: true,
          pointRadius: (context) => (context.dataIndex === latestDrawdownIndex ? 3 : 0),
          pointHoverRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          display: true,
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => `Stock MDD: ${formatSignedPercent(Number(context.parsed.y))}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            const indexes = buildRegularDateTickIndexes(selectedLabels, state.rsHistoryRange);
            axis.ticks = indexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8a8a83",
            autoSkip: false,
            maxRotation: 0,
            callback: (_, index, ticks) => {
              const labelIndex = ticks?.[index]?.value;
              return formatRangeAxisDate(selectedLabels[labelIndex], state.rsHistoryRange);
            },
          },
        },
        y: {
          min: minDrawdown,
          max: 0,
          grid: { color: "rgba(28,28,26,0.08)" },
          ticks: {
            color: "#9f1d1d",
            callback: (value) => `${Number(value).toFixed(0)}%`,
          },
        },
      },
    },
  });

  charts.push(chart);
}

function createMarketRsAtrChart(canvas, row) {
  if (typeof Chart === "undefined" || !canvas || !row) {
    return;
  }
  const history = marketRsData.histories?.[row.ticker];
  const labels = marketRsData.historyDates ?? [];
  if (!history || !labels.length) {
    return;
  }

  const minStart = labels[0];
  const latestDate = labels[labels.length - 1];
  const startDate = shiftDateByRange(latestDate, state.rsHistoryRange, minStart, labels);
  const startIndex = Math.max(0, labels.findIndex((label) => label >= startDate));
  const selectedLabels = labels.slice(startIndex);
  const storedAtrSeries = Array.isArray(history.atr21Pct) && history.atr21Pct.length === labels.length
    ? history.atr21Pct.map((value) => {
        const numeric = Number(value);
        return Number.isFinite(numeric) ? numeric : null;
      })
    : null;
  const atrSeries = storedAtrSeries ?? calculateAtrPctSeries(history.high ?? [], history.low ?? [], history.price ?? []);
  const selectedAtr = atrSeries.slice(startIndex);
  const atrValues = selectedAtr.filter((value) => Number.isFinite(value));
  const latestAtrIndex = getLastFiniteSeriesIndex(selectedAtr);
  const atrAverage = atrValues.length
    ? atrValues.reduce((sum, value) => sum + value, 0) / atrValues.length
    : null;
  const averageSeries = selectedAtr.map((value) => (Number.isFinite(value) && Number.isFinite(atrAverage) ? Number(atrAverage.toFixed(2)) : null));
  const atrMax = atrValues.length ? Math.max(...atrValues) : Number(row.atr21Pct);
  const yMax = Number.isFinite(atrMax) ? Math.ceil((atrMax + 1) / 2) * 2 : 10;

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: selectedLabels,
      datasets: [
        {
          label: "21D ATR%",
          data: selectedAtr,
          borderColor: "#2563eb",
          backgroundColor: "rgba(37, 99, 235, 0.12)",
          borderWidth: 2.2,
          fill: true,
          tension: 0.16,
          spanGaps: true,
          pointRadius: (context) => (context.dataIndex === latestAtrIndex ? 3 : 0),
          pointHoverRadius: 4,
        },
        {
          label: "Selected-period avg",
          data: averageSeries,
          borderColor: "#94a3b8",
          backgroundColor: "#94a3b8",
          borderWidth: 1.4,
          borderDash: [5, 5],
          tension: 0,
          spanGaps: true,
          pointRadius: 0,
          pointHoverRadius: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          display: true,
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${formatAtrPercent(Number(context.parsed.y))}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            const indexes = buildRegularDateTickIndexes(selectedLabels, state.rsHistoryRange);
            axis.ticks = indexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8a8a83",
            autoSkip: false,
            maxRotation: 0,
            callback: (_, index, ticks) => {
              const labelIndex = ticks?.[index]?.value;
              return formatRangeAxisDate(selectedLabels[labelIndex], state.rsHistoryRange);
            },
          },
        },
        y: {
          min: 0,
          max: yMax,
          grid: { color: "rgba(28,28,26,0.08)" },
          ticks: {
            color: "#2563eb",
            callback: (value) => `${Number(value).toFixed(0)}%`,
          },
        },
      },
    },
  });

  charts.push(chart);
}

function getMarketRsChartNavigation(rows, ticker) {
  const index = rows.findIndex((row) => row.ticker === ticker);
  return {
    previous: index > 0 ? rows[index - 1].ticker : null,
    next: index + 1 < rows.length ? rows[index + 1].ticker : null,
    position: index + 1,
    total: rows.length,
  };
}

let rsListRestoreDepth = null;
function renderMarketRsSelectionPreservingScroll() {
  const pagePosition = { left: window.scrollX, top: window.scrollY };
  const selectors = [".market-rs-card-grid", ".market-rs-table-wrap", ".market-rs-new-high-list", ".market-rs-period-list"];
  const positions = selectors.map((selector) => ({
    selector,
    items: [...usOverviewRoot.querySelectorAll(selector)].map((node) => ({
      left: node.scrollLeft, top: node.scrollTop,
    })),
  }));

  // Ticker selection replaces these DOM nodes; restore their independent scrolls.
  rsListRestoreDepth = new Map([...usOverviewRoot.querySelectorAll("[data-rs-page]")].map(node =>
    [node.dataset.rsPage, node.childElementCount]));
  try { render(); } finally { rsListRestoreDepth = null; }
  positions.forEach(({ selector, items }) => {
    usOverviewRoot.querySelectorAll(selector).forEach((node, index) => {
      if (!items[index]) return;
      node.scrollLeft = items[index].left;
      node.scrollTop = items[index].top;
    });
  });
  window.scrollTo({ ...pagePosition, behavior: "instant" });
}

function renderMarketRsOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");

  const briefingSectorData = getMarketRsBriefingSectorData();
  if (
    state.rsBriefingSector !== "all" &&
    state.rsBriefingSector !== "briefingAll" &&
    !briefingSectorData.groups.some((sector) => sector.key === state.rsBriefingSector)
  ) {
    state.rsBriefingSector = "briefingAll";
  }
  const rows = getVisibleMarketRsRows(briefingSectorData);
  const monitoringUniverse = "all";
  const smallCap = screeningContext === "us-small";
  const listPages = new Map();
  function firstPage(key, items, itemHtml, batch = 40) {
    const count = Math.min(items.length, Math.max(batch, rsListRestoreDepth?.get(key) || 0));
    const html = (start, end) => items.slice(start,end).map((row,i) => itemHtml(row,start+i)).join("");
    if (count < items.length) listPages.set(key,{count,total:items.length,batch,html});
    return html(0,count);
  }
  const monitoringBaseRows = getMarketRsScopeRows();
  const selected =
    state.rsMonitorSelectedTicker === state.rsSelectedTicker
      ? monitoringBaseRows.find((row) => row.ticker === state.rsMonitorSelectedTicker) ?? getSelectedMarketRsRow(rows)
      : getSelectedMarketRsRow(rows);
  if (selected) {
    state.rsSelectedTicker = selected.ticker;
  }

  const universeChips = Object.entries(marketRsData.universes ?? {})
    .map(
      ([key, meta]) => `
        <button
          type="button"
          class="market-rs-chip${state.rsUniverse === key ? " active" : ""}"
          data-rs-universe="${key}"
        >${meta.label}</button>
      `,
    )
    .join("");
  const filterChips = `
    <button type="button" class="market-rs-chip${state.rsFilter === "all" ? " active" : ""}" data-rs-filter="all">All Ratings</button>
    <button type="button" class="market-rs-chip${state.rsFilter === "newHigh3m" ? " active" : ""}" data-rs-filter="newHigh3m">RS New High (3M)</button>
    <button type="button" class="market-rs-chip${state.rsFilter === "newHigh1y" || state.rsFilter === "newHigh" ? " active" : ""}" data-rs-filter="newHigh1y">RS New High (1Y)</button>
    <button type="button" class="market-rs-chip${state.rsFilter === "priceNewHigh3m" ? " active" : ""}" data-rs-filter="priceNewHigh3m">Stock Price New High (3M)</button>
    <button type="button" class="market-rs-chip${state.rsFilter === "priceNewHigh1y" ? " active" : ""}" data-rs-filter="priceNewHigh1y">Stock Price New High (1Y)</button>
  `;
  const briefingSectorChips = [
    { key: "all", label: "All RS", count: marketRsData.rows?.length ?? 0 },
    { key: "briefingAll", label: "Daily Briefing 전체", count: briefingSectorData.allTickers.length },
    ...briefingSectorData.groups.map((sector) => ({
      key: sector.key,
      label: sector.label,
      count: sector.tickers.length,
    })),
  ]
    .map(
      (sector) => `
        <button
          type="button"
          class="market-rs-chip market-rs-sector-chip${state.rsBriefingSector === sector.key ? " active" : ""}"
          data-rs-briefing-sector="${sector.key}"
        >${sector.label}<small>${sector.count}</small></button>
      `,
    )
    .join("");
  const marketCapChips = MARKET_RS_CAP_RANGES.map(
    (range) => `
      <button
        type="button"
        class="market-rs-chip${state.rsMarketCapRange === range.key ? " active" : ""}"
        data-rs-market-cap="${range.key}"
      >${range.label}</button>
    `,
  ).join("");
  const scoreChips = MARKET_RS_SCORE_RANGES.map(
    (range) => `
      <button
        type="button"
        class="market-rs-chip${state.rsScoreRange === range.key ? " active" : ""}"
        data-rs-score-range="${range.key}"
      >${range.label}</button>
    `,
  ).join("");
  const leaderSortChips = [
    { key: "rs", label: "RS" },
    { key: "marketCapDesc", label: "Market Cap ↓" },
    { key: "marketCapAsc", label: "Market Cap ↑" },
  ]
    .map(
      (item) => `
        <button
          type="button"
          class="market-rs-chip${state.rsLeaderSort === item.key ? " active" : ""}"
          data-rs-leader-sort="${item.key}"
        >${item.label}</button>
      `,
    )
    .join("");
  const tableSortRows = sortMarketRsTableRows(rows);
  const sortedLeaderRows = sortMarketRsLeaderRows(rows);
  const leaderRows = sortedLeaderRows;
  const chartNavigation = getMarketRsChartNavigation(leaderRows, selected?.ticker);
  const chartNavigationMarkup = `
    <div class="market-rs-chart-navigation" role="group" aria-label="필터 내 종목 이동">
      <span class="market-rs-chart-navigation-count">${chartNavigation.position} / ${chartNavigation.total}</span>
      <button type="button" data-rs-chart-navigate="previous" aria-label="이전 종목" title="${chartNavigation.previous ? `이전 종목: ${chartNavigation.previous}` : "이전 종목 없음"}" ${chartNavigation.previous ? "" : "disabled"}>&#8592;</button>
      <button type="button" data-rs-chart-navigate="next" aria-label="다음 종목" title="${chartNavigation.next ? `다음 종목: ${chartNavigation.next}` : "다음 종목 없음"}" ${chartNavigation.next ? "" : "disabled"}>&#8594;</button>
    </div>
  `;
  const rsCardLimit = ENABLE_RS_LIMITED_CARDS
    ? Math.max(RS_CARD_BATCH_SIZE, Number(state.rsVisibleCardCount) || RS_CARD_BATCH_SIZE)
    : leaderRows.length;
  const rsCardRows = ENABLE_RS_LIMITED_CARDS ? leaderRows.slice(0, rsCardLimit) : leaderRows;
  const hasMoreRsCards = ENABLE_RS_LIMITED_CARDS && rsCardRows.length < leaderRows.length;
  const activeNewHighKind = getMarketRsFilterNewHighKind() ?? "rs";
  const activeNewHighWindow = getMarketRsFilterNewHighWindow() ?? "1y";
  const activeNewHighLabel = getMarketRsNewHighLabel(activeNewHighWindow, activeNewHighKind);
  const briefingTickerSet = new Set(briefingSectorData.allTickers);
  const newHighMonitorRows = monitoringBaseRows
    .filter((row) => !state.rsNewHighBriefingOnly || briefingTickerSet.has(row.ticker))
    .filter((row) => !state.rsNewHighLargeCapOnly || Number(row.marketCap) > 10_000_000_000);
  const newHighPanels = [
    {
      title: "RS New High 3M",
      tone: "rs",
      rows: newHighMonitorRows.filter((row) => getMarketRsUniverseNewHigh(row, monitoringUniverse, "3m")),
    },
    {
      title: "RS New High 1Y",
      tone: "rs",
      rows: newHighMonitorRows.filter((row) => getMarketRsUniverseNewHigh(row, monitoringUniverse, "1y")),
    },
    {
      title: "Price New High 3M",
      tone: "price",
      rows: newHighMonitorRows.filter((row) => getMarketRsPriceNewHigh(row, "3m")),
    },
    {
      title: "Price New High 1Y",
      tone: "price",
      rows: newHighMonitorRows.filter((row) => getMarketRsPriceNewHigh(row, "1y")),
    },
  ]
    .map((panel) => {
      const panelRows = [...panel.rows].sort((left, right) => {
        const scoreDifference =
          (getMarketRsUniverseScore(right, monitoringUniverse) ?? -Infinity) -
          (getMarketRsUniverseScore(left, monitoringUniverse) ?? -Infinity);
        if (scoreDifference !== 0) {
          return scoreDifference;
        }
        const capDifference = (Number(right.marketCap) || 0) - (Number(left.marketCap) || 0);
        return capDifference || String(left.ticker).localeCompare(String(right.ticker));
      });
      const pageKey = "high-" + panel.title;
      const panelItems = firstPage(pageKey, panelRows, (row) => {
          const sectorLabel = getMarketRsBriefingSectorLabels(row, briefingSectorData)
            .slice(0, 2)
            .join(", ");
          return `
            <button type="button" class="market-rs-new-high-item" data-rs-ticker="${row.ticker}" data-rs-monitor-item>
              <strong>${row.ticker}</strong>
              <span class="market-rs-new-high-meta">
                <b>RS ${formatRsNumber(getMarketRsUniverseScore(row, monitoringUniverse))}</b>
                ${sectorLabel ? `<em title="${sectorLabel}">${sectorLabel}</em>` : ""}
              </span>
              <small>${formatMarketCapCompact(row.marketCap)}</small>
            </button>
          `;
        });
      return `
        <article class="market-rs-new-high-panel is-${panel.tone}">
          <div class="market-rs-new-high-title">
            <h3>${panel.title}</h3>
            <span>${panelRows.length}</span>
          </div>
          <div class="market-rs-new-high-list" data-rs-page="${pageKey}">
            ${panelItems || '<p class="market-rs-empty">해당 종목이 없습니다.</p>'}
          </div>
        </article>
      `;
    })
    .join("");
  const periodLeaderRows = monitoringBaseRows
    .filter((row) => !state.rsPeriodLeadersBriefingOnly || briefingTickerSet.has(row.ticker))
    .filter((row) => !state.rsPeriodLeadersLargeCapOnly || Number(row.marketCap) > 10_000_000_000);
  const periodLeaderPanels = [
    { key: "1w", label: "RS 1W" },
    { key: "2w", label: "RS 2W" },
    { key: "1m", label: "RS 1M" },
    { key: "3m", label: "RS 3M" },
    { key: "6m", label: "RS 6M" },
  ]
    .map((period) => {
      const panelRows = periodLeaderRows
        .filter((row) => Number.isFinite(Number(row.rsPeriods?.[period.key])))
        .sort((left, right) => {
          const periodDifference = Number(right.rsPeriods?.[period.key]) - Number(left.rsPeriods?.[period.key]);
          if (periodDifference !== 0) {
            return periodDifference;
          }
          const scoreDifference =
            (getMarketRsUniverseScore(right, monitoringUniverse) ?? -Infinity) -
            (getMarketRsUniverseScore(left, monitoringUniverse) ?? -Infinity);
          if (scoreDifference !== 0) {
            return scoreDifference;
          }
          const capDifference = (Number(right.marketCap) || 0) - (Number(left.marketCap) || 0);
          return capDifference || String(left.ticker).localeCompare(String(right.ticker));
        });
      const panelItems = firstPage(period.key, panelRows,
          (row, index) => `
            <button type="button" class="market-rs-period-item" data-rs-ticker="${row.ticker}" data-rs-monitor-item>
              <span class="market-rs-period-rank">${index + 1}</span>
              <span class="market-rs-period-identity">
                <strong>${escapeHtml(row.ticker)}</strong>
                <small title="${escapeHtml(row.name)}">${escapeHtml(row.name)} · ${formatMarketCapCompact(row.marketCap)}</small>
              </span>
              <b>${formatRsNumber(row.rsPeriods?.[period.key])}</b>
            </button>
          `,
        );
      return `
        <article class="market-rs-period-panel">
          <div class="market-rs-period-title">
            <div>
              <small>PERIOD LEADERS</small>
              <h3>${period.label}</h3>
            </div>
            <span>${panelRows.length} NAMES</span>
          </div>
          <div class="market-rs-period-list" data-rs-page="${period.key}">
            ${panelItems || '<p class="market-rs-empty">해당 종목이 없습니다.</p>'}
          </div>
        </article>
      `;
    })
    .join("");
  const leaderCards = rsCardRows
    .map((row) => {
      const score = getMarketRsUniverseScore(row, state.rsUniverse);
      const briefingSectorLabel = formatMarketRsBriefingSectorLabels(row, briefingSectorData);
      return `
        <button
          type="button"
          class="market-rs-card${state.rsSelectedTicker === row.ticker ? " active" : ""}"
          data-rs-ticker="${row.ticker}"
        >
          <div class="market-rs-card-top">
            <span class="market-rs-card-ticker">${row.ticker}</span>
            <span class="market-rs-score-stack">
              <span class="market-rs-card-score">${formatRsNumber(score)}</span>
              ${renderMarketRsProvisionalBadge(row)}
            </span>
          </div>
          <p class="market-rs-card-name">${row.name}</p>
          <p class="market-rs-card-cap">${formatMarketCapCompact(row.marketCap)}</p>
          <div class="market-rs-card-meta">
            <span>RS_1M</span>
            <strong>${formatRsNumber(row.rsPeriods?.["1m"])}</strong>
          </div>
          <div class="market-rs-card-meta">
            <span>RS_3M</span>
            <strong>${formatRsNumber(row.rsPeriods?.["3m"])}</strong>
          </div>
          <div class="market-rs-card-meta">
            <span>ATR%</span>
            <strong>${formatAtrPercent(row.atr21Pct)}</strong>
          </div>
          <div class="market-rs-card-meta">
            <span>Briefing</span>
            <strong>${briefingSectorLabel}</strong>
          </div>
          ${matchesMarketRsNewHighFilter(row, state.rsUniverse, state.rsFilter === "all" ? "newHigh1y" : state.rsFilter) ? `<div class="market-rs-flag">${activeNewHighLabel}</div>` : ""}
        </button>
      `;
    })
    .join("");
  const leaderCardMoreMarkup = hasMoreRsCards
    ? `
      <div class="market-rs-card-more">
        <span>${rsCardRows.length} / ${leaderRows.length} names</span>
        <button type="button" class="total-date-button" data-rs-show-more>더 보기 +${Math.min(RS_CARD_BATCH_SIZE, leaderRows.length - rsCardRows.length)}</button>
      </div>
    `
    : ENABLE_RS_LIMITED_CARDS && leaderRows.length
      ? `<p class="market-rs-empty market-rs-card-count">${leaderRows.length} names all loaded.</p>`
      : "";
  const tableRows = firstPage("table", tableSortRows, (row) => {
      const score = getMarketRsUniverseScore(row, state.rsUniverse);
      return `
        <tr data-rs-ticker="${row.ticker}">
          <td>${row.ticker}</td>
          <td>${row.name}</td>
          <td>${formatMarketRsBriefingSectorLabels(row, briefingSectorData, 3)}</td>
          <td>${formatMarketCapCompact(row.marketCap)}</td>
          <td>${formatRsNumber(score)}</td>
          <td>${formatRsNumber(row.rsPeriods?.["1w"])}</td>
          <td>${formatRsNumber(row.rsPeriods?.["2w"])}</td>
          <td>${formatRsNumber(row.rsPeriods?.["1m"])}</td>
          <td>${formatRsNumber(row.rsPeriods?.["3m"])}</td>
          <td>${formatRsNumber(row.rsPeriods?.["6m"])}</td>
          <td>${formatAtrPercent(row.atr21Pct)}</td>
          <td>${formatRsGapPercent(row.distanceTo52wHighPct)}</td>
          <td>${getMarketRsUniverseNewHigh(row, state.rsUniverse, "3m") ? "3M" : "-"} / ${getMarketRsUniverseNewHigh(row, state.rsUniverse, "1y") ? "1Y" : "-"}</td>
          <td>${getMarketRsPriceNewHigh(row, "3m") ? "3M" : "-"} / ${getMarketRsPriceNewHigh(row, "1y") ? "1Y" : "-"}</td>
        </tr>
      `;
    }, 80);
  const extension = selected?.extension ?? {};
  const extensionMarkup = ["ema21", "sma50"]
    .map((key) => renderMarketRsExtensionGauge(extension[key], selected?.isIndex))
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-rs-overview">
      ${smallCap ? `<section class="us-panel"><div class="market-rs-control-block">
        <span class="market-rs-control-label">시가총액 상한</span>
        <div class="market-rs-chip-row" role="group" aria-label="시가총액 상한">
          ${RS_SMALL_CAP_LIMITS.map(limit => `<button type="button" data-rs-small-cap="${limit}" aria-pressed="${limit === state.rsSmallCapLimit}" class="market-rs-chip${limit === state.rsSmallCapLimit ? " active" : ""}">$${limit}B 미만</button>`).join("")}
        </div><label class="market-rs-new-high-cap-toggle">
          <input type="checkbox" data-rs-floor ${state.rsSmallCapLimit === 1 ? "disabled" : state.rsExcludeUnder1B ? "checked" : ""} />
          <span>$1B 미만 제외</span></label></div></section>` : ""}
      <section class="market-rs-new-high-board" aria-label="RS and price new highs">
        <div class="market-rs-new-high-board-head">
          <div>
            <h2>New High Monitor</h2>
            <p>${getMarketRsUniverseLabel(monitoringUniverse)} universe · RS Rating descending · 7 visible · scroll for all names</p>
          </div>
          <div class="market-rs-period-controls">
            ${smallCap ? "" : `<label class="market-rs-new-high-cap-toggle">
              <input type="checkbox" data-rs-new-high-briefing-only ${state.rsNewHighBriefingOnly ? "checked" : ""} />
              <span>Daily Briefing 종목만</span>
            </label>`}
            <label class="market-rs-new-high-cap-toggle">
              <input type="checkbox" data-rs-new-high-large-cap ${state.rsNewHighLargeCapOnly ? "checked" : ""} />
              <span>$10B 이하 제외</span>
            </label>
          </div>
        </div>
        <div class="market-rs-new-high-grid">${newHighPanels}</div>
      </section>

      <section class="market-rs-period-board" aria-label="Period RS leaders">
        <div class="market-rs-new-high-board-head">
          <div>
            <h2>기간별 RS Leaders</h2>
            <p>${getMarketRsUniverseLabel(monitoringUniverse)} universe · 각 기간 RS 내림차순 · 7 visible · scroll for all names · 동점은 종합 RS와 시가총액 순</p>
          </div>
          <div class="market-rs-period-controls">
            ${smallCap ? "" : `<label class="market-rs-new-high-cap-toggle">
              <input type="checkbox" data-rs-period-briefing-only ${state.rsPeriodLeadersBriefingOnly ? "checked" : ""} />
              <span>Daily Briefing 종목만</span>
            </label>`}
            <label class="market-rs-new-high-cap-toggle">
              <input type="checkbox" data-rs-period-large-cap ${state.rsPeriodLeadersLargeCapOnly ? "checked" : ""} />
              <span>$10B 이하 제외</span>
            </label>
            <span class="market-rs-period-eligible">${periodLeaderRows.length} eligible</span>
          </div>
        </div>
        <div class="market-rs-period-grid">${periodLeaderPanels}</div>
      </section>

      <article class="us-panel">
        <div class="us-section-head market-rs-head">
          <div>
            <h2>${smallCap ? "RS 스몰캡" : "Relative Strength"}</h2>
            <p>${marketRsData.scoring?.description ?? ""}</p>
          </div>
          <div class="market-rs-summary-pills">
            <span class="market-rs-pill">As of ${marketRsData.updatedAt ?? "-"}</span>
            <span class="market-rs-pill">${rows.length} names</span>
            <span class="market-rs-pill">${rows.filter((row) => getMarketRsUniverseNewHigh(row, state.rsUniverse, "3m")).length} 3M RS highs</span>
            <span class="market-rs-pill">${rows.filter((row) => getMarketRsUniverseNewHigh(row, state.rsUniverse, "1y")).length} 1Y RS highs</span>
            <span class="market-rs-pill">${rows.filter((row) => getMarketRsPriceNewHigh(row, "3m")).length} 3M price highs</span>
            <span class="market-rs-pill">${rows.filter((row) => getMarketRsPriceNewHigh(row, "1y")).length} 1Y price highs</span>
            <span class="market-rs-pill">${getMarketRsBriefingSectorLabel(state.rsBriefingSector, briefingSectorData)}</span>
            <span class="market-rs-pill">Sorted 99 → 1</span>
          </div>
        </div>
        <div class="market-rs-controls">
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Universe</span>
            <div class="market-rs-chip-row">${universeChips}</div>
          </div>
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Filter</span>
            <div class="market-rs-chip-row">${filterChips}</div>
          </div>
          ${smallCap ? "" : `<div class="market-rs-control-block">
            <span class="market-rs-control-label">Daily Briefing Sector</span>
            <div class="market-rs-chip-row market-rs-briefing-sector-row">${briefingSectorChips}</div>
          </div>
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Market Cap</span>
            <div class="market-rs-chip-row">${marketCapChips}</div>
            <div class="market-rs-cap-custom">
              <label>
                <span>Min</span>
                <input type="text" inputmode="decimal" placeholder="ex. 5B" value="${state.rsCustomMarketCapMin}" data-rs-market-cap-min />
              </label>
              <label>
                <span>Max</span>
                <input type="text" inputmode="decimal" placeholder="optional" value="${state.rsCustomMarketCapMax}" data-rs-market-cap-max />
              </label>
              <button type="button" class="total-date-button" data-rs-market-cap-apply>Apply</button>
              <button type="button" class="total-date-button total-date-button-secondary" data-rs-market-cap-clear>Clear</button>
            </div>
          </div>`}
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">RS Score</span>
            <div class="market-rs-chip-row">${scoreChips}</div>
            <div class="market-rs-cap-custom">
              <label>
                <span>Min</span>
                <input type="number" inputmode="decimal" min="1" max="99" step="1" placeholder="ex. 80" value="${state.rsCustomScoreMin}" data-rs-score-min />
              </label>
              <label>
                <span>Max</span>
                <input type="number" inputmode="decimal" min="1" max="99" step="1" placeholder="optional" value="${state.rsCustomScoreMax}" data-rs-score-max />
              </label>
              <button type="button" class="total-date-button" data-rs-score-apply>Apply</button>
              <button type="button" class="total-date-button total-date-button-secondary" data-rs-score-clear>Clear</button>
            </div>
          </div>
        </div>
      </article>

      <section class="market-rs-layout market-rs-screening-layout">
        <article class="us-panel market-rs-leaders">
          <div class="us-section-head">
            <div>
              <h2>RS Leaders</h2>
              <p>${getMarketRsUniverseLabel(state.rsUniverse)} universe leaders by RS Rating. Showing ${leaderRows.length} names.</p>
            </div>
            <div class="market-rs-chip-row">${leaderSortChips}</div>
          </div>
          <div class="market-rs-card-grid">${leaderCards || '<p class="market-rs-empty">검색 결과가 없습니다.</p>'}</div>
          ${leaderCardMoreMarkup}
        </article>

        <div class="market-rs-search-row" data-rs-search-slot>
          <span class="market-rs-control-label">종목 검색</span>
        </div>

        <article class="us-panel market-rs-detail">
          <div class="us-section-head">
            <div>
              <h2>${selected?.ticker ?? "-"}</h2>
              <p>${selected?.name ?? "Select a ticker from the table or search box."}</p>
              ${selected?.isIndex ? `<p><a href="${selected.sourceUrl}" target="_blank" rel="noopener noreferrer">NTR USD 지수 · ${selected.asOfDate} · ${(selected.sourceUrl ?? "").includes("yahoo.com") ? `Yahoo Finance${selected.priceStatus === "provider_snapshot" ? " · 잠정 시세" : ""}` : (selected.sourceUrl ?? "").includes("msci.com") ? "MSCI 공식 EOD 종가" : "Investing.com / MSCI"}</a></p>` : ""}
            </div>
            <span class="market-rs-score-stack market-rs-detail-score-stack">
              <span class="market-rs-detail-score">${formatRsNumber(getMarketRsUniverseScore(selected ?? {}, state.rsUniverse))}</span>
              ${renderMarketRsProvisionalBadge(selected)}
            </span>
          </div>
          <div class="market-rs-metrics">
            <div class="market-rs-metric">
              <span>RS Rating</span>
              <strong>${formatRsNumber(getMarketRsUniverseScore(selected ?? {}, state.rsUniverse))}</strong>
            </div>
            <div class="market-rs-metric">
              <span>Market Cap</span>
              <strong>${formatMarketCapCompact(selected?.marketCap)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>RS_1W</span>
              <strong>${formatRsNumber(selected?.rsPeriods?.["1w"])}</strong>
            </div>
            <div class="market-rs-metric">
              <span>RS_2W</span>
              <strong>${formatRsNumber(selected?.rsPeriods?.["2w"])}</strong>
            </div>
            <div class="market-rs-metric">
              <span>RS_1M</span>
              <strong>${formatRsNumber(selected?.rsPeriods?.["1m"])}</strong>
            </div>
            <div class="market-rs-metric">
              <span>RS_3M</span>
              <strong>${formatRsNumber(selected?.rsPeriods?.["3m"])}</strong>
            </div>
            <div class="market-rs-metric">
              <span>RS_6M</span>
              <strong>${formatRsNumber(selected?.rsPeriods?.["6m"])}</strong>
            </div>
            <div class="market-rs-metric">
              <span>RS_12M</span>
              <strong>${formatRsNumber(selected?.rsPeriods?.["12m"])}</strong>
            </div>
            <div class="market-rs-metric">
              <span>ATR 21D %</span>
              <strong>${formatAtrPercent(selected?.atr21Pct)}</strong>
            </div>
          </div>
          <div class="market-rs-extension-panel">
            <div class="market-rs-extension-title">
              <strong>ATR Extension</strong>
              <span>Distance from 21 EMA and 50 SMA measured as gap % divided by 21D ATR%.</span>
            </div>
            <div class="market-rs-extension-grid">
              ${extensionMarkup || '<p class="market-rs-empty">Extension data will appear after the next RS data refresh.</p>'}
            </div>
          </div>
          ${renderMarketRsChartControls(selected, chartNavigationMarkup)}
          ${renderMarketRsChartPanels(selected)}
        </article>
      </section>

      <article class="us-panel market-rs-table-panel">
        <div class="us-section-head">
          <div>
            <h2>Full RS Table</h2>
            <p>Search from the top bar, filter by market-cap range, then click any row to inspect the stock-level daily RS trend.</p>
          </div>
        </div>
        <div class="market-rs-table-wrap">
          <table class="market-rs-table">
            <thead>
              <tr>
                <th>${renderMarketRsSortHeader("Ticker", "ticker")}</th>
                <th>${renderMarketRsSortHeader("Name", "name")}</th>
                <th>Briefing Sector</th>
                <th>${renderMarketRsSortHeader("Market Cap", "marketCap")}</th>
                <th>${renderMarketRsSortHeader("RS", "rs")}</th>
                <th>${renderMarketRsSortHeader("RS_1W", "rs1w")}</th>
                <th>${renderMarketRsSortHeader("RS_2W", "rs2w")}</th>
                <th>${renderMarketRsSortHeader("RS_1M", "rs1m")}</th>
                <th>${renderMarketRsSortHeader("RS_3M", "rs3m")}</th>
                <th>${renderMarketRsSortHeader("RS_6M", "rs6m")}</th>
                <th>${renderMarketRsSortHeader("ATR%", "atr21Pct")}</th>
                <th>${renderMarketRsSortHeader("52W Gap", "gap52w")}</th>
                <th>${renderMarketRsSortHeader("RS NH", "rsNewHigh")}</th>
                <th>${renderMarketRsSortHeader("Price NH", "priceNewHigh")}</th>
              </tr>
            </thead>
            <tbody data-rs-page="table">${tableRows || '<tr><td colspan="14">검색 결과가 없습니다.</td></tr>'}</tbody>
          </table>
        </div>
      </article>
    </section>
  `;

  mountMarketRsSearchBox();
  usOverviewRoot.querySelector("[data-rs-floor]")?.addEventListener("change", event => {
    state.rsExcludeUnder1B = event.target.checked;
    state.rsMonitorSelectedTicker = "";
    resetRsCardLimit();
    render();
  });
  for (const node of usOverviewRoot.querySelectorAll("[data-rs-page]")) {
    const page = listPages.get(node.dataset.rsPage);
    if (!page) continue;
    const scroll = node.closest(".market-rs-table-wrap") || node;
    function appendNext() {
      if (scroll.scrollTop + scroll.clientHeight < scroll.scrollHeight - 200) return;
      const end = Math.min(page.count + page.batch,page.total);
      node.insertAdjacentHTML("beforeend",page.html(page.count,end));
      page.count = end;
      if (end === page.total) scroll.removeEventListener("scroll",appendNext);
    }
    scroll.addEventListener("scroll",appendNext,{passive:true});
  }
  usOverviewRoot.querySelectorAll("[data-rs-small-cap]").forEach(button => {
    button.addEventListener("click", () => {
      state.rsSmallCapLimit = Number(button.dataset.rsSmallCap);
      state.rsMonitorSelectedTicker = "";
      resetRsCardLimit();
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-rs-universe]").forEach((button) => {
    button.addEventListener("click", () => {
      state.rsUniverse = button.dataset.rsUniverse;
      resetRsCardLimit();
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-rs-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.rsHistoryRange = button.dataset.rsRange;
      syncMarketRsChartRangeButtons();
      refreshMarketRsChartOnly();
    });
  });
  usOverviewRoot.querySelectorAll("[data-rs-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.rsFilter = button.dataset.rsFilter;
      resetRsCardLimit();
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-rs-briefing-sector]").forEach((button) => {
    button.addEventListener("click", () => {
      state.rsBriefingSector = button.dataset.rsBriefingSector || "all";
      state.rsSelectedTicker = "";
      resetRsCardLimit();
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-rs-market-cap]").forEach((button) => {
    button.addEventListener("click", () => {
      state.rsMarketCapRange = button.dataset.rsMarketCap || "all";
      state.rsCustomMarketCapMin = "";
      state.rsCustomMarketCapMax = "";
      state.rsSelectedTicker = "";
      resetRsCardLimit();
      render();
    });
  });
  const rsMarketCapMinInput = usOverviewRoot.querySelector("[data-rs-market-cap-min]");
  const rsMarketCapMaxInput = usOverviewRoot.querySelector("[data-rs-market-cap-max]");
  const rsMarketCapApplyButton = usOverviewRoot.querySelector("[data-rs-market-cap-apply]");
  const rsMarketCapClearButton = usOverviewRoot.querySelector("[data-rs-market-cap-clear]");
  if (rsMarketCapApplyButton && rsMarketCapMinInput && rsMarketCapMaxInput) {
    rsMarketCapApplyButton.addEventListener("click", () => {
      state.rsCustomMarketCapMin = rsMarketCapMinInput.value.trim();
      state.rsCustomMarketCapMax = rsMarketCapMaxInput.value.trim();
      state.rsSelectedTicker = "";
      resetRsCardLimit();
      render();
    });
  }
  if (rsMarketCapClearButton) {
    rsMarketCapClearButton.addEventListener("click", () => {
      state.rsCustomMarketCapMin = "";
      state.rsCustomMarketCapMax = "";
      state.rsMarketCapRange = "all";
      state.rsSelectedTicker = "";
      resetRsCardLimit();
      render();
    });
  }
  usOverviewRoot.querySelectorAll("[data-rs-score-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.rsScoreRange = button.dataset.rsScoreRange || "all";
      state.rsCustomScoreMin = "";
      state.rsCustomScoreMax = "";
      state.rsSelectedTicker = "";
      resetRsCardLimit();
      render();
    });
  });
  const rsScoreMinInput = usOverviewRoot.querySelector("[data-rs-score-min]");
  const rsScoreMaxInput = usOverviewRoot.querySelector("[data-rs-score-max]");
  const rsScoreApplyButton = usOverviewRoot.querySelector("[data-rs-score-apply]");
  const rsScoreClearButton = usOverviewRoot.querySelector("[data-rs-score-clear]");
  if (rsScoreApplyButton && rsScoreMinInput && rsScoreMaxInput) {
    rsScoreApplyButton.addEventListener("click", () => {
      state.rsCustomScoreMin = rsScoreMinInput.value.trim();
      state.rsCustomScoreMax = rsScoreMaxInput.value.trim();
      state.rsSelectedTicker = "";
      resetRsCardLimit();
      render();
    });
  }
  if (rsScoreClearButton) {
    rsScoreClearButton.addEventListener("click", () => {
      state.rsCustomScoreMin = "";
      state.rsCustomScoreMax = "";
      state.rsScoreRange = "all";
      state.rsSelectedTicker = "";
      resetRsCardLimit();
      render();
    });
  }
  const rsNewHighBriefingToggle = usOverviewRoot.querySelector("[data-rs-new-high-briefing-only]");
  if (rsNewHighBriefingToggle) {
    rsNewHighBriefingToggle.addEventListener("change", () => {
      state.rsNewHighBriefingOnly = rsNewHighBriefingToggle.checked;
      render();
    });
  }
  const rsNewHighLargeCapToggle = usOverviewRoot.querySelector("[data-rs-new-high-large-cap]");
  if (rsNewHighLargeCapToggle) {
    rsNewHighLargeCapToggle.addEventListener("change", () => {
      state.rsNewHighLargeCapOnly = rsNewHighLargeCapToggle.checked;
      render();
    });
  }
  const rsPeriodBriefingToggle = usOverviewRoot.querySelector("[data-rs-period-briefing-only]");
  if (rsPeriodBriefingToggle) {
    rsPeriodBriefingToggle.addEventListener("change", () => {
      state.rsPeriodLeadersBriefingOnly = rsPeriodBriefingToggle.checked;
      render();
    });
  }
  const rsPeriodLargeCapToggle = usOverviewRoot.querySelector("[data-rs-period-large-cap]");
  if (rsPeriodLargeCapToggle) {
    rsPeriodLargeCapToggle.addEventListener("change", () => {
      state.rsPeriodLeadersLargeCapOnly = rsPeriodLargeCapToggle.checked;
      render();
    });
  }
  usOverviewRoot.querySelectorAll("[data-rs-leader-sort]").forEach((button) => {
    button.addEventListener("click", () => {
      state.rsLeaderSort = button.dataset.rsLeaderSort || "rs";
      resetRsCardLimit();
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-rs-chart-series]").forEach((button) => {
    button.addEventListener("click", () => {
      const seriesKey = button.dataset.rsChartSeries;
      if (!seriesKey) {
        return;
      }
      state.rsChartSeries = {
        ...state.rsChartSeries,
        [seriesKey]: !isMarketRsChartSeriesVisible(seriesKey),
      };
      syncMarketRsChartSeriesButtons();
      refreshMarketRsChartOnly();
    });
  });
  usOverviewRoot.querySelectorAll("[data-rs-price-chart-type]").forEach((button) => {
    button.addEventListener("click", () => {
      const chartType = button.dataset.rsPriceChartType;
      if (!MARKET_RS_PRICE_CHART_TYPES.some((item) => item.key === chartType)) {
        return;
      }
      state.rsPriceChartType = chartType;
      syncMarketRsPriceChartTypeButtons();
      refreshMarketRsChartOnly();
    });
  });
  const rsVolumeToggle = usOverviewRoot.querySelector("[data-rs-volume-toggle]");
  if (rsVolumeToggle) {
    rsVolumeToggle.addEventListener("change", () => {
      state.rsVolumeVisible = rsVolumeToggle.checked;
      render();
    });
  }
  usOverviewRoot.querySelectorAll("[data-rs-chart-navigate]").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.rsChartNavigate;
      const ticker = chartNavigation[direction];
      if (!ticker) return;
      state.rsMonitorSelectedTicker = "";
      state.rsSelectedTicker = ticker;
      renderMarketRsSelectionPreservingScroll();
      usOverviewRoot.querySelector(`[data-rs-chart-navigate="${direction}"]:not(:disabled)`)?.focus({ preventScroll: true });
    });
  });
  usOverviewRoot.querySelectorAll("[data-rs-chart-zoom]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!marketRsDetailChart) {
        return;
      }
      const action = button.dataset.rsChartZoom;
      if (action === "reset" && typeof marketRsDetailChart.resetZoom === "function") {
        marketRsDetailChart.resetZoom();
        fitMarketRsChartYToVisible(marketRsDetailChart);
        syncMarketRsVolumeChartX(marketRsDetailChart);
      } else if (action === "in") {
        zoomMarketRsChartToLatest("in");
      } else if (action === "out") {
        zoomMarketRsChartToLatest("out");
      }
    });
  });
  usOverviewRoot.querySelectorAll("[data-rs-sort]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextSortKey = button.dataset.rsSort;
      if (state.rsTableSortKey === nextSortKey) {
        state.rsTableSortDirection = state.rsTableSortDirection === "asc" ? "desc" : "asc";
      } else {
        state.rsTableSortKey = nextSortKey;
        state.rsTableSortDirection = nextSortKey === "ticker" || nextSortKey === "name" ? "asc" : "desc";
      }
      render();
    });
  });
  const rsShowMoreButton = usOverviewRoot.querySelector("[data-rs-show-more]");
  if (rsShowMoreButton) {
    rsShowMoreButton.addEventListener("click", () => {
      state.rsVisibleCardCount = Math.min(
        leaderRows.length,
        Math.max(RS_CARD_BATCH_SIZE, Number(state.rsVisibleCardCount) || RS_CARD_BATCH_SIZE) + RS_CARD_BATCH_SIZE,
      );
      render();
    });
  }
  usOverviewRoot.querySelector(".market-rs-overview").addEventListener("click", event => {
      const element = event.target.closest("[data-rs-ticker]");
      if (!element) return;
      if (element.hasAttribute("data-rs-monitor-item")) {
        state.rsMonitorSelectedTicker = element.dataset.rsTicker;
      }
      state.rsSelectedTicker = element.dataset.rsTicker;
      renderMarketRsSelectionPreservingScroll();
  });

  const detailCanvas = usOverviewRoot.querySelector('[data-rs-chart="detail"]');
  if (detailCanvas && selected) {
    createMarketRsChart(detailCanvas, selected);
    createMarketRsVolumeChart(usOverviewRoot.querySelector('[data-rs-chart="volume"]'), selected);
    createMarketRsMddChart(usOverviewRoot.querySelector('[data-rs-chart="mdd"]'), selected);
    createMarketRsAtrChart(usOverviewRoot.querySelector('[data-rs-chart="atr"]'), selected);
  }
}

function getTrendScoreUniverseLabel(key = state.trendScoreUniverse) {
  return marketTrendScoreData.universes?.[key]?.label ?? key;
}

function getTrendScoreRows() {
  return marketTrendScoreData.rows?.[state.trendScoreUniverse] ?? [];
}

function getTrendScoreBriefingSectorLabel(sectorKey, sectorData = getMarketRsBriefingSectorData()) {
  if (sectorKey === "indices") {
    return "지수";
  }
  if (sectorKey === "all") {
    return "All Trend";
  }
  if (sectorKey === "briefingAll") {
    return "Daily Briefing 전체";
  }
  return sectorData.groups.find((sector) => sector.key === sectorKey)?.label ?? "Daily Briefing";
}

function matchesTrendScoreBriefingSector(row, sectorData) {
  if (state.trendScoreBriefingSector === "indices") {
    return row.isIndex === true;
  }
  if (state.trendScoreBriefingSector === "all") {
    return true;
  }
  if (state.trendScoreBriefingSector === "briefingAll") {
    return sectorData.allTickers.includes(row.ticker);
  }
  const sector = sectorData.groups.find((item) => item.key === state.trendScoreBriefingSector);
  if (!sector) {
    return true;
  }
  return sector.tickers.includes(row.ticker);
}

function getVisibleTrendScoreRows(briefingSectorData = getMarketRsBriefingSectorData()) {
  const query = normalizeMarketTickerSearch(state.query);
  const rows = getTrendScoreRows().filter((row) => {
    if (!matchesTrendScoreCapRange(row)) {
      return false;
    }
    if (!matchesTrendScoreScoreRange(row)) {
      return false;
    }
    if (!matchesTrendScoreClimaxRange(row)) {
      return false;
    }
    if (!matchesTrendScoreBriefingSector(row, briefingSectorData)) {
      return false;
    }
    if (!query) {
      return true;
    }
    return marketTickerSearchTerms(row.ticker, row.name).some((term) => term.includes(query));
  });
  return sortTrendScoreRows(rows);
}

function getSelectedTrendScoreRow(rows) {
  return rows.find((row) => row.ticker === state.trendScoreSelectedTicker) ?? rows[0] ?? null;
}

function getTrendScoreSortValue(row, sortKey) {
  switch (sortKey) {
    case "ticker":
      return row.ticker ?? "";
    case "name":
      return row.name ?? "";
    case "marketCap":
      return row.marketCap ?? Number.NEGATIVE_INFINITY;
    case "score":
      return row.score ?? Number.NEGATIVE_INFINITY;
    case "rank":
      return row.rank ?? Number.POSITIVE_INFINITY;
    case "rankChange":
      return row.rankChange ?? Number.NEGATIVE_INFINITY;
    case "rsRating":
      return row.rsRating ?? Number.NEGATIVE_INFINITY;
    case "climaxScore":
      return row.climaxScore ?? Number.NEGATIVE_INFINITY;
    case "absoluteScore":
      return row.absoluteScore ?? Number.NEGATIVE_INFINITY;
    case "relativeScore":
      return row.relativeScore ?? Number.NEGATIVE_INFINITY;
    case "momentumScore":
      return row.momentumScore ?? Number.NEGATIVE_INFINITY;
    case "atr21Pct":
      return row.atr21Pct ?? Number.NEGATIVE_INFINITY;
    case "deviation50Pct":
      return row.deviation50Pct ?? Number.NEGATIVE_INFINITY;
    default:
      return row.rank ?? Number.POSITIVE_INFINITY;
  }
}

function sortTrendScoreRows(rows) {
  const direction = state.trendScoreTableSortDirection === "asc" ? 1 : -1;
  const sortKey = state.trendScoreTableSortKey ?? "rank";
  return [...rows].sort((left, right) => {
    const leftValue = getTrendScoreSortValue(left, sortKey);
    const rightValue = getTrendScoreSortValue(right, sortKey);
    if (typeof leftValue === "string" || typeof rightValue === "string") {
      const comparison = String(leftValue).localeCompare(String(rightValue));
      if (comparison !== 0) {
        return comparison * direction;
      }
    } else if (leftValue !== rightValue) {
      return (leftValue < rightValue ? -1 : 1) * direction;
    }
    const leftRank = left.rank ?? Number.POSITIVE_INFINITY;
    const rightRank = right.rank ?? Number.POSITIVE_INFINITY;
    if (leftRank !== rightRank) {
      return leftRank - rightRank;
    }
    return String(left.ticker ?? "").localeCompare(String(right.ticker ?? ""));
  });
}

function renderTrendScoreSortHeader(label, sortKey) {
  const active = state.trendScoreTableSortKey === sortKey;
  const arrow = !active ? "" : state.trendScoreTableSortDirection === "asc" ? " ↑" : " ↓";
  return `<button type="button" class="market-rs-sort${active ? " active" : ""}" data-trend-score-sort="${sortKey}">${label}${arrow}</button>`;
}

function renderTrendLeaderSortButton(label, sortKey) {
  const active = state.trendScoreTableSortKey === sortKey;
  const arrow = active ? (state.trendScoreTableSortDirection === "asc" ? "↑" : "↓") : "↕";
  return `
    <button
      type="button"
      class="market-rs-chip trend-score-leader-sort${active ? " active" : ""}"
      data-trend-score-sort="${sortKey}"
      aria-pressed="${active ? "true" : "false"}"
    >
      <span>${label}</span>
      <b>${arrow}</b>
    </button>
  `;
}

function formatTrendRank(value) {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) {
    return "-";
  }
  return `#${Number(value).toFixed(0)}`;
}

function formatTrendChange(value, unit = "") {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) {
    return "-";
  }
  if (Number(value) === 0) {
    return "0";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(0)}${unit}`;
}

function formatTrendSignedPercent(value) {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(2)}%`;
}

function formatTrendList(items) {
  if (!Array.isArray(items) || !items.length) {
    return "-";
  }
  return items.join(", ");
}

function createTrendScoreChart(canvas, row) {
  if (typeof Chart === "undefined" || !row) {
    return;
  }
  const universeKey = state.trendScoreUniverse;
  const history = marketTrendScoreData.histories?.[universeKey]?.[row.ticker];
  const labels = marketTrendScoreData.historyDates ?? [];
  if (!history || !labels.length) {
    return;
  }
  const minStart = labels[0];
  const latestDate = labels[labels.length - 1];
  const startDate = shiftDateByRange(latestDate, state.trendScoreRange, minStart, labels);
  const startIndex = Math.max(0, labels.findIndex((label) => label >= startDate));
  const selectedLabels = labels.slice(startIndex);
  const selectedRanks = (history.rank ?? []).slice(startIndex);
  const selectedScores = (history.score ?? []).slice(startIndex);
  const selectedClimaxScores = (history.climaxScore ?? []).slice(startIndex);
  const rankValues = selectedRanks.filter((value) => Number.isFinite(value));
  const maxRank = rankValues.length ? Math.max(...rankValues) : Math.max(20, row.rank ?? 20);
  const rankAxisMax = Math.min(Math.max(20, Math.ceil(maxRank / 10) * 10), getTrendScoreRows().length || 100);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: selectedLabels,
      datasets: [
        {
          label: "Rank",
          data: selectedRanks,
          borderColor: "#15803d",
          backgroundColor: "#15803d",
          borderWidth: 2.6,
          tension: 0.16,
          pointRadius: 1.8,
          pointHoverRadius: 4,
          yAxisID: "y",
        },
        {
          label: "Trend Score",
          data: selectedScores,
          borderColor: "#111827",
          backgroundColor: "#111827",
          borderWidth: 2,
          tension: 0.16,
          pointRadius: 1.8,
          pointHoverRadius: 4,
          yAxisID: "y1",
        },
        {
          label: "Climax Score",
          data: selectedClimaxScores,
          borderColor: "#f97316",
          backgroundColor: "#f97316",
          borderWidth: 2,
          tension: 0.16,
          pointRadius: 1.8,
          pointHoverRadius: 4,
          yAxisID: "y1",
        },
      ].filter((dataset) => !row.isIndex || dataset.yAxisID !== "y"),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => {
              if (context.dataset.yAxisID === "y") {
                return `Rank: ${formatTrendRank(context.parsed.y)}`;
              }
              return `${context.dataset.label}: ${formatRsNumber(context.parsed.y)}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            const indexes = getMacroTickIndexes(selectedLabels, state.trendScoreRange, axis.chart.width);
            axis.ticks = indexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8a8a83",
            autoSkip: false,
            maxRotation: 0,
            callback: (_, index, ticks) => {
              const labelIndex = ticks?.[index]?.value;
              return formatRangeAxisDate(selectedLabels[labelIndex], state.trendScoreRange);
            },
          },
        },
        y: {
          display: !row.isIndex,
          position: "left",
          reverse: true,
          min: 1,
          max: rankAxisMax,
          grid: { color: "rgba(28,28,26,0.08)" },
          ticks: {
            color: "#15803d",
            callback: (value) => `#${value}`,
          },
        },
        y1: {
          position: "right",
          min: 0,
          max: 10,
          grid: { drawOnChartArea: Boolean(row.isIndex) },
          ticks: { color: "#111827", stepSize: 2 },
        },
      },
    },
  });
  charts.push(chart);
}

function getTrendScoreClimaxSnapshot(row) {
  const history = marketTrendScoreData.histories?.[state.trendScoreUniverse]?.[row?.ticker];
  const values = Array.isArray(history?.climaxScore) ? history.climaxScore : [];
  const toFiniteNumber = (value) => {
    if (value === null || value === undefined || value === "") return null;
    const numericValue = Number(value);
    return Number.isFinite(numericValue) ? numericValue : null;
  };
  let latestIndex = -1;
  for (let index = values.length - 1; index >= 0; index -= 1) {
    if (toFiniteNumber(values[index]) !== null) {
      latestIndex = index;
      break;
    }
  }
  if (latestIndex < 0) {
    return { current: toFiniteNumber(row?.climaxScore), previous: null };
  }
  let previous = null;
  for (let index = latestIndex - 1; index >= 0; index -= 1) {
    const value = toFiniteNumber(values[index]);
    if (value !== null) {
      previous = value;
      break;
    }
  }
  return { current: toFiniteNumber(values[latestIndex]), previous };
}

function getTrendScoreClimaxSignals(rows) {
  const snapshots = rows
    .map((row) => ({ row, ...getTrendScoreClimaxSnapshot(row) }))
    .filter((item) => Number.isFinite(item.current));
  const sortByRisk = (left, right) => (
    right.current - left.current
    || (right.row.score ?? Number.NEGATIVE_INFINITY) - (left.row.score ?? Number.NEGATIVE_INFINITY)
    || (left.row.rank ?? Number.POSITIVE_INFINITY) - (right.row.rank ?? Number.POSITIVE_INFINITY)
  );
  return {
    highRisk: snapshots.filter((item) => item.current >= 8).sort(sortByRisk),
    extension: snapshots.filter((item) => item.current >= 4 && item.current < 8).sort(sortByRisk),
    newToday: snapshots
      .filter((item) => item.current >= 4 && Number.isFinite(item.previous) && item.previous < 4)
      .sort(sortByRisk),
  };
}

function renderTrendScoreSignalList(items, briefingSectorData, emptyText) {
  if (!items.length) {
    return `<p class="trend-signal-empty">${emptyText}</p>`;
  }
  return items
    .map(({ row, current }) => {
      const sector = formatMarketRsBriefingSectorLabels(row, briefingSectorData, 1);
      const flags = Array.isArray(row.climaxFlags) && row.climaxFlags.length
        ? escapeHtml(row.climaxFlags.join(" · "))
        : "과열 플래그 없음";
      return `
        <button type="button" class="trend-signal-item" data-trend-score-ticker="${row.ticker}">
          <span class="trend-signal-rank">${formatTrendRank(row.rank)}</span>
          <span class="trend-signal-identity">
            <b>${row.ticker}</b>
            <small>${escapeHtml(row.name)} · ${escapeHtml(sector)} · Trend ${formatRsNumber(row.score)}/10</small>
            <em>${flags}</em>
          </span>
          <strong>${formatRsNumber(current)}</strong>
        </button>
      `;
    })
    .join("");
}

function renderMarketTrendScoreOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");

  const briefingSectorData = getMarketRsBriefingSectorData();
  if (
    state.trendScoreBriefingSector !== "all" &&
    state.trendScoreBriefingSector !== "briefingAll" &&
    state.trendScoreBriefingSector !== "indices" &&
    !briefingSectorData.groups.some((sector) => sector.key === state.trendScoreBriefingSector)
  ) {
    state.trendScoreBriefingSector = "briefingAll";
  }
  const rows = getVisibleTrendScoreRows(briefingSectorData);
  const climaxSignals = getTrendScoreClimaxSignals(rows);
  const selected = getSelectedTrendScoreRow(rows);
  if (selected) {
    state.trendScoreSelectedTicker = selected.ticker;
  }

  const universeChips = Object.entries(marketTrendScoreData.universes ?? {})
    .map(
      ([key, meta]) => `
        <button
          type="button"
          class="market-rs-chip${state.trendScoreUniverse === key ? " active" : ""}"
          data-trend-score-universe="${key}"
        >${meta.label}</button>
      `,
    )
    .join("");
  const briefingSectorChips = [
    { key: "all", label: "All Trend", count: getTrendScoreRows().length },
    { key: "briefingAll", label: "Daily Briefing 전체", count: briefingSectorData.allTickers.length },
    { key: "indices", label: "지수", count: (marketTrendScoreData.rows?.all ?? []).filter((row) => row.isIndex).length },
    ...briefingSectorData.groups.map((sector) => ({
      key: sector.key,
      label: sector.label,
      count: sector.tickers.length,
    })),
  ]
    .map(
      (sector) => `
        <button
          type="button"
          class="market-rs-chip market-rs-sector-chip${state.trendScoreBriefingSector === sector.key ? " active" : ""}"
          data-trend-score-briefing-sector="${sector.key}"
        >${sector.label}<small>${sector.count}</small></button>
      `,
    )
    .join("");
  const marketCapChips = MARKET_RS_CAP_RANGES.map(
    (range) => `
      <button
        type="button"
        class="market-rs-chip${state.trendScoreMarketCapRange === range.key ? " active" : ""}"
        data-trend-score-market-cap="${range.key}"
      >${range.label}</button>
    `,
  ).join("");
  const scoreChips = TREND_SCORE_RANGES.map(
    (range) => `
      <button
        type="button"
        class="market-rs-chip${state.trendScoreScoreRange === range.key ? " active" : ""}"
        data-trend-score-score-range="${range.key}"
      >${range.label}</button>
    `,
  ).join("");
  const climaxChips = CLIMAX_SCORE_RANGES.map(
    (range) => `
      <button
        type="button"
        class="market-rs-chip${state.trendScoreClimaxRange === range.key ? " active" : ""}"
        data-trend-score-climax-range="${range.key}"
      >${range.label}</button>
    `,
  ).join("");
  const leaderSortControls = [
    ["Score", "score"],
    ["Market Cap", "marketCap"],
    ["Climax", "climaxScore"],
  ]
    .map(([label, sortKey]) => renderTrendLeaderSortButton(label, sortKey))
    .join("");
  const trendScoreCardLimit = ENABLE_TREND_SCORE_LIMITED_CARDS
    ? Math.max(TREND_SCORE_CARD_BATCH_SIZE, Number(state.trendScoreVisibleCardCount) || TREND_SCORE_CARD_BATCH_SIZE)
    : rows.length;
  const trendScoreCardRows = ENABLE_TREND_SCORE_LIMITED_CARDS ? rows.slice(0, trendScoreCardLimit) : rows;
  const hasMoreTrendScoreCards = ENABLE_TREND_SCORE_LIMITED_CARDS && trendScoreCardRows.length < rows.length;
  const leaderCards = trendScoreCardRows
    .map(
      (row) => `
        <button
          type="button"
          class="market-rs-card${state.trendScoreSelectedTicker === row.ticker ? " active" : ""}"
          data-trend-score-ticker="${row.ticker}"
        >
          <div class="market-rs-card-top">
            <span class="market-rs-card-ticker">${row.ticker}</span>
            <span class="market-rs-card-score">${formatTrendRank(row.rank)}</span>
          </div>
          <p class="market-rs-card-name">${row.name}</p>
          <p class="market-rs-card-cap">${formatMarketCapCompact(row.marketCap)}</p>
          <div class="market-rs-card-meta">
            <span>Score</span>
            <strong>${formatRsNumber(row.score)}</strong>
          </div>
          <div class="market-rs-card-meta">
            <span>RS Trend</span>
            <strong>${formatRsNumber(row.relativeScore)}/4</strong>
          </div>
          <div class="market-rs-card-meta">
            <span>Climax</span>
            <strong>${formatRsNumber(row.climaxScore)}</strong>
          </div>
          <div class="market-rs-flag">${row.zone ?? "-"}</div>
        </button>
      `,
    )
    .join("");
  const leaderCardMoreMarkup = hasMoreTrendScoreCards
    ? `
      <div class="trend-score-card-more">
        <span>${trendScoreCardRows.length} / ${rows.length} names</span>
        <button type="button" class="total-date-button" data-trend-score-show-more>더 보기 +${Math.min(TREND_SCORE_CARD_BATCH_SIZE, rows.length - trendScoreCardRows.length)}</button>
      </div>
    `
    : ENABLE_TREND_SCORE_LIMITED_CARDS && rows.length
      ? `<p class="market-rs-empty trend-score-card-count">${rows.length} names all loaded.</p>`
      : "";
  const tableRows = rows
    .map(
      (row) => `
        <tr data-trend-score-ticker="${row.ticker}">
          <td>${formatTrendRank(row.rank)}</td>
          <td>${row.ticker}</td>
          <td>${row.name}</td>
          <td>${formatMarketCapCompact(row.marketCap)}</td>
          <td>${formatRsNumber(row.score)}</td>
          <td>${formatTrendChange(row.rankChange)}</td>
          <td>${formatRsNumber(row.absoluteScore)}/4</td>
          <td>${formatRsNumber(row.relativeScore)}/4</td>
          <td>${formatRsNumber(row.momentumScore)}/2</td>
          <td>${formatRsNumber(row.climaxScore)}</td>
          <td>${formatRsNumber(row.rsRating)}</td>
          <td>${formatAtrPercent(row.atr21Pct)}</td>
          <td>${formatTrendSignedPercent(row.deviation50Pct)}</td>
          <td>${formatTrendList(row.climaxFlags)}</td>
          <td>${row.state ?? "-"}</td>
        </tr>
      `,
    )
    .join("");
  const signalMonitorMarkup = `
    <section class="trend-signal-monitor" aria-label="Climax Signals">
      <div class="trend-signal-head">
        <div>
          <span>EG TREND SCORE · SIGNAL MONITOR</span>
          <h2>Climax Signals</h2>
          <p>Daily Briefing 종목 안에서 과열과 확장 위험, 오늘 새롭게 발생한 신호를 구분합니다.</p>
        </div>
        <div class="trend-signal-summary">
          <span class="is-risk">${climaxSignals.highRisk.length} High Risk</span>
          <span class="is-extension">${climaxSignals.extension.length} Extension</span>
          <span class="is-new">${climaxSignals.newToday.length} New Today</span>
          <small>As of ${marketTrendScoreData.updatedAt ?? "-"}</small>
        </div>
      </div>
      <div class="trend-signal-grid">
        <article class="trend-signal-panel is-risk">
          <div class="trend-signal-panel-head">
            <div><h3>Climax Risk</h3><p>점수 8+ · 급등/과열 신호가 복합 발생</p></div>
            <b>${climaxSignals.highRisk.length}</b>
          </div>
          <div class="trend-signal-list">${renderTrendScoreSignalList(climaxSignals.highRisk, briefingSectorData, "해당 종목이 없습니다.")}</div>
        </article>
        <article class="trend-signal-panel is-extension">
          <div class="trend-signal-panel-head">
            <div><h3>Extension Watch</h3><p>점수 4-7 · 추세는 유지되나 과열 경계</p></div>
            <b>${climaxSignals.extension.length}</b>
          </div>
          <div class="trend-signal-list">${renderTrendScoreSignalList(climaxSignals.extension, briefingSectorData, "현재 확장 경계 종목이 없습니다.")}</div>
        </article>
        <article class="trend-signal-panel is-new">
          <div class="trend-signal-panel-head">
            <div><h3>New Signal Today</h3><p>전일 4점 미만에서 오늘 처음 4점 이상</p></div>
            <b>${climaxSignals.newToday.length}</b>
          </div>
          <div class="trend-signal-list">${renderTrendScoreSignalList(climaxSignals.newToday, briefingSectorData, "오늘 새로 발생한 신호가 없습니다.")}</div>
        </article>
      </div>
    </section>
  `;

  usOverviewRoot.innerHTML = `
    <section class="market-rs-overview trend-score-overview">
      <article class="us-panel">
        <div class="us-section-head market-rs-head">
          <div>
            <h2>추세스코어</h2>
            <p>${marketTrendScoreData.scoring?.description ?? ""}</p>
          </div>
          <div class="market-rs-summary-pills">
            <span class="market-rs-pill">As of ${marketTrendScoreData.updatedAt ?? "-"}</span>
            <span class="market-rs-pill">${getTrendScoreUniverseLabel()}</span>
            <span class="market-rs-pill">${getTrendScoreBriefingSectorLabel(state.trendScoreBriefingSector, briefingSectorData)}</span>
            <span class="market-rs-pill">${rows.length} names</span>
          </div>
        </div>
        <div class="market-rs-controls">
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Universe</span>
            <div class="market-rs-chip-row">${universeChips}</div>
          </div>
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Daily Briefing Sector</span>
            <div class="market-rs-chip-row market-rs-briefing-sector-row">${briefingSectorChips}</div>
          </div>
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Market Cap</span>
            <div class="market-rs-chip-row">${marketCapChips}</div>
            <div class="market-rs-cap-custom">
              <label>
                <span>Min</span>
                <input type="text" inputmode="decimal" placeholder="ex. 5B" value="${state.trendScoreCustomMarketCapMin}" data-trend-score-market-cap-min />
              </label>
              <label>
                <span>Max</span>
                <input type="text" inputmode="decimal" placeholder="optional" value="${state.trendScoreCustomMarketCapMax}" data-trend-score-market-cap-max />
              </label>
              <button type="button" class="total-date-button" data-trend-score-market-cap-apply>Apply</button>
              <button type="button" class="total-date-button total-date-button-secondary" data-trend-score-market-cap-clear>Clear</button>
            </div>
          </div>
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Trend Score</span>
            <div class="market-rs-chip-row">${scoreChips}</div>
            <div class="market-rs-cap-custom">
              <label>
                <span>Min</span>
                <input type="number" inputmode="decimal" min="0" max="10" step="0.1" placeholder="ex. 8" value="${state.trendScoreCustomScoreMin}" data-trend-score-score-min />
              </label>
              <label>
                <span>Max</span>
                <input type="number" inputmode="decimal" min="0" max="10" step="0.1" placeholder="optional" value="${state.trendScoreCustomScoreMax}" data-trend-score-score-max />
              </label>
              <button type="button" class="total-date-button" data-trend-score-score-apply>Apply</button>
              <button type="button" class="total-date-button total-date-button-secondary" data-trend-score-score-clear>Clear</button>
            </div>
          </div>
          <div class="market-rs-control-block">
            <span class="market-rs-control-label">Climax Score</span>
            <div class="market-rs-chip-row">${climaxChips}</div>
            <div class="market-rs-cap-custom">
              <label>
                <span>Min</span>
                <input type="number" inputmode="decimal" min="0" step="1" placeholder="ex. 4" value="${state.trendScoreCustomClimaxMin}" data-trend-score-climax-min />
              </label>
              <label>
                <span>Max</span>
                <input type="number" inputmode="decimal" min="0" step="1" placeholder="optional" value="${state.trendScoreCustomClimaxMax}" data-trend-score-climax-max />
              </label>
              <button type="button" class="total-date-button" data-trend-score-climax-apply>Apply</button>
              <button type="button" class="total-date-button total-date-button-secondary" data-trend-score-climax-clear>Clear</button>
            </div>
          </div>
        </div>
      </article>

      ${signalMonitorMarkup}

      <section class="market-rs-layout market-rs-screening-layout trend-score-layout">
        <article class="us-panel market-rs-leaders">
          <div class="us-section-head">
            <div>
              <h2>Trend Leaders</h2>
              <p>${getTrendScoreUniverseLabel()} / ${getTrendScoreBriefingSectorLabel(state.trendScoreBriefingSector, briefingSectorData)} ranked by 10-point trend score and tie-breakers.</p>
            </div>
            <div class="trend-score-leader-sortbar" aria-label="Trend leader sort">
              ${leaderSortControls}
            </div>
          </div>
          <div class="market-rs-card-grid trend-score-card-grid">${leaderCards || '<p class="market-rs-empty">검색 결과가 없습니다.</p>'}</div>
          ${leaderCardMoreMarkup}
        </article>

        <div class="market-rs-search-row" data-rs-search-slot>
          <span class="market-rs-control-label">종목 검색</span>
        </div>

        <article class="us-panel market-rs-detail">
          <div class="us-section-head">
            <div>
              <h2>${selected?.ticker ?? "-"}</h2>
              <p>${selected?.name ?? "Select a ticker from the table or search box."}${selected?.isIndex ? ` · ${selected.asOfDate}${selected.priceStatus === "provider_snapshot" ? " · Yahoo Finance 잠정 시세" : ""}` : ""}</p>
            </div>
            <span class="market-rs-detail-score">${formatRsNumber(selected?.score)}</span>
          </div>
          <div class="market-rs-metrics">
            <div class="market-rs-metric">
              <span>Rank</span>
              <strong>${formatTrendRank(selected?.rank)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>Rank Δ</span>
              <strong>${formatTrendChange(selected?.rankChange)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>Score</span>
              <strong>${formatRsNumber(selected?.score)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>Abs / RS / Mo</span>
              <strong>${formatRsNumber(selected?.absoluteScore)}/${formatRsNumber(selected?.relativeScore)}/${formatRsNumber(selected?.momentumScore)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>Climax</span>
              <strong>${formatRsNumber(selected?.climaxScore)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>Price</span>
              <strong>${selected?.isIndex ? `${Number(selected.price).toFixed(2)} pt` : formatUsStockPrice(selected?.price)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>50DMA Gap</span>
              <strong>${formatTrendSignedPercent(selected?.deviation50Pct)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>ATR 21D %</span>
              <strong>${formatAtrPercent(selected?.atr21Pct)}</strong>
            </div>
            <div class="market-rs-metric">
              <span>Base Weight</span>
              <strong>${formatTrendSignedPercent(selected?.baseWeightPct)}</strong>
            </div>
            ${selected?.scoreBasis === "available-history-provisional" ? `
              <div class="market-rs-metric">
                <span>Score Basis</span>
                <strong>${selected.historySessions ?? "-"}D provisional</strong>
              </div>
            ` : ""}
          </div>
          <div class="market-rs-extension-panel">
            <div class="market-rs-extension-title">
              <strong>Scoring Logic</strong>
              <span>① Price/50DMA/200DMA 4점 + ② 벤치마크 대비 RS 라인 추세 4점 + ③ 단기 모멘텀 2점. Climax는 OHLCV 기반 급등, 21EMA/ATR Extension 과열, 거래량 확장, 갭상승, 일중반전, Stalling, Shellac을 별도로 점검합니다.</span>
            </div>
            <div class="market-rs-extension-grid">
              <article class="market-rs-extension-card">
                <div class="market-rs-extension-head"><strong>Absolute</strong><b>${formatRsNumber(selected?.absoluteScore)}/4</b></div>
                <div class="market-rs-extension-stats"><span>20DMA gap <strong>${formatTrendSignedPercent(selected?.deviation20Pct)}</strong></span><span>200DMA gap <strong>${formatTrendSignedPercent(selected?.deviation200Pct)}</strong></span></div>
              </article>
              <article class="market-rs-extension-card">
                <div class="market-rs-extension-head"><strong>Relative</strong><b>${formatRsNumber(selected?.relativeScore)}/4</b></div>
                <div class="market-rs-extension-stats"><span>RS Rating <strong>${formatRsNumber(selected?.rsRating)}</strong></span><span>State <strong>${selected?.state ?? "-"}</strong></span></div>
              </article>
              <article class="market-rs-extension-card">
                <div class="market-rs-extension-head"><strong>ATR Ext</strong><b>${formatAtrMultiple(selected?.atrExt50)}</b></div>
                <div class="market-rs-extension-stats"><span>10EMA <strong>${formatAtrMultiple(selected?.atrExt10)}</strong></span><span>20DMA <strong>${formatAtrMultiple(selected?.atrExt20)}</strong></span><span>200DMA <strong>${formatAtrMultiple(selected?.atrExt200)}</strong></span></div>
              </article>
              <article class="market-rs-extension-card${Number(selected?.climaxScore) >= 4 ? " is-stretched" : ""}">
                <div class="market-rs-extension-head"><strong>Climax</strong><b>${formatRsNumber(selected?.climaxScore)}</b></div>
                <div class="market-rs-extension-stats"><span>Flags <strong>${formatTrendList(selected?.climaxFlags)}</strong></span><span>Extended <strong>${formatTrendList(selected?.extendedFlags)}</strong></span></div>
              </article>
            </div>
          </div>
          <div class="market-rs-chip-row" role="group" aria-label="추세 차트 기간">
            ${(marketTrendScoreData.ranges ?? []).map((range) => `
              <button type="button" class="market-rs-chip${state.trendScoreRange === range.key ? " active" : ""}"
                data-trend-score-history-range="${range.key}" aria-pressed="${state.trendScoreRange === range.key}">${range.label}</button>
            `).join("")}
          </div>
          <div class="chart-wrap market-rs-chart-wrap">
            <canvas data-trend-score-chart="detail"></canvas>
          </div>
          <p class="market-rs-chart-caption">${selected?.isIndex ? "지수는 종목 순위에서 제외 · Climax: 거래량 없는 종가 기반" : "Left axis: daily rank, inverted so #1 is at the top. Right axis: 0-10 trend and climax scores. Hover shows the exact date."}</p>
        </article>
      </section>

      <article class="us-panel market-rs-table-panel">
        <div class="us-section-head">
          <div>
            <h2>Full Trend Score Table</h2>
            <p>Search from the top bar, switch NASDAQ100/S&P500, then click any row to inspect daily rank history.</p>
          </div>
        </div>
        <div class="market-rs-table-wrap">
          <table class="market-rs-table trend-score-table">
            <thead>
              <tr>
                <th>${renderTrendScoreSortHeader("Rank", "rank")}</th>
                <th>${renderTrendScoreSortHeader("Ticker", "ticker")}</th>
                <th>${renderTrendScoreSortHeader("Name", "name")}</th>
                <th>${renderTrendScoreSortHeader("Market Cap", "marketCap")}</th>
                <th>${renderTrendScoreSortHeader("Score", "score")}</th>
                <th>${renderTrendScoreSortHeader("Rank Δ", "rankChange")}</th>
                <th>${renderTrendScoreSortHeader("Abs", "absoluteScore")}</th>
                <th>${renderTrendScoreSortHeader("RS", "relativeScore")}</th>
                <th>${renderTrendScoreSortHeader("Mo", "momentumScore")}</th>
                <th>${renderTrendScoreSortHeader("Climax", "climaxScore")}</th>
                <th>${renderTrendScoreSortHeader("RS Rating", "rsRating")}</th>
                <th>${renderTrendScoreSortHeader("ATR%", "atr21Pct")}</th>
                <th>${renderTrendScoreSortHeader("50DMA Gap", "deviation50Pct")}</th>
                <th>Climax Flags</th>
                <th>State</th>
              </tr>
            </thead>
            <tbody>${tableRows || '<tr><td colspan="15">검색 결과가 없습니다.</td></tr>'}</tbody>
          </table>
        </div>
      </article>
    </section>
  `;

  mountMarketRsSearchBox();
  usOverviewRoot.querySelectorAll("[data-trend-score-universe]").forEach((button) => {
    button.addEventListener("click", () => {
      state.trendScoreUniverse = button.dataset.trendScoreUniverse || "all";
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-trend-score-briefing-sector]").forEach((button) => {
    button.addEventListener("click", () => {
      state.trendScoreBriefingSector = button.dataset.trendScoreBriefingSector || "all";
      if (state.trendScoreBriefingSector === "indices") {
        state.trendScoreUniverse = "all";
        state.trendScoreMarketCapRange = "all";
        state.trendScoreCustomMarketCapMin = "";
        state.trendScoreCustomMarketCapMax = "";
        state.query = "";
      }
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-trend-score-market-cap]").forEach((button) => {
    button.addEventListener("click", () => {
      state.trendScoreMarketCapRange = button.dataset.trendScoreMarketCap || "all";
      state.trendScoreCustomMarketCapMin = "";
      state.trendScoreCustomMarketCapMax = "";
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  });
  const trendScoreMarketCapMinInput = usOverviewRoot.querySelector("[data-trend-score-market-cap-min]");
  const trendScoreMarketCapMaxInput = usOverviewRoot.querySelector("[data-trend-score-market-cap-max]");
  const trendScoreMarketCapApplyButton = usOverviewRoot.querySelector("[data-trend-score-market-cap-apply]");
  const trendScoreMarketCapClearButton = usOverviewRoot.querySelector("[data-trend-score-market-cap-clear]");
  if (trendScoreMarketCapApplyButton && trendScoreMarketCapMinInput && trendScoreMarketCapMaxInput) {
    trendScoreMarketCapApplyButton.addEventListener("click", () => {
      state.trendScoreCustomMarketCapMin = trendScoreMarketCapMinInput.value.trim();
      state.trendScoreCustomMarketCapMax = trendScoreMarketCapMaxInput.value.trim();
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  }
  if (trendScoreMarketCapClearButton) {
    trendScoreMarketCapClearButton.addEventListener("click", () => {
      state.trendScoreCustomMarketCapMin = "";
      state.trendScoreCustomMarketCapMax = "";
      state.trendScoreMarketCapRange = "all";
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  }
  usOverviewRoot.querySelectorAll("[data-trend-score-score-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.trendScoreScoreRange = button.dataset.trendScoreScoreRange || "all";
      state.trendScoreCustomScoreMin = "";
      state.trendScoreCustomScoreMax = "";
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  });
  const trendScoreScoreMinInput = usOverviewRoot.querySelector("[data-trend-score-score-min]");
  const trendScoreScoreMaxInput = usOverviewRoot.querySelector("[data-trend-score-score-max]");
  const trendScoreScoreApplyButton = usOverviewRoot.querySelector("[data-trend-score-score-apply]");
  const trendScoreScoreClearButton = usOverviewRoot.querySelector("[data-trend-score-score-clear]");
  if (trendScoreScoreApplyButton && trendScoreScoreMinInput && trendScoreScoreMaxInput) {
    trendScoreScoreApplyButton.addEventListener("click", () => {
      state.trendScoreCustomScoreMin = trendScoreScoreMinInput.value.trim();
      state.trendScoreCustomScoreMax = trendScoreScoreMaxInput.value.trim();
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  }
  if (trendScoreScoreClearButton) {
    trendScoreScoreClearButton.addEventListener("click", () => {
      state.trendScoreCustomScoreMin = "";
      state.trendScoreCustomScoreMax = "";
      state.trendScoreScoreRange = "all";
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  }
  usOverviewRoot.querySelectorAll("[data-trend-score-climax-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.trendScoreClimaxRange = button.dataset.trendScoreClimaxRange || "all";
      state.trendScoreCustomClimaxMin = "";
      state.trendScoreCustomClimaxMax = "";
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  });
  const trendScoreClimaxMinInput = usOverviewRoot.querySelector("[data-trend-score-climax-min]");
  const trendScoreClimaxMaxInput = usOverviewRoot.querySelector("[data-trend-score-climax-max]");
  const trendScoreClimaxApplyButton = usOverviewRoot.querySelector("[data-trend-score-climax-apply]");
  const trendScoreClimaxClearButton = usOverviewRoot.querySelector("[data-trend-score-climax-clear]");
  if (trendScoreClimaxApplyButton && trendScoreClimaxMinInput && trendScoreClimaxMaxInput) {
    trendScoreClimaxApplyButton.addEventListener("click", () => {
      state.trendScoreCustomClimaxMin = trendScoreClimaxMinInput.value.trim();
      state.trendScoreCustomClimaxMax = trendScoreClimaxMaxInput.value.trim();
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  }
  if (trendScoreClimaxClearButton) {
    trendScoreClimaxClearButton.addEventListener("click", () => {
      state.trendScoreCustomClimaxMin = "";
      state.trendScoreCustomClimaxMax = "";
      state.trendScoreClimaxRange = "all";
      state.trendScoreSelectedTicker = "";
      resetTrendScoreCardLimit();
      render();
    });
  }
  usOverviewRoot.querySelectorAll("[data-trend-score-sort]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextSortKey = button.dataset.trendScoreSort;
      if (state.trendScoreTableSortKey === nextSortKey) {
        state.trendScoreTableSortDirection = state.trendScoreTableSortDirection === "asc" ? "desc" : "asc";
      } else {
        state.trendScoreTableSortKey = nextSortKey || "rank";
        state.trendScoreTableSortDirection = nextSortKey === "rank" || nextSortKey === "ticker" || nextSortKey === "name" ? "asc" : "desc";
      }
      resetTrendScoreCardLimit();
      render();
    });
  });
  const trendScoreShowMoreButton = usOverviewRoot.querySelector("[data-trend-score-show-more]");
  if (trendScoreShowMoreButton) {
    trendScoreShowMoreButton.addEventListener("click", () => {
      state.trendScoreVisibleCardCount = Math.min(
        rows.length,
        Math.max(TREND_SCORE_CARD_BATCH_SIZE, Number(state.trendScoreVisibleCardCount) || TREND_SCORE_CARD_BATCH_SIZE) + TREND_SCORE_CARD_BATCH_SIZE,
      );
      render();
    });
  }
  usOverviewRoot.querySelectorAll("[data-trend-score-ticker]").forEach((element) => {
    element.addEventListener("click", () => {
      state.trendScoreSelectedTicker = element.dataset.trendScoreTicker;
      render();
    });
  });

  const detailCanvas = usOverviewRoot.querySelector('[data-trend-score-chart="detail"]');
  usOverviewRoot.querySelectorAll("[data-trend-score-history-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.trendScoreRange = button.dataset.trendScoreHistoryRange;
      usOverviewRoot.querySelectorAll("[data-trend-score-history-range]").forEach((item) => {
        const active = item.dataset.trendScoreHistoryRange === state.trendScoreRange;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      const previousChart = typeof Chart !== "undefined" && detailCanvas ? Chart.getChart(detailCanvas) : null;
      if (previousChart) {
        const chartIndex = charts.indexOf(previousChart);
        if (chartIndex >= 0) charts.splice(chartIndex, 1);
        previousChart.destroy();
      }
      createTrendScoreChart(detailCanvas, selected);
    });
  });
  if (detailCanvas && selected) {
    createTrendScoreChart(detailCanvas, selected);
  }
}

function getMemorySpotItems() {
  return (memorySpotData.groups ?? []).flatMap((group) => group.items ?? []);
}

function getMemorySpotItemByKey(key) {
  return getMemorySpotItems().find((item) => item.key === key) ?? null;
}

function formatMemorySpotValue(value) {
  return Number.isFinite(value) ? `$${Number(value).toFixed(3)}` : "N/A";
}

function formatMemorySpotChange(value) {
  if (!Number.isFinite(value)) {
    return "N/A";
  }
  const sign = value > 0 ? "+" : "";
  return `${sign}${Number(value).toFixed(2)}%`;
}

function formatMemoryDollar(value, unit = "USD") {
  if (!Number.isFinite(value)) {
    return "-";
  }
  return `$${Number(value).toFixed(3)} ${unit}`;
}

function formatMemoryPremium(value) {
  if (!Number.isFinite(value)) {
    return "-";
  }
  const sign = value > 0 ? "+" : "";
  return `${sign}${Number(value).toFixed(1)}%`;
}

function getMemorySpotCheckValues(row) {
  const runtime = row.spotKey ? memorySpotRuntime.items[row.spotKey] : null;
  const spotPrice = Number.isFinite(runtime?.latestValue) ? runtime.latestValue : row.spotPrice;
  const spotDate = runtime?.latestDate ?? row.spotDate ?? null;
  const contractPrice = row.contractPrice;
  const premiumPct = Number.isFinite(spotPrice) && Number.isFinite(contractPrice) && contractPrice !== 0
    ? ((spotPrice - contractPrice) / contractPrice) * 100
    : row.premiumPct;
  return { spotPrice, spotDate, premiumPct };
}

function formatMemoryRangeValue(range) {
  if (!range || !Number.isFinite(range.low) || !Number.isFinite(range.high)) {
    return "-";
  }
  return range.label ?? `${range.low}-${range.high}%`;
}

function getMemoryRangeMidpoint(range) {
  if (!range || !Number.isFinite(range.low) || !Number.isFinite(range.high)) {
    return null;
  }
  return Number(((range.low + range.high) / 2).toFixed(1));
}

function createMemoryContractGuideChart(canvas, rows) {
  if (typeof Chart === "undefined" || !Array.isArray(rows) || !rows.length) {
    return;
  }

  const labels = rows.map((row) => row.period);
  const series = [
    { key: "dram", label: "DRAM", color: "#2563eb" },
    { key: "nand", label: "NAND", color: "#ea580c" },
    { key: "blendedDram", label: "DRAM incl. HBM", color: "#0f766e" },
  ];

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: series.map((item) => ({
        label: item.label,
        data: rows.map((row) => getMemoryRangeMidpoint(row[item.key])),
        tension: 0.25,
        spanGaps: true,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointHitRadius: 10,
        borderWidth: 2.6,
        backgroundColor: item.color,
        borderColor: item.color,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${Number(context.parsed.y).toFixed(1)}% midpoint`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#8d8d86", maxRotation: 0 },
          border: { color: "#d8d8d2" },
        },
        y: {
          ticks: { color: "#8d8d86", callback: (value) => `${value}%`, maxTicksLimit: 6 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function bindMemoryContractGuideToggle(rows) {
  const panel = usOverviewRoot.querySelector("[data-memory-contract-panel]");
  const canvas = panel?.querySelector('[data-memory-contract-guide="trendforce"]');
  if (!panel || !canvas) return;
  const ensureChart = () => {
    if (!panel.open || !memorySpotRuntime.loaded || typeof Chart === "undefined") return;
    const chart = Chart.getChart(canvas);
    if (chart) chart.resize();
    else createMemoryContractGuideChart(canvas, rows);
  };
  panel.addEventListener("toggle", () => {
    if (!panel.isConnected) return;
    state.memoryContractGuideOpen = panel.open;
    ensureChart();
  });
  ensureChart();
}

function parseCsvLine(line) {
  const values = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (char === '"') {
      if (inQuotes && line[index + 1] === '"') {
        current += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
    } else {
      current += char;
    }
  }

  values.push(current);
  return values.map((value) => value.trim());
}

function parseCsvText(csvText) {
  const lines = csvText.split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const cells = parseCsvLine(line);
    return headers.reduce((record, header, index) => {
      record[header] = cells[index] ?? "";
      return record;
    }, {});
  });
}

function createDateLabels(startDate, endDate) {
  const labels = [];
  const cursor = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  while (cursor <= end) {
    labels.push(cursor.toISOString().slice(0, 10));
    cursor.setDate(cursor.getDate() + 1);
  }

  return labels;
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatMemoryPeriodLabel(dateKey) {
  if (!dateKey) {
    return "-";
  }

  const [year] = dateKey.split("-");
  return year.slice(2);
}

function formatYearMonthPeriodLabel(dateKey) {
  if (!dateKey) {
    return "-";
  }
  const [year, month] = dateKey.split("-");
  return `${year.slice(2)}/${month}`;
}

const MEMORY_SPOT_RANGE_OPTIONS = [
  { key: "1m", label: "1M" },
  { key: "3m", label: "3M" },
  { key: "6m", label: "6M" },
  { key: "ytd", label: "YTD" },
  { key: "1y", label: "1Y" },
  { key: "3y", label: "3Y" },
  { key: "max", label: "Max" },
];

function getMemorySpotRange(targetKey) {
  return state.memorySpotRanges?.[targetKey] ?? "ytd";
}

function buildMemoryChartPayload(labels, datasets, rangeKey) {
  if (!Array.isArray(labels) || !labels.length) {
    return { labels: [], datasets: [] };
  }

  const latestDate = labels[labels.length - 1];
  const startDate = shiftDateByRange(latestDate, rangeKey, labels[0], labels);
  const startIndex = Math.max(
    0,
    labels.findIndex((label) => label >= startDate),
  );

  return {
    labels: labels.slice(startIndex),
    datasets: datasets.map((dataset) => ({
      ...dataset,
      data: (dataset.data ?? []).slice(startIndex),
    })),
  };
}

function hydrateMemorySpotRuntimeFromLocal() {
  if (!memorySpotHistoryData || !Array.isArray(memorySpotHistoryData.labels) || typeof memorySpotHistoryData.items !== "object") {
    return false;
  }

  memorySpotRuntime.labels = memorySpotHistoryData.labels;
  memorySpotRuntime.items = memorySpotHistoryData.items ?? {};
  memorySpotRuntime.directDramHistory = memorySpotHistoryData.directDramHistory ?? {};
  memorySpotRuntime.updatedAt = memorySpotHistoryData.updatedAt ?? memorySpotHistoryData.generatedAt ?? "";
  memorySpotRuntime.loaded = true;
  memorySpotRuntime.loading = false;
  memorySpotRuntime.error = "";
  return true;
}

function hydrateGpuCloudRuntimeFromLocal() {
  if (!gpuCloudHistoryData || !Array.isArray(gpuCloudHistoryData.labels) || typeof gpuCloudHistoryData.items !== "object") {
    return false;
  }

  gpuCloudRuntime.labels = gpuCloudHistoryData.labels;
  gpuCloudRuntime.items = gpuCloudHistoryData.items ?? {};
  gpuCloudRuntime.updatedAt = gpuCloudHistoryData.updatedAt ?? gpuCloudHistoryData.generatedAt ?? "";
  gpuCloudRuntime.loaded = true;
  gpuCloudRuntime.loading = false;
  gpuCloudRuntime.error = "";
  return true;
}

async function loadMemorySpotHistory() {
  if (memorySpotRuntime.loading || memorySpotRuntime.loaded) {
    return;
  }

  memorySpotRuntime.loading = true;
  memorySpotRuntime.error = "";

  try {
    const dramSheetId = "1BsfqsQ3fXN1JGXJlR8mbs2r-lXWt0S3Dcl5OVw1kPXs";
    const nandSheetId = "1fPRlsHibMUg8ZwRXWkeQ3hAZHoGMK2O4J98KfliMT4s";
    const urls = [
      `https://docs.google.com/spreadsheets/d/${dramSheetId}/gviz/tq?tqx=out:csv&sheet=Historical`,
      `https://docs.google.com/spreadsheets/d/${nandSheetId}/gviz/tq?tqx=out:csv&sheet=Historical`,
    ];

    const [dramCsv, nandCsv] = await Promise.all(
      urls.map(async (url) => {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Memory spot fetch failed: ${response.status}`);
        }
        return response.text();
      }),
    );

    const allRows = [...parseCsvText(dramCsv), ...parseCsvText(nandCsv)];
    const targetMap = {
      ddr5_16gb: "DDR5 16Gb (2Gx8)",
      ddr4_16gb: "DDR4 16Gb (2Gx8)",
      ddr4_8gb: "DDR4 8Gb (1Gx8)",
      gddr6_8gb: "GDDR6 8Gb",
      ddr5_rdimm_32gb: "DDR5 RDIMM",
      wafer_512gb_tlc: "TLC 512Gb",
      wafer_256gb_tlc: "TLC 256Gb",
    };

    const labels = createDateLabels("2022-01-01", formatDateKey(new Date()));
    const labelIndex = Object.fromEntries(labels.map((label, index) => [label, index]));
    const itemStore = Object.fromEntries(
      Object.keys(targetMap).map((key) => [
        key,
        {
          history: new Array(labels.length).fill(null),
          latestValue: null,
          latestChangePct: null,
          latestDate: null,
        },
      ]),
    );
    Object.assign(itemStore.ddr5_rdimm_32gb, {
      highHistory: new Array(labels.length).fill(null),
      lowHistory: new Array(labels.length).fill(null),
      latestHigh: null,
      latestLow: null,
      dateBasis: "sheet_collection_date",
    });

    allRows.forEach((row) => {
      const key = Object.keys(targetMap).find((candidate) => targetMap[candidate] === row.Canonical_Product);
      if (!key || !(row.Date in labelIndex)) {
        return;
      }
      const isModule = key === "ddr5_rdimm_32gb";
      if (isModule && row.Product?.trim() !== "DDR5 RDIMM 32GB 4800/5600") {
        return;
      }

      const value = row.Price_Average ? Number(row.Price_Average) : null;
      const change = row.Change_Pct ? Number(row.Change_Pct) : null;
      const high = row.Price_High ? Number(row.Price_High) : null;
      const low = row.Price_Low ? Number(row.Price_Low) : null;
      if (isModule && (!Number.isFinite(value) || value <= 0
        || (Number.isFinite(high) && high < value)
        || (Number.isFinite(low) && (low <= 0 || low > value)))) {
        return;
      }
      const target = itemStore[key];
      target.history[labelIndex[row.Date]] = Number.isFinite(value) ? Number(value.toFixed(3)) : null;
      if (isModule) {
        target.highHistory[labelIndex[row.Date]] = Number.isFinite(high) ? Number(high.toFixed(3)) : null;
        target.lowHistory[labelIndex[row.Date]] = Number.isFinite(low) ? Number(low.toFixed(3)) : null;
      }

      if (!target.latestDate || row.Date > target.latestDate) {
        target.latestDate = row.Date;
        target.latestValue = Number.isFinite(value) ? Number(value.toFixed(3)) : null;
        target.latestChangePct = Number.isFinite(change) ? Number(change.toFixed(2)) : null;
        if (isModule) {
          target.latestHigh = target.highHistory[labelIndex[row.Date]];
          target.latestLow = target.lowHistory[labelIndex[row.Date]];
        }
      }
    });

    memorySpotRuntime.labels = labels;
    memorySpotRuntime.items = itemStore;
    memorySpotRuntime.updatedAt = allRows.reduce((latest, row) => (row.Date > latest ? row.Date : latest), "");
    memorySpotRuntime.loaded = true;
  } catch (error) {
    memorySpotRuntime.error = error instanceof Error ? error.message : String(error);
  } finally {
    memorySpotRuntime.loading = false;
    render();
  }
}

function buildMemorySpotSeriesDatasets(item, runtime) {
  const series = item.format === "module_spot"
    ? [
        { key: "high", label: "High", data: runtime.highHistory ?? [], color: "#dc2626" },
        { key: "average", label: "Average", data: runtime.history ?? [], color: item.color },
        { key: "low", label: "Low", data: runtime.lowHistory ?? [], color: "#059669" },
      ]
    : [{ key: "price", label: item.label, data: runtime.history, color: item.color }];
  return series.map((seriesItem) => ({
    label: seriesItem.label,
    data: seriesItem.data,
    borderColor: seriesItem.color,
    backgroundColor: seriesItem.color,
    memorySeriesKey: seriesItem.key,
    hidden: state.memorySpotSeries?.[item.key]?.price === false
      || (item.format === "module_spot" && state.memorySpotSeries?.[item.key]?.[seriesItem.key] === false),
    borderWidth: 2.2,
    tension: item.format === "module_spot" ? 0 : 0.2,
    pointRadius: 0,
    pointHoverRadius: 4,
    pointHitRadius: 10,
    spanGaps: true,
  }));
}

function buildMemoryPriceChanges(history) {
  let previous = null;
  return (history ?? []).map((value) => {
    if (!Number.isFinite(value) || value <= 0) {
      return null;
    }
    const change = previous === null ? null : Number(((value / previous - 1) * 100).toFixed(4));
    previous = value;
    return change;
  });
}

const MEMORY_DRAM_CHIP_KEYS = new Set(["ddr5_16gb", "ddr4_16gb", "ddr4_8gb"]);
const MEMORY_CHANGE_MODES = {
  daily: { label: "일별 변화율", note: "직전 관측일 평균가격 대비 · 미수집일 제외" },
  session: { label: "Session Change", note: "DRAMeXchange 발표값 · 미확보일 제외" },
};

function getMemoryChangeMode(itemKey) {
  return MEMORY_DRAM_CHIP_KEYS.has(itemKey) && state.memorySpotSeries?.[itemKey]?.changeMode === "session"
    ? "session" : "daily";
}

function getMemoryChangeDataset(itemKey, labels) {
  const mode = getMemoryChangeMode(itemKey);
  const start = memorySpotRuntime.labels.indexOf(labels[0]);
  const data = mode === "session"
    ? labels.map((day) => memorySpotRuntime.directDramHistory[day]?.items?.[itemKey]?.changePct ?? null)
    : start < 0 ? [] : buildMemoryPriceChanges(memorySpotRuntime.items[itemKey]?.history).slice(start, start + labels.length);
  return { data, label: MEMORY_CHANGE_MODES[mode].label, hidden: state.memorySpotSeries?.[itemKey]?.change === false };
}

function getMemoryChangeLimit(values) {
  return Math.max(0.25, ...values.filter(Number.isFinite).map((value) => Math.abs(value) * 1.1));
}

function syncMemoryChartLayout(chart) {
  if (!chart.options.scales.yChange) {
    return;
  }
  const priceVisible = chart.data.datasets.some((dataset, index) => !dataset.isMemoryDailyChange && chart.isDatasetVisible(index));
  const changeVisible = chart.data.datasets.some((dataset, index) => dataset.isMemoryDailyChange && chart.isDatasetVisible(index));
  const stack = priceVisible && changeVisible ? "memory" : undefined;
  chart.options.scales.y.display = priceVisible;
  chart.options.scales.y.stack = stack;
  chart.options.scales.y.stackWeight = 1;
  chart.options.scales.yChange.display = changeVisible;
  chart.options.scales.yChange.stack = stack;
  chart.options.scales.yChange.stackWeight = 1;
}

function getMemoryHoverElements(chart, event) {
  const { left, right, top, bottom } = chart.chartArea;
  if (!(event.x >= left && event.x <= right && event.y >= top && event.y <= bottom)) {
    return [];
  }
  const candidates = chart.$memoryObservations ?? [];
  const x = chart.scales.x;
  let low = 0;
  let high = candidates.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (x.getPixelForValue(candidates[middle].index) < event.x) low = middle + 1;
    else high = middle;
  }
  const before = candidates[low - 1];
  const after = candidates[low];
  if (!before) return after?.elements ?? [];
  if (!after) return before.elements;
  return event.x - x.getPixelForValue(before.index) <= x.getPixelForValue(after.index) - event.x
    ? before.elements : after.elements;
}

function memoryChartHoverPlugin() {
  return {
    id: "memoryObservationGuide",
    afterUpdate(chart) {
      const byDate = new Map();
      chart.getSortedVisibleDatasetMetas().forEach(({ index: datasetIndex, data }) => {
        chart.data.datasets[datasetIndex].data.forEach((value, index) => {
          if (!Number.isFinite(value) || !data[index] || data[index].skip) return;
          if (!byDate.has(index)) byDate.set(index, []);
          byDate.get(index).push({ datasetIndex, index, element: data[index] });
        });
      });
      chart.$memoryObservations = [...byDate].sort(([a], [b]) => a - b)
        .map(([index, elements]) => ({ index, elements }));
    },
    afterDatasetsDraw(chart) {
      const [point] = chart.getActiveElements();
      if (!point) return;
      const x = chart.scales.x.getPixelForValue(point.index);
      const { top, bottom } = chart.chartArea;
      const ctx = chart.ctx;
      ctx.save();
      ctx.strokeStyle = "rgba(71, 85, 105, 0.55)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, bottom);
      ctx.stroke();
      ctx.restore();
    },
  };
}

function createMemoryLineChart(canvas, labels, datasets, formatter, rangeKey = "1y", changeSeries = null) {
  if (typeof Chart === "undefined") {
    return;
  }
  Chart.Interaction.modes.memoryObservation = getMemoryHoverElements;
  Chart.Tooltip.positioners.memoryCorner = function (items) {
    if (!items.length) return false;
    const { left, top } = this.chart.chartArea;
    return { x: left + 8, y: top + 8, xAlign: "left", yAlign: "top" };
  };

  const combinedDatasets = datasets.map((dataset) => ({ ...dataset, type: "line", yAxisID: "y" }));
  if (changeSeries) {
    combinedDatasets.push({
      type: "bar",
      label: changeSeries.label,
      data: changeSeries.data,
      yAxisID: "yChange",
      isMemoryDailyChange: true,
      hidden: changeSeries.hidden,
      backgroundColor: (context) => context.raw > 0 ? "#059669" : context.raw < 0 ? "#dc2626" : "#94a3b8",
      borderWidth: 0,
      maxBarThickness: 10,
      categoryPercentage: 0.9,
      barPercentage: 0.9,
      order: 2,
    });
  }
  const payload = buildMemoryChartPayload(labels, combinedDatasets, rangeKey);
  const allValues = payload.datasets.filter((dataset) => !dataset.isMemoryDailyChange)
    .flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 100;
  const yMin = minValue > 0 ? Math.floor(minValue * 0.9) : Math.floor(minValue * 1.1);
  const yMax = Math.ceil(maxValue * 1.1);
  const changeValues = payload.datasets.find((dataset) => dataset.isMemoryDailyChange)?.data ?? [];
  const changeLimit = getMemoryChangeLimit(changeValues);
  const priceVisible = payload.datasets.some((dataset) => !dataset.isMemoryDailyChange && !dataset.hidden);
  const changeVisible = Boolean(changeSeries && !changeSeries.hidden);
  const selectedTickIndexes = getMacroTickIndexes(payload.labels, rangeKey, canvas?.clientWidth ?? 0);
  const selectedTickSet = new Set(selectedTickIndexes);

  const chart = new Chart(canvas, {
    type: "line",
    data: payload,
    plugins: [memoryChartHoverPlugin()],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "memoryObservation", intersect: false },
      plugins: {
        legend: {
          display: !canvas.hasAttribute("data-memory-series-controlled"),
          position: "top",
          align: "start",
          labels: {
            color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8,
            filter: (item, data) => !data.datasets[item.datasetIndex].isMemoryDailyChange,
          },
        },
        tooltip: {
          enabled: true,
          position: "memoryCorner",
          caretSize: 0,
          itemSort: (a, b) => a.datasetIndex - b.datasetIndex,
          callbacks: {
            title: (tooltipItems) => {
              const pointLabel = tooltipItems?.[0]?.label;
              return pointLabel ? pointLabel : "";
            },
            label: (context) => `${context.dataset.label}: ${context.dataset.isMemoryDailyChange
              ? formatMemorySpotChange(context.parsed.y) : formatter(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          offset: Boolean(changeSeries),
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = selectedTickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => {
              if (!selectedTickSet.has(value)) {
                return "";
              }
              const label = payload.labels[value];
              return label ? formatRangeAxisDate(label, rangeKey) : "";
            },
          },
          border: { color: "#d8d8d2" },
        },
        // Left-axis stacks lay out in reverse order: change scale first, price above it.
        ...(changeSeries ? {
          yChange: {
            type: "linear", position: "left",
            ...(priceVisible && changeVisible ? { stack: "memory", stackWeight: 1 } : {}),
            display: changeVisible,
            min: -changeLimit, max: changeLimit,
            title: { display: true, text: "변화율 (%)", color: "#66665f", font: { size: 10 } },
            ticks: {
              color: "#8d8d86", count: 5, autoSkip: false, font: { size: 10 },
              callback(value, index, ticks) {
                return index === 0 || index === ticks.length - 1
                  ? "" : `${value > 0 ? "+" : ""}${Number(value).toFixed(this.max < 1 ? 2 : 1)}%`;
              },
            },
            grid: {
              color: (context) => context.tick.value === 0 ? "#9ca3af" : "rgba(70, 70, 66, 0.06)",
            },
            border: { color: "#d8d8d2" },
          },
        } : {}),
        y: {
          type: "linear",
          position: "left",
          ...(changeSeries ? {
            display: priceVisible,
            ...(priceVisible && changeVisible ? { stack: "memory", stackWeight: 1 } : {}),
          } : {}),
          min: yMin,
          max: yMax,
          ticks: { color: "#8d8d86", callback: (value) => formatter(value), maxTicksLimit: 6 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createGpuLineChart(canvas, labels, datasets, formatter) {
  if (typeof Chart === "undefined") {
    return;
  }

  const allValues = datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 5;
  const yMin = Math.max(0, Math.floor(minValue * 0.85 * 10) / 10);
  const yMax = Math.ceil(maxValue * 1.15 * 10) / 10;

  const chart = new Chart(canvas, {
    type: "line",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#66665f", usePointStyle: true, boxWidth: 8, boxHeight: 8 },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${formatter(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = axis.ticks.filter((tick) => {
              const label = labels[tick.value];
              if (!label || !label.endsWith("-01")) {
                return false;
              }
              const [, month] = label.split("-");
              return Number(month) % 2 === 1;
            });
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => {
              const label = labels[value];
              if (!label) {
                return "";
              }
              return formatYearMonthPeriodLabel(label);
            },
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: { color: "#8d8d86", callback: (value) => formatter(value), maxTicksLimit: 6 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function getGpuHistoryTickIndexes(labels, canvasWidth) {
  if (!labels.length) {
    return [];
  }
  const maxTickCount = Math.max(4, Math.floor((canvasWidth || 600) / 88));
  const step = Math.max(1, Math.ceil((labels.length - 1) / Math.max(1, maxTickCount - 1)));
  const indexes = [];
  for (let index = 0; index < labels.length; index += step) {
    indexes.push(index);
  }
  if (!indexes.includes(labels.length - 1)) {
    indexes.push(labels.length - 1);
  }
  return indexes;
}

function createEgGpuRentalIndexChart(canvas, payload) {
  if (typeof Chart === "undefined" || !canvas || !payload?.labels?.length) {
    return;
  }
  const labels = payload.labels;
  const allValues = [
    ...(payload.indexValues ?? []),
    ...(payload.bandLowValues ?? []),
    ...(payload.bandHighValues ?? []),
    Number(payload.baseValue) || 100,
  ]
    .filter((value) => value !== null && value !== "" && Number.isFinite(Number(value)))
    .map(Number);
  const minValue = allValues.length ? Math.min(...allValues) : 70;
  const maxValue = allValues.length ? Math.max(...allValues) : 110;
  const yMin = Math.floor((minValue - 4) / 5) * 5;
  const yMax = Math.ceil((maxValue + 4) / 5) * 5;
  const baseValue = Number(payload.baseValue) || 100;
  const tickIndexes = getGpuHistoryTickIndexes(labels, canvas.clientWidth);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "80th percentile",
          data: payload.bandHighValues ?? [],
          borderColor: "rgba(15, 159, 131, 0)",
          backgroundColor: "rgba(15, 159, 131, 0.12)",
          borderWidth: 0,
          pointRadius: 0,
          pointHoverRadius: 0,
          fill: "+1",
          spanGaps: true,
          isGpuIndexBand: true,
        },
        {
          label: "20th percentile",
          data: payload.bandLowValues ?? [],
          borderColor: "rgba(15, 159, 131, 0)",
          backgroundColor: "rgba(15, 159, 131, 0)",
          borderWidth: 0,
          pointRadius: 0,
          pointHoverRadius: 0,
          spanGaps: true,
          isGpuIndexBand: true,
        },
        {
          label: "EG Neo-Cloud Proxy Index",
          data: payload.indexValues ?? [],
          borderColor: "#0f766e",
          backgroundColor: "#0f766e",
          borderWidth: 3,
          tension: 0.12,
          pointRadius: 2.5,
          pointHoverRadius: 6,
          pointHitRadius: 10,
          spanGaps: true,
        },
        {
          label: `Base ${baseValue.toFixed(0)}`,
          data: labels.map(() => baseValue),
          borderColor: "#d97706",
          backgroundColor: "#d97706",
          borderWidth: 1.2,
          borderDash: [3, 5],
          pointRadius: 0,
          pointHoverRadius: 0,
          spanGaps: true,
          isGpuIndexBaseline: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
            filter: (item, data) => !data.datasets[item.datasetIndex]?.isGpuIndexBand,
          },
        },
        tooltip: {
          filter: (context) => !context.dataset.isGpuIndexBaseline && !context.dataset.isGpuIndexBand,
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${Number(context.parsed.y).toFixed(2)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = tickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => formatYearMonthPeriodLabel(labels[value]),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: { color: "#8d8d86", callback: (value) => Number(value).toFixed(0), maxTicksLimit: 7 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createEgGpuModelPriceChart(canvas, series) {
  if (typeof Chart === "undefined" || !canvas || !series?.dates?.length) {
    return;
  }

  const labels = series.dates;
  const values = (series.values ?? []).map((value) => (
    value !== null && value !== "" && Number.isFinite(Number(value)) ? Number(value) : null
  ));
  const finiteValues = values.filter(Number.isFinite);
  if (!finiteValues.length) {
    return;
  }

  const minValue = Math.min(...finiteValues);
  const maxValue = Math.max(...finiteValues);
  const span = Math.max(maxValue - minValue, 0.05);
  const padding = Math.max(span * 0.12, 0.015);
  const yMin = Math.floor((minValue - padding) * 100) / 100;
  const yMax = Math.ceil((maxValue + padding) * 100) / 100;
  const tickIndexes = getGpuHistoryTickIndexes(labels, canvas.clientWidth);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: series.label ?? `${series.market ?? "Neo-Cloud"} / ${series.gpu ?? "GPU"}`,
          data: values,
          borderColor: "#0f9f83",
          backgroundColor: "rgba(15, 159, 131, 0.10)",
          borderWidth: 2.4,
          tension: 0.16,
          pointRadius: 2,
          pointHoverRadius: 5,
          pointHitRadius: 9,
          fill: false,
          spanGaps: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => items?.[0]?.label ?? "",
            label: (context) => `${series.label ?? "GPU rental"}: $${Number(context.parsed.y).toFixed(2)}/GPU-hour`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = tickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => formatYearMonthPeriodLabel(labels[value]),
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => `$${Number(value).toFixed(2)}`,
            maxTicksLimit: 7,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function getGpuCloudItems() {
  return gpuCloudData.items ?? [];
}

function isGpuStepChange(data, index) {
  const current = data[index];
  if (!Number.isFinite(current)) {
    return false;
  }
  const prev = index > 0 ? data[index - 1] : null;
  const next = index < data.length - 1 ? data[index + 1] : null;
  if (!Number.isFinite(prev) || prev !== current) {
    return true;
  }
  if (!Number.isFinite(next) || next !== current) {
    return true;
  }
  return false;
}

function buildGpuStepDataset(label, data, color) {
  return {
    label,
    data,
    borderColor: color,
    backgroundColor: color,
    borderWidth: 2.4,
    tension: 0,
    stepped: true,
    pointRadius: (context) => (isGpuStepChange(context.dataset.data, context.dataIndex) ? 3 : 0),
    pointHoverRadius: 5,
    pointHitRadius: 10,
    spanGaps: true,
  };
}

function getGpuCloudItemByKey(key) {
  return getGpuCloudItems().find((item) => item.key === key) ?? null;
}

function formatGpuCloudValue(value) {
  return Number.isFinite(value) ? `$${Number(value).toFixed(2)}/hr` : "N/A";
}

function formatGpuCloudChange(value) {
  if (!Number.isFinite(value)) {
    return "N/A";
  }
  const sign = value > 0 ? "+" : "";
  return `${sign}${Number(value).toFixed(2)}%`;
}

function getGpuTermBenchmarks() {
  return gpuCloudData.termBenchmarks ?? [];
}

function getGpuSemiAnalysisSeries() {
  return gpuCloudData.semiAnalysisH100 ?? null;
}

function getGpuSemiAnalysisSpotSeries() {
  return gpuCloudData.semiAnalysisH100Spot ?? null;
}

function buildGpuMergedLabels(seriesList) {
  return [...new Set(seriesList.flatMap((series) => series?.labels ?? []))];
}

function buildGpuAlignedSeriesData(labels, sourceLabels, sourceValues) {
  const labelIndex = new Map();
  (sourceLabels ?? []).forEach((label, index) => {
    labelIndex.set(label, index);
  });
  return labels.map((label) => {
    const index = labelIndex.get(label);
    return index === undefined ? null : sourceValues?.[index] ?? null;
  });
}

function getOrnnGpuSeriesEntries() {
  return Object.entries(ornnGpuIndexData?.series ?? {});
}

function getActiveOrnnGpuSeries() {
  return ornnGpuIndexData?.series?.[state.ornnGpuKey] ?? getOrnnGpuSeriesEntries()[0]?.[1] ?? null;
}

function getOrnnGpuRangeConfig() {
  return (ornnGpuIndexData.ranges ?? []).find((range) => range.key === state.ornnGpuRange)
    ?? (ornnGpuIndexData.ranges ?? [])[0]
    ?? { key: "3m", label: "3M", days: 90 };
}

function buildOrnnGpuChartPayload(series) {
  const dates = series?.dates ?? [];
  const values = series?.values ?? [];
  const range = getOrnnGpuRangeConfig();
  const startDate = range.key === "ytd" && dates.length ? shiftDateByRange(dates[dates.length - 1], "ytd", dates[0], dates) : "";
  const rangeDays = Number(range.days) || 90;
  const startIndex = startDate
    ? Math.max(0, dates.findIndex((label) => label >= startDate))
    : Math.max(0, dates.length - rangeDays);
  return {
    labels: dates.slice(startIndex),
    datasets: [
      {
        label: series?.label ?? "GPU Index",
        data: values.slice(startIndex),
        borderColor: series?.color ?? "#111827",
        backgroundColor: "rgba(17, 24, 39, 0.05)",
        borderWidth: 2.8,
        tension: 0.22,
        fill: true,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHitRadius: 10,
        spanGaps: true,
      },
    ],
  };
}

function createOrnnGpuIndexChart(canvas, series) {
  if (typeof Chart === "undefined" || !series) {
    return;
  }

  const payload = buildOrnnGpuChartPayload(series);
  const allValues = payload.datasets.flatMap((dataset) => dataset.data.filter((value) => Number.isFinite(value)));
  const minValue = allValues.length ? Math.min(...allValues) : 0;
  const maxValue = allValues.length ? Math.max(...allValues) : 5;
  const yMin = Math.max(0, Math.floor(minValue * 0.9 * 10) / 10);
  const yMax = Math.ceil(maxValue * 1.1 * 10) / 10;
  const selectedTickIndexes = getMacroTickIndexes(payload.labels, state.ornnGpuRange, canvas?.clientWidth ?? 0);
  const selectedTickSet = new Set(selectedTickIndexes);

  const chart = new Chart(canvas, {
    type: "line",
    data: payload,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          enabled: true,
          callbacks: {
            title: (tooltipItems) => tooltipItems?.[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: ${formatGpuCloudValue(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          afterBuildTicks: (axis) => {
            axis.ticks = selectedTickIndexes.map((index) => ({ value: index }));
          },
          ticks: {
            color: "#8d8d86",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => {
              if (!selectedTickSet.has(value)) {
                return "";
              }
              const label = payload.labels[value];
              return label ? formatRangeAxisDate(label, state.ornnGpuRange) : "";
            },
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: { color: "#8d8d86", callback: (value) => formatGpuCloudValue(value), maxTicksLimit: 6 },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function renderNebiusSpotPanel() {
  const series = Object.values(nebiusSpotData.series ?? {});
  if (!series.length) return "";
  return `<article class="memory-panel nebius-spot-panel">
    <div class="us-panel-head"><div><h3>Nebius GPU 스팟 임대료 추이</h3>
      <p>지역별 일평균의 단순평균 · USD / GPU-hour · UTC 날짜 기준</p></div>
      <div class="m7-range-row">${[["1m","1M"],["3m","3M"],["6m","6M"],["ytd","YTD"],["max","Max"]].map(([key,label]) =>
        `<button type="button" class="m7-range-chip${state.nebiusSpotRange === key ? " active" : ""}" data-nebius-range="${key}">${label}</button>`).join("")}</div>
    </div>
    <div class="total-series-chips">${series.map(item => `<button type="button"
      class="total-series-chip${state.nebiusSpotSeries[item.key] !== false ? " active" : ""}"
      data-nebius-series="${item.key}" aria-pressed="${state.nebiusSpotSeries[item.key] !== false}">
      <span class="total-series-dot" style="background:${item.color}"></span>${item.label}</button>`).join("")}</div>
    <div class="memory-card-meta gpu-term-meta"><span>일평균 기준 ${nebiusSpotData.updatedAt} UTC</span>
      ${series.map(item => `<span style="color:${item.color}" title="고정 집계 지역: ${item.regions.join(", ")}"><strong>${item.label} ${Number.isFinite(item.latestValue) ? `$${item.latestValue.toFixed(2)}` : "N/A"}</strong> · ${item.regions.length}지역${item.latestDate !== nebiusSpotData.updatedAt ? ` · ${item.latestDate}` : ""}</span>`).join("")}
    </div>
    <div class="memory-chart-wrap nebius-spot-chart"><canvas data-nebius-spot-chart></canvas></div>
    <div class="gpu-rental-source-note"><a href="${nebiusSpotData.source.url}" target="_blank" rel="noreferrer">Nebius 공식 가격</a>
      <a href="${nebiusSpotData.source.docsUrl}" target="_blank" rel="noreferrer">공식 API · 집계 정의</a></div>
    <p class="openrouter-caption">${nebiusSpotData.methodology.note}</p>
    <p class="openrouter-caption">${nebiusSpotData.methodology.coverage} 확보 이력: ${nebiusSpotData.labels[0]} ~ ${nebiusSpotData.updatedAt} UTC.</p>
  </article>`;
}

function createNebiusSpotChart() {
  const canvas = usOverviewRoot.querySelector('[data-nebius-spot-chart]');
  if (!canvas || typeof Chart === "undefined") return;
  const payload = buildMemoryChartPayload(nebiusSpotData.labels, Object.values(nebiusSpotData.series).map(item => ({
    label: item.label, data: item.values, borderColor: item.color, backgroundColor: item.color,
    hidden: state.nebiusSpotSeries[item.key] === false, borderWidth: 2.2, tension: 0,
    pointRadius: 2, pointHoverRadius: 5, spanGaps: false,
  })), state.nebiusSpotRange);
  const chart = new Chart(canvas, {type: "line", data: payload,
    options: {responsive: true, maintainAspectRatio: false, animation: false,
      interaction: {mode: "index", intersect: false}, plugins: {legend: {display: false},
        tooltip: {callbacks: {title: items => `${items[0]?.label ?? ""} UTC`,
          label: context => `${context.dataset.label}: $${context.parsed.y.toFixed(2)} / GPU-hour`}}},
      scales: {x: {grid: {display: false}, ticks: {maxRotation: 0, maxTicksLimit: 7,
        callback: value => payload.labels[value]?.slice(5) ?? ""}},
        y: {title: {display: true, text: "USD / GPU-hour"},
          ticks: {callback: value => `$${Number(value).toFixed(2)}`, maxTicksLimit: 6},
          grid: {color: "rgba(70,70,66,0.10)"}}}},
  });
  charts.push(chart);
}

function renderGpuCloudOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");

  if (!gpuCloudRuntime.loaded) {
    hydrateGpuCloudRuntimeFromLocal();
  }

  const semiSeries = getGpuSemiAnalysisSeries();
  const egIndex = egGpuRentalIndexData;
  const egModelSeries = Object.values(egIndex.models ?? {})
    .filter((series) => series?.display && series?.key && series?.dates?.length && series?.values?.length);
  const egModelMarkup = egModelSeries
    .map(
      (series) => `
        <section class="gpu-rental-neo-series">
          <div class="gpu-rental-neo-head">
            <div>
              <span class="gpu-rental-neo-kicker">EG SMOOTHED NEO-CLOUD INDEX</span>
              <h4>${series.label ?? "GPU"}</h4>
            </div>
            <strong>$${Number(series.latestValue).toFixed(2)}<small>/GPU-hour</small></strong>
          </div>
          <div class="memory-card-meta gpu-term-meta">
            <span>${series.dates?.[0] ?? "-"} - ${series.latestDate ?? series.dates?.at(-1) ?? "-"}</span>
            <span>${series.latestProviderCount ?? 0} providers</span>
            <span>${Number(series.latestOfferCount ?? 0).toLocaleString()} offers</span>
          </div>
          <div class="memory-chart-wrap gpu-rental-neo-chart">
            <canvas data-eg-gpu-model="${series.key}"></canvas>
          </div>
        </section>`,
    )
    .join("");
  const ornnSeriesEntries = getOrnnGpuSeriesEntries();
  const activeOrnnSeries = getActiveOrnnGpuSeries();
  const ornnGpuTabsMarkup = ornnSeriesEntries
    .map(
      ([key, item]) => `
        <button
          type="button"
          class="total-series-chip${state.ornnGpuKey === key ? " active" : ""}"
          data-ornn-gpu="${key}"
        >
          <span class="total-series-dot" style="background:${item.color}"></span>
          ${item.label}
        </button>`,
    )
    .join("");
  const ornnRangeMarkup = (ornnGpuIndexData.ranges ?? [])
    .map(
      (range) => `
        <button
          type="button"
          class="m7-range-chip${state.ornnGpuRange === range.key ? " active" : ""}"
          data-ornn-gpu-range="${range.key}"
        >
          ${range.label}
        </button>`,
    )
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="memory-overview">
      <div class="us-section-head cloud-section-head">
        <h2>${gpuCloudData.dashboard?.title ?? "GPU Rental Price Dashboard"}</h2>
        <p>${gpuCloudData.dashboard?.subtitle ?? "SemiAnalysis H100 1Y monthly contract benchmark"}</p>
      </div>
      <section class="memory-banner">
        <div>
          <strong>Contract benchmark</strong>
          <span>${gpuCloudData.source?.semiAnalysisName ?? "SemiAnalysis H100 1Y contract index"}</span>
        </div>
        <div>
          <strong>Update</strong>
          <span>${semiSeries?.updatedAt ?? "-"}</span>
        </div>
        <div>
          <strong>Series</strong>
          <span>H100 1Y midpoint</span>
        </div>
        <div>
          <strong>Source</strong>
          <span>${semiSeries?.sourceLabel ?? "SemiAnalysis / ClusterMAX research"}</span>
        </div>
        <div>
          <strong>Method</strong>
          <span>Public chart approximation</span>
        </div>
      </section>
      ${renderNebiusSpotPanel()}
      <section class="memory-panel-grid memory-panel-grid-wide gpu-rental-chart-grid">
        <article class="memory-panel">
          <div class="us-panel-head">
            <div>
              <h3>${semiSeries?.title ?? "SemiAnalysis H100 1Y Contract Index"}</h3>
              <p>${semiSeries?.subtitle ?? ""}</p>
            </div>
          </div>
          <div class="memory-card-meta gpu-term-meta">
            <span>${semiSeries?.sourceLabel ?? "SemiAnalysis / ClusterMAX research"}</span>
            <span>${semiSeries?.latestLabel ?? "-"} ${Number.isFinite(semiSeries?.latestValue) ? `| ${formatGpuCloudValue(semiSeries.latestValue)}` : ""}</span>
          </div>
          <div class="memory-stat-row">
            <span class="memory-stat-label">Cycle low</span>
            <span class="memory-stat-value">${Number.isFinite(semiSeries?.floor) ? `${formatGpuCloudValue(semiSeries.floor)} | ${semiSeries.floorLabel}` : "N/A"}</span>
          </div>
          <div class="memory-stat-row">
            <span class="memory-stat-label">Method</span>
            <span class="memory-stat-value">${semiSeries?.method ?? ""}</span>
          </div>
          <div class="memory-chart-wrap">
            <canvas data-gpu-basket="semi-h100-1y"></canvas>
          </div>
        </article>
        <article class="memory-panel">
          <div class="us-panel-head">
            <div>
              <h3>Ornn Compute Price Index</h3>
              <p>GPU rental spot index from dashboard.ornnai.com. Use the chip selector to switch hardware.</p>
            </div>
            <div class="m7-range-row">${ornnRangeMarkup}</div>
          </div>
          <div class="total-series-row total-series-row-left">
            ${ornnGpuTabsMarkup}
          </div>
          <div class="memory-card-meta gpu-term-meta">
            <span>${ornnGpuIndexData.source?.name ?? "Ornn Compute Price Index"}</span>
            <span>${activeOrnnSeries?.latestDate ?? "-"} ${Number.isFinite(activeOrnnSeries?.latestValue) ? `| ${formatGpuCloudValue(activeOrnnSeries.latestValue)}` : ""}</span>
            <span>${formatGpuCloudChange(activeOrnnSeries?.latestChangePct)}</span>
          </div>
          <div class="memory-stat-row">
            <span class="memory-stat-label">Active GPU</span>
            <span class="memory-stat-value">${activeOrnnSeries?.apiName ?? activeOrnnSeries?.label ?? "-"}</span>
          </div>
          <div class="memory-stat-row">
            <span class="memory-stat-label">Source</span>
            <span class="memory-stat-value">dashboard.ornnai.com public index API</span>
          </div>
          <div class="memory-chart-wrap">
            <canvas data-ornn-gpu-index="overview"></canvas>
          </div>
        </article>
        <article class="memory-panel gpu-rental-index-panel">
          <div class="us-panel-head">
            <div>
              <h3>EG Neo-Cloud GPU Rental Index</h3>
              <p>dstack gpuhunt 공개 On-demand 오퍼만으로 매일 독립 산출하는 완만한 시장가격 지수입니다.</p>
            </div>
          </div>
          <div class="gpu-rental-composite-grid">
            <section class="gpu-rental-composite-chart">
              <div class="gpu-rental-neo-head">
                <div>
                  <span class="gpu-rental-neo-kicker">INDEPENDENT SMOOTHED INDEX · BASE ${egIndex.baseDate ?? "-"} = 100</span>
                  <h4>H100 80GB · A100 80GB · L40S</h4>
                </div>
                <strong>${Number(egIndex.latestValue).toFixed(2)}<small>${Number.isFinite(egIndex.weeklyChangePct) ? `${egIndex.weeklyChangePct > 0 ? "+" : ""}${egIndex.weeklyChangePct.toFixed(2)}% WoW` : "WoW N/A"}</small></strong>
              </div>
              <div class="memory-card-meta gpu-term-meta">
                <span>${egIndex.updatedAt ?? "-"}</span>
                <span>${egIndex.latestSnapshot?.catalogVersion ?? "-"}</span>
                <span>${egIndex.latestSnapshot?.providerCount ?? 0} providers</span>
                <span>${Number(egIndex.latestSnapshot?.offerCount ?? 0).toLocaleString()} eligible offers</span>
              </div>
              <div class="memory-chart-wrap gpu-rental-composite-canvas">
                <canvas data-eg-gpu-index="composite"></canvas>
              </div>
            </section>
            <aside class="gpu-rental-method">
              <span class="gpu-rental-neo-kicker">INDEX METHODOLOGY</span>
              <h4>독립 지수 산식</h4>
              <ol>
                <li><strong>오퍼 정규화</strong><span>인스턴스 시간당 가격 ÷ GPU 개수</span></li>
                <li><strong>공급자 가격</strong><span>각 공급자의 모델별 On-demand 오퍼 중앙값</span></li>
                <li><strong>Neo-Cloud 가격</strong><span>AWS·Azure·GCP·OCI를 제외한 공급자 중앙값의 중앙값</span></li>
                <li><strong>가격 평활화</strong><span>105일 반감기 EWMA로 단발성 오퍼 교체 충격 완화</span></li>
                <li><strong>EG 종합지수</strong><span>H100·A100·L40S 평활 가격 상대지수의 중앙값</span></li>
              </ol>
              <p>공개 오퍼만으로 계산하며 Spot·예약가격은 제외합니다. 공급자 구성이 바뀌어도 지수가 과도하게 튀지 않도록 장기 EWMA를 적용합니다.</p>
            </aside>
          </div>
          ${egModelMarkup ? `<div class="gpu-rental-neo-grid">${egModelMarkup}</div>` : ""}
          <div class="gpu-rental-source-note">
            <a href="${egIndex.source?.repositoryUrl ?? "https://github.com/dstackai/gpuhunt"}" target="_blank" rel="noreferrer">dstack gpuhunt</a>
            <span>Source: dstack gpuhunt public catalog (${egIndex.source?.license ?? "MPL-2.0"}) · Calculation: EG Dashboard. 과거 공개 카탈로그를 동일 산식으로 백필하고 이후 매일 누적합니다.</span>
          </div>
        </article>
      </section>
    </section>
  `;

  createNebiusSpotChart();
  usOverviewRoot.querySelectorAll('[data-nebius-series]').forEach(button => {
    button.addEventListener("click", () => {
      const key = button.dataset.nebiusSeries;
      state.nebiusSpotSeries[key] = state.nebiusSpotSeries[key] === false;
      render();
    });
  });
  usOverviewRoot.querySelectorAll('[data-nebius-range]').forEach(button => {
    button.addEventListener("click", () => {
      state.nebiusSpotRange = button.dataset.nebiusRange;
      render();
    });
  });
  const semiCanvas = usOverviewRoot.querySelector('[data-gpu-basket="semi-h100-1y"]');

  if (semiCanvas && semiSeries) {
    createGpuLineChart(
      semiCanvas,
      semiSeries.labels ?? [],
      [
        {
          label: "H100 1Y",
          data: semiSeries.values ?? [],
          borderColor: "#111827",
          backgroundColor: "#111827",
          borderWidth: 2.6,
          tension: 0.22,
          pointRadius: 3,
          pointHoverRadius: 5,
          pointHitRadius: 10,
          spanGaps: false,
        },
      ],
      (value) => `$${Number(value).toFixed(2)}`,
    );
  }

  const egCompositeCanvas = usOverviewRoot.querySelector('[data-eg-gpu-index="composite"]');
  if (egCompositeCanvas) {
    createEgGpuRentalIndexChart(egCompositeCanvas, egIndex);
  }

  usOverviewRoot.querySelectorAll("[data-eg-gpu-model]").forEach((canvas) => {
    const series = egModelSeries.find((item) => item.key === canvas.dataset.egGpuModel);
    if (series) {
      createEgGpuModelPriceChart(canvas, series);
    }
  });

  usOverviewRoot.querySelectorAll("[data-ornn-gpu]").forEach((button) => {
    button.addEventListener("click", () => {
      state.ornnGpuKey = button.dataset.ornnGpu || state.ornnGpuKey;
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-ornn-gpu-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.ornnGpuRange = button.dataset.ornnGpuRange || state.ornnGpuRange;
      render();
    });
  });

  const ornnCanvas = usOverviewRoot.querySelector('[data-ornn-gpu-index="overview"]');
  if (ornnCanvas && activeOrnnSeries) {
    createOrnnGpuIndexChart(ornnCanvas, activeOrnnSeries);
  }
}

function renderMemorySpotOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");

  if (!memorySpotRuntime.loaded) {
    hydrateMemorySpotRuntimeFromLocal();
  }

  if (!memorySpotRuntime.loaded && !memorySpotRuntime.loading && !memorySpotRuntime.error) {
    loadMemorySpotHistory();
  }

  const featuredItems = (memorySpotData.dashboards?.featuredKeys ?? [])
    .map((key) => {
      const item = getMemorySpotItemByKey(key);
      const runtime = memorySpotRuntime.items[key] ?? {};
      return item
        ? {
            ...item,
            latestValue: runtime.latestValue ?? item.latestValue,
            latestChangePct: runtime.latestChangePct ?? item.latestChangePct,
            latestDate: runtime.latestDate ?? null,
            dateBasis: runtime.dateBasis,
            history: runtime.history ?? item.history ?? [],
          }
        : null;
    })
    .filter(Boolean);
  const availableDates = Object.values(memorySpotRuntime.items)
    .flatMap((item) => (item?.latestDate ? [item.latestDate] : []))
    .sort();
  const periodStart = memorySpotRuntime.labels[0] || "2022-01-01";
  const periodEnd = memorySpotRuntime.labels[memorySpotRuntime.labels.length - 1] || memorySpotRuntime.updatedAt || periodStart;
  const firstObservedDate = availableDates[0] || null;
  const contractGuide = memorySpotData.trendforceContractGuide ?? {};
  const contractRows = contractGuide.quarterlyRows ?? [];
  const contractTableRows = contractRows
    .map(
      (row) => `
        <div class="memory-contract-row">
          <span>
            <strong>${row.period}</strong>
            <small>${row.basis}</small>
            <a href="${row.sourceUrl}" target="_blank" rel="noreferrer">${row.sourceTitle}</a>
            ${row.secondarySourceUrl ? `<a href="${row.secondarySourceUrl}" target="_blank" rel="noreferrer">${row.secondarySourceTitle}</a>` : ""}
            ${row.nandSourceUrl ? `<a href="${row.nandSourceUrl}" target="_blank" rel="noreferrer">${row.nandSourceTitle}</a>` : ""}
            ${row.blendedSourceUrl ? `<a href="${row.blendedSourceUrl}" target="_blank" rel="noreferrer">${row.blendedSourceTitle}</a>` : ""}
          </span>
          <span>${formatMemoryRangeValue(row.dram)}</span>
          <span>${formatMemoryRangeValue(row.nand)}</span>
          <span>${formatMemoryRangeValue(row.blendedDram)}</span>
        </div>`,
    )
    .join("");
  const hbmContractRows = (contractGuide.hbmContractRows ?? [])
    .map(
      (row) => `
        <div class="memory-note-row">
          <span>
            <strong>${row.period}</strong>
            <small>${row.basis}</small>
            <a href="${row.sourceUrl}" target="_blank" rel="noreferrer">${row.sourceTitle}</a>
            ${row.secondarySourceUrl ? `<a href="${row.secondarySourceUrl}" target="_blank" rel="noreferrer">${row.secondarySourceTitle}</a>` : ""}
          </span>
          <span>${row.range}</span>
        </div>`,
    )
    .join("");
  const monthlyWatchRows = (contractGuide.monthlyRows ?? [])
    .map(
      (row) => `
        <div class="memory-note-row">
          <span>
            <strong>${row.period} ${row.segment}</strong>
            <small>${row.basis}</small>
            <a href="${row.sourceUrl}" target="_blank" rel="noreferrer">${row.sourceTitle}</a>
          </span>
          <span>${row.range}</span>
        </div>`,
    )
    .join("");
  const spotContractChecks = memorySpotData.spotContractChecks ?? {};
  const spotContractRows = (spotContractChecks.rows ?? [])
    .map((row) => {
      const check = getMemorySpotCheckValues(row);
      return `
        <div class="memory-spot-contract-row">
          <span>
            <strong>${row.item}</strong>
            <small>${row.note}</small>
            ${row.contractSourceUrl ? `<a href="${row.contractSourceUrl}" target="_blank" rel="noreferrer">${row.contractSourceTitle}</a>` : ""}
          </span>
          <span>
            <strong>${formatMemoryDollar(check.spotPrice, row.spotUnit)}</strong>
            <small>${check.spotDate ?? "-"}</small>
          </span>
          <span>
            <strong>${formatMemoryDollar(row.contractPrice, row.contractUnit)}</strong>
            <small>${row.contractDate ?? "not public"}</small>
            ${row.contractBasis ? `<small>${row.contractBasis}</small>` : ""}
          </span>
          <span>${formatMemoryPremium(check.premiumPct)}</span>
        </div>`;
    })
    .join("");

  const featuredMarkup = featuredItems
    .map(
      (item) => `
        <article class="memory-card">
          <div class="memory-card-head">
            <span class="memory-dot" style="background:${item.color}"></span>
            <div>
              <h3>${item.label}</h3>
              <p>${item.benchmarkName}</p>
            </div>
          </div>
          <div class="memory-card-value">${formatMemorySpotValue(item.latestValue)}</div>
          <div class="memory-card-meta">
            <span>${item.category}</span>
            <span>${item.format === "module_spot" ? "주간 현물 · USD/모듈" : item.cadence}</span>
            <span>${formatMemorySpotChange(item.latestChangePct)}</span>
            <span>${item.format === "module_spot" ? (item.dateBasis === "publication_date" ? "발표일 " : "수집일 ") : ""}${item.latestDate || "No data"}</span>
          </div>
        </article>`,
    )
    .join("");

  const basketMarkup = (memorySpotData.dashboards?.basketPanels ?? [])
    .map((panel) => {
      const panelItems = (panel.itemKeys ?? [])
        .map((key) => {
          const item = getMemorySpotItemByKey(key);
          const runtime = memorySpotRuntime.items[key] ?? {};
          return item
            ? {
                ...item,
                latestValue: runtime.latestValue ?? item.latestValue,
                latestChangePct: runtime.latestChangePct ?? item.latestChangePct,
                latestDate: runtime.latestDate ?? null,
                history: runtime.history ?? item.history ?? [],
              }
            : null;
        })
        .filter(Boolean);
      const lines = panelItems
        .map(
          (item) => `
            <div class="memory-list-row">
              <span><span class="memory-dot" style="background:${item.color}"></span>${item.label}</span>
              <span>${formatMemorySpotValue(item.latestValue)}</span>
              <span>${formatMemorySpotChange(item.latestChangePct)}</span>
            </div>`,
        )
        .join("");

      return `
        <article class="memory-panel">
          <div class="us-panel-head">
            <div>
              <h3>${panel.title}</h3>
              <p>${panel.description}</p>
            </div>
            <div class="m7-range-row">
              ${MEMORY_SPOT_RANGE_OPTIONS.map(
                (range) => `
                  <button
                    type="button"
                    class="m7-range-chip${getMemorySpotRange(`basket:${panel.key}`) === range.key ? " active" : ""}"
                    data-memory-range="${range.key}"
                    data-memory-target="basket:${panel.key}"
                  >
                    ${range.label}
                  </button>`,
              ).join("")}
            </div>
          </div>
          <div class="memory-list">
            <div class="memory-list-head">
              <span>Series</span>
              <span>Last</span>
              <span>Change</span>
            </div>
            ${lines}
          </div>
          <div class="memory-chart-wrap">
            <canvas data-memory-basket="${panel.key}"></canvas>
          </div>
        </article>
      `;
    })
    .join("");

  const detailMarkup = getMemorySpotItems()
    .sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999))
    .map((rawItem) => {
      const runtime = memorySpotRuntime.items[rawItem.key] ?? {};
      const item = {
        ...rawItem,
        latestValue: runtime.latestValue ?? rawItem.latestValue,
        latestChangePct: runtime.latestChangePct ?? rawItem.latestChangePct,
        latestDate: runtime.latestDate ?? null,
        history: runtime.history ?? rawItem.history ?? [],
      };
      const isModule = item.format === "module_spot";
      const canShowSession = MEMORY_DRAM_CHIP_KEYS.has(item.key);
      const changeMode = getMemoryChangeMode(item.key);
      const dailyChanges = buildMemoryPriceChanges(item.history);
      const latestDailyChange = [...dailyChanges].reverse().find(Number.isFinite);
      return `
        <article class="memory-panel${isModule ? " memory-module-panel" : ""}">
          <div class="us-panel-head">
            <div>
              <h3>${item.label}</h3>
              <p>${item.benchmarkName}${isModule ? " · 주간 현물 · USD/모듈" : ""}</p>
            </div>
            <div class="m7-range-row">
              ${MEMORY_SPOT_RANGE_OPTIONS.map(
                (range) => `
                  <button
                    type="button"
                    class="m7-range-chip${getMemorySpotRange(`series:${item.key}`) === range.key ? " active" : ""}"
                    data-memory-range="${range.key}"
                    data-memory-target="series:${item.key}"
                  >
                    ${range.label}
                  </button>`,
              ).join("")}
            </div>
          </div>
          <div class="memory-stat-row">
            <span class="memory-stat-label">${isModule ? "최근 평균 (USD/모듈)" : "Latest"}</span>
            <span class="memory-stat-value">${formatMemorySpotValue(item.latestValue)}</span>
          </div>
          ${isModule ? `
          <div class="memory-stat-row">
            <span class="memory-stat-label">High / Low</span>
            <span class="memory-stat-value">${formatMemorySpotValue(runtime.latestHigh)} / ${formatMemorySpotValue(runtime.latestLow)}</span>
          </div>` : ""}
          <div class="memory-stat-row">
            <span class="memory-stat-label">일별 변화율</span>
            <span class="memory-stat-value">${formatMemorySpotChange(latestDailyChange)}</span>
          </div>
          <div class="memory-stat-row">
            <span class="memory-stat-label">Session Change</span>
            <span class="memory-stat-value">${formatMemorySpotChange(item.latestChangePct)}</span>
          </div>
          <div class="memory-stat-row">
            <span class="memory-stat-label">Cadence</span>
            <span class="memory-stat-value">${isModule ? "주간 가격 / 매일 수집 확인" : item.cadence}</span>
          </div>
          <div class="memory-stat-row">
            <span class="memory-stat-label">${isModule ? (runtime.dateBasis === "publication_date" ? "발표일" : "수집일") : "Last Date"}</span>
            <span class="memory-stat-value">${item.latestDate || "No data"}</span>
          </div>
          ${runtime.latestSource ? `
          <div class="memory-stat-row">
            <span class="memory-stat-label">원출처 발표 (KST)</span>
            <span class="memory-stat-value">
              <a href="${runtime.latestSource.url}" target="_blank" rel="noreferrer">${formatKstDateTime(runtime.latestSource.publishedAt)}</a>
            </span>
          </div>` : ""}
          ${isModule ? `
          <div class="memory-guide-note">
            ${item.note}
            <a href="${item.sourceUrl}" target="_blank" rel="noreferrer">TrendForce 원출처</a>
          </div>` : ""}
          <div class="memory-series-controls" role="group" aria-label="${item.label} 표시 선택">
            <label>
              <input type="checkbox" data-memory-price-toggle="${item.key}"
                ${state.memorySpotSeries?.[item.key]?.price === false ? "" : "checked"}>
              가격 선
            </label>
            ${isModule ? buildMemorySpotSeriesDatasets(item, runtime).map((series) => `
              <label>
                <input type="checkbox" data-memory-series-toggle="${series.memorySeriesKey}"
                  data-memory-series-item="${item.key}"
                  ${state.memorySpotSeries?.[item.key]?.[series.memorySeriesKey] === false ? "" : "checked"}
                  ${state.memorySpotSeries?.[item.key]?.price === false ? "disabled" : ""}>
                <span class="memory-dot" style="background:${series.borderColor}"></span>
                ${series.label}
              </label>
            `).join("") : ""}
            <label>
              <input type="checkbox" data-memory-change-toggle="${item.key}"
                ${state.memorySpotSeries?.[item.key]?.change === false ? "" : "checked"}>
              ${canShowSession ? "변화율 막대" : "일별 변화율"}
            </label>
            ${canShowSession ? `
              <div class="m7-range-row memory-change-mode" role="group" aria-label="${item.label} 변화율 기준">
                ${Object.entries(MEMORY_CHANGE_MODES).map(([mode, { label }]) => `
                  <button type="button" class="m7-range-chip${mode === changeMode ? " active" : ""}"
                    data-memory-change-mode="${mode}" data-memory-change-item="${item.key}"
                    aria-pressed="${mode === changeMode}">${label}</button>`).join("")}
              </div>` : ""}
          </div>
          <div class="memory-change-note" data-memory-change-note="${item.key}">${MEMORY_CHANGE_MODES[changeMode].note}</div>
          <div class="memory-chart-wrap memory-price-change-chart">
            <canvas data-memory-series="${item.key}" data-memory-series-controlled></canvas>
          </div>
        </article>`;
    })
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="memory-overview">
      <div class="us-section-head cloud-section-head">
        <h2>Memory Data Dashboard</h2>
        <p>Spot benchmarks plus TrendForce contract-price guides for DRAM, NAND, and HBM</p>
      </div>
      <section class="memory-banner">
        <div>
          <strong>Source</strong>
          <span>${memorySpotData.source?.name ?? "Public memory data dashboard"}</span>
        </div>
        <div>
          <strong>Updated</strong>
          <span>${memorySpotRuntime.updatedAt || memorySpotData.updatedAt || (memorySpotRuntime.loading ? "Loading..." : "Awaiting first scrape")}</span>
        </div>
        <div>
          <strong>Coverage</strong>
          <span>${featuredItems.length} spot benchmarks + contract guide</span>
        </div>
        <div>
          <strong>Period</strong>
          <span>${periodStart} -> ${periodEnd}</span>
        </div>
        <div>
          <strong>First Data</strong>
          <span>${firstObservedDate || (memorySpotRuntime.loading ? "Loading..." : "No data")}</span>
        </div>
      </section>
      ${memorySpotRuntime.error ? `<section class="memory-error">${memorySpotRuntime.error}</section>` : ""}
      <div class="memory-guide-note">${memorySpotData.source?.note ?? ""}</div>
      <section class="memory-card-grid">
        ${featuredMarkup}
      </section>
      <details class="memory-panel memory-contract-panel" data-memory-contract-panel ${state.memoryContractGuideOpen ? "open" : ""}>
        <summary class="memory-contract-summary">
          <span class="memory-contract-summary-copy">
            <strong>${contractGuide.title ?? "TrendForce Memory Contract Price Guide"}</strong>
            <span>${contractGuide.subtitle ?? "Quarterly contract-price momentum from public TrendForce articles"}</span>
          </span>
          <span class="memory-card-meta">
            <span>Updated ${contractGuide.updatedAt ?? "-"}</span>
            <span>${contractGuide.unit ?? "% QoQ"}</span>
          </span>
          <img src="./assets/lucide/chevron-right.svg" width="18" height="18" alt="" aria-hidden="true" />
        </summary>
        <div class="memory-contract-content">
        <div class="memory-contract-grid">
          <div class="memory-chart-wrap">
            <canvas data-memory-contract-guide="trendforce"></canvas>
          </div>
          <div class="memory-contract-table">
            <div class="memory-contract-head">
              <span>Period</span>
              <span>DRAM</span>
              <span>NAND</span>
              <span>DRAM+HBM</span>
            </div>
            ${contractTableRows}
          </div>
        </div>
        <div class="memory-guide-note">${contractGuide.note ?? ""}</div>
        ${hbmContractRows ? `
          <div class="memory-monthly-watch">
            <div class="memory-list-head memory-note-head">
              <span>Standalone HBM contract outlook (annual)</span>
              <span>Change</span>
            </div>
            ${hbmContractRows}
          </div>
        ` : ""}
        ${monthlyWatchRows ? `
          <div class="memory-monthly-watch">
            <div class="memory-list-head memory-note-head">
              <span>품목별 계약가격 업데이트</span>
              <span>Move</span>
            </div>
            ${monthlyWatchRows}
          </div>
        ` : ""}
        </div>
      </details>
      <section class="memory-panel memory-spot-contract-panel">
        <div class="us-panel-head">
          <div>
            <h3>${spotContractChecks.title ?? "Spot vs Contract Dollar Check"}</h3>
            <p>${spotContractChecks.subtitle ?? ""}</p>
          </div>
          ${(spotContractChecks.sources ?? [
            {
              title: spotContractChecks.sourceTitle ?? "TrendForce price page",
              url: spotContractChecks.sourceUrl ?? "https://www.trendforce.com/price/dram/dram_spot",
            },
            spotContractChecks.secondarySourceUrl ? {
              title: spotContractChecks.secondarySourceTitle ?? "Secondary source",
              url: spotContractChecks.secondarySourceUrl,
            } : null,
          ]).filter(Boolean).map((source) => `
            <a class="market-breadth-link" href="${source.url}" target="_blank" rel="noreferrer">
              ${source.title}
            </a>
          `).join("")}
        </div>
        <div class="memory-spot-contract-table">
          <div class="memory-spot-contract-head">
            <span>Item</span>
            <span>Spot</span>
            <span>Contract</span>
            <span>Spot premium</span>
          </div>
          ${spotContractRows}
        </div>
        <div class="memory-guide-note">${spotContractChecks.note ?? ""}</div>
      </section>
      <section class="memory-panel-grid memory-panel-grid-wide">
        ${basketMarkup}
      </section>
      <section class="memory-panel-grid">
        ${detailMarkup}
      </section>
    </section>
  `;

  bindMemoryContractGuideToggle(contractRows);
  if (!memorySpotRuntime.loaded) {
    return;
  }

  usOverviewRoot.querySelectorAll("[data-memory-range]").forEach((button) => {
    button.addEventListener("click", () => {
      const targetKey = button.dataset.memoryTarget;
      const rangeKey = button.dataset.memoryRange;
      if (!targetKey || !rangeKey) {
        return;
      }

      state.memorySpotRanges = {
        ...(state.memorySpotRanges ?? {}),
        [targetKey]: rangeKey,
      };
      destroyCharts();
      renderMemorySpotOverview();
    });
  });

  usOverviewRoot.querySelectorAll("[data-memory-series-toggle]").forEach((input) => {
    input.addEventListener("change", () => {
      const itemKey = input.dataset.memorySeriesItem;
      const seriesKey = input.dataset.memorySeriesToggle;
      state.memorySpotSeries = {
        ...(state.memorySpotSeries ?? {}),
        [itemKey]: { ...(state.memorySpotSeries?.[itemKey] ?? {}), [seriesKey]: input.checked },
      };
      const canvas = usOverviewRoot.querySelector(`[data-memory-series="${itemKey}"]`);
      const chart = typeof Chart === "undefined" ? null : Chart.getChart(canvas);
      const index = chart?.data.datasets.findIndex((dataset) => dataset.memorySeriesKey === seriesKey) ?? -1;
      if (index >= 0) {
        chart.setDatasetVisibility(index, input.checked && state.memorySpotSeries?.[itemKey]?.price !== false);
        syncMemoryChartLayout(chart);
        chart.update("none");
      }
    });
  });

  usOverviewRoot.querySelectorAll("[data-memory-price-toggle]").forEach((input) => {
    input.addEventListener("change", () => {
      const itemKey = input.dataset.memoryPriceToggle;
      state.memorySpotSeries = {
        ...(state.memorySpotSeries ?? {}),
        [itemKey]: { ...(state.memorySpotSeries?.[itemKey] ?? {}), price: input.checked },
      };
      usOverviewRoot.querySelectorAll(`[data-memory-series-item="${itemKey}"]`).forEach((control) => {
        control.disabled = !input.checked;
      });
      const chart = typeof Chart === "undefined" ? null
        : Chart.getChart(usOverviewRoot.querySelector(`[data-memory-series="${itemKey}"]`));
      if (chart) {
        chart.data.datasets.forEach((dataset, index) => {
          if (!dataset.isMemoryDailyChange) {
            chart.setDatasetVisibility(index, input.checked && state.memorySpotSeries?.[itemKey]?.[dataset.memorySeriesKey] !== false);
          }
        });
        syncMemoryChartLayout(chart);
        chart.update("none");
      }
    });
  });

  usOverviewRoot.querySelectorAll("[data-memory-change-toggle]").forEach((input) => {
    input.addEventListener("change", () => {
      const itemKey = input.dataset.memoryChangeToggle;
      state.memorySpotSeries = {
        ...(state.memorySpotSeries ?? {}),
        [itemKey]: { ...(state.memorySpotSeries?.[itemKey] ?? {}), change: input.checked },
      };
      const chart = typeof Chart === "undefined" ? null
        : Chart.getChart(usOverviewRoot.querySelector(`[data-memory-series="${itemKey}"]`));
      const index = chart?.data.datasets.findIndex((dataset) => dataset.isMemoryDailyChange) ?? -1;
      if (index >= 0) {
        chart.setDatasetVisibility(index, input.checked);
        syncMemoryChartLayout(chart);
        chart.update("none");
      }
    });
  });

  usOverviewRoot.querySelectorAll("[data-memory-change-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      const itemKey = button.dataset.memoryChangeItem;
      const changeMode = button.dataset.memoryChangeMode;
      if (getMemoryChangeMode(itemKey) === changeMode) return;
      state.memorySpotSeries ??= {};
      state.memorySpotSeries[itemKey] = { ...(state.memorySpotSeries[itemKey] ?? {}), changeMode };
      for (const control of button.parentElement.querySelectorAll("button")) {
        control.classList.toggle("active", control === button);
        control.setAttribute("aria-pressed", String(control === button));
      }
      usOverviewRoot.querySelector(`[data-memory-change-note="${itemKey}"]`).textContent = MEMORY_CHANGE_MODES[changeMode].note;
      const chart = typeof Chart === "undefined" ? null
        : Chart.getChart(usOverviewRoot.querySelector(`[data-memory-series="${itemKey}"]`));
      const bars = chart?.data.datasets.find((dataset) => dataset.isMemoryDailyChange);
      if (!bars) return;
      const { data, label } = getMemoryChangeDataset(itemKey, chart.data.labels);
      bars.data = data;
      bars.label = label;
      const limit = getMemoryChangeLimit(data);
      chart.options.scales.yChange.min = -limit;
      chart.options.scales.yChange.max = limit;
      chart.update("none");
    });
  });

  (memorySpotData.dashboards?.basketPanels ?? []).forEach((panel) => {
    const canvas = usOverviewRoot.querySelector(`[data-memory-basket="${panel.key}"]`);
    if (!canvas) {
      return;
    }

    const datasets = (panel.itemKeys ?? [])
      .map((key) => {
        const item = getMemorySpotItemByKey(key);
        const runtime = memorySpotRuntime.items[key];
        if (!item || !runtime) {
          return null;
        }
        return {
          label: item.label,
          data: runtime.history,
          borderColor: item.color,
          backgroundColor: item.color,
          borderWidth: 2.2,
          tension: 0.2,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHitRadius: 10,
          spanGaps: true,
        };
      })
      .filter(Boolean);

    createMemoryLineChart(
      canvas,
      memorySpotRuntime.labels,
      datasets,
      (value) => `$${Number(value).toFixed(2)}`,
      getMemorySpotRange(`basket:${panel.key}`),
    );
  });

  getMemorySpotItems().forEach((item) => {
    const canvas = usOverviewRoot.querySelector(`[data-memory-series="${item.key}"]`);
    const runtime = memorySpotRuntime.items[item.key];
    if (!canvas || !runtime) {
      return;
    }

    const datasets = buildMemorySpotSeriesDatasets(item, runtime);
    const firstIndex = item.format === "module_spot"
      ? Math.max(0, runtime.history.findIndex((value) => Number.isFinite(value)))
      : 0;
    const labels = memorySpotRuntime.labels.slice(firstIndex);
    createMemoryLineChart(
      canvas,
      labels,
      datasets.map((dataset) => ({ ...dataset, data: dataset.data.slice(firstIndex) })),
      (value) => `$${Number(value).toFixed(2)}${item.format === "module_spot" ? " /모듈" : ""}`,
      getMemorySpotRange(`series:${item.key}`),
      getMemoryChangeDataset(item.key, labels),
    );
  });
}

function renderCapexOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");
  const annualBig5Panel = buildAnnualBig5CapexPanel();
  const ttmCapexToOcfPanel = buildTtmCapexToOcfPanel();

  usOverviewRoot.innerHTML = `
    <section class="cloud-overview">
      <div class="us-section-head cloud-section-head">
        <h2>Big Tech Capex & Cash Flow Dashboard</h2>
        <p>CY(달력연도) 기준 · MSFT FY27 Q1 = CY 3Q26 · MSFT·GOOGL 실제 분기 실적 확인 ${capexDashboardData.updatedAt ?? "-"}</p>
      </div>
      <div class="cloud-panel-grid">
        <article class="cloud-panel cloud-panel-wide">
          <div class="us-panel-head">
            <div>
              <h3>Annual Big Tech Capex Total (CY 기준)</h3>
              <p>2026(E) · CY 3Q26 발표 기준 연간 전망 · 확인 ${capexDashboardData.annualCapex?.checkedAt ?? "-"}</p>
              <p>*2026(E) 합산·YoY는 ORCL 제외 · 전년 동일 4사 기준 · 회사별 리스 포함 기준은 아래 출처 참고</p>
            </div>
          </div>
          <div class="cloud-chart-wrap cloud-chart-wrap-tall">
            <canvas data-capex-chart="annual-big5-capex"></canvas>
          </div>
        </article>
        <article class="cloud-panel cloud-panel-wide">
          <div class="us-panel-head">
            <div>
              <h3>TTM Capex / OCF</h3>
              <p>Trailing 4-quarter capex over trailing 4-quarter operating cash flow</p>
            </div>
          </div>
          <div class="cloud-chart-wrap cloud-chart-wrap-tall">
            <canvas data-capex-chart="ttm-capex-to-ocf"></canvas>
          </div>
        </article>
        <article class="cloud-panel cloud-panel-wide">
          <div class="us-panel-head">
            <div>
              <h3>${capexDashboardData.quarterlyCapex.title}</h3>
              <p>${capexDashboardData.quarterlyCapex.subtitle}</p>
            </div>
          </div>
          <div class="cloud-chart-wrap cloud-chart-wrap-tall">
            <canvas data-capex-chart="quarterly-capex"></canvas>
          </div>
          ${capexDashboardData.quarterlyCapex.sourceNote ? `<p class="capex-source-note">${capexDashboardData.quarterlyCapex.sourceNote}</p>` : ""}
        </article>
        <article class="cloud-panel">
          <div class="us-panel-head">
            <div>
              <h3>${capexDashboardData.quarterlyYoy.title}</h3>
              <p>${capexDashboardData.quarterlyYoy.subtitle}</p>
            </div>
          </div>
          <div class="cloud-chart-wrap">
            <canvas data-capex-chart="quarterly-yoy"></canvas>
          </div>
        </article>
        <article class="cloud-panel">
          <div class="us-panel-head">
            <div>
              <h3>${capexDashboardData.annualCapex.title}</h3>
              <p>${capexDashboardData.annualCapex.subtitle}</p>
            </div>
          </div>
          <div class="cloud-chart-wrap">
            <canvas data-capex-chart="annual-capex"></canvas>
          </div>
          ${capexDashboardData.annualCapex.sourceNote ? `<p class="capex-source-note">${capexDashboardData.annualCapex.sourceNote}</p>` : ""}
        </article>
        <article class="cloud-panel cloud-panel-wide">
          <div class="us-panel-head">
            <div>
              <h3>${capexDashboardData.quarterlyOcf.title}</h3>
              <p>${capexDashboardData.quarterlyOcf.subtitle}</p>
            </div>
          </div>
          <div class="cloud-chart-wrap cloud-chart-wrap-tall">
            <canvas data-capex-chart="quarterly-ocf"></canvas>
          </div>
        </article>
        <article class="cloud-panel cloud-panel-wide">
          <div class="us-panel-head">
            <div>
              <h3>${capexDashboardData.quarterlyFcf.title}</h3>
              <p>${capexDashboardData.quarterlyFcf.subtitle}</p>
            </div>
          </div>
          <div class="cloud-chart-wrap cloud-chart-wrap-tall">
            <canvas data-capex-chart="quarterly-fcf"></canvas>
          </div>
          ${capexDashboardData.quarterlyFcf.sourceNote ? `<p class="capex-source-note">${capexDashboardData.quarterlyFcf.sourceNote}</p>` : ""}
          ${capexDashboardData.quarterlyFcf.latestSourceNote ? `<p class="capex-source-note">${capexDashboardData.quarterlyFcf.latestSourceNote}</p>` : ""}
        </article>
        <article class="cloud-panel">
          <div class="us-panel-head">
            <div>
              <h3>${capexDashboardData.quarterlyCapexToOcf.title}</h3>
              <p>${capexDashboardData.quarterlyCapexToOcf.subtitle}</p>
            </div>
          </div>
          <div class="cloud-chart-wrap">
            <canvas data-capex-chart="capex-to-ocf"></canvas>
          </div>
        </article>
        <article class="cloud-panel">
          <div class="us-panel-head">
            <div>
              <h3>${capexDashboardData.cashHistory.title}</h3>
              <p>${capexDashboardData.cashHistory.subtitle}</p>
            </div>
          </div>
          <div class="cloud-chart-wrap">
            <canvas data-capex-chart="cash-history"></canvas>
          </div>
        </article>
      </div>
    </section>
  `;

  const annualBig5CapexCanvas = usOverviewRoot.querySelector('[data-capex-chart="annual-big5-capex"]');
  const ttmCapexToOcfCanvas = usOverviewRoot.querySelector('[data-capex-chart="ttm-capex-to-ocf"]');
  const quarterlyCapexCanvas = usOverviewRoot.querySelector('[data-capex-chart="quarterly-capex"]');
  const quarterlyYoyCanvas = usOverviewRoot.querySelector('[data-capex-chart="quarterly-yoy"]');
  const annualCapexCanvas = usOverviewRoot.querySelector('[data-capex-chart="annual-capex"]');
  const quarterlyOcfCanvas = usOverviewRoot.querySelector('[data-capex-chart="quarterly-ocf"]');
  const quarterlyFcfCanvas = usOverviewRoot.querySelector('[data-capex-chart="quarterly-fcf"]');
  const capexToOcfCanvas = usOverviewRoot.querySelector('[data-capex-chart="capex-to-ocf"]');
  const cashHistoryCanvas = usOverviewRoot.querySelector('[data-capex-chart="cash-history"]');

  if (annualBig5CapexCanvas) {
    createCapexAggregateComboChart(annualBig5CapexCanvas, annualBig5Panel);
  }
  if (ttmCapexToOcfCanvas) {
    createCapexLineChart(ttmCapexToOcfCanvas, ttmCapexToOcfPanel.labels, ttmCapexToOcfPanel, (value) => `${Number(value).toFixed(0)}%`);
  }
  if (quarterlyCapexCanvas) {
    createCapexBarChart(quarterlyCapexCanvas, capexDashboardData.quarterLabels, capexDashboardData.quarterlyCapex, (value) => `$${Number(value).toFixed(1)}B`);
  }
  if (quarterlyYoyCanvas) {
    createCapexLineChart(quarterlyYoyCanvas, capexDashboardData.quarterLabels, capexDashboardData.quarterlyYoy, (value) => `${Number(value).toFixed(0)}%`, -60);
  }
  if (annualCapexCanvas) {
    createCapexBarChart(annualCapexCanvas, capexDashboardData.annualLabels, capexDashboardData.annualCapex, (value) => `$${Number(value).toFixed(1)}B`);
  }
  if (quarterlyOcfCanvas) {
    createCapexBarChart(quarterlyOcfCanvas, capexDashboardData.quarterLabels, capexDashboardData.quarterlyOcf, (value) => `$${Number(value).toFixed(1)}B`);
  }
  if (quarterlyFcfCanvas) {
    createCapexBarChart(quarterlyFcfCanvas, capexDashboardData.quarterLabels, capexDashboardData.quarterlyFcf, (value) => `$${Number(value).toFixed(1)}B`);
  }
  if (capexToOcfCanvas) {
    createCapexLineChart(capexToOcfCanvas, capexDashboardData.quarterLabels, capexDashboardData.quarterlyCapexToOcf, (value) => `${Number(value).toFixed(0)}%`, -100);
  }
  if (cashHistoryCanvas) {
    createCapexLineChart(cashHistoryCanvas, capexDashboardData.cashLabels, capexDashboardData.cashHistory, (value) => `$${Number(value).toFixed(0)}B`, 0);
  }
}

function formatStudyCdsBps(value, signed = false) {
  const numeric = Number(value);
  if (value == null || !Number.isFinite(numeric)) {
    return "-";
  }
  const sign = signed && numeric > 0 ? "+" : "";
  return `${sign}${numeric.toFixed(1)}bp`;
}

function formatStudyCdsObservationDate(value) {
  const dateText = String(value || "");
  return /^\d{4}-\d{2}-\d{2}$/.test(dateText) ? dateText.slice(5).replace("-", "/") : "-";
}

function formatStudyCdsNotional(value, isCapped = false) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return "규모 미공개";
  }
  if (isCapped || numeric >= 5_000_000) {
    return "$5M+";
  }
  if (numeric >= 1_000_000) {
    return `$${(numeric / 1_000_000).toFixed(numeric % 1_000_000 === 0 ? 0 : 1)}M`;
  }
  if (numeric >= 1_000) {
    return `$${(numeric / 1_000).toFixed(numeric % 1_000 === 0 ? 0 : 1)}K`;
  }
  return `$${numeric.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

function getStudyCdsPayload(item, rangeKey) {
  const dates = studyCdsData.dates ?? [];
  const range = (studyCdsData.ranges ?? []).find((option) => option.key === rangeKey);
  const sessionCount = rangeKey === "1y" ? dates.length : Number(range?.sessions) || dates.length;
  const startIndex = Math.max(0, dates.length - sessionCount);
  return {
    labels: dates.slice(startIndex),
    values: (item.values ?? []).slice(startIndex),
    observed: (item.observedBps ?? []).slice(startIndex),
    directTradeCounts: (item.directTradeCounts ?? []).slice(startIndex),
    directTrades: (item.directTrades ?? []).slice(startIndex),
  };
}

function createStudyCdsChart(canvas, item, rangeKey) {
  if (!canvas || typeof Chart === "undefined") {
    return;
  }
  const payload = getStudyCdsPayload(item, rangeKey);
  if (!payload.labels.length || !payload.values.some(Number.isFinite)) {
    return;
  }
  const tickSet = new Set(getMacroTickIndexes(payload.labels, rangeKey, canvas.clientWidth ?? 0));
  const pointRadius = payload.observed.map((value) => (Number.isFinite(value) ? 2.8 : 0));
  const pointHoverRadius = payload.observed.map((value) => (Number.isFinite(value) ? 5 : 3));
  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: [
        {
          label: `${item.ticker} 5Y CDS`,
          data: payload.values,
          borderColor: item.color,
          backgroundColor: `${item.color}18`,
          borderWidth: 2.25,
          pointRadius,
          pointHoverRadius,
          pointBackgroundColor: item.color,
          pointBorderColor: "#ffffff",
          pointBorderWidth: 1.2,
          tension: 0.08,
          spanGaps: false,
          segment: {
            borderDash: (context) => (
              Number.isFinite(payload.observed[context.p1DataIndex]) ? undefined : [5, 4]
            ),
          },
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => formatFullIsoDate(payload.labels[items[0]?.dataIndex] ?? ""),
            label: (context) => {
              const index = context.dataIndex;
              const isObserved = Number.isFinite(payload.observed[index]);
              const tradeCount = Number(payload.directTradeCounts[index]) || 0;
              return isObserved
                ? `일별 중앙값 ${formatStudyCdsBps(context.parsed.y)} · 직접 거래 ${tradeCount}건`
                : `${formatStudyCdsBps(context.parsed.y)} · 직전 관측값 이월`;
            },
            afterLabel: (context) => {
              const trades = payload.directTrades[context.dataIndex] ?? [];
              if (!trades.length) {
                return "";
              }
              return trades.map((trade, index) => (
                `#${index + 1} ${formatStudyCdsBps(trade.spreadBps)} · ${formatStudyCdsNotional(trade.notionalUsd, trade.isCapped)}`
              ));
            },
            footer: (itemsForDate) => {
              const trades = payload.directTrades[itemsForDate[0]?.dataIndex] ?? [];
              return trades.some((trade) => trade.isCapped) ? "$5M+는 DTCC 공개 상한" : "";
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#77766d",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => (tickSet.has(value) ? formatRangeAxisDate(payload.labels[value], rangeKey) : ""),
          },
        },
        y: {
          grace: "12%",
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          ticks: {
            color: "#77766d",
            callback: (value) => `${Number(value).toFixed(0)}bp`,
          },
        },
      },
    },
  });
  charts.push(chart);
}

function getStudyCdsIndexPayload(indexKey, labels) {
  const item = marketPriceData.items?.[indexKey];
  if (!item?.dates?.length) {
    return null;
  }
  const valueByDate = new Map(item.dates.map((day, index) => [day, item.values?.[index]]));
  return {
    key: indexKey,
    label: item.label || indexKey.toUpperCase(),
    color: indexKey === "sox" ? "#111827" : "#2563eb",
    values: labels.map((day) => {
      const value = Number(valueByDate.get(day));
      return Number.isFinite(value) ? value : null;
    }),
  };
}

function createStudyCdsComparisonChart(canvas, items, rangeKey, selectedIndexKeys = ["sox"]) {
  if (!canvas || typeof Chart === "undefined" || !items.length) {
    return;
  }
  const payloads = items.map((item) => getStudyCdsPayload(item, rangeKey));
  const labels = payloads[0]?.labels ?? [];
  if (!labels.length) {
    return;
  }
  const tickSet = new Set(getMacroTickIndexes(labels, rangeKey, canvas.clientWidth ?? 0));
  const indexPayloads = selectedIndexKeys
    .map((key) => getStudyCdsIndexPayload(key, labels))
    .filter(Boolean);
  const indexDatasets = indexPayloads.map((payload) => ({
    label: payload.label,
    data: payload.values,
    borderColor: payload.color,
    backgroundColor: payload.color,
    borderWidth: 2.8,
    pointRadius: 0,
    pointHoverRadius: 4,
    tension: 0.08,
    spanGaps: true,
    yAxisID: "yIndex",
    cdsSeriesType: "index",
  }));
  const cdsDatasets = items.map((item, index) => {
    const payload = payloads[index];
    return {
      label: item.ticker,
      data: payload.values,
      borderColor: item.color,
      backgroundColor: item.color,
      borderWidth: 2.15,
      pointRadius: payload.observed.map((value) => (Number.isFinite(value) ? 2.1 : 0)),
      pointHoverRadius: payload.observed.map((value) => (Number.isFinite(value) ? 5 : 3)),
      pointBackgroundColor: item.color,
      pointBorderColor: "#ffffff",
      pointBorderWidth: 1,
      tension: 0.08,
      spanGaps: false,
      yAxisID: "yCds",
      cdsSeriesType: "cds",
      cdsPayloadIndex: index,
      segment: {
        borderDash: (context) => (
          Number.isFinite(payload.observed[context.p1DataIndex]) ? undefined : [5, 4]
        ),
      },
    };
  });
  const chart = new Chart(canvas, {
    type: "line",
    data: { labels, datasets: [...indexDatasets, ...cdsDatasets] },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "bottom",
          align: "start",
          labels: {
            usePointStyle: true,
            pointStyle: "circle",
            boxWidth: 8,
            boxHeight: 8,
            padding: 16,
            color: "#56564f",
            font: { family: "Space Grotesk", size: 11, weight: "700" },
          },
        },
        tooltip: {
          itemSort: (a, b) => {
            const aType = a.dataset.cdsSeriesType;
            const bType = b.dataset.cdsSeriesType;
            if (aType !== bType) {
              return aType === "index" ? -1 : 1;
            }
            return Number(b.parsed.y) - Number(a.parsed.y);
          },
          callbacks: {
            title: (itemsForDate) => formatFullIsoDate(labels[itemsForDate[0]?.dataIndex] ?? ""),
            label: (context) => {
              if (context.dataset.cdsSeriesType === "index") {
                return `${context.dataset.label} ${Number(context.parsed.y).toLocaleString("en-US", { maximumFractionDigits: 1 })}`;
              }
              const payload = payloads[context.dataset.cdsPayloadIndex];
              const isObserved = Number.isFinite(payload.observed[context.dataIndex]);
              const suffix = isObserved ? "직접 관측" : "직전값 이월";
              return `${context.dataset.label} ${formatStudyCdsBps(context.parsed.y)} · ${suffix}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#77766d",
            autoSkip: false,
            maxRotation: 0,
            callback: (value) => (tickSet.has(value) ? formatRangeAxisDate(labels[value], rangeKey) : ""),
          },
        },
        yIndex: {
          type: "linear",
          position: "left",
          display: indexDatasets.length > 0,
          grace: "8%",
          title: {
            display: true,
            text: "Index",
            color: "#66665f",
            font: { family: "Space Grotesk", size: 11, weight: "700" },
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          ticks: {
            color: "#77766d",
            callback: (value) => Number(value).toLocaleString("en-US", { maximumFractionDigits: 0 }),
          },
        },
        yCds: {
          type: "linear",
          position: "right",
          grace: "10%",
          title: {
            display: true,
            text: "CDS Premium (bp)",
            color: "#8b2f26",
            font: { family: "Space Grotesk", size: 11, weight: "700" },
          },
          grid: { drawOnChartArea: false },
          ticks: {
            color: "#8b2f26",
            callback: (value) => `${Number(value).toFixed(0)}bp`,
          },
        },
      },
    },
  });
  charts.push(chart);
}

function getStudyCdsFreshness(latest) {
  const staleDays = Number(latest?.staleDays);
  if (latest?.staleDays == null || !Number.isFinite(staleDays)) {
    return { label: "관측 없음", className: "is-stale" };
  }
  if (staleDays === 0) {
    return { label: "당일 거래", className: "is-fresh" };
  }
  if (staleDays <= 3) {
    return { label: `${staleDays}일 경과`, className: "is-recent" };
  }
  return { label: `${staleDays}일 경과`, className: "is-stale" };
}

function isStudyCreditSpreadMode() {
  return state.studyCreditBondMode === "gspread";
}

function getStudyCreditBondColor(ticker) {
  return { CRWV: "#a45b13", ORCL: "#b34736", EQIX: "#1c7666", GOOGL: "#2563eb", MSFT: "#0f766e",
    NVDA: "#16a34a", META: "#7c3aed", AMZN: "#d97706", SPCX: "#20201d", SBG: "#526477" }[ticker] || "#a45b13";
}

function getStudySelectedCreditBond() {
  const ticker = studyCreditBondData[state.studyCreditBondTicker] ? state.studyCreditBondTicker : "CRWV";
  const base = studyCreditBondData[ticker];
  return isStudyCreditSpreadMode() ? studyCreditSpreadsData.items?.[ticker] ?? { ...base, observations: [] } : base;
}

function getStudyCrwvBondCpiEvents(labels) {
  if (!labels.length) return [];
  const groups = macroIndicatorsData.releaseCalendar?.groups?.cpi ?? {};
  return Object.entries(groups).map(([referenceMonth, item]) => ({
    date: item.releaseDate, referenceMonth, sourceUrl: item.sourceUrl,
  })).filter((item) => item.date >= labels[0] && item.date <= labels.at(-1))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function getStudyCrwvBondPayload(rangeKey) {
  const spreadMode = isStudyCreditSpreadMode();
  const observations = (getStudySelectedCreditBond().observations ?? [])
    .map((item) => ({ ...item, metricValue: spreadMode ? item.spreadBps : item.ytmPct }))
    .filter((item) => /^\d{4}-\d{2}-\d{2}$/.test(item.date) && Number.isFinite(item.metricValue))
    .slice().sort((a, b) => a.date.localeCompare(b.date));
  if (!observations.length) return { labels: [], values: [], observations: [], cpiEvents: [] };
  const cutoff = new Date(`${observations.at(-1).date}T12:00:00Z`);
  const months = { "1m": 1, "3m": 3, "6m": 6, "1y": 12 }[rangeKey];
  if (months) {
    const dayOfMonth = cutoff.getUTCDate();
    cutoff.setUTCDate(1);
    cutoff.setUTCMonth(cutoff.getUTCMonth() - months);
    const lastDay = new Date(Date.UTC(cutoff.getUTCFullYear(), cutoff.getUTCMonth() + 1, 0)).getUTCDate();
    cutoff.setUTCDate(Math.min(dayOfMonth, lastDay));
  }
  const selected = months ? observations.filter((item) => item.date >= cutoff.toISOString().slice(0, 10)) : observations;
  const byDate = new Map(observations.map((item, index) => [item.date, {
    ...item, previousDate: observations[index - 1]?.date ?? null,
    changeBps: index ? Math.round((item.metricValue - observations[index - 1].metricValue) * (spreadMode ? 1 : 100) * 10) / 10 : null,
  }]));
  const labels = [];
  const cursor = new Date(`${selected[0].date}T12:00:00Z`);
  const lastDate = selected.at(-1).date;
  // Missing disclosure days stay null; never substitute a carried or zero yield.
  while (cursor.toISOString().slice(0, 10) <= lastDate) {
    const day = cursor.toISOString().slice(0, 10);
    if (![0, 6].includes(cursor.getUTCDay()) || byDate.has(day)) labels.push(day);
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return { labels, values: labels.map((day) => byDate.get(day)?.metricValue ?? null),
    observations: labels.map((day) => byDate.get(day) ?? null), cpiEvents: getStudyCrwvBondCpiEvents(labels) };
}

function renderStudyCrwvBondSection() {
  const spreadMode = isStudyCreditSpreadMode();
  const selectedData = getStudySelectedCreditBond();
  const bond = selectedData.bond ?? {};
  const ticker = bond.ticker || "CRWV";
  const color = getStudyCreditBondColor(ticker);
  const coupon = Number.isFinite(bond.couponPct) ? bond.couponPct.toLocaleString("en-US", { maximumFractionDigits: 3 }) : "-";
  const ranges = [{ key: "1m", label: "1M" }, { key: "3m", label: "3M" }, { key: "6m", label: "6M" },
    { key: "1y", label: "1Y" }, { key: "max", label: "Max" }];
  const range = ranges.some((item) => item.key === state.studyCrwvBondRange) ? state.studyCrwvBondRange : "3m";
  const payload = getStudyCrwvBondPayload(range);
  const actual = payload.observations.filter(Boolean);
  const latest = actual.at(-1);
  const all = (selectedData.observations ?? []).filter((item) => Number.isFinite(spreadMode ? item.spreadBps : item.ytmPct));
  const limited = all.length < 2;
  const latestCpi = payload.cpiEvents.map((event) => ({ ...event,
    observation: actual.find((item) => item.date === event.date),
  })).filter((event) => event.observation).at(-1);
  const datedUrl = latest ? (selectedData.source?.historyUrlTemplate ?? "")
    .replace("{stamp}", latest.date.replaceAll("-", "")) : "";
  const ageDays = latest ? Math.floor((Date.now() - Date.parse(`${latest.date}T00:00:00Z`)) / 86400000) : null;
  const sourceUpdatedAt = studyCreditBondData[ticker]?.updatedAt || selectedData.updatedAt;
  return `
    <section class="study-bond-section" data-study-crwv-bond-panel aria-labelledby="study-crwv-bond-heading" style="--bond-color: ${color}">
      <header class="study-bond-picker">
        <div><span class="study-cds-eyebrow">USD · 선순위 무담보 · 비전환 회사채</span>
          <h3 id="study-crwv-bond-heading">무담보 회사채 수익률</h3></div>
        <div class="m7-range-row study-bond-mode" role="group" aria-label="채권 지표">
          ${[{key: "ytm", label: "YTM 수익률"}, {key: "gspread", label: "국채 대비 스프레드"}].map((mode) => `<button type="button"
            class="m7-range-chip${(spreadMode ? "gspread" : "ytm") === mode.key ? " active" : ""}"
            data-study-bond-mode="${mode.key}" aria-pressed="${(spreadMode ? "gspread" : "ytm") === mode.key}">${mode.label}</button>`).join("")}
        </div>
        <div class="study-bond-ticker-tabs" role="tablist" aria-label="채권 종목">
          ${Object.keys(studyCreditBondData).map((key) => `<button type="button" role="tab" id="study-bond-tab-${key}"
            data-study-bond-ticker="${key}" aria-selected="${ticker === key}" aria-controls="study-bond-content"
            tabindex="${ticker === key ? "0" : "-1"}">${escapeHtml(studyCreditBondData[key].bond?.tabLabel || key)}</button>`).join("")}
        </div>
      </header>
      <div id="study-bond-content" role="tabpanel" aria-labelledby="study-bond-tab-${escapeHtml(ticker)}">
      <header class="study-bond-head">
        <div>
          <h4>${escapeHtml(ticker)} · ${escapeHtml(bond.displayIssuer || bond.issuer || ticker)} · ${escapeHtml(coupon)}% / ${escapeHtml(bond.maturityDate?.slice(0, 4) || "-")}</h4>
          <p>발행 ${escapeHtml(bond.issueDate || "-")} · 만기 ${escapeHtml(bond.maturityDate || "-")} · CUSIP ${escapeHtml(bond.cusip || "-")} · ISIN ${escapeHtml(bond.isin || "-")}${ticker === "CRWV" ? " (144A)" : ""}</p>
        </div>
        <div class="study-bond-controls">
        <label class="study-bond-cpi-toggle"><input type="checkbox" data-study-crwv-bond-cpi ${state.studyCrwvBondCpi !== false ? "checked" : ""}> CPI 발표일</label>
        <div class="m7-range-row" aria-label="${escapeHtml(ticker)} 채권 표시 기간">
          ${ranges.map((item) => `<button type="button" class="m7-range-chip${range === item.key ? " active" : ""}"
            data-study-crwv-bond-range="${item.key}" aria-pressed="${range === item.key}">${item.label}</button>`).join("")}
        </div>
        </div>
      </header>
      <div class="study-bond-metrics${spreadMode ? " is-spread" : ""}">
        ${spreadMode ? `
        <div><span>국채 대비 G-spread</span><strong>${latest ? `${latest.spreadBps.toFixed(1)}bp` : "-"}</strong></div>
        <div><span>동일 잔존만기 국채</span><strong>${latest ? `${latest.benchmarkPct.toFixed(2)}%` : "-"}</strong></div>
        <div><span>채권 YTM</span><strong>${latest ? `${latest.ytmPct.toFixed(2)}%` : "-"}</strong></div>
        <div><span>동일일 기준</span><strong>${escapeHtml(latest?.date ?? "-")}</strong></div>
        <div><span>잔존만기</span><strong>${latest ? `${latest.remainingYears.toFixed(2)}년` : "-"}</strong></div>
        <div><span>국채 매칭 관측</span><strong>${all.length}일</strong></div>` : `
        <div><span>공개 평가 YTM</span><strong>${latest ? `${latest.ytmPct.toFixed(2)}%` : "-"}</strong></div>
        <div><span>공시 기준일</span><strong>${escapeHtml(latest?.date ?? "-")}</strong></div>
        <div><span>평가가격 / 액면 $100</span><strong>${Number.isFinite(latest?.pricePer100) ? `$${latest.pricePer100.toFixed(2)}` : "-"}</strong></div>
        <div><span>누적 관측</span><strong>${all.length}일</strong></div>`}
      </div>
      ${spreadMode ? `<p class="study-bond-history-note">G-spread(bp) = [채권 YTM(%) − 동일일·동일 잔존만기의 미 국채 보간금리(%)] × 100. 국채가 없는 날짜는 공백이며 이월하지 않습니다.</p>
        <p class="study-bond-history-note">각 기업의 고정 대표채권입니다. 동일 만기 5Y 지수·기업 전체 스프레드·OAS·CDS가 아니며, 옵션 및 유동성 영향이 포함됩니다.${ticker === "MSFT" ? " MSFT는 2035년물로 다른 기업의 2030~31년물과 만기가 다릅니다." : ""}${ticker === "SBG" ? " SoftBank Group의 2032년물이며 통신 자회사 SoftBank Corp. 채권이 아닙니다. 2026-09-29 발행 이후 이력만 표시합니다." : ""}</p>` : ""}
      ${spreadMode && latest && sourceUpdatedAt > latest.date ? `<p class="study-bond-warning">최신 채권 공시 ${escapeHtml(sourceUpdatedAt)}의 동일일 스프레드는 아직 미확인입니다. 스프레드 최신 관측일은 ${escapeHtml(latest.date)}이며, 다른 날짜의 국채금리로 대체하지 않습니다.</p>` : ""}
      ${ageDays > 4 ? `<p class="study-bond-warning">공시 기준일이 ${ageDays}일 전입니다. 새 자료 미확인 시 이전 값만 유지하며 오늘 값으로 이월하지 않습니다.</p>` : ""}
      <p class="study-bond-history-note">${!latest ? (spreadMode ? "동일일 국채금리와 매칭된 스프레드 자료가 아직 없습니다." : "선택 채권의 검증된 수익률 자료가 아직 없습니다.") : limited
        ? "과거 일별 이력 미확보 · 현재는 확인된 1개 관측점만 표시하며, 새로 공개되는 날짜부터 매일 누적합니다."
        : `선택 기간 ${actual.length}개 관측 · ${escapeHtml(actual[0].date)} ~ ${escapeHtml(latest.date)} · 미확인 날짜는 공백`}</p>
      ${latest ? `<div class="study-bond-chart-wrap"><canvas data-study-crwv-bond-chart role="img" aria-label="${escapeHtml(ticker)} ${spreadMode ? "국채 대비 G-spread 추이" : "채권의 iShares 공개 평가 YTM 추이"}"></canvas></div>` : ""}
      ${latestCpi ? `<p class="study-bond-cpi-note">최근 CPI 발표 ${escapeHtml(latestCpi.date)} · ${spreadMode ? "국채 대비 G-spread" : "당일 평가 YTM"} <strong>${spreadMode ? `${latestCpi.observation.spreadBps.toFixed(1)}bp` : `${latestCpi.observation.ytmPct.toFixed(2)}%`}</strong>${Number.isFinite(latestCpi.observation.changeBps)
        ? ` · ${escapeHtml(latestCpi.observation.previousDate)} 대비 <strong>${latestCpi.observation.changeBps >= 0 ? "+" : ""}${latestCpi.observation.changeBps}bp</strong>` : ""}</p>` : ""}
      <footer class="study-bond-source">
        <p>출처: BlackRock / iShares ${escapeHtml(selectedData.source?.fund || (ticker === "CRWV" ? "HYG" : "LQD"))}의 날짜별 보유채권 공개 CSV. 운용사가 공개한 평가 만기수익률(YTM)이며, TRACE 실거래 수익률·확정 종가가 아닙니다. 공시 기준일은 최종 거래일을 뜻하지 않으며, 쿠폰 ${escapeHtml(coupon)}%와 YTM은 다른 값입니다. CPI는 BLS의 미국 발표일 기준이며, 물가의 예상치 상회 여부나 채권 변동의 원인을 뜻하지 않습니다. 무담보라도 신용등급·만기·보증 조건은 기업마다 다릅니다.</p>
        <div><a href="${escapeHtml(selectedData.source?.pageUrl || "https://www.ishares.com/")}" target="_blank" rel="noreferrer">iShares 원출처</a>
          ${selectedData.source?.url ? `<a href="${escapeHtml(selectedData.source.url)}" target="_blank" rel="noreferrer">원자료 CSV</a>` : ""}
          ${datedUrl ? `<a href="${escapeHtml(datedUrl)}" target="_blank" rel="noreferrer">날짜별 원자료</a>` : ""}
          <a href="https://www.bls.gov/schedule/2026/home.htm" target="_blank" rel="noreferrer">CPI 발표 일정 (BLS)</a>
          ${selectedData.source?.termsUrl ? `<a href="${escapeHtml(selectedData.source.termsUrl)}" target="_blank" rel="noreferrer">발행 조건</a>` : ""}
          ${spreadMode ? `<a href="${escapeHtml(studyCreditSpreadsData.treasury?.url || "https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics")}" target="_blank" rel="noreferrer">미 재무부 국채금리</a>` : ""}</div>
        ${spreadMode ? `<span>국채 자료 최신 ${escapeHtml(studyCreditSpreadsData.treasury?.latestDate || "-")} · ACT/365.25 잔존만기 · 인접 국채 만기 사이 선형 보간 · 평가 시각 차이 가능 · 산출 확인 ${escapeHtml(formatKstDateTime(studyCreditSpreadsData.checkedAt) || "-")} KST</span>` : ""}
        <span>자료 확인 ${escapeHtml(formatKstDateTime(selectedData.checkedAt) || "-")} KST · 기존 CDS와 별도 자료</span>
      </footer>
      </div>
    </section>
  `;
}

function createStudyCrwvBondChart(canvas) {
  if (!canvas || typeof Chart === "undefined") return;
  const payload = getStudyCrwvBondPayload(state.studyCrwvBondRange);
  if (!payload.labels.length) return;
  const actualValues = payload.values.filter(Number.isFinite);
  const spreadMode = isStudyCreditSpreadMode();
  const low = Math.min(...actualValues);
  const high = Math.max(...actualValues);
  const padding = Math.max(spreadMode ? 5 : 0.25, (high - low) * 0.15);
  const ticker = getStudySelectedCreditBond().bond?.ticker || "CRWV";
  const color = getStudyCreditBondColor(ticker);
  const cpiByDate = new Map(payload.cpiEvents.map((event) => [event.date, event]));
  const cpiPlugin = {
    id: "studyCrwvBondCpi",
    beforeDatasetsDraw(chart) {
      if (state.studyCrwvBondCpi === false) return;
      const { ctx, chartArea, scales } = chart;
      ctx.save();
      ctx.strokeStyle = "#436fa6";
      ctx.fillStyle = "#436fa6";
      ctx.font = "bold 11px sans-serif";
      let previousLabelX = -Infinity;
      for (const event of payload.cpiEvents) {
        const index = payload.labels.indexOf(event.date);
        if (index < 0) continue;
        const x = scales.x.getPixelForValue(index);
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.moveTo(x, chartArea.top + 17);
        ctx.lineTo(x, chartArea.bottom);
        ctx.stroke();
        if (x - previousLabelX > 45) {
          ctx.setLineDash([]);
          ctx.fillText("CPI", Math.min(x + 3, chartArea.right - 22), chartArea.top + 12);
          previousLabelX = x;
        }
      }
      ctx.restore();
    },
  };
  const chart = new Chart(canvas, {
    type: "line",
    plugins: [cpiPlugin],
    data: { labels: payload.labels, datasets: [{
      label: `${ticker} ${spreadMode ? "국채 대비 G-spread" : "공개 평가 YTM"}`, data: payload.values, borderColor: color,
      backgroundColor: color, borderWidth: 2.3, tension: 0,
      pointRadius: actualValues.length < 2 ? 6 : payload.labels.map((day) => state.studyCrwvBondCpi !== false && cpiByDate.has(day) ? 4 : actualValues.length > 120 ? 1 : 2), pointHoverRadius: 7,
      pointBorderColor: "#ffffff", pointBorderWidth: 1.5, spanGaps: false,
    }] },
    options: {
      responsive: true, maintainAspectRatio: false, animation: false,
      interaction: { mode: "nearest", intersect: false },
      plugins: { legend: { display: false }, tooltip: { callbacks: {
        title: (items) => {
          const day = payload.labels[items[0]?.dataIndex] ?? "";
          return `${day}${cpiByDate.has(day) ? " · CPI 발표일" : ""}`;
        },
        label: (context) => spreadMode ? `국채 대비 G-spread ${context.parsed.y.toFixed(1)}bp` : `공개 평가 YTM ${context.parsed.y.toFixed(2)}%`,
        afterLabel: (context) => {
          const item = payload.observations[context.dataIndex];
          return [spreadMode && item ? `채권 YTM ${item.ytmPct.toFixed(2)}% · 국채 ${item.benchmarkPct.toFixed(4)}%` : "",
            spreadMode && item ? `잔존 ${item.remainingYears.toFixed(3)}년 · ${item.lowerTenorYears}Y ${item.lowerYieldPct.toFixed(2)}% / ${item.upperTenorYears}Y ${item.upperYieldPct.toFixed(2)}%` : "",
            spreadMode && item ? `국채 기준일 ${item.treasuryDate} · 상단 만기 가중치 ${(item.upperWeight * 100).toFixed(2)}%` : "",
            Number.isFinite(item?.pricePer100) ? `평가가격 $${item.pricePer100.toFixed(2)} / 액면 $100` : "",
            Number.isFinite(item?.changeBps) ? `${item.previousDate} 대비 ${item.changeBps >= 0 ? "+" : ""}${item.changeBps}bp` : "",
            item?.identityMissingFields?.length ? "공시 보조 식별정보 일부 공란 · 동일 CUSIP·쿠폰·만기 검증" : ""].filter(Boolean);
        },
        footer: () => spreadMode ? "평가 YTM 기반 G-spread · OAS 또는 CDS 아님" : "iShares 공시 기준일 · 실거래 수익률 아님",
      } } },
      scales: {
        x: { offset: true, grid: { display: false }, ticks: {
          maxTicksLimit: canvas.clientWidth < 500 ? 4 : 9, maxRotation: 0,
          callback: (value) => payload.labels[value] ?? "",
        } },
        y: { min: low - padding, max: high + padding,
          title: { display: true, text: spreadMode ? "G-spread (bp)" : "YTM (%)" },
          grid: { color: "rgba(70,70,66,0.10)" }, ticks: { callback: (value) => spreadMode ? `${Number(value).toFixed(0)}bp` : `${Number(value).toFixed(2)}%` },
        },
      },
    },
  });
  charts.push(chart);
}

function bindStudyCrwvBondControls() {
  const tickerKeys = Object.keys(studyCreditBondData);
  usOverviewRoot.querySelectorAll("[data-study-bond-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      const mode = button.dataset.studyBondMode;
      if (!["ytm", "gspread"].includes(mode)) return;
      state.studyCreditBondMode = mode;
      redrawStudyCrwvBondPanel();
      usOverviewRoot.querySelector(`[data-study-bond-mode="${mode}"]`)?.focus({ preventScroll: true });
    });
  });
  usOverviewRoot.querySelectorAll("[data-study-bond-ticker]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.studyBondTicker;
      if (!tickerKeys.includes(key)) return;
      state.studyCreditBondTicker = key;
      redrawStudyCrwvBondPanel();
      usOverviewRoot.querySelector(`[data-study-bond-ticker="${key}"]`)?.focus({ preventScroll: true });
    });
    button.addEventListener("keydown", (event) => {
      const index = tickerKeys.indexOf(button.dataset.studyBondTicker);
      const next = event.key === "ArrowRight" ? (index + 1) % tickerKeys.length
        : event.key === "ArrowLeft" ? (index + tickerKeys.length - 1) % tickerKeys.length
          : event.key === "Home" ? 0 : event.key === "End" ? tickerKeys.length - 1 : -1;
      if (next < 0) return;
      event.preventDefault();
      usOverviewRoot.querySelector(`[data-study-bond-ticker="${tickerKeys[next]}"]`)?.click();
    });
  });
  usOverviewRoot.querySelectorAll("[data-study-crwv-bond-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.studyCrwvBondRange = button.dataset.studyCrwvBondRange;
      redrawStudyCrwvBondPanel();
    });
  });
  usOverviewRoot.querySelector("[data-study-crwv-bond-cpi]")?.addEventListener("change", (event) => {
    state.studyCrwvBondCpi = event.target.checked;
    redrawStudyCrwvBondPanel();
  });
}

function redrawStudyCrwvBondPanel() {
  const panel = usOverviewRoot.querySelector("[data-study-crwv-bond-panel]");
  const canvas = panel?.querySelector("[data-study-crwv-bond-chart]");
  const index = charts.findIndex((chart) => chart.canvas === canvas);
  if (index >= 0) charts.splice(index, 1)[0].destroy();
  if (panel) panel.outerHTML = renderStudyCrwvBondSection();
  bindStudyCrwvBondControls();
  createStudyCrwvBondChart(usOverviewRoot.querySelector("[data-study-crwv-bond-chart]"));
}

function renderStudyCdsOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const items = Object.values(studyCdsData.items ?? {});
  if (!studyCdsData.dates?.length || !items.length) {
    renderPlaceholderOverview("CDS", "DTCC CDS transaction data is not available yet.");
    usOverviewRoot.insertAdjacentHTML("beforeend", renderStudyCrwvBondSection());
    bindStudyCrwvBondControls();
    createStudyCrwvBondChart(usOverviewRoot.querySelector("[data-study-crwv-bond-chart]"));
    return;
  }
  const latestItems = items.filter((item) => item.latest?.bps != null && Number.isFinite(Number(item.latest.bps)));
  const sortedLatest = [...latestItems].sort((a, b) => Number(b.latest.bps) - Number(a.latest.bps));
  const medianValues = sortedLatest.map((item) => Number(item.latest.bps)).sort((a, b) => a - b);
  const medianIndex = Math.floor(medianValues.length / 2);
  const medianBps = medianValues.length % 2
    ? medianValues[medianIndex]
    : (medianValues[medianIndex - 1] + medianValues[medianIndex]) / 2;
  const tightestItem = sortedLatest[sortedLatest.length - 1];
  const freshCount = latestItems.filter((item) => Number(item.latest?.staleDays) <= 3).length;
  const activeRange = (studyCdsData.ranges ?? []).some((range) => range.key === state.studyCdsRange)
    ? state.studyCdsRange
    : studyCdsData.defaultRange ?? "1y";
  state.studyCdsRange = activeRange;
  const indexOptions = [
    { key: "sox", label: "SOX" },
    { key: "nasdaq100", label: "NASDAQ 100" },
  ];
  const validIndexKeys = new Set(indexOptions.map((option) => option.key));
  const activeIndexKeys = (state.studyCdsIndexSelection ?? []).filter((key) => validIndexKeys.has(key));
  state.studyCdsIndexSelection = activeIndexKeys;
  const companyOptions = items.map((item) => ({
    key: item.ticker,
    label: item.ticker,
    color: item.color || "#20201d",
  }));
  const validCompanyKeys = new Set(companyOptions.map((option) => option.key));
  const activeCompanyKeys = (state.studyCdsCompanySelection ?? []).filter((key) => validCompanyKeys.has(key));
  if (!activeCompanyKeys.length) {
    activeCompanyKeys.push(...companyOptions.map((option) => option.key));
  }
  state.studyCdsCompanySelection = activeCompanyKeys;
  const activeComparisonItems = items.filter((item) => activeCompanyKeys.includes(item.ticker));

  const rangeMarkup = (studyCdsData.ranges ?? []).map((range) => `
    <button type="button" class="m7-range-chip${activeRange === range.key ? " active" : ""}" data-study-cds-range="${escapeHtml(range.key)}">
      ${escapeHtml(range.label)}
    </button>
  `).join("");
  const indexSelectorMarkup = indexOptions.map((option) => `
    <button
      type="button"
      class="study-cds-index-chip${activeIndexKeys.includes(option.key) ? " active" : ""}"
      data-study-cds-index="${escapeHtml(option.key)}"
      aria-pressed="${activeIndexKeys.includes(option.key) ? "true" : "false"}"
    >${escapeHtml(option.label)}</button>
  `).join("");
  const companySelectorMarkup = companyOptions.map((option) => `
    <button
      type="button"
      class="study-cds-company-chip${activeCompanyKeys.includes(option.key) ? " active" : ""}"
      data-study-cds-company="${escapeHtml(option.key)}"
      aria-pressed="${activeCompanyKeys.includes(option.key) ? "true" : "false"}"
      style="--series-color: ${escapeHtml(option.color)}"
    ><i></i>${escapeHtml(option.label)}</button>
  `).join("");
  const cardsMarkup = items.map((item) => {
    const latest = item.latest ?? {};
    const freshness = getStudyCdsFreshness(latest);
    const changeClass = Number(latest.change1mBps) > 0 ? "is-wider" : Number(latest.change1mBps) < 0 ? "is-tighter" : "";
    return `
      <article class="study-cds-card" style="--cds-color: ${escapeHtml(item.color || "#20201d")}">
        <div class="study-cds-card-head">
          <div class="study-cds-title">
            <span class="study-cds-ticker">${escapeHtml(item.ticker)}</span>
            <div>
              <h3>${escapeHtml(item.name)}</h3>
              <p>USD Senior Single-name · 5Y</p>
            </div>
          </div>
          <span class="study-cds-freshness ${freshness.className}">${freshness.label}</span>
        </div>
        <div class="study-cds-metrics">
          <div>
            <span>Latest</span>
            <strong>${formatStudyCdsBps(latest.bps)}</strong>
          </div>
          <div>
            <span>1M 변화</span>
            <strong class="${changeClass}">${formatStudyCdsBps(latest.change1mBps, true)}</strong>
          </div>
          <div>
            <span>마지막 실거래</span>
            <strong>${formatStudyCdsObservationDate(latest.observedDate)}</strong>
          </div>
          <div>
            <span>1Y 직접 관측</span>
            <strong>${Number(latest.observedDays || 0).toLocaleString("en-US")}일</strong>
          </div>
        </div>
        <div class="study-cds-chart-wrap">
          <canvas data-study-cds-chart="${escapeHtml(item.ticker)}" aria-label="${escapeHtml(item.name)} 5-year CDS transaction spread"></canvas>
        </div>
        <div class="study-cds-card-foot">
          <span><i class="is-observed"></i>직접 관측</span>
          <span><i class="is-carried"></i>직전값 이월</span>
          <span>직접 ${Number(latest.directTrades1y || 0).toLocaleString("en-US")}건 / 전체 5Y ${Number(latest.allTrades1y || 0).toLocaleString("en-US")}건</span>
        </div>
      </article>
    `;
  }).join("");

  usOverviewRoot.innerHTML = `
    <section class="study-cds-page">
      <header class="study-cds-page-head">
        <div>
          <span class="study-cds-eyebrow">DTCC SEC PUBLIC DISSEMINATION</span>
          <h2>Big Tech 5Y CDS</h2>
          <p>실제 보고된 CDS 거래를 통해 빅테크 신용위험 보험료의 방향을 추적합니다. bps가 높을수록 시장이 요구한 신용보호 비용이 높습니다.</p>
        </div>
        <div class="study-cds-head-actions">
          <div class="m7-range-row">${rangeMarkup}</div>
          <span>DTCC file ${escapeHtml(studyCdsData.updatedAt || "-")}</span>
        </div>
      </header>

      <section class="study-cds-comparison-panel">
        <div class="study-cds-comparison-head">
          <div>
            <h3>Index & ${items.length}-Company CDS Comparison</h3>
            <p>선택 지수는 왼쪽 축, ${items.length}개 기업의 5년물 CDS 프리미엄은 오른쪽 bps 축으로 비교합니다.</p>
          </div>
          <div class="study-cds-comparison-controls">
            <div class="study-cds-control-group">
              <span>LEFT INDEX</span>
              <div class="study-cds-index-toggle">${indexSelectorMarkup}</div>
            </div>
            <div class="study-cds-control-group is-companies">
              <span>RIGHT CDS · BP</span>
              <div class="study-cds-company-toggle">${companySelectorMarkup}</div>
            </div>
          </div>
        </div>
        <div class="study-cds-comparison-wrap">
          <canvas data-study-cds-comparison aria-label="${items.length}-company 5-year CDS comparison"></canvas>
        </div>
      </section>

      <div class="study-cds-snapshot-grid">
        <div><span>가장 높은 위험 보험료</span><strong>${escapeHtml(sortedLatest[0]?.ticker ?? "-")} ${formatStudyCdsBps(sortedLatest[0]?.latest?.bps)}</strong></div>
        <div><span>가장 낮은 위험 보험료</span><strong>${escapeHtml(tightestItem?.ticker ?? "-")} ${formatStudyCdsBps(tightestItem?.latest?.bps)}</strong></div>
        <div><span>${latestItems.length}개사 중앙값</span><strong>${formatStudyCdsBps(medianBps)}</strong></div>
        <div><span>3일 이내 직접 관측</span><strong>${freshCount} / ${latestItems.length}</strong></div>
      </div>

      <div class="study-cds-method-strip">
        <div><span>산출</span><strong>${escapeHtml(studyCdsData.methodology?.summary ?? "")}</strong></div>
        <div><span>필터</span><strong>${escapeHtml(studyCdsData.methodology?.filters ?? "")}</strong></div>
        <div><span>주의</span><strong>${escapeHtml(studyCdsData.methodology?.limits ?? "")}</strong></div>
      </div>

      <section class="study-cds-grid">${cardsMarkup}</section>

      <footer class="study-cds-source-row">
        <p>${escapeHtml(studyCdsData.methodology?.carry ?? "")} ${escapeHtml(studyCdsData.methodology?.notionalDisclosure ?? "")}</p>
        <a href="${escapeHtml(studyCdsData.source?.url ?? "https://pddata.dtcc.com/ppd/secdashboard")}" target="_blank" rel="noreferrer">DTCC 원자료</a>
      </footer>
      ${renderStudyCrwvBondSection()}
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-study-cds-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.studyCdsRange = button.dataset.studyCdsRange || studyCdsData.defaultRange || "1y";
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-study-cds-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.studyCdsIndex;
      if (!validIndexKeys.has(key)) {
        return;
      }
      const nextSelection = new Set(state.studyCdsIndexSelection ?? []);
      if (nextSelection.has(key)) {
        nextSelection.delete(key);
      } else {
        nextSelection.add(key);
      }
      state.studyCdsIndexSelection = indexOptions
        .map((option) => option.key)
        .filter((optionKey) => nextSelection.has(optionKey));
      render();
    });
  });
  usOverviewRoot.querySelectorAll("[data-study-cds-company]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.studyCdsCompany;
      if (!validCompanyKeys.has(key)) {
        return;
      }
      const nextSelection = new Set(state.studyCdsCompanySelection ?? []);
      if (nextSelection.has(key)) {
        if (nextSelection.size === 1) {
          return;
        }
        nextSelection.delete(key);
      } else {
        nextSelection.add(key);
      }
      state.studyCdsCompanySelection = companyOptions
        .map((option) => option.key)
        .filter((optionKey) => nextSelection.has(optionKey));
      render();
    });
  });
  createStudyCdsComparisonChart(
    usOverviewRoot.querySelector("[data-study-cds-comparison]"),
    activeComparisonItems,
    activeRange,
    activeIndexKeys,
  );
  items.forEach((item) => {
    const canvas = usOverviewRoot.querySelector(`[data-study-cds-chart="${item.ticker}"]`);
    createStudyCdsChart(canvas, item, activeRange);
  });
  bindStudyCrwvBondControls();
  createStudyCrwvBondChart(usOverviewRoot.querySelector("[data-study-crwv-bond-chart]"));
}

function formatStudyCalendarDate(value) {
  const date = new Date(`${value}T12:00:00+09:00`);
  if (Number.isNaN(date.getTime())) return value || "-";
  const weekday = ["일", "월", "화", "수", "목", "금", "토"][date.getDay()];
  return `${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")} ${weekday}`;
}

function createStudyCalendarDates(start, end) {
  if (!start || !end) return [];
  const cursor = new Date(`${start}T00:00:00Z`);
  const last = new Date(`${end}T00:00:00Z`);
  if (Number.isNaN(cursor.getTime()) || Number.isNaN(last.getTime())) return [];
  const dates = [];
  while (cursor <= last && dates.length < 42) {
    dates.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return dates;
}

function formatStudyCalendarDayNumber(value) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value || "-";
  return {
    month: `${date.getUTCMonth() + 1}월`,
    day: String(date.getUTCDate()),
  };
}

function renderTradeDataOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");
  usOverviewRoot.innerHTML = `
    <section aria-labelledby="trade-data-title">
      <div class="us-section-head">
        <div>
          <h2 id="trade-data-title">수출입데이터</h2>
          <p role="status">데이터 준비 중</p>
        </div>
      </div>
    </section>
  `;
}

function renderStudyBriefingPrintOverview() {
  destroyCharts();
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";
  const model = window.EgBriefingReport.build(window.marketBriefingData ?? {}, marketRsData);
  usOverviewRoot.innerHTML = `<iframe
    data-study-briefing-print title="Daily Briefing PDF 인쇄용 리포트"
    src="./study/briefing-report/index.html?v=20260911-3"
    style="display:block;width:100%;height:max(660px,calc(100vh - 245px));border:1px solid #d8dddf;border-radius:6px;background:#edf0f1"
  ></iframe>`;
  const frame = usOverviewRoot.querySelector("[data-study-briefing-print]");
  frame.addEventListener("load", () => {
    frame.contentWindow.postMessage({type: "eg-briefing-report", model}, window.location.origin);
  }, {once: true});
}

async function renderMarketScorecard() {
  destroyCharts();
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";
  usOverviewRoot.classList.remove("hidden");
  const host = document.createElement("div");
  usOverviewRoot.replaceChildren(host);
  host.textContent = "시장 국면 스코어카드 불러오는 중…";
  try {
    const { mount } = await import("./study/market-scorecard/view.mjs?v=20261129-breakout-strategy");
    if (host.isConnected) await mount(host);
  } catch (error) {
    if (!host.isConnected) return;
    const retry = document.createElement("button");
    retry.className = "chip";
    retry.textContent = "다시 시도";
    retry.onclick = renderMarketScorecard;
    host.replaceChildren("스코어카드를 불러오지 못했습니다. ", retry);
  }
}

let rampDataRequest;
function loadRampData() {
  if (window.studyRampData) return Promise.resolve(window.studyRampData);
  return rampDataRequest ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "./data/study-ramp.js?v=adoption-1";
    script.onload = () => window.studyRampData ? resolve(window.studyRampData) : reject();
    script.onerror = reject;
    document.head.append(script);
  }).catch(error => { rampDataRequest = null; throw error; });
}

function aiChangeValue(value, base, points) {
  if (!Number.isFinite(value) || !Number.isFinite(base)) return null;
  return points ? value - base : base > 0 ? (value / base - 1) * 100 : null;
}

function aiChangeBars(values, i) {
  const up = ["#16734a", "#359968", "#79b99a"], down = ["#b93831", "#d55952", "#ea9893"];
  return {borderWidth: 0, backgroundColor: values.map(v =>
    v > 0 ? up[i % up.length] : v < 0 ? down[i % down.length] : "#89938e")};
}

function aiZeroAxis() {
  return {beginAtZero: true, grid: {
    color: ctx => ctx.tick.value === 0 ? "#58635d" : "rgba(70,70,66,0.1)",
    lineWidth: ctx => ctx.tick.value === 0 ? 1.5 : 1,
  }};
}

function aiTrendChanges(dates, values, end, cadence, points) {
  const date = dates[end], current = values[end];
  const periods = cadence === "week" ? [
    ["WoW", new Date(Date.parse(date) - 7 * 86400000).toISOString().slice(0, 10)],
    ["4주 대비", rampComparisonDate(date, true, false)],
  ] : [["MoM", rampComparisonDate(date, false, false)], ["YoY", rampComparisonDate(date, false, true)]];
  if (cadence === "reports" && !periods.some(([,d]) => Number.isFinite(values[dates.indexOf(d)]))) {
    const previous = values.slice(0,end).findLastIndex(Number.isFinite);
    if (previous >= 0) periods.push([dates[previous] + " 대비", dates[previous]]);
  }
  return periods.flatMap(([label,baseDate]) => {
    const base = values[dates.indexOf(baseDate)];
    const delta = aiChangeValue(current, base, points);
    if (delta == null) return [];
    return [`<span title="${baseDate} 대비">${label} <b>${delta > 0 ? "+" : ""}${delta.toFixed(1)}${points ? "%p" : "%"}</b></span>`];
  }).join(" ");
}

function renderAiTrendPlot(host, {title, route, context, dates, series, format, cadence, points}) {
  const colors = ["#136e74", "#b65029"];
  const summaries = series.map(({label, values}, i) => {
    const end = cadence === "reports" ? values.findLastIndex(Number.isFinite) : dates.length - 1;
    if (!Number.isFinite(values[end])) return "";
    return `<div><small>${escapeHtml(label)} · ${escapeHtml(dates[end])}</small>
      <strong style="color:${colors[i]}">${escapeHtml(format(values[end]))}</strong>
      <div class="ai-trend-changes">${aiTrendChanges(dates, values, end, cadence, points) || "비교값 없음"}</div></div>`;
  }).join("");
  host.innerHTML = `<h3><a href="#/tech/ai-data/${route}">${escapeHtml(title)} ›</a></h3>
    <small>${escapeHtml(context)}</small><div class="ai-trend-values">${summaries}</div>`;
  if (!series.some(s => s.values.some(Number.isFinite)) || typeof Chart === "undefined") return;
  const frame = document.createElement("div"), canvas = document.createElement("canvas");
  frame.className = "ai-trend-frame";
  canvas.setAttribute("aria-label", title + " 추이");
  canvas.setAttribute("role","img");
  frame.append(canvas); host.append(frame);
  const monthly = dates[0].length === 7;
  const datesMs = dates.map(d => Date.parse(monthly ? d+"-01" : d));
  const dateLabel = x => new Date(x).toISOString().slice(0, monthly ? 7 : 10);
  // Pad by half a sample, not half the distance between the three visible ticks.
  const step = datesMs.slice(1).reduce((min,x,i)=>Math.min(min,x-datesMs[i]),Infinity);
  const halfStep = Number.isFinite(step) ? step/2 : 43200000;
  const tickDates = [...new Set([datesMs[0], datesMs[Math.floor(datesMs.length/2)], datesMs.at(-1)])];
  const xScale = () => ({type:"linear", min:datesMs[0]-halfStep, max:datesMs.at(-1)+halfStep, offset:false,
    afterBuildTicks:axis=>{ axis.ticks=tickDates.map(value=>({value})); },
    grid:{display:false},ticks:{align:"inner",maxRotation:0,callback:x=>dateLabel(x)}});
  const alignY = axis => { axis.width = 62; };
  const plotLayout = {autoPadding:false, padding:{top:4,right:5,bottom:2}};
  charts.push(new Chart(canvas, {type:"line", data:{datasets:series.map(({label,values},i) => ({
    label, data: datesMs.map((x,j) => ({x,y:values[j] ?? null})),
    borderColor:colors[i], backgroundColor:colors[i], borderWidth:2, pointRadius:cadence === "reports" ? 2 : 0,
    spanGaps:cadence === "reports",
  }))}, options:{responsive:true, maintainAspectRatio:false, animation:false, parsing:false, layout:plotLayout,
    interaction:{mode:"nearest",axis:"x",intersect:false},
    plugins:{legend:{display:false},tooltip:{callbacks:{title:items=>items.length ? dateLabel(items[0].parsed.x) : "",
      label:c=>c.dataset.label+": "+format(c.parsed.y)}}},
    scales:{x:xScale(), y:{afterFit:alignY,ticks:{maxTicksLimit:4,callback:format}}}}}));

  const weekly = cadence === "week", unit = points ? "%p" : "%";
  const control = document.createElement("label");
  control.className = "ai-change-control";
  control.innerHTML = `변화 추이 <select aria-label="${escapeHtml(title)} 변화 기간"><option value="mom">MoM${weekly ? " (4주)" : ""}</option>
    <option value="yoy">YoY${weekly ? " (52주)" : ""}</option></select><small></small>`;
  const changeFrame = frame.cloneNode(false), changeCanvas = document.createElement("canvas");
  changeFrame.classList.add("ai-change-frame");
  changeCanvas.setAttribute("role","img");
  changeFrame.append(changeCanvas); host.append(control,changeFrame);
  const select = control.querySelector("select"), note = control.querySelector("small");
  const lookup = new Map(dates.map((d,i)=>[d,i]));
  const makeDatasets = yearly => {
    const bases = dates.map(d=>lookup.get(rampComparisonDate(d, weekly, yearly)));
    return series.map(({label, values},i) => {
      const deltas = values.map((v,j)=>aiChangeValue(v,values[bases[j]],points));
      return {label, ...aiChangeBars(deltas,i), categoryPercentage:0.95, barPercentage:0.95,
        data:datesMs.map((x,j)=>({x,y:deltas[j]}))};
    });
  };
  const change = new Chart(changeCanvas,{type:"bar",data:{datasets:[]},
    options:{responsive:true,maintainAspectRatio:false,animation:false,parsing:false,layout:plotLayout,
      interaction:{mode:"nearest",axis:"x",intersect:false},
      plugins:{legend:{display:false},tooltip:{callbacks:{
        title:items=>items.length ? dateLabel(items[0].parsed.x) : "",
        label:c=>c.dataset.label+": "+c.parsed.y.toFixed(2)+unit}}},
      scales:{x:xScale(),y:{afterFit:alignY,...aiZeroAxis(),ticks:{maxTicksLimit:3,callback:v=>v+unit}}}}});
  charts.push(change);
  function updateChange() {
    changeCanvas.setAttribute("aria-label", title+" "+select.selectedOptions[0].text+" 변화 추이");
    change.data.datasets = makeDatasets(select.value === "yoy");
    const available = change.data.datasets.some(d=>d.data.some(({y})=>y != null));
    note.textContent = !available ? "비교 관측값 없음" : cadence === "reports" ? "비교 가능한 관측월만" : "";
    change.update("none");
  }
  select.onchange = updateChange;
  updateChange();
}

function rampMakerLabel(key) {
  const labels = {anthropic:"Anthropic", openai:"OpenAI", google:"Google", xai:"xAI", deepseek:"DeepSeek",
    minimax:"MiniMax", nvidia:"NVIDIA", "thinking-machines-lab":"Thinking Machines Lab"};
  return labels[key] ?? key[0].toUpperCase()+key.slice(1);
}

function renderRampShareMap(host, data, fixedMetric, date) {
  const metric = fixedMetric || host.querySelector("[data-ms-metric]")?.value || "token_spend";
  const rows = data.weekly[metric], makers = data.makers;
  const selected = date || host.querySelector("[data-ms-week]")?.value;
  const row = rows.find(r=>r[0] === selected) ?? rows.at(-1);
  if (!row) { host.textContent = "공개된 주간 점유율이 없습니다."; return; }
  const baseDate = rampComparisonDate(row[0],true,false);
  const base = rows.find(r=>r[0] === baseDate);
  const total = r => r?.slice(1).reduce((s,v)=>s+v,0) ?? 0;
  const sum = total(row), prev = total(base);
  const items = makers.map((m,i)=>{
    const share = sum > 0 ? row[i+1]/sum*100 : null;
    return {name:rampMakerLabel(m),share,delta:share != null && prev > 0 ? share-base[i+1]/prev*100 : null};
  }).sort((a,b)=>b.share-a.share);
  const fmt = (v,delta) => {
    if (v == null) return "—";
    const abs = Math.abs(v);
    const magnitude = abs && abs < 0.001 ? "<0.001" : abs.toFixed(abs && abs < 0.01 ? 3 : 2);
    return (v<0?"−":delta && v>0?"+":"")+magnitude+(delta?"%p":"%");
  };
  const tone = v => v == null || Math.abs(v)<0.005 ? "#535d61" : v>0
    ? v>=1?"#17643e":v>=0.1?"#317a54":"#50755f" : v<=-1?"#943538":v<=-0.1?"#a14b4d":"#805c5e";
  function tile(nodes,x,y,w,h) {
    if (!nodes.length) return "";
    if (nodes.length===1) {
      const {name,share,delta} = nodes[0], label = escapeHtml(name);
      const tip = `${label} · ${fmt(share,false)} · MoM ${fmt(delta,true)}`;
      return `<div class="ms-tile" tabindex="0" role="img" aria-label="${tip}" title="${tip}"
        style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;background:${tone(delta)}">
        <div><b>${label}</b><strong>${fmt(share,false)}</strong><small>MoM ${fmt(delta,true)}</small></div></div>`;
    }
    // Bisect on the longer edge; splitting by share keeps every tile's true area.
    const weight = nodes.reduce((s,n)=>s+n.share,0);
    let k=1, part=nodes[0].share;
    while (k<nodes.length-1 && Math.abs(part+nodes[k].share-weight/2)<Math.abs(part-weight/2)) part+=nodes[k++].share;
    const f=part/weight, a=nodes.slice(0,k), b=nodes.slice(k);
    return w*2>=h ? tile(a,x,y,w*f,h)+tile(b,x+w*f,y,w*(1-f),h)
      : tile(a,x,y,w,h*f)+tile(b,x,y+h*f,w,h*(1-f));
  }
  const tableOpen = host.querySelector("details")?.open ?? true;
  host.innerHTML = `<div class="ms-head"><h3>RAMP · 업체별 토큰 점유율</h3><div>
    ${fixedMetric?"":`<label>지표 <select data-ms-metric><option value="token_spend">지출</option><option value="token_volume">사용량</option></select></label>`}
    <label>주 종료일 <select data-ms-week>${rows.slice().reverse().map(r=>`<option>${escapeHtml(r[0])}</option>`).join("")}</select></label>
    </div></div><p>면적: ${metric==="token_spend"?"지출":"사용량"} 점유율 · 색: MoM (4주 전 ${baseDate} 대비, %p) · 초록 상승 / 빨강 하락</p>
    <div class="ms-layout"><div><div class="ms-board" role="group" aria-label="업체별 점유율 맵">${sum>0?tile(items.filter(n=>n.share>0),0,0,100,100):"관측값 없음"}</div>
    <p class="ms-readout" aria-live="polite"></p></div><details ${tableOpen?"open":""}><summary>전체 업체 수치 (${items.length})</summary>
    <table><thead><tr><th>업체</th><th>점유율</th><th>MoM (%p)</th></tr></thead><tbody>${items.map(n=>
      `<tr><th scope="row">${escapeHtml(n.name)}</th><td>${fmt(n.share,false)}</td><td>${fmt(n.delta,true)}</td></tr>`).join("")}</tbody></table></details></div>`;
  const week = host.querySelector("[data-ms-week]"), choice = host.querySelector("[data-ms-metric]");
  week.value = row[0];
  week.onchange = () => renderRampShareMap(host,data,fixedMetric,week.value);
  if (choice) {
    choice.value=metric;
    choice.onchange=()=>renderRampShareMap(host,data,null,week.value);
  }
  const readout=host.querySelector(".ms-readout");
  for (const t of host.querySelectorAll(".ms-tile")) {
    t.onfocus=t.onpointerenter=t.onclick=()=>{readout.textContent=t.getAttribute("aria-label");};
  }
  readout.textContent=host.querySelector(".ms-tile")?.getAttribute("aria-label") ?? "";
}

async function renderAiMarketOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";
  usOverviewRoot.innerHTML = '<section class="ai-market-summary"><h2>AI Data</h2><div class="ai-trends"></div><div></div></section>';
  const body = usOverviewRoot.lastElementChild.lastElementChild;
  const routes = DASHBOARD_ROUTE_META.Tech.nestedViews.AIData.views;
  const grid = body.previousElementSibling;
  const shareMap = document.createElement("article");
  shareMap.className = "ramp-ms";
  grid.after(shareMap);
  const slots = Array.from({length:6}, () => grid.appendChild(document.createElement("article")));
  const plot = (i, key, spec) => renderAiTrendPlot(slots[i], {route:routes[key], ...spec});
  const usd = (v,digits) => "$" + v.toLocaleString("en-US",{minimumFractionDigits:digits,maximumFractionDigits:digits});
  function rampPlots(data) {
    renderRampShareMap(shareMap,data);
    for (const [i,title,context,rows,format,points] of [
      [0,"기업 AI 도입률","Ramp · 미국 기업 표본 · 월별",data.adoption.rows,v=>v.toFixed(1)+"%",true],
      [1,"직원당 월 AI 지출","Ramp · AI 유료 이용 기업 · 중앙값",data.monthly,v=>usd(v,2),false],
      [3,"기업 토큰 혼합 단가","Ramp · 100만 토큰당 USD · 일별",data.prices.all_tokens,v=>usd(v,3),false],
    ]) plot(i,"Ramp",{title,context,dates:rows.map(r=>r[0]),series:[{label:i===1?"중앙값":"전체",values:rows.map(r=>r[1])}],format,points});
  }
  const usage = openrouterRankingsData.weeklyUsage;
  const history = usage?.companyHistory;
  const weeks = (history?.dates ?? []).filter(d=>Date.parse(d)+6*86400000<=Date.parse(usage.asOf));
  plot(2,"OpenRouter",{title:"주간 토큰 사용량",context:"OpenRouter · 완료 주 · 주 시작일",dates:weeks,
    series:["OpenAI","Anthropic"].map(label=>({label,values:weeks.map(d=>history.series?.[label.toLowerCase()]?.[history.dates.indexOf(d)])})),
    format:v=>formatOpenrouterCount(v,"short"),cadence:"week"});
  const prices = buildTokenPriceChartData({overall:tokenPriceIndexData.series?.overall},null);
  plot(4,"TokenPrice",{title:"시장 토큰 가격 지수",context:"Silicon Data · 100만 토큰당 USD · 일별",dates:prices.labels,
    series:[{label:"전체 지수",values:prices.datasets[0].data}],format:v=>usd(v,3)});
  const revenue = llmDashboardData.revenue;
  plot(5,"LLM",{title:"랩 매출 런레이트",context:"회사 발표·언론 보도 · 관측월 기준",dates:revenue?.labels ?? [],
    series:(revenue?.series ?? []).filter(s=>s.mode==="actual").map(s=>({label:s.name.split(" ")[0],values:s.values})),
    format:v=>usd(v,1)+"B",cadence:"reports"});
  const amount = (v, places, suffix = "") => Number.isFinite(v)
    ? v.toLocaleString("en-US", {minimumFractionDigits: places, maximumFractionDigits: places}) + suffix : "—";
  const group = (key, heading, rows) => `<section><h3><a href="#/tech/ai-data/${routes[key]}">${heading} ›</a></h3><dl>
    ${rows.map(([label, value, date]) => `<div><dt>${escapeHtml(label)}</dt><dd><strong>${escapeHtml(value)}</strong>
      <small>${escapeHtml(date || "기준일 미확인")}</small></dd></div>`).join("")}</dl></section>`;
  function paint(ramp, status) {
    const usage = openrouterRankingsData.weeklyUsage, index = tokenPriceIndexData.latest?.overall;
    const adoption = ramp?.adoption?.rows?.at(-1), monthly = ramp?.monthly?.at(-1);
    const price = ramp?.prices?.all_tokens?.at(-1);
    body.innerHTML = group("Ramp", "기업 도입·지출", [
      ["Ramp 기업 AI 도입률", amount(adoption?.[1], 1, "%"), adoption?.[0] || status],
      ["직원당 월 지출 중앙값", amount(monthly?.[1], 2, " USD"), monthly?.[0] || status],
      ["Ramp 혼합 단가 · 100만 토큰당", amount(price?.[1], 4, " USD"), price?.[0] || status],
    ]) + group("OpenRouter", "모델 사용량", [
      ["OpenRouter 공개 트래픽 · 최근 7일", usage?.totalTokens != null ? formatOpenrouterCount(usage.totalTokens) : "—",
        usage?.asOf && `${usage.windowStart} ~ ${usage.asOf} UTC${usage.stale ? " · 이전 수집값" : ""}`],
    ]) + group("TokenPrice", "토큰 가격", [
      ["Silicon Data 전체 지수 · 100만 토큰당", amount(index?.value, 4, " USD"), index?.date],
    ]) + group("LLM", "랩 매출", (llmDashboardData.snapshots ?? []).map(item =>
      [`${item.provider} · ${item.metric}`, item.value, item.asOf]));
  }
  paint(window.studyRampData, "불러오는 중");
  if (window.studyRampData) { rampPlots(window.studyRampData); return; }
  try {
    const data = await loadRampData();
    if (body.isConnected) { paint(data, ""); rampPlots(data); }
  } catch {
    if (body.isConnected) {
      paint(null, "Ramp 데이터 로드 실패");
      [0,1,3].forEach(i=>{slots[i].hidden=true;});
    }
  }
}
const rampHiddenSeries = [new Set(["상위 10%","상위 1%"]), new Set(), new Set(), new Set()];
let rampWeeklyIndexHidden;

function rampComparisonDate(date, weekly, yearly) {
  const monthly = date.length === 7;
  const d = new Date((monthly ? date + "-01" : date) + "T00:00:00Z");
  if (weekly) {
    d.setUTCDate(d.getUTCDate() - (yearly ? 52 : 4) * 7);
  } else {
    const day = d.getUTCDate();
    d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth() - (yearly ? 12 : 1));
    const end = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0));
    d.setUTCDate(Math.min(day, end.getUTCDate()));
  }
  return d.toISOString().slice(0, monthly ? 7 : 10);
}
async function renderStudyRampOverview() {
  destroyCharts();
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";
  usOverviewRoot.innerHTML = '<section class="ramp-study" aria-label="Ramp AI Index">RAMP 데이터 로딩 중…</section>';
  const root = usOverviewRoot.firstElementChild;
  if (!window.studyRampData) {
    try {
      await loadRampData();
    } catch {
      root.textContent = "RAMP 데이터를 불러오지 못했습니다.";
      return;
    }
  }
  if (!root.isConnected) return;
  const { monthly, weekly, prices, makers, adoption } = window.studyRampData;
  const money = n => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
  const latest = monthly.at(-1);
  root.innerHTML = `
    <header class="asset-returns-head"><h2>Ramp AI Index</h2>
      <a href="https://ramp.com/data/ai-index" target="_blank" rel="noreferrer">Ramp Economics Lab ↗</a></header>
    <section><header><div><h3>직원 1인당 월 AI 지출</h3><p>중앙값은 AI 유료 이용 기업 전체 기준입니다. 상위 10%·1%는 직원 개인이 아닌 기업을 직원당 AI 지출로 정렬한 뒤 구한 각 그룹의 중앙값입니다.</p></div>
      <label>금액 축 <select data-axis><option value="linear">선형</option><option value="logarithmic">로그</option></select></label></header>
      <dl>${["중앙값", "상위 10%", "상위 1%"].map((s,i) => `<div><dt>${s}</dt><dd>${money(latest[i+1])}</dd></div>`).join("")}</dl>
      <p>${latest[0]} · USD / 직원 / 월</p><div class="ramp-plot"><canvas aria-label="월별 직원당 AI 지출" role="img"></canvas></div></section>
    <section><header><div><h3>토큰 사용량 · 지출</h3><p>Ramp 연결 업체의 모델 식별 가능 API 사용 · 주 종료일 기준</p></div>
      <div><label>지표 <select data-metric><option value="token_volume">사용량</option><option value="token_spend">지출</option></select></label>
      <label>보기 <select data-mode><option value="index">상대지수</option><option value="share">점유율 맵</option></select></label></div></header>
      <article class="ramp-ms" hidden></article>
      <p data-week></p><div class="ramp-plot"><canvas aria-label="주간 토큰 사용량 또는 지출" role="img"></canvas></div></section>
    <section><header><div><h3>토큰 가격</h3><p>일별 실측 단가 · USD / 100만 토큰</p></div>
      <label>가격 <select data-price><option value="all_tokens">혼합 (Blended)</option><option value="uncached_input">비캐시 입력</option><option value="output">출력</option></select></label></header>
      <p data-day></p><div class="ramp-plot"><canvas aria-label="일별 100만 토큰당 가격" role="img"></canvas></div></section>
    <section><header><div><h3>AI Adoption · 기업 도입률</h3>
      <p>Ramp 미국 기업 표본 중 해당 월에 AI 모델·구독·토큰·API에 지출한 기업의 비율입니다. 한 기업이 여러 업체에 포함될 수 있습니다.</p></div></header>
      <p data-adoption-date></p><div class="ramp-plot"><canvas aria-label="월별 기업 AI 도입률" role="img"></canvas></div></section>`;
  const palette = ["#087b76","#4466aa","#b8511f","#875691","#75834a","#426879","#a93d66",
    "#917027","#5259aa","#319053","#79523b","#268b9d","#a1568b","#737785","#252b29"];
  const canvases = root.querySelectorAll("canvas");
  const growthPanels = Array.from(canvases, canvas => {
    const panel = document.createElement("div");
    panel.className = "ramp-growth";
    panel.innerHTML = `<header><label>변화 추이 <select><option value="mom">MoM</option><option value="yoy">YoY</option></select></label>
      <small></small></header><dl></dl><div class="ramp-plot"><canvas role="img"></canvas></div>`;
    panel.querySelector("canvas").setAttribute("aria-label", canvas.getAttribute("aria-label") + " 변화 추이");
    canvas.parentElement.after(panel);
    return panel;
  });
  const selectors = Array.from(canvases, canvas => {
    const group = document.createElement("div");
    group.className = "ramp-series";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", canvas.getAttribute("aria-label") + " 표시 항목");
    canvas.parentElement.before(group);
    return group;
  });
  function draw(slot, dates, names, series, unit, scale = "linear") {
    const old = Chart.getChart(canvases[slot]);
    if (old) {
      const i = charts.indexOf(old);
      if (i >= 0) charts.splice(i, 1);
      old.destroy();
    }
    const weeklyIndex = slot === 1 && unit === "Index";
    const hidden = weeklyIndex ? (rampWeeklyIndexHidden ??= new Set(names.filter(n => n !== "전체"))) : rampHiddenSeries[slot];
    const color = i => palette[(i + (weeklyIndex ? palette.length - 1 : 0)) % palette.length];
    const pairedAxisWidth = {afterFit: axis => { axis.width = 70; }};
    const chart = new Chart(canvases[slot], {
      type: "line",
      data: {labels: dates, datasets: names.map((label,i) => ({label, data: series[i],
        hidden: hidden.has(label), borderColor: color(i), backgroundColor: color(i), borderWidth: 2, pointRadius: 0}))},
      options: {responsive: true, maintainAspectRatio: false, animation: false,
        interaction: {mode: "index", intersect: false},
        plugins: {legend: {display: false},
          tooltip: {callbacks: {label: ctx => ctx.dataset.label + ": " + (unit === "USD" ? money(ctx.parsed.y) :
            ctx.parsed.y.toFixed(2) + (unit === "%" ? "%" : ""))}}},
        scales: {x: {offset: true, ticks: {maxTicksLimit: 7, maxRotation: 0}, grid: {display: false}},
          y: {type: scale, ...pairedAxisWidth, title: {display: true, text: unit}, ...(unit === "%" ? {min: 0, max: 100} : {})}}}
    });
    charts.push(chart);
    const panel = growthPanels[slot], select = panel.querySelector("select"), target = panel.querySelector("canvas");
    function updateGrowth() {
      const yearly = select.value === "yoy", weekly = slot === 1;
      const lookup = new Map(dates.map((date, i) => [date, i]));
      const bases = dates.map(date => rampComparisonDate(date, weekly, yearly));
      const deltaUnit = unit === "%" ? "%p" : "%";
      const format = n => n == null ? "—" : (n > 0 ? "+" : "") + n.toLocaleString("ko-KR", {maximumFractionDigits: 2}) + deltaUnit;
      const datasets = names.map((label, i) => {
        const data = series[i].map((v,j) => aiChangeValue(v, series[i][lookup.get(bases[j])], unit === "%"));
        return {label, hidden: hidden.has(label), data, ...aiChangeBars(data, i)};
      });
      panel.querySelector("small").textContent = dates.at(-1) + " 기준 · " + bases.at(-1) + " 대비" +
        (weekly ? (yearly ? " (52주 전)" : " (4주 전)") : "") + (slot === 3 ? " · 도입률 차이" : unit === "%" ? " · 점유율 차이" : "");
      panel.querySelector("dl").replaceChildren(...datasets.filter(d => !d.hidden).map(d => {
        const item = document.createElement("div"), term = document.createElement("dt"), value = document.createElement("dd");
        term.textContent = d.label;
        value.textContent = format(d.data.at(-1));
        item.append(term, value);
        return item;
      }));
      const oldGrowth = Chart.getChart(target);
      if (oldGrowth) {
        charts.splice(charts.indexOf(oldGrowth), 1);
        oldGrowth.destroy();
      }
      charts.push(new Chart(target, {type: "bar", data: {labels: dates, datasets},
        options: {responsive: true, maintainAspectRatio: false, animation: false,
          interaction: {mode: "index", intersect: false}, plugins: {legend: {display: false},
            tooltip: {callbacks: {label: ctx => ctx.dataset.label + ": " + format(ctx.parsed.y)}}},
          scales: {x: {offset: true, ticks: {maxTicksLimit: 7, maxRotation: 0}, grid: {display: false}},
            y: {type: "linear", ...pairedAxisWidth, ...aiZeroAxis(),
              title: {display: true, text: deltaUnit}}}}}));
    }
    select.onchange = updateGrowth;
    updateGrowth();
    selectors[slot].replaceChildren(...names.map((name, i) => {
      const label = document.createElement("label"), box = document.createElement("input");
      box.type = "checkbox";
      box.checked = !hidden.has(name);
      label.style.setProperty("--series-color", color(i));
      box.onchange = () => {
        if (box.checked) hidden.delete(name); else hidden.add(name);
        chart.setDatasetVisibility(i, box.checked);
        chart.update("none");
        updateGrowth();
      };
      label.append(box, name);
      return label;
    }));
  }
  function rowChart(slot, rows, names, scale) {
    draw(slot, rows.map(row => row[0]), names, names.map((_,i) => rows.map(row => row[i+1])), "USD", scale);
  }
  const axis = root.querySelector("[data-axis]"), metric = root.querySelector("[data-metric]");
  const mode = root.querySelector("[data-mode]"), price = root.querySelector("[data-price]");
  function monthChart() { rowChart(0, monthly, ["중앙값","상위 10%","상위 1%"], axis.value); }
  function weekChart() {
    const rows = weekly[metric.value], share = mode.value === "share";
    const section = mode.closest("section"), map = section.querySelector(".ramp-ms");
    section.classList.toggle("is-share-map",share);
    map.hidden = !share;
    if (share) {
      renderRampShareMap(map,window.studyRampData,metric.value);
      return;
    }
    const makerOrder = [...new Set(["anthropic","openai","google","xai", ...makers])].filter(m => makers.includes(m));
    const peak = Math.max(...rows.map(row => Math.max(...row.slice(1))));
    const totals = rows.map(row => row.slice(1).reduce((a,b) => a+b, 0));
    const series = makerOrder.map(m => {
      const col = makers.indexOf(m) + 1;
      return rows.map(row => 100 * row[col] / peak);
    });
    const labels = makerOrder.map(rampMakerLabel);
    labels.unshift("전체");
    series.unshift(totals.map(total => 100 * total / peak));
    root.querySelector("[data-week]").textContent = rows.at(-1)[0] + " · " +
      "전체 기간 단일 업체의 주간 최고치 = 100 · 절대 토큰 수나 달러가 아님";
    draw(1, rows.map(row => row[0]), labels, series, "Index");
  }
  function priceChart() {
    const rows = prices[price.value], last = rows.at(-1);
    root.querySelector("[data-day]").textContent = last[0] + (last[1] == null ? "" : " · 종합 " + money(last[1]));
    rowChart(2, rows, ["종합","OpenAI","Anthropic"]);
  }
  axis.onchange = monthChart;
  metric.onchange = mode.onchange = weekChart;
  price.onchange = priceChart;
  monthChart(); weekChart(); priceChart();
  const lastAdoption = adoption.rows.at(-1);
  root.querySelector("[data-adoption-date]").textContent = lastAdoption[0] +
    (lastAdoption[1] == null ? "" : " · 전체 " + lastAdoption[1].toFixed(1) + "%");
  draw(3, adoption.rows.map(row => row[0]), adoption.labels,
    adoption.labels.map((_, i) => adoption.rows.map(row => row[i + 1])), "%");
}

// One reference snapshot per Monday-labelled week, not a sum of Telegram posts.
// Columns: week, report reference date, total, ransomware, AI, Telegram post ID, inferred.
const cyberIncidentWeeks = [
  ["2026-08-31", "2026-09-03", 275, 262, 13, 7105],
  ["2026-09-07", "2026-09-09", 199, 178, 21, 7226],
  ["2026-09-14", "2026-09-19", 220, 220, 0, 7423],
  ["2026-09-21", "2026-09-21", 207, 207, 0, 7459],
  ["2026-09-28", "2026-09-28", 245, 245, 0, 7539],
  ["2026-10-05", "2026-10-07", 248, 248, 0, 7712],
  ["2026-10-12", "2026-10-18", 321, 321, 0, 7898],
  ["2026-10-19"],
  ["2026-10-26", "2026-11-01", 263, 256, 7, 8322],
  ["2026-11-02", "2026-11-04", 264, 256, 8, 8426],
  ["2026-11-09"],
  ["2026-11-16", "2026-11-20", 345, 335, 10, 9008, true],
  ["2026-11-23", "2026-11-27", 368, 356, 12, 9008],
];

function renderCybersecurityOverview() {
  destroyCharts();
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";
  const weeks = cyberIncidentWeeks;
  const latestIndex = weeks.findLastIndex(row => row[1]);
  const latest = weeks[latestIndex], previous = weeks[latestIndex - 1];
  const metrics = ["전체 보안사고", "랜섬웨어", "AI 사건"];
  const url = id => "https://t.me/Badonions/" + id;
  const status = row => !row[1] ? "미확보" : row[6] ? "WoW 역산" : "원문 게시";
  const csv = [["week_monday", "reference_date", "total", "ransomware", "ai", "status", "source_url"],
    ...weeks.map(row => [row[0], row[1], row[2], row[3], row[4], status(row), row[5] ? url(row[5]) : ""])]
    .map(fields => fields.join(",")).join("\r\n");
  const kpis = metrics.map((label, i) => {
    const current = latest[i + 2], prior = previous?.[i + 2];
    const change = prior > 0 ? (current / prior - 1) * 100 : null;
    return `<div class="study-kpi-card"><span>${label}</span><strong>${current}건</strong><small>WoW ${change === null ? "N/A" : (change >= 0 ? "+" : "") + change.toFixed(2) + "%"}</small></div>`;
  }).join("");
  const rows = weeks.slice().reverse().map(row => `<tr><td>${row[0]}</td><td>${row[1] ?? "—"}</td>
    ${[2, 3, 4].map(i => "<td>" + (row[i] ?? "N/A") + "</td>").join("")}
    <td>${status(row)}</td><td>${row[5] ? `<a href="${url(row[5])}" target="_blank" rel="noopener noreferrer">${row[6] ? "역산 근거" : "원문"} ↗</a>` : "—"}</td></tr>`).join("");
  usOverviewRoot.innerHTML = `<section class="market-overview study-overview cyber-weekly">
    <section class="us-panel study-panel">
      <div class="us-section-head"><div><h2>주간 보안사고</h2><p>Bad Onion 집계 · 최근 기준일 ${latest[1]} · ${weeks.filter(r => r[1]).length}/${weeks.length}주 확보</p></div></div>
      <div class="study-kpi-grid">${kpis}</div>
      <div class="cyber-week-chart"><canvas aria-label="주간 랜섬웨어(왼쪽 축) 및 AI 사건(오른쪽 축). 상세 수치는 아래 표 참조." role="img"></canvas></div>
      <p>실색은 게시 수치, 빗금은 다음 게시물의 WoW 역산값입니다. N/A는 미확보로, 0건과 다릅니다.</p>
    </section>
    <section class="us-panel study-panel"><div class="us-section-head"><div><h2>주차별 집계와 원출처</h2>
      <p>출처: <a href="https://t.me/s/Badonions" target="_blank" rel="noopener noreferrer">Bad Onion 공개 텔레그램</a>. 사건별 원자료가 아닌 게시 집계로, 개별 침해 여부와 사건 간 중복은 검증되지 않았습니다.</p>
      <p>월요일은 게시 기준일을 묶는 주차 라벨입니다. 실제 집계 시작·종료일은 미확인으로, 한 주의 게시물을 합산하지 않습니다.</p></div>
      <a download="weekly-security-incidents.csv" href="data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(csv)}">집계 CSV ↓</a></div>
      <div class="study-deal-table-wrap"><table class="study-deal-table"><thead><tr><th>주차 (월)</th><th>기준일</th><th>전체</th><th>랜섬웨어</th><th>AI 사건</th><th>자료 구분</th><th>출처</th></tr></thead><tbody>${rows}</tbody></table></div>
    </section></section>`;
  if (typeof Chart !== "function") return;
  const colors = ["#365fb0", "#b64c37"];
  const datasets = colors.map((color, i) => {
    const tile = document.createElement("canvas");
    tile.width = tile.height = 8;
    const ctx = tile.getContext("2d");
    ctx.strokeStyle = color;
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(8, 0); ctx.stroke();
    const hatch = ctx.createPattern(tile, "repeat");
    return {label: metrics[i + 1] + (i ? " (우축)" : " (좌축)"), data: weeks.map(row => row[i + 3] ?? null),
      yAxisID: i ? "ai" : "ransomware", borderColor: color, borderWidth: 1,
      backgroundColor: weeks.map(row => row[6] ? hatch : color)};
  });
  charts.push(new Chart(usOverviewRoot.querySelector("canvas"), {
    type: "bar", data: {labels: weeks.map(r => r[1] ? r[0].slice(5) : [r[0].slice(5), "N/A"]), datasets},
    plugins: [{id: "cyberZeroCounts", afterDatasetsDraw(chart) {
      chart.data.datasets.forEach((dataset, i) => {
        if (!chart.isDatasetVisible(i)) return;
        const ctx = chart.ctx;
        ctx.save();
        ctx.fillStyle = colors[i];
        chart.getDatasetMeta(i).data.forEach((bar, j) => {
          if (dataset.data[j] !== 0) return;
          ctx.beginPath(); ctx.arc(bar.x, bar.y, 3, 0, 2 * Math.PI); ctx.fill();
        });
        ctx.restore();
      });
    }}],
    options: {responsive: true, maintainAspectRatio: false, interaction: {mode: "index", intersect: false},
      plugins: {tooltip: {callbacks: {title: items => {
        const row = weeks[items[0].dataIndex];
        return row[1] + " · " + status(row) + " · 전체 " + row[2] + "건";
      }}}},
      scales: {x: {grid: {display: false}}, ransomware: {beginAtZero: true, position: "left", title: {display: true, text: "랜섬웨어 (건)"}},
        ai: {beginAtZero: true, position: "right", grid: {drawOnChartArea: false}, title: {display: true, text: "AI 사건 (건)"}}}}
  }));
}

function renderStudyMuseAIOverview() {
  destroyCharts();
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";
  usOverviewRoot.innerHTML = `<iframe title="Muse AI 스터디 비용 시뮬레이터"
    src="./study/muse-ai/index.html?v=20260930-1"
    style="display:block;width:100%;height:760px;border:0;background:#fff"
  ></iframe>`;
  const frame = usOverviewRoot.querySelector("iframe");
  frame.addEventListener("load", () => {
    const body = frame.contentDocument.body;
    const resize = () => {
      frame.style.height = `${Math.ceil(body.getBoundingClientRect().height)}px`;
    };
    const observer = new frame.contentWindow.ResizeObserver(resize);
    observer.observe(body);
    resize();
  }, { once: true });
}

function renderAssetReturnsOverview() {
  destroyCharts();
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";
  const snapshot = window.studyAssetReturnsData;
  if (!snapshot?.rows?.length) {
    renderPlaceholderOverview("자산군 수익률", "표시할 데이터가 없습니다.");
    return;
  }
  const { rows, periods, asOfDate, previousDate } = snapshot;
  const groups = [...new Set(rows.map((row) => row.group))];
  const keys = ["score", ...periods];
  const maxima = Object.fromEntries(keys.map((key) => [key, Math.max(1e-9,
    ...rows.map((row) => Math.abs(key === "score" ? row.score : row.returns[key])),
  )]));
  const heat = (value, key) => {
    const mix = (Math.sqrt(Math.abs(value) / maxima[key]) * 78).toFixed(1);
    return `background:color-mix(in srgb, ${value < 0 ? "#8db8e5" : "#f29b84"} ${mix}%, white)`;
  };
  const headers = [["rank", "순위"], ["rankChange", "직전 대비"], ["name", "자산"],
    ["group", "자산군"], ["ticker", "티커"], ["score", "모멘텀 점수"],
    ...periods.map((period) => [period, period])];
  usOverviewRoot.innerHTML = `
    <section class="asset-returns">
      <div class="asset-returns-head">
        <div>
          <h2>자산군 수익률</h2>
          <p>미국 ${asOfDate} 종가 · 직전 ${previousDate} · USD 수정종가</p>
        </div>
        <label>자산군 <select data-asset-returns-group>
          <option value="">전체</option>
          ${groups.map((group) => `<option>${escapeHtml(group)}</option>`).join("")}
        </select></label>
      </div>
      <div class="asset-returns-scroll" tabindex="0" role="region" aria-label="자산군 수익률 표">
        <table class="asset-returns-table" aria-label="자산군 수익률">
          <thead><tr>${headers.map(([key, label]) => `<th scope="col">
            <button type="button" data-asset-sort="${key}">${label}<span aria-hidden="true"></span></button>
          </th>`).join("")}</tr></thead>
          <tbody></tbody>
        </table>
      </div>
      <details class="asset-returns-method">
        <summary>출처 및 산식</summary>
        수익률은 <a href="https://finance.yahoo.com/quote/SPY/history/" target="_blank" rel="noreferrer">Yahoo Finance</a>의
        USD 수정종가 기준으로, 분배금·분할을 반영합니다. 각 기간의 시작일이 휴장일이면 직전 거래일 종가를 사용합니다.
        모멘텀은 각 기간 수익률을 38개 자산 내에서 표준화한 점수(z-score) 5개의 동일가중 평균입니다.
        직전 대비는 직전 거래일과 비교한 전체 순위 변화입니다. 상품은 현물이나 지수가 아닌 표에 적힌 상장 상품 수익률입니다.
      </details>
    </section>`;
  const tbody = usOverviewRoot.querySelector(".asset-returns-table tbody");
  const filter = usOverviewRoot.querySelector("[data-asset-returns-group]");
  const buttons = [...usOverviewRoot.querySelectorAll("[data-asset-sort]")];
  let sortKey = "score";
  let ascending = false;
  const read = (row) => periods.includes(sortKey) ? row.returns[sortKey] : row[sortKey];
  const renderRows = () => {
    const sorted = rows.filter((row) => !filter.value || row.group === filter.value).sort((a, b) => {
      const left = read(a);
      const right = read(b);
      const compare = typeof left === "string" ? left.localeCompare(right, "ko") : left - right;
      return (ascending ? compare : -compare) || a.rank - b.rank;
    });
    buttons.forEach((button) => {
      const active = button.dataset.assetSort === sortKey;
      button.parentElement.setAttribute("aria-sort", active ? (ascending ? "ascending" : "descending") : "none");
      button.querySelector("span").textContent = active ? (ascending ? " ▲" : " ▼") : "";
    });
    tbody.innerHTML = sorted.map((row) => {
      const move = row.rankChange;
      const direction = move > 0 ? "up" : move < 0 ? "down" : "flat";
      const change = move ? `${move > 0 ? "▲" : "▼"}${Math.abs(move)}` : "—";
      return `<tr class="${row.rank <= 10 ? "asset-returns-top" : ""}">
        <td>${row.rank}</td>
        <td class="asset-move-${direction}" title="${move ? (move > 0 ? "상승" : "하락") : "변동 없음"}">${change}</td>
        <th scope="row">${escapeHtml(row.name)}</th>
        <td>${escapeHtml(row.group)}</td>
        <td><a href="https://finance.yahoo.com/quote/${encodeURIComponent(row.ticker)}/history/" target="_blank" rel="noreferrer">${escapeHtml(row.ticker)}</a></td>
        <td class="asset-returns-score" style="${heat(row.score, "score")}">${row.score.toFixed(2)}</td>
        ${periods.map((period) => {
          const value = row.returns[period];
          return `<td style="${heat(value, period)}">${value > 0 ? "+" : ""}${value.toFixed(1)}%</td>`;
        }).join("")}
      </tr>`;
    }).join("");
  };
  filter.addEventListener("change", renderRows);
  buttons.forEach((button) => button.addEventListener("click", () => {
    const next = button.dataset.assetSort;
    ascending = next === sortKey ? !ascending : ["rank", "name", "group", "ticker"].includes(next);
    sortKey = next;
    renderRows();
  }));
  renderRows();
}

function renderStudyCalendarOverview() {
  destroyCharts();
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const weeks = studyCalendarData.weeks ?? [];
  if (!weeks.length) {
    renderPlaceholderOverview("Calendar", "향후 4주 일정 데이터가 없습니다.");
    return;
  }

  const allEvents = weeks.flatMap((week) => week.events ?? []);
  const eventsByDate = new Map();
  allEvents.forEach((event) => {
    const calendarDate = event.kind === "earnings" ? event.usDate || event.date : event.date;
    if (!calendarDate) return;
    if (!eventsByDate.has(calendarDate)) eventsByDate.set(calendarDate, []);
    eventsByDate.get(calendarDate).push(event);
  });

  const windowStart = studyCalendarData.coverage?.windowStart || weeks[0]?.events?.[0]?.date || "";
  const windowEnd = studyCalendarData.coverage?.windowEnd || weeks.at(-1)?.events?.at(-1)?.date || "";
  const calendarDates = createStudyCalendarDates(windowStart, windowEnd);
  const referenceDate = studyCalendarData.calendarToday || studyCalendarData.updatedAt || new Date().toISOString().slice(0, 10);
  const weekdayMarkup = ["월", "화", "수", "목", "금", "토", "일"]
    .map((weekday, index) => `<div class="study-calendar-weekday${index >= 5 ? " is-weekend" : ""}">${weekday}</div>`)
    .join("");
  const dayMarkup = calendarDates
    .map((dateValue, index) => {
      const dayEvents = [...(eventsByDate.get(dateValue) ?? [])].sort((left, right) => {
        const sessionOrder = (event) => (event.session === "B" ? "0" : event.session === "A" ? "2" : "1");
        return `${sessionOrder(left)}${left.kstDate || left.date}${left.time || ""}${left.ticker || ""}`.localeCompare(
          `${sessionOrder(right)}${right.kstDate || right.date}${right.time || ""}${right.ticker || ""}`,
        );
      });
      const dayNumber = formatStudyCalendarDayNumber(dateValue);
      const isToday = dateValue === referenceDate;
      const isPast = dateValue < referenceDate;
      const isWeekend = index % 7 >= 5;
      const eventMarkup = dayEvents.length
        ? dayEvents
            .map((event) => {
              const isEarnings = event.kind === "earnings";
              const eventLabel = isEarnings
                ? `${event.ticker || "실적"}${event.session ? ` (${event.session})` : ""}`
                : event.centralBank || "MACRO";
              const usSessionLabel = event.session === "A" ? "장후" : event.session === "B" ? "장전" : "";
              const kstDateValue = event.kstDate || event.date || "";
              const kstDateLabel = kstDateValue ? kstDateValue.slice(5).replace("-", "/") : "";
              const kstTimingLabel = event.callKst
                ? `KST ${event.callKst} (컨콜)`
                : event.session
                  ? `KST ${kstDateLabel} ${event.time || "시간 미정"}`
                  : "KST 시간 미정";
              const timingMarkup =
                isEarnings
                  ? `<small class="study-calendar-chip-timing${event.confirmed ? " is-confirmed" : ""}">
                      <span>${escapeHtml(event.confirmed ? "공식 확정" : event.verificationLabel || "예상")}</span> ${escapeHtml(kstTimingLabel)}
                    </small>`
                  : kstDateValue !== event.date
                    ? `<small class="study-calendar-chip-timing">${escapeHtml(`KST ${kstDateLabel} ${event.time || "시간 미정"}`)}</small>`
                    : "";
              const eventTitle = [event.title, event.note].filter(Boolean).join(" · ");
              const displayTitle =
                isEarnings && event.ticker && !String(event.title || "").includes(`(${event.ticker})`)
                  ? `${event.title || "-"} (${event.ticker})`
                  : event.title || "-";
              return `
                <a class="study-calendar-chip study-calendar-chip-${isEarnings ? "earnings" : "macro"}"
                  href="${escapeHtml(event.sourceUrl || "#")}" target="_blank" rel="noopener noreferrer"
                  title="${escapeHtml(eventTitle)}">
                  <span><b>${escapeHtml(isEarnings ? `미국 ${usSessionLabel || "시간 미정"}` : event.time ? `KST ${event.time}` : "KST 미정")}</b><em>${escapeHtml(eventLabel)}</em></span>
                  ${timingMarkup}
                  <strong>${escapeHtml(displayTitle)}</strong>
                </a>`;
            })
            .join("")
        : `<span class="study-calendar-empty">일정 없음</span>`;
      return `
        <article class="study-calendar-day${isToday ? " is-today" : ""}${isPast ? " is-past" : ""}${isWeekend ? " is-weekend" : ""}">
          <header>
            <time datetime="${escapeHtml(dateValue)}"><span>${escapeHtml(dayNumber.month)}</span><strong>${escapeHtml(dayNumber.day)}</strong></time>
            <em>${dayEvents.length ? `${dayEvents.length}건` : ""}</em>
          </header>
          <div class="study-calendar-day-events">${eventMarkup}</div>
        </article>`;
    })
    .join("");

  const rangeMarkup = weeks
    .map(
      (week) => `
        <div class="study-calendar-range-item">
          <span>${escapeHtml(week.label || "")}</span>
          <strong>${escapeHtml(week.range || "")}</strong>
          <em>${escapeHtml(week.status || "")}</em>
        </div>`,
    )
    .join("");

  const fallbackMarkup = (studyCalendarData.fallbackSources ?? [])
    .map(
      (source) =>
        `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a>`,
    )
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview study-calendar-page">
      <section class="us-panel study-calendar-panel">
        <div class="study-calendar-head">
          <div>
            <p>RESEARCH CALENDAR</p>
            <h2>향후 4주 일정</h2>
            <span>실적·미국 Macro·FOMC는 미국 날짜, BOJ는 일본 날짜에 배치하며 KST 시각을 함께 표시합니다.</span>
          </div>
          <time>Updated ${escapeHtml(studyCalendarData.updatedAt || "-")}</time>
        </div>
        <div class="study-calendar-legend">
          <span><b>(B)</b> 미국 장전</span>
          <span><b>(A)</b> 미국 장후</span>
          <span>실적 날짜는 <b>미국 현지 기준</b> · 카드 하단은 <b>KST</b></span>
          <span><b>MACRO · FOMC · BOJ</b> 공식 일정 · 카드 상단은 <b>KST 발표 시각</b> · BOJ 시각 미정</span>
          <span><b>공식 확정</b> 기업 IR 확인</span>
          <span><b>${escapeHtml(studyCalendarData.coverage?.dailyBriefingUniverse ?? "-")}</b>개 Daily Briefing 종목 대조 · 실적 <b>${escapeHtml(studyCalendarData.coverage?.matchedEarnings ?? "-")}</b>건 · Macro·금리 결정 <b>${escapeHtml(studyCalendarData.coverage?.matchedMacro ?? "-")}</b>건</span>
        </div>
        <div class="study-calendar-range-row">${rangeMarkup}</div>
        <div class="study-calendar-board-wrap">
          <div class="study-calendar-board">
            <div class="study-calendar-weekdays">${weekdayMarkup}</div>
            <div class="study-calendar-days">${dayMarkup}</div>
          </div>
        </div>
        <footer class="study-calendar-notes">
          <p><strong>기준</strong> ${escapeHtml(studyCalendarData.methodology?.macro || "")} · ${escapeHtml(studyCalendarData.methodology?.earnings || "")}</p>
          <p>${escapeHtml(studyCalendarData.methodology?.warning || "")}</p>
          ${studyCalendarData.earningsAudit ? `<details><summary>실적 일정 점검 · 미확인 ${escapeHtml(studyCalendarData.earningsAudit.counts?.unconfirmed || 0)} · 날짜 불일치 ${escapeHtml(studyCalendarData.earningsAudit.counts?.conflict || 0)}</summary>
            <p>${Object.entries(studyCalendarData.earningsAudit.sources || {}).map(([name, source]) => `${escapeHtml(name)}: 성공 ${escapeHtml(source.successfulChecks)} / 실패 ${escapeHtml(source.failedChecks)} · 마지막 성공 ${escapeHtml(source.lastSuccessAt || "없음")}`).join("<br>")}</p>
            <p>${(studyCalendarData.earningsAudit.symbols || []).filter(item => ["unconfirmed", "date-range", "conflict", "cached"].includes(item.status)).map(item => {
              const event = allEvents.find(event => event.ticker === item.ticker);
              const evidence = (event?.evidence || []).map(source => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.source)} ${escapeHtml(source.date)}</a>`).join(" / ");
              return `${escapeHtml(item.ticker)}: ${escapeHtml({unconfirmed: "일정 미확인", "date-range": "날짜 범위만 확인", conflict: "날짜 불일치", cached: "이전 일정·재확인"}[item.status])}${evidence ? ` (${evidence})` : ""}`;
            }).join(" · ") || "재확인 대상 없음"}</p>
          </details>` : ""}
          <div>${fallbackMarkup}</div>
        </footer>
      </section>
    </section>`;
}

function renderStudyOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const panel = getStudyMemoryDashboard();
  if (!panel?.dates?.length) {
    renderPlaceholderOverview("Study", "Study dashboard data is not available yet.");
    return;
  }

  const latest = panel.latest ?? {};
  const rangeMarkup = (studyData.ranges ?? [])
    .map(
      (range) => `
        <button
          type="button"
          class="m7-range-chip${state.studyRange === range.key ? " active" : ""}"
          data-study-range="${range.key}"
        >
          ${range.label}
        </button>`,
    )
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview study-overview">
      <section class="us-panel study-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>NVDA vs Memory</h2>
            <p>삼성전자* + SK하이닉스 + Micron + CXMT 시가총액과 NVIDIA를 USD 기준으로 비교합니다. CXMT는 상장일인 2026년 7월 27일부터 합산됩니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="m7-range-row">${rangeMarkup}</div>
            <div class="us-price-updated">Updated ${studyData.updatedAt || latest.date || "-"}</div>
          </div>
        </div>
        <div class="study-kpi-grid study-kpi-grid-4">
          <article class="study-kpi-card">
            <span>Memory incl. CXMT</span>
            <strong>${formatStudyTrillion(latest.memoryBasketT, 3)}</strong>
            <small>Core ${formatStudyTrillion(latest.coreMemoryBasketT, 3)} + CXMT ${formatStudyTrillion(latest.cxmtT, 3)}</small>
          </article>
          <article class="study-kpi-card study-kpi-card-green">
            <span>NVIDIA</span>
            <strong>${formatStudyTrillion(latest.nvdaT, 3)}</strong>
            <small>${formatSignedPercent(latest.nvdaChangePct)} since 2025-01-01</small>
          </article>
          <article class="study-kpi-card">
            <span>CXMT (688825)</span>
            <strong>${formatStudyTrillion(latest.cxmtT, 3)}</strong>
            <small>STAR Market · listed 2026-07-27</small>
          </article>
          <article class="study-kpi-card">
            <span>Basket / NVIDIA</span>
            <strong>${formatStudyRatio(latest.ratio)}</strong>
            <small>Gap ${formatStudyTrillion(latest.spreadT, 3)}</small>
          </article>
        </div>
        <div class="market-trend-meta">
          <span>국내 종목: 네이버 일별 종가와 상장주식수</span>
          <span>*Samsung은 삼성전자우 포함 시총</span>
          <span>
            미국 종목: 기존 대시보드 데이터 기반 ·
            <a href="${escapeHtml(studyData.source?.cxmtListing || "#")}" target="_blank" rel="noopener noreferrer">CXMT: STAR Market 688825</a>
          </span>
        </div>
        <div class="us-price-chart-wrap us-price-chart-wrap-large study-chart-wrap">
          <canvas data-study-chart="memory-vs-nvda"></canvas>
        </div>
      </section>
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-study-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.studyRange = button.dataset.studyRange || studyData.defaultRange || "max";
      render();
    });
  });

  const canvas = usOverviewRoot.querySelector('[data-study-chart="memory-vs-nvda"]');
  if (canvas) {
    createStudyMemoryVsNvdaChart(canvas, state.studyRange || studyData.defaultRange || "max");
  }
}

function formatSignedDollarMillions(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  const sign = numeric > 0 ? "+" : numeric < 0 ? "-" : "";
  return `${sign}${formatCompactDollarMillions(Math.abs(numeric))}`;
}

function buildStudyEtfFlowPayload(item, rangeKey) {
  const dates = item?.dates ?? [];
  if (!dates.length) {
    return { labels: [], prices: [], aums: [], dailyFlows: [], cumulativeFlows: [] };
  }
  const comparisonDate = studyEtfFlowData.comparisonDate || dates[dates.length - 1];
  const firstLaterIndex = dates.findIndex((dateText) => dateText > comparisonDate);
  const endIndex = firstLaterIndex === -1 ? dates.length : firstLaterIndex;
  const comparableDates = dates.slice(0, endIndex);
  if (!comparableDates.length) {
    return { labels: [], prices: [], aums: [], dailyFlows: [], cumulativeFlows: [] };
  }
  const latestDate = comparableDates[comparableDates.length - 1];
  // Flow totals are calendar-year sums, so unlike normalized return charts they exclude the prior-year close.
  const startDate = rangeKey === "ytd"
    ? `${String(latestDate).slice(0, 4)}-01-01`
    : shiftDateByRange(latestDate, rangeKey, comparableDates[0], comparableDates);
  const startIndex = Math.max(
    0,
    comparableDates.findIndex((dateText) => dateText >= startDate),
  );
  const labels = comparableDates.slice(startIndex);
  const prices = (item.prices ?? []).slice(startIndex, startIndex + labels.length);
  const aums = (item.aumM ?? []).slice(startIndex, startIndex + labels.length);
  const dailyFlows = (item.dailyFlowM ?? []).slice(startIndex, startIndex + labels.length);
  let cumulative = 0;
  const cumulativeFlows = dailyFlows.map((value) => {
    cumulative += Number(value) || 0;
    return Number(cumulative.toFixed(3));
  });
  return { labels, prices, aums, dailyFlows, cumulativeFlows };
}

const STUDY_ETF_LEFT_AXIS_WIDTH = 72;
const STUDY_ETF_RIGHT_AXIS_WIDTH = 58;

function fitStudyEtfAxisWidth(axis, width) {
  axis.width = width;
}

function createStudyEtfFlowChart(canvas, item, rangeKey) {
  const payload = buildStudyEtfFlowPayload(item, rangeKey);
  if (!payload.labels.length) {
    return;
  }
  const tickIndexes = new Set(getMacroTickIndexes(payload.labels, rangeKey, canvas.clientWidth));
  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: payload.labels,
      datasets: [
        {
          label: "누적 Fund Flow (L)",
          data: payload.cumulativeFlows,
          yAxisID: "yFlow",
          borderColor: "#d97745",
          backgroundColor: "rgba(217, 119, 69, 0.08)",
          borderWidth: 2.4,
          pointRadius: 0,
          pointHoverRadius: 4,
          tension: 0.08,
          spanGaps: true,
        },
        {
          label: "주가 (R)",
          data: payload.prices,
          yAxisID: "yPrice",
          borderColor: item.color || "#1f5f73",
          backgroundColor: "transparent",
          borderWidth: 2.3,
          pointRadius: 0,
          pointHoverRadius: 4,
          tension: 0.08,
          spanGaps: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { usePointStyle: true, boxWidth: 8, color: "#4a4a45" },
        },
        tooltip: {
          callbacks: {
            title: (items) => formatFullIsoDate(items[0]?.label),
            label: (context) =>
              context.dataset.yAxisID === "yFlow"
                ? `${context.dataset.label}: ${formatSignedDollarMillions(context.parsed.y)}`
                : `${context.dataset.label}: $${Number(context.parsed.y).toFixed(2)}`,
            afterBody: (items) => {
              const index = items[0]?.dataIndex;
              const daily = Number(payload.dailyFlows[index]);
              return Number.isFinite(daily) ? `일별 Fund Flow: ${formatSignedDollarMillions(daily)}` : "";
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#77776f",
            autoSkip: false,
            maxRotation: 0,
            callback: (_, index) => (tickIndexes.has(index) ? formatRangeAxisDate(payload.labels[index], rangeKey) : ""),
          },
          border: { color: "#d8d8d2" },
        },
        yFlow: {
          position: "left",
          afterFit: (axis) => fitStudyEtfAxisWidth(axis, STUDY_ETF_LEFT_AXIS_WIDTH),
          grid: { color: "rgba(148, 148, 140, 0.16)" },
          ticks: { color: "#b86438", callback: (value) => formatCompactDollarMillions(Number(value)) },
          title: { display: true, text: "누적 Fund Flow ($M)", color: "#b86438" },
          border: { color: "#d8d8d2" },
        },
        yPrice: {
          position: "right",
          afterFit: (axis) => fitStudyEtfAxisWidth(axis, STUDY_ETF_RIGHT_AXIS_WIDTH),
          grid: { drawOnChartArea: false },
          ticks: { color: item.color || "#1f5f73", callback: (value) => `$${Number(value).toFixed(0)}` },
          title: { display: true, text: "주가 ($)", color: item.color || "#1f5f73" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });
  charts.push(chart);
}

function createStudyEtfDailyFlowChart(canvas, item, rangeKey) {
  const payload = buildStudyEtfFlowPayload(item, rangeKey);
  if (!payload.labels.length) {
    return;
  }
  const inflowColor = "rgba(31, 157, 98, 0.82)";
  const outflowColor = "rgba(217, 74, 67, 0.82)";
  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: payload.labels,
      datasets: [
        {
          label: "일별 Fund Flow",
          data: payload.dailyFlows,
          backgroundColor: payload.dailyFlows.map((value) => (Number(value) >= 0 ? inflowColor : outflowColor)),
          borderColor: payload.dailyFlows.map((value) => (Number(value) >= 0 ? "#16734a" : "#b93831")),
          borderWidth: 0.5,
          borderSkipped: false,
          categoryPercentage: 1,
          barPercentage: 0.92,
          maxBarThickness: 10,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => formatFullIsoDate(items[0]?.label),
            label: (context) => `일별 Fund Flow: ${formatSignedDollarMillions(context.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { display: false },
          border: { color: "#d8d8d2" },
        },
        y: {
          beginAtZero: true,
          afterFit: (axis) => fitStudyEtfAxisWidth(axis, STUDY_ETF_LEFT_AXIS_WIDTH),
          grid: {
            color: (context) => (context.tick.value === 0 ? "rgba(72, 72, 66, 0.55)" : "rgba(148, 148, 140, 0.12)"),
            lineWidth: (context) => (context.tick.value === 0 ? 1.3 : 1),
          },
          ticks: {
            color: "#77776f",
            maxTicksLimit: 5,
            callback: (value) => formatSignedDollarMillions(Number(value)),
          },
          border: { color: "#d8d8d2" },
        },
        ySpacer: {
          position: "right",
          display: true,
          min: 0,
          max: 1,
          afterFit: (axis) => fitStudyEtfAxisWidth(axis, STUDY_ETF_RIGHT_AXIS_WIDTH),
          grid: { display: false, drawOnChartArea: false },
          ticks: { display: false },
          title: { display: false },
          border: { display: false },
        },
      },
    },
  });
  charts.push(chart);
}

function renderStudyEtfTrackingOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const items = Object.values(studyEtfFlowData.items ?? {});
  if (!items.length) {
    renderPlaceholderOverview("ETF 추적", "ETF flow data is not available yet.");
    return;
  }

  const activeRange = (studyEtfFlowData.ranges ?? []).some((range) => range.key === state.studyEtfFlowRange)
    ? state.studyEtfFlowRange
    : studyEtfFlowData.defaultRange || "ytd";
  state.studyEtfFlowRange = activeRange;
  const rangeMarkup = (studyEtfFlowData.ranges ?? [])
    .map(
      (range) => `
        <button type="button" class="m7-range-chip${activeRange === range.key ? " active" : ""}" data-study-etf-range="${escapeHtml(range.key)}">
          ${escapeHtml(range.label)}
        </button>`,
    )
    .join("");

  const chartMarkup = items
    .map((item) => {
      const payload = buildStudyEtfFlowPayload(item, activeRange);
      const latestPrice = payload.prices[payload.prices.length - 1];
      const latestAum = payload.aums[payload.aums.length - 1];
      const cumulative = payload.cumulativeFlows[payload.cumulativeFlows.length - 1];
      const dailyFlow = payload.dailyFlows[payload.dailyFlows.length - 1];
      const latestDate = payload.labels[payload.labels.length - 1] || item.latest?.date || "-";
      return `
        <article class="study-etf-card">
          <div class="study-etf-card-head">
            <div>
              <div class="study-etf-title-row">
                <strong>${escapeHtml(item.ticker)}</strong>
                <span>${escapeHtml(item.theme || "")}</span>
              </div>
              <h3>${escapeHtml(item.name)}</h3>
            </div>
            <time>${escapeHtml(latestDate)}</time>
          </div>
          <div class="study-etf-metrics">
            <div><span>AUM</span><b>${formatCompactDollarMillions(Number(latestAum))}</b></div>
            <div><span>누적 Flow</span><b class="${Number(cumulative) >= 0 ? "is-positive" : "is-negative"}">${formatSignedDollarMillions(cumulative)}</b></div>
            <div><span>일별 Flow</span><b class="${Number(dailyFlow) >= 0 ? "is-positive" : "is-negative"}">${formatSignedDollarMillions(dailyFlow)}</b></div>
            <div><span>주가</span><b>$${Number(latestPrice).toFixed(2)}</b></div>
          </div>
          <div class="study-etf-chart-wrap"><canvas data-study-etf-chart="${escapeHtml(item.ticker)}"></canvas></div>
          <div class="study-etf-daily-flow-block">
            <div class="study-etf-daily-flow-head">
              <span>일별 Fund Flow</span>
              <em><i class="is-inflow"></i>유입 <i class="is-outflow"></i>유출 · $M</em>
            </div>
            <div class="study-etf-daily-flow-wrap"><canvas data-study-etf-daily-flow="${escapeHtml(item.ticker)}"></canvas></div>
          </div>
        </article>`;
    })
    .join("");

  const sourceMarkup = (studyEtfFlowData.sources ?? [])
    .map(
      (source) => `
        <a class="study-source-link" href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">
          ${escapeHtml(source.label)}
        </a>`,
    )
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview study-overview study-etf-overview">
      <section class="us-panel study-panel study-etf-panel">
        <div class="us-section-head us-price-head study-etf-page-head">
          <div>
            <h2>ETF 가격과 누적 Fund Flow</h2>
            <p>SOXX · DRAM · MAGS · EWY의 주가와 실제 설정·환매 기반 자금 유입을 같은 화면에서 비교합니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="m7-range-row">${rangeMarkup}</div>
            <div class="us-price-updated">공통 기준일 ${escapeHtml(studyEtfFlowData.comparisonDate || studyEtfFlowData.updatedAt || "-")}</div>
          </div>
        </div>
        <div class="study-etf-method-grid">
          <div><span>AUM</span><strong>발행사 순자산 · 미제공 시 NAV × 설정좌수</strong></div>
          <div><span>일별 Fund Flow</span><strong>설정좌수 순증감 × 당일 NAV</strong></div>
          <div><span>누적값</span><strong>선택 기간의 일별 Flow 합산</strong></div>
          <div><span>0M 의미</span><strong>설정좌수 무변동 · 데이터 누락 아님</strong></div>
        </div>
        <div class="study-etf-grid">${chartMarkup}</div>
        <div class="study-etf-source-row">
          <p>SOXX·EWY는 iShares 공식 Historical 자료, DRAM·MAGS는 Roundhill 공식 일별 NAV와 날짜별 holdings의 Shares Outstanding를 사용합니다.</p>
          <div class="study-source-list">${sourceMarkup}</div>
        </div>
      </section>
    </section>`;

  usOverviewRoot.querySelectorAll("[data-study-etf-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.studyEtfFlowRange = button.dataset.studyEtfRange || studyEtfFlowData.defaultRange || "ytd";
      render();
    });
  });
  items.forEach((item) => {
    const canvas = usOverviewRoot.querySelector(`[data-study-etf-chart="${item.ticker}"]`);
    if (canvas) {
      createStudyEtfFlowChart(canvas, item, activeRange);
    }
    const dailyFlowCanvas = usOverviewRoot.querySelector(`[data-study-etf-daily-flow="${item.ticker}"]`);
    if (dailyFlowCanvas) {
      createStudyEtfDailyFlowChart(dailyFlowCanvas, item, activeRange);
    }
  });
}

function getStudyDealStatusMeta(statusKey) {
  return (
    (studyDataCenterDeals.statusLegend ?? []).find((item) => item.key === statusKey) ?? {
      key: statusKey || "planned",
      label: statusKey || "Unknown",
      tone: "gray",
    }
  );
}

function getStudyDealCompanyMeta(companyKey) {
  return (
    (studyDataCenterDeals.companies ?? []).find((item) => item.key === companyKey) ?? {
      key: companyKey || "Unknown",
      label: companyKey || "Unknown",
      color: "#20201d",
      softColor: "#f4f3ed",
      textColor: "#20201d",
    }
  );
}

function getStudyDealCompanyStyle(companyKey) {
  const company = getStudyDealCompanyMeta(companyKey);
  const safeColor = /^#[0-9a-f]{6}$/i.test(company.color || "") ? company.color : "#20201d";
  const safeSoftColor = /^#[0-9a-f]{6}$/i.test(company.softColor || "") ? company.softColor : "#f4f3ed";
  const safeTextColor = /^#[0-9a-f]{6}$/i.test(company.textColor || "") ? company.textColor : safeColor;
  return `--study-company-color:${safeColor};--study-company-soft:${safeSoftColor};--study-company-text:${safeTextColor}`;
}

function formatStudyCapacityGw(value) {
  if (!Number.isFinite(Number(value))) {
    return "-";
  }
  const numeric = Number(value);
  if (numeric === 0) {
    return "-";
  }
  return `${numeric >= 1 ? numeric.toFixed(2) : numeric.toFixed(3)}GW`;
}

function getStudyDataCenterBuildRows() {
  const schedule = studyDataCenterDeals.buildSchedule ?? {};
  const years = Array.isArray(schedule.years) ? schedule.years : [];
  const events = Array.isArray(schedule.events) ? schedule.events : [];
  const companyKeys = (studyDataCenterDeals.companies ?? []).filter((item) => item.key !== "All").map((item) => item.key);
  return years.map((year) => {
    const yearEvents = events.filter((event) => Number(event.year) === Number(year));
    const companyValues = Object.fromEntries(
      companyKeys.map((companyKey) => [
        companyKey,
        yearEvents
          .filter((event) => event.company === companyKey)
          .reduce((sum, event) => sum + (Number(event.gw) || 0), 0),
      ]),
    );
    return {
      year,
      events: yearEvents,
      companyValues,
      total: Object.values(companyValues).reduce((sum, value) => sum + value, 0),
      note: schedule.yearNotes?.[year] || "",
    };
  });
}

function getStudyDealInference(deal, statusMeta) {
  const statusBasis = {
    operational: "원문에서 운영 시작·가동 중임을 확인해 '운영/가동'으로 분류했습니다.",
    construction: "원문에서 착공·site work·construction underway 표현을 확인해 '착공/시공'으로 분류했습니다.",
    contracted: "서명된 lease·PPA·capacity 계약이 있으나 물리적 착공이 확인되지 않아 '계약/전력확보'로 분류했습니다.",
    development: "부지 개발·인허가·목표 시점은 공개됐지만 착공이 확정되지 않아 '개발/인허가'로 분류했습니다.",
    planned: "투자·부지 계획만 발표되고 착공 근거가 없어 '계획/부지선정'으로 분류했습니다.",
  };
  let capacityBasis = "수치와 일정은 연결된 원문에 공개된 표현을 그대로 사용했습니다.";
  if (String(deal.capacity || "").includes("미공개")) {
    capacityBasis = "원문에 정확한 IT load가 없어 임의 환산하지 않았습니다.";
  } else if (/추정|보도/.test(`${deal.capacity || ""} ${deal.amount || ""} ${deal.sourceNote || ""}`)) {
    capacityBasis = "보도·추정 수치는 회사 확정 가이던스와 구분해 표시했으며 연도별 확정 합계에는 제한적으로만 반영합니다.";
  }
  return `${deal.sourceNote || "공개자료"} 기준. ${statusBasis[deal.status] || `${statusMeta.label} 상태로 정규화했습니다.`} ${capacityBasis}`;
}

function renderStudyDataCenterSourceLinks(sources) {
  return (sources ?? [])
    .map(
      (source) => `
        <a class="study-source-link" href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">
          ${escapeHtml(source.label)}
        </a>`,
    )
    .join("");
}

function getStudyDataCenterOutlookTypeMeta(typeKey) {
  return (
    (studyDataCenterDeals.capacityOutlook?.sourceTypes ?? []).find((item) => item.key === typeKey) ?? {
      key: typeKey || "model",
      label: typeKey || "모델 추정",
      tone: "gray",
    }
  );
}

function formatStudyOutlookGw(value) {
  return Number.isFinite(Number(value)) ? `${Number(value).toFixed(1)} GW` : "-";
}

function renderStudyDataCenterCapacityOutlook() {
  const outlook = studyDataCenterDeals.capacityOutlook ?? {};
  const years = Array.isArray(outlook.years) ? outlook.years : [];
  const series = Array.isArray(outlook.series) ? outlook.series : [];
  if (!years.length || !series.length) {
    return "";
  }
  const companyChipMarkup = series
    .map((item) => {
      const company = getStudyDealCompanyMeta(item.company);
      return `
        <button
          type="button"
          class="study-outlook-company-chip"
          style="${getStudyDealCompanyStyle(item.company)}"
          title="${escapeHtml(item.family || "Capacity series")}"
          data-study-outlook-company="${escapeHtml(item.company)}"
          aria-pressed="true"
        >
          <i></i>${escapeHtml(company.label)}
        </button>`;
    })
    .join("");
  const sourceTypeMarkup = (outlook.sourceTypes ?? [])
    .map(
      (item) => `
        <span class="study-outlook-type-key study-outlook-type-${escapeHtml(item.key)}">
          <i></i>${escapeHtml(item.label)}
        </span>`,
    )
    .join("");
  const tableHeaderMarkup = years.map((year) => `<th>${escapeHtml(year)}E</th>`).join("");
  const tableRowMarkup = series
    .map((item) => {
      const company = getStudyDealCompanyMeta(item.company);
      const valueMarkup = years
        .map((year) => {
          const point = (item.values ?? []).find((value) => Number(value.year) === Number(year));
          const typeMeta = getStudyDataCenterOutlookTypeMeta(point?.type);
          return `
            <td title="${escapeHtml(typeMeta.label)} · ${escapeHtml(point?.basis || "")}">
              <span class="study-outlook-value study-outlook-value-${escapeHtml(point?.type || "model")}">
                <i></i><strong>${point ? Number(point.gw).toFixed(1) : "-"}</strong>
              </span>
            </td>`;
        })
        .join("");
      return `
        <tr data-study-outlook-row="${escapeHtml(item.company)}">
          <th style="${getStudyDealCompanyStyle(item.company)}">
            <span class="study-build-company-label"><i></i>${escapeHtml(company.label)}</span>
            <small class="study-outlook-family">${escapeHtml(item.family || "")}</small>
            <button type="button" class="study-outlook-basis-button" data-study-outlook-detail="${escapeHtml(item.company)}">
              근거
            </button>
          </th>
          ${valueMarkup}
        </tr>`;
    })
    .join("");
  return `
    <section class="study-data-center-summary study-capacity-outlook">
      <div class="study-summary-head">
        <div>
          <h3>${escapeHtml(outlook.title || "연말 누적 컴퓨트 용량 로드맵")}</h3>
          <p>${escapeHtml(outlook.metric || "")}</p>
        </div>
        <span>${escapeHtml(outlook.badge || "2026~2030 · 회사별 비합산")}</span>
      </div>
      <div class="study-outlook-toolbar">
        <div class="study-outlook-company-row" aria-label="회사 표시 선택">${companyChipMarkup}</div>
        <div class="study-outlook-type-legend">${sourceTypeMarkup}</div>
      </div>
      <div class="study-outlook-grid">
        <div class="study-outlook-chart-panel">
          <canvas data-study-chart="data-center-capacity-outlook"></canvas>
        </div>
        <div class="study-outlook-table-wrap">
          <table class="study-outlook-table">
            <thead>
              <tr><th>Company / GW</th>${tableHeaderMarkup}</tr>
            </thead>
            <tbody>${tableRowMarkup}</tbody>
          </table>
        </div>
      </div>
      <div class="study-outlook-warning">
        <strong>읽는 법</strong>
        <span>${escapeHtml(outlook.warning || "")}</span>
      </div>
      <div class="market-trend-meta study-build-methodology">
        <span>${escapeHtml(outlook.methodology || "")}</span>
        <span>실선 구간은 공개 앵커를 연결하고, 점선 구간은 보간·모델 추정이 포함됐음을 뜻합니다.</span>
      </div>
    </section>`;
}

function renderStudyDataCenterMetricBridge() {
  const outlook = studyDataCenterDeals.capacityOutlook ?? {};
  const schedule = studyDataCenterDeals.buildSchedule ?? {};
  if (!outlook.comparisonNote) {
    return "";
  }
  return `
    <aside class="study-capacity-bridge" aria-label="두 용량 그래프의 집계 기준">
      <div>
        <span>위 그래프 · 누적</span>
        <strong>${escapeHtml(outlook.title || "연말 누적 용량")}</strong>
        <small>기존 fleet + 공개 pipeline</small>
      </div>
      <b aria-hidden="true">≠</b>
      <div>
        <span>아래 그래프 · 연간 증분</span>
        <strong>${escapeHtml(schedule.title || "연도별 신규 가동 예정분")}</strong>
        <small>가동 연도와 GW가 모두 공개된 프로젝트만</small>
      </div>
      <p>${escapeHtml(outlook.comparisonNote)}</p>
    </aside>`;
}

function createStudyDataCenterCapacityOutlookChart(canvas) {
  const outlook = studyDataCenterDeals.capacityOutlook ?? {};
  const years = Array.isArray(outlook.years) ? outlook.years : [];
  const series = Array.isArray(outlook.series) ? outlook.series : [];
  if (!canvas || typeof Chart === "undefined" || !years.length || !series.length) {
    return null;
  }
  const datasets = series.map((item) => {
    const company = getStudyDealCompanyMeta(item.company);
    const points = years.map((year) => (item.values ?? []).find((value) => Number(value.year) === Number(year)) ?? null);
    const types = points.map((point) => point?.type || "model");
    return {
      label: company.label,
      data: points.map((point) => (Number.isFinite(Number(point?.gw)) ? Number(point.gw) : null)),
      borderColor: company.color,
      backgroundColor: company.color,
      borderWidth: 2.25,
      tension: 0.24,
      spanGaps: true,
      companyKey: item.company,
      points,
      pointRadius: 4.5,
      pointHoverRadius: 6.5,
      pointBorderWidth: 2,
      pointBorderColor: company.color,
      pointBackgroundColor: (context) => (types[context.dataIndex] === "model" ? "#fffefb" : company.color),
      pointStyle: (context) => (types[context.dataIndex] === "consensus" ? "rectRot" : "circle"),
      segment: {
        borderDash: (context) =>
          [types[context.p0DataIndex], types[context.p1DataIndex]].includes("model") ? [6, 4] : undefined,
      },
    };
  });
  const chart = new Chart(canvas, {
    type: "line",
    data: { labels: years.map(String), datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "nearest", axis: "x", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          displayColors: true,
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatStudyOutlookGw(context.parsed.y)}`,
            afterLabel: (context) => {
              const point = context.dataset.points?.[context.dataIndex];
              const typeMeta = getStudyDataCenterOutlookTypeMeta(point?.type);
              return [`${typeMeta.label}`, point?.basis || ""].filter(Boolean);
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#5a5a54", font: { weight: 750 } },
          border: { color: "#d8d8d2" },
        },
        y: {
          beginAtZero: true,
          suggestedMax: 40,
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          ticks: { color: "#8d8d86", callback: (value) => `${Number(value).toFixed(0)}GW` },
          title: { display: true, text: outlook.axisTitle || "Year-end cumulative capacity (GW)", color: "#8d8d86" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });
  charts.push(chart);
  return chart;
}

function bindStudyDataCenterCapacityOutlookChart(chart) {
  if (!chart) {
    return;
  }
  usOverviewRoot.querySelectorAll("[data-study-outlook-company]").forEach((button) => {
    button.addEventListener("click", () => {
      const companyKey = button.dataset.studyOutlookCompany;
      const datasetIndex = chart.data.datasets.findIndex((dataset) => dataset.companyKey === companyKey);
      if (datasetIndex < 0) {
        return;
      }
      const isVisible = chart.isDatasetVisible(datasetIndex);
      chart.setDatasetVisibility(datasetIndex, !isVisible);
      button.classList.toggle("is-muted", isVisible);
      button.setAttribute("aria-pressed", String(!isVisible));
      usOverviewRoot.querySelector(`[data-study-outlook-row="${companyKey}"]`)?.classList.toggle("is-muted", isVisible);
      chart.update("none");
    });
  });
}

function renderStudyDataCenterBuildSummary(companyOptions, buildRows) {
  const schedule = studyDataCenterDeals.buildSchedule ?? {};
  const companyColumns = companyOptions.filter((item) => item.key !== "All");
  const headerMarkup = companyColumns
    .map(
      (company) => `
        <th style="${getStudyDealCompanyStyle(company.key)}">
          <span class="study-build-company-label"><i></i>${escapeHtml(company.label)}</span>
        </th>`,
    )
    .join("");
  const rowMarkup = buildRows
    .map(
      (row) => `
        <tr>
          <th>${escapeHtml(row.year)}</th>
          ${companyColumns
            .map((company) => `<td>${formatStudyCapacityGw(row.companyValues[company.key])}</td>`)
            .join("")}
          <td><strong>${formatStudyCapacityGw(row.total)}</strong></td>
          <td>
            <button type="button" class="study-build-basis-button" data-study-data-center-year="${escapeHtml(row.year)}">
              ${row.events.length}건 근거
            </button>
          </td>
        </tr>`,
    )
    .join("");
  return `
    <section class="study-data-center-summary">
      <div class="study-summary-head">
        <div>
          <h3>${escapeHtml(schedule.title || "연도별 신규 가동 예정분")}</h3>
          <p>${escapeHtml(schedule.metric || "")}</p>
        </div>
        <span>${escapeHtml(schedule.badge || "연간 증분 · 공개 최소치")}</span>
      </div>
      <div class="study-data-center-summary-grid">
        <div class="study-build-chart-panel">
          <canvas data-study-chart="data-center-build"></canvas>
        </div>
        <div class="study-build-table-wrap">
          <table class="study-build-table">
            <thead>
              <tr>
                <th>Year</th>
                ${headerMarkup}
                <th>Total</th>
                <th>Basis</th>
              </tr>
            </thead>
            <tbody>${rowMarkup}</tbody>
          </table>
        </div>
      </div>
      <div class="market-trend-meta study-build-methodology">
        <span>${escapeHtml(schedule.methodology || "")}</span>
        <span>표의 '-'는 0GW가 아니라 해당 연도에 정량 반영할 공개 수치가 없다는 뜻입니다.</span>
      </div>
    </section>`;
}

function createStudyDataCenterBuildChart(canvas, companyOptions, buildRows) {
  if (!canvas || typeof Chart === "undefined") {
    return;
  }
  const companyColumns = companyOptions.filter((item) => item.key !== "All");
  const labels = buildRows.map((row) => String(row.year));
  const datasets = companyColumns
    .map((company) => ({
      label: company.label,
      data: buildRows.map((row) => Number((row.companyValues[company.key] || 0).toFixed(3))),
      backgroundColor: company.color,
      borderColor: company.color,
      borderWidth: 0,
      borderRadius: 3,
      companyKey: company.key,
      stack: "capacity",
    }))
    .filter((dataset) => dataset.data.some((value) => value > 0));
  const chart = new Chart(canvas, {
    type: "bar",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { color: "#5a5a54", boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: "rectRounded" },
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatStudyCapacityGw(context.parsed.y)}`,
            footer: (items) => {
              const row = buildRows[items?.[0]?.dataIndex];
              if (!row?.events?.length) {
                return "정량 반영 항목 없음";
              }
              return row.events.map((event) => `${event.label} ${formatStudyCapacityGw(event.gw)}`);
            },
          },
        },
      },
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: { color: "#6f6f67", font: { weight: 700 } },
          border: { color: "#d8d8d2" },
        },
        y: {
          stacked: true,
          beginAtZero: true,
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          ticks: { color: "#8d8d86", callback: (value) => `${Number(value).toFixed(1)}GW` },
          title: {
            display: true,
            text: studyDataCenterDeals.buildSchedule?.axisTitle || "Annual new capacity (GW)",
            color: "#8d8d86",
          },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });
  charts.push(chart);
}

function openStudyDataCenterOutlookDetail(companyKey) {
  const outlook = studyDataCenterDeals.capacityOutlook ?? {};
  const series = (outlook.series ?? []).find((item) => item.company === companyKey);
  const dialog = usOverviewRoot.querySelector("[data-study-data-center-dialog]");
  const body = dialog?.querySelector("[data-study-data-center-dialog-body]");
  if (!series || !dialog || !body) {
    return;
  }
  const company = getStudyDealCompanyMeta(series.company);
  const pointMarkup = (series.values ?? [])
    .map((point) => {
      const typeMeta = getStudyDataCenterOutlookTypeMeta(point.type);
      return `
        <article class="study-outlook-point">
          <strong>${escapeHtml(point.year)}E</strong>
          <b>${formatStudyOutlookGw(point.gw)}</b>
          <span class="study-status-pill study-status-${escapeHtml(typeMeta.tone)}">${escapeHtml(typeMeta.label)}</span>
          <p>${escapeHtml(point.basis || "")}</p>
        </article>`;
    })
    .join("");
  const latestPoint = (series.values ?? []).at(-1);
  body.style.cssText = getStudyDealCompanyStyle(series.company);
  body.innerHTML = `
    <div class="study-deal-dialog-kicker">
      <span class="study-company-badge" style="${getStudyDealCompanyStyle(series.company)}">${escapeHtml(company.label)}</span>
      <span>${escapeHtml(series.family || outlook.badge || "Capacity roadmap")}</span>
    </div>
    <h3>${escapeHtml(company.label)} ${escapeHtml(outlook.title || "연말 누적 capacity 전망")}</h3>
    <div class="study-deal-dialog-status">
      <span class="study-status-pill study-status-amber">2030E</span>
      <strong>${formatStudyOutlookGw(latestPoint?.gw)}</strong>
      <small>${escapeHtml(series.definition || "")}</small>
    </div>
    <dl class="study-deal-dialog-facts">
      <div><dt>정의</dt><dd>${escapeHtml(series.definition || "-")}</dd></div>
      <div><dt>산출 방식</dt><dd>${escapeHtml(series.calculation || "-")}</dd></div>
      <div><dt>비교 주의</dt><dd>${escapeHtml(outlook.warning || "-")}</dd></div>
      <div><dt>아래 그래프와 차이</dt><dd>${escapeHtml(outlook.comparisonNote || "-")}</dd></div>
    </dl>
    <div class="study-outlook-point-list">${pointMarkup}</div>
    <div class="study-deal-dialog-sources">
      <span>공식 발표 및 검증 근거</span>
      <div class="study-source-list">${renderStudyDataCenterSourceLinks(series.sources) || "공개 링크 없음"}</div>
    </div>`;
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function openStudyDataCenterDealDetail(dealId) {
  const deal = (studyDataCenterDeals.deals ?? []).find((item) => item.id === dealId);
  const dialog = usOverviewRoot.querySelector("[data-study-data-center-dialog]");
  const body = dialog?.querySelector("[data-study-data-center-dialog-body]");
  if (!deal || !dialog || !body) {
    return;
  }
  const company = getStudyDealCompanyMeta(deal.company);
  const statusMeta = getStudyDealStatusMeta(deal.status);
  const partnerMarkup = (deal.partners ?? []).map((partner) => `<span class="study-partner-pill">${escapeHtml(partner)}</span>`).join("");
  body.style.cssText = getStudyDealCompanyStyle(deal.company);
  body.innerHTML = `
    <div class="study-deal-dialog-kicker">
      <span class="study-company-badge" style="${getStudyDealCompanyStyle(deal.company)}">${escapeHtml(company.label)}</span>
      <span>${escapeHtml(deal.date || "-")}</span>
    </div>
    <h3>${escapeHtml(deal.title || "-")}</h3>
    <div class="study-deal-dialog-status">
      <span class="study-status-pill study-status-${escapeHtml(statusMeta.tone)}">${escapeHtml(statusMeta.label)}</span>
      <strong>${escapeHtml(deal.capacity || "-")}</strong>
      <small>${escapeHtml(deal.amount || "-")}</small>
    </div>
    <dl class="study-deal-dialog-facts">
      <div><dt>위치</dt><dd>${escapeHtml(deal.location || "-")}</dd></div>
      <div><dt>파트너</dt><dd><div class="study-partner-list">${partnerMarkup || "-"}</div></dd></div>
      <div><dt>착공·가동 판단</dt><dd>${escapeHtml(deal.construction || "-")}</dd></div>
      <div><dt>형태</dt><dd>${escapeHtml(deal.dcType || "-")}</dd></div>
      <div><dt>전력·장비</dt><dd>${escapeHtml(deal.equipment || "-")}</dd></div>
      <div><dt>추론·정규화 기준</dt><dd>${escapeHtml(getStudyDealInference(deal, statusMeta))}</dd></div>
    </dl>
    <div class="study-deal-dialog-sources">
      <span>원문 및 검증 자료</span>
      <div class="study-source-list">${renderStudyDataCenterSourceLinks(deal.sources) || "공개 링크 없음"}</div>
    </div>`;
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function openStudyDataCenterYearDetail(year) {
  const buildRow = getStudyDataCenterBuildRows().find((row) => Number(row.year) === Number(year));
  const dialog = usOverviewRoot.querySelector("[data-study-data-center-dialog]");
  const body = dialog?.querySelector("[data-study-data-center-dialog-body]");
  const schedule = studyDataCenterDeals.buildSchedule ?? {};
  if (!buildRow || !dialog || !body) {
    return;
  }
  const eventMarkup = buildRow.events.length
    ? buildRow.events
        .map((event) => {
          const company = getStudyDealCompanyMeta(event.company);
          const dealSources = event.dealIds.flatMap((dealId) => {
            const deal = (studyDataCenterDeals.deals ?? []).find((item) => item.id === dealId);
            return deal?.sources ?? [];
          });
          return `
            <article class="study-build-event" style="${getStudyDealCompanyStyle(event.company)}">
              <div>
                <span class="study-company-badge" style="${getStudyDealCompanyStyle(event.company)}">${escapeHtml(company.label)}</span>
                <strong>${escapeHtml(event.label)}</strong>
                <b>${formatStudyCapacityGw(event.gw)}</b>
              </div>
              <p>${escapeHtml(event.note || "")}</p>
              <small>${escapeHtml(event.confidence || "")}</small>
              <div class="study-source-list">${renderStudyDataCenterSourceLinks(dealSources)}</div>
            </article>`;
        })
        .join("")
    : '<p class="study-build-empty">정량 반영할 공개 GW가 없습니다.</p>';
  body.removeAttribute("style");
  body.innerHTML = `
    <div class="study-deal-dialog-kicker"><span>${escapeHtml(year)} · ${escapeHtml(schedule.badge || "연간 증분")}</span></div>
    <h3>${escapeHtml(schedule.title || "연도별 신규 가동 예정분")} · ${formatStudyCapacityGw(buildRow.total)}</h3>
    <p class="study-build-year-note">${escapeHtml(buildRow.note || "")}</p>
    <div class="study-build-event-list">${eventMarkup}</div>
    <div class="study-deal-dialog-sources">
      <span>집계 방법</span>
      <p>${escapeHtml(schedule.methodology || "")}</p>
    </div>`;
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function bindStudyDataCenterDetails() {
  const dialog = usOverviewRoot.querySelector("[data-study-data-center-dialog]");
  usOverviewRoot.querySelectorAll("[data-study-outlook-detail]").forEach((button) => {
    button.addEventListener("click", () => openStudyDataCenterOutlookDetail(button.dataset.studyOutlookDetail));
  });
  usOverviewRoot.querySelectorAll("[data-study-data-center-deal]").forEach((button) => {
    button.addEventListener("click", () => openStudyDataCenterDealDetail(button.dataset.studyDataCenterDeal));
  });
  usOverviewRoot.querySelectorAll("[data-study-data-center-year]").forEach((button) => {
    button.addEventListener("click", () => openStudyDataCenterYearDetail(button.dataset.studyDataCenterYear));
  });
  dialog?.querySelector("[data-study-data-center-dialog-close]")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

function renderStudyDataCenterOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const allDeals = [...(studyDataCenterDeals.deals ?? [])];
  if (!allDeals.length) {
    renderPlaceholderOverview("Data Center Deals", "Data center deal data is not available yet.");
    return;
  }

  const companyOptions = studyDataCenterDeals.companies?.length
    ? studyDataCenterDeals.companies
    : [{ key: "All", label: "All" }, ...Array.from(new Set(allDeals.map((deal) => deal.company))).map((key) => ({ key, label: key }))];
  const buildRows = getStudyDataCenterBuildRows();
  const scheduledCapacityTotal = buildRows.reduce((sum, row) => sum + row.total, 0);
  const scheduleYears = studyDataCenterDeals.buildSchedule?.years ?? [];
  const scheduleRange = scheduleYears.length ? `${scheduleYears[0]}~${scheduleYears.at(-1)}` : "-";
  const activeCompany = companyOptions.some((item) => item.key === state.studyDataCenterCompany) ? state.studyDataCenterCompany : "All";
  state.studyDataCenterCompany = activeCompany;
  const filteredDeals = activeCompany === "All" ? allDeals : allDeals.filter((deal) => deal.company === activeCompany);
  const activeSort = studyDataCenterSortOptions.some((item) => item.key === state.studyDataCenterSort) ? state.studyDataCenterSort : "dateDesc";
  state.studyDataCenterSort = activeSort;
  const visibleDeals = [...filteredDeals].sort((left, right) => {
    const leftDate = String(left.date ?? "");
    const rightDate = String(right.date ?? "");
    const dateSort = activeSort === "dateAsc" ? leftDate.localeCompare(rightDate) : rightDate.localeCompare(leftDate);
    return dateSort || String(left.company ?? "").localeCompare(String(right.company ?? "")) || String(left.title ?? "").localeCompare(String(right.title ?? ""));
  });
  const liveCount = allDeals.filter((deal) => deal.status === "operational").length;
  const constructionCount = allDeals.filter((deal) => deal.status === "construction").length;
  const companyFilterMarkup = companyOptions
    .map(
      (company) => `
        <button
          type="button"
          class="study-deal-chip study-company-chip${activeCompany === company.key ? " active" : ""}"
          style="${getStudyDealCompanyStyle(company.key)}"
          data-study-data-center-company="${escapeHtml(company.key)}"
        >
          ${escapeHtml(company.label)}
        </button>`,
    )
    .join("");
  const sortMarkup = studyDataCenterSortOptions
    .map(
      (sortOption) => `
        <button
          type="button"
          class="study-deal-chip study-deal-sort-chip${activeSort === sortOption.key ? " active" : ""}"
          data-study-data-center-sort="${escapeHtml(sortOption.key)}"
        >
          ${escapeHtml(sortOption.label)}
        </button>`,
    )
    .join("");
  const legendMarkup = (studyDataCenterDeals.statusLegend ?? [])
    .map((item) => `<span class="study-status-pill study-status-${escapeHtml(item.tone)}">${escapeHtml(item.label)}</span>`)
    .join("");
  let currentYear = "";
  const rowMarkup = visibleDeals
    .map((deal) => {
      const statusMeta = getStudyDealStatusMeta(deal.status);
      const partnerMarkup = (deal.partners ?? [])
        .map((partner) => `<span class="study-partner-pill">${escapeHtml(partner)}</span>`)
        .join("");
      const sourceMarkup = renderStudyDataCenterSourceLinks(deal.sources);
      const year = String(deal.date ?? "").slice(0, 4) || "Unknown";
      const yearMarkup =
        year !== currentYear
          ? `
        <tr class="study-year-row">
          <td colspan="8">${escapeHtml(year)}</td>
        </tr>`
          : "";
      currentYear = year;

      return `${yearMarkup}
        <tr class="study-deal-row" style="${getStudyDealCompanyStyle(deal.company)}">
          <td>
            <span class="study-company-badge" style="${getStudyDealCompanyStyle(deal.company)}">${escapeHtml(deal.company)}</span>
          </td>
          <td class="study-deal-title-cell">
            <button type="button" class="study-deal-title-button" data-study-data-center-deal="${escapeHtml(deal.id)}">
              <strong>${escapeHtml(deal.title)}</strong>
              <span aria-hidden="true">ⓘ</span>
            </button>
            <small>${escapeHtml(deal.date)} · ${escapeHtml(deal.sourceNote || "")}</small>
          </td>
          <td>
            <strong>${escapeHtml(deal.capacity || "-")}</strong>
            <small>${escapeHtml(deal.amount || "-")}</small>
          </td>
          <td>
            <div class="study-partner-list">${partnerMarkup || "-"}</div>
          </td>
          <td>${escapeHtml(deal.location || "-")}</td>
          <td>
            <span class="study-status-pill study-status-${escapeHtml(statusMeta.tone)}">${escapeHtml(statusMeta.label)}</span>
            <small class="study-deal-note">${escapeHtml(deal.construction || "-")}</small>
          </td>
          <td>
            <strong>${escapeHtml(deal.dcType || "-")}</strong>
            <small>${escapeHtml(deal.equipment || "-")}</small>
          </td>
          <td>
            <div class="study-source-list">${sourceMarkup || "-"}</div>
          </td>
        </tr>`;
    })
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview study-overview study-data-center-overview">
      <section class="us-panel study-panel study-data-center-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>AI Data Center Deals</h2>
            <p>2025년 이후 GOOGL, AMZN, META, MSFT, OpenAI, Anthropic의 AI 데이터센터·전력·컴퓨트 capacity 딜을 정리합니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="us-price-updated">Updated ${escapeHtml(studyDataCenterDeals.updatedAt || "-")}</div>
          </div>
        </div>
        ${renderStudyDataCenterCapacityOutlook()}
        ${renderStudyDataCenterMetricBridge()}
        ${renderStudyDataCenterBuildSummary(companyOptions, buildRows)}
        <div class="study-kpi-grid study-data-center-kpi-grid">
          <article class="study-kpi-card">
            <span>Tracked deals</span>
            <strong>${allDeals.length}</strong>
            <small>${companyOptions.length - 1} companies</small>
          </article>
          <article class="study-kpi-card study-kpi-card-green">
            <span>Online / construction</span>
            <strong>${liveCount + constructionCount}</strong>
            <small>${liveCount} operational · ${constructionCount} under construction</small>
          </article>
          <article class="study-kpi-card">
            <span>Dated new capacity</span>
            <strong>${formatStudyCapacityGw(scheduledCapacityTotal)}</strong>
            <small>${escapeHtml(scheduleRange)} 공개 최소치 · ${studyDataCenterDeals.buildSchedule?.events?.length || 0} events</small>
          </article>
        </div>
        <div class="market-trend-meta study-data-center-note">
          <span>${escapeHtml(studyDataCenterDeals.scope || "")}</span>
        </div>
        <div class="study-deal-filter-row">
          <div class="study-deal-control-group">
            <span>Company</span>
            <div class="study-deal-chip-row">${companyFilterMarkup}</div>
          </div>
          <div class="study-deal-control-group">
            <span>Sort</span>
            <div class="study-deal-chip-row">${sortMarkup}</div>
          </div>
          <div class="study-status-legend">${legendMarkup}</div>
        </div>
        <div class="study-deal-table-wrap">
          <table class="study-deal-table">
            <thead>
              <tr>
                <th>회사</th>
                <th>딜 / 발표일</th>
                <th>GW / 금액</th>
                <th>파트너</th>
                <th>위치</th>
                <th>착공 현황</th>
                <th>전력·장비 / 형태</th>
                <th>출처</th>
              </tr>
            </thead>
            <tbody>${rowMarkup}</tbody>
          </table>
        </div>
      </section>
      <dialog class="study-data-center-dialog" data-study-data-center-dialog>
        <div class="study-data-center-dialog-head">
          <strong>Data Center 근거 상세</strong>
          <button type="button" class="study-data-center-dialog-close" data-study-data-center-dialog-close aria-label="닫기">×</button>
        </div>
        <div class="study-data-center-dialog-body" data-study-data-center-dialog-body></div>
      </dialog>
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-study-data-center-company]").forEach((button) => {
    button.addEventListener("click", () => {
      state.studyDataCenterCompany = button.dataset.studyDataCenterCompany || "All";
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-study-data-center-sort]").forEach((button) => {
    button.addEventListener("click", () => {
      state.studyDataCenterSort = button.dataset.studyDataCenterSort || "dateDesc";
      render();
    });
  });

  bindStudyDataCenterDetails();
  const outlookChart = createStudyDataCenterCapacityOutlookChart(
    usOverviewRoot.querySelector('[data-study-chart="data-center-capacity-outlook"]'),
  );
  bindStudyDataCenterCapacityOutlookChart(outlookChart);
  createStudyDataCenterBuildChart(usOverviewRoot.querySelector('[data-study-chart="data-center-build"]'), companyOptions, buildRows);
}

function renderIndexTrendOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const marketUpdatedAt = marketPriceData.updatedAt || "-";
  const marketTrendBounds = getMarketTrendBounds();
  const marketTrendStartValue = state.marketTrendCustomStart || "";
  const marketTrendEndValue = state.marketTrendCustomEnd || "";
  const marketTrendRangeMarkup = (marketPriceData.ranges ?? [])
    .map(
      (range) => `
        <button
          type="button"
          class="m7-range-chip${state.marketTrendRange === range.key ? " active" : ""}"
          data-market-trend-range="${range.key}"
        >
          ${range.label}
        </button>`,
    )
    .join("");
  const marketTrendIndexMarkup = MARKET_PRICE_TREND_INDEX_OPTIONS.map(
    (item) => `
      <button
        type="button"
        class="total-series-chip${state.marketTrendIndex === item.key ? " active" : ""}"
        data-market-trend-index="${item.key}"
      >
        ${item.label}
      </button>`,
  ).join("");
  const marketTrendItem = marketPriceData.items?.[state.marketTrendIndex];
  const marketTrendCloseOnly = Boolean(marketTrendItem?.closeOnly);
  const marketTrendChartTypeMarkup = MARKET_TREND_PRICE_CHART_TYPES.map(
    (chartType) => `
      <button
        type="button"
        class="total-series-chip${(marketTrendCloseOnly ? "line" : state.marketTrendChartType) === chartType.key ? " active" : ""}"
        data-market-trend-chart-type="${chartType.key}"
        aria-pressed="${(marketTrendCloseOnly ? "line" : state.marketTrendChartType) === chartType.key}"
        ${marketTrendCloseOnly && chartType.key === "candle" ? 'disabled title="Cboe 종가만 제공"' : ""}
      >
        ${chartType.label}
      </button>`,
  ).join("");
  const marketTrendChartZoomButtons = `
    <div class="market-rs-chart-zoom-controls" role="group" aria-label="Index Trend chart zoom controls">
      <button type="button" data-market-trend-chart-zoom="in" aria-label="Zoom in" title="Zoom in">+</button>
      <button type="button" data-market-trend-chart-zoom="out" aria-label="Zoom out" title="Zoom out">-</button>
      <button type="button" class="market-rs-chart-zoom-reset" data-market-trend-chart-zoom="reset">Reset</button>
    </div>
  `;
  const marketTrendSmaMarkup = MARKET_PRICE_SMA_OPTIONS.map(
    (period) => `
      <button
        type="button"
        class="total-series-chip${(state.marketTrendSmas ?? []).includes(period) ? " active" : ""}"
        data-market-trend-sma="${period}"
      >
        SMA ${period}
      </button>`,
  ).join("");
  const marketTrendGapMarkup = buildMarketTrendGapSummary()
    .map((item) => {
      const gapClass = item.gap === null ? "neutral" : Number(item.gap) >= 0 ? "positive" : "negative";
      const smaText = !Number.isFinite(item.smaValue) ? "-" : marketTrendItem?.isIndex
        ? `${item.smaValue.toFixed(2)} pt` : formatUsStockPrice(item.smaValue, 2);
      return `
        <span class="market-trend-gap-pill ${gapClass}" title="${item.date} index ${marketTrendItem?.isIndex ? `${item.indexValue?.toFixed(2)} pt` : formatUsStockPrice(item.indexValue, 2)} / SMA ${item.period} ${smaText}">
          <span>SMA ${item.period}</span>
          <strong>${formatMarketTrendGap(item.gap)}</strong>
        </span>`;
    })
    .join("");
  const marketTrendRiskMarkup = buildMarketTrendRiskSummary()
    .map(
      (item) => `
        <span class="market-trend-risk-pill ${item.tone}" title="${item.date}">
          <span>${item.label}</span>
          <strong>${item.text}</strong>
        </span>`,
    )
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview market-index-trend-overview">
      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>Index Trend & SMA</h2>
            <p>NASDAQ Composite · NASDAQ 100 · S&P 500 · Dow Jones · SOX · Russell 2000 · VKOSPI · VIXEQ · MSCI ACWI NTR USD</p>
          </div>
          <div class="us-price-controls">
            <div class="m7-range-row">${marketTrendRangeMarkup}</div>
            <div class="us-price-updated">Updated ${marketUpdatedAt}</div>
          </div>
        </div>
        <div class="total-date-row">
          <label class="total-date-field">
            <span>Start</span>
            <input
              type="date"
              data-market-trend-start
              min="${marketTrendBounds.min}"
              max="${marketTrendBounds.max}"
              value="${marketTrendStartValue}"
            />
          </label>
          <label class="total-date-field">
            <span>End</span>
            <input
              type="date"
              data-market-trend-end
              min="${marketTrendBounds.min}"
              max="${marketTrendBounds.max}"
              value="${marketTrendEndValue}"
            />
          </label>
          <div class="total-date-actions">
            <button type="button" class="total-date-button" data-market-trend-apply>Apply</button>
            <button type="button" class="total-date-button total-date-button-secondary" data-market-trend-reset>Reset</button>
          </div>
        </div>
        <div class="total-series-row total-series-row-left">
          ${marketTrendIndexMarkup}
        </div>
        <div class="total-series-row total-series-row-left">
          ${marketTrendChartTypeMarkup}
          ${marketTrendChartZoomButtons}
        </div>
        <div class="total-series-row total-series-row-left">
          ${marketTrendSmaMarkup}
        </div>
        <div class="market-trend-meta">
          <span>Coverage from ${marketTrendBounds.min || "2000-01-01"}</span>
          <span>Gap = Index / SMA - 1</span>
          ${marketTrendCloseOnly && !marketTrendItem?.msciIndexCode ? `<span><a href="${marketTrendItem.sourceUrl}" target="_blank" rel="noopener noreferrer">Cboe 공식 종가</a> · ${marketTrendItem.dates.at(-1)} · OHLC 미제공: Candle·ATR 미산출</span>` : ""}
          ${marketTrendItem?.msciIndexCode ? `<span><a href="${marketTrendItem.sourceUrl}" target="_blank" rel="noopener noreferrer">MSCI ACWI · 배당 원천세 차감 후 재투자 · USD · ${marketTrendItem.priceStatus === "official_eod" ? "MSCI 공식 EOD 종가" : marketTrendItem.providerSymbol ? `Yahoo Finance${marketTrendItem.priceStatus === "provider_snapshot" ? " · 잠정 시세" : ""}` : marketTrendItem.closeOnly ? "MSCI 공식 EOD 종가" : "Investing.com"}</a> · ${marketTrendItem.dates.at(-1)}</span>` : ""}
        </div>
        <div class="market-trend-gap-row">
          ${marketTrendGapMarkup}
        </div>
        <div class="market-trend-legend">
          <span class="market-trend-legend-item">
            <span class="market-trend-legend-swatch market-trend-legend-swatch-weak"></span>
            SMA 20 &lt; SMA 50
          </span>
          <span class="market-trend-legend-item">
            <span class="market-trend-legend-swatch market-trend-legend-swatch-full"></span>
            SMA 20 &lt; SMA 50 &lt; SMA 100
          </span>
          <span class="market-trend-legend-item">
            <span class="market-trend-legend-swatch market-trend-legend-swatch-bull"></span>
            SMA 20 &gt; SMA 50 &gt; SMA 100 &gt; SMA 200
          </span>
        </div>
        <div class="us-price-chart-wrap us-price-chart-wrap-large">
          <canvas data-market-trend="sma"></canvas>
        </div>
        <div class="market-trend-risk-block">
          <div class="market-trend-meta">
            <span>21일 ATR, 전체 고점 대비 MDD, 60D Rolling MDD, 최근 60거래일 하락폭의 ATR 배수를 각각 분리해서 봅니다.</span>
            <span>${marketTrendRiskMarkup}</span>
          </div>
          <div class="market-trend-risk-grid">
            <div class="market-trend-risk-card market-trend-risk-card-atr">
              <div class="market-trend-risk-card-head">
                <strong>21D ATR (%)</strong>
                <span>${marketTrendCloseOnly ? "OHLC 미제공" : "일중 변동성"}</span>
              </div>
              <div class="market-trend-risk-chart-wrap">
                <canvas data-market-trend="risk" data-market-trend-risk="atr"></canvas>
              </div>
            </div>
            <div class="market-trend-risk-card market-trend-risk-card-multiple">
              <div class="market-trend-risk-card-head">
                <strong>60D MDD / ATR</strong>
                <span>${marketTrendCloseOnly ? "ATR 미산출" : "최근 60거래일 고점 하락폭의 ATR 배수"}</span>
              </div>
              <div class="market-trend-risk-chart-wrap">
                <canvas data-market-trend="risk" data-market-trend-risk="multiple"></canvas>
              </div>
            </div>
            <div class="market-trend-risk-card market-trend-risk-card-drawdown">
              <div class="market-trend-risk-card-head">
                <strong>MDD from High (%)</strong>
                <span>고점 대비 하락률</span>
              </div>
              <div class="market-trend-risk-chart-wrap">
                <canvas data-market-trend="risk" data-market-trend-risk="drawdown"></canvas>
              </div>
            </div>
            <div class="market-trend-risk-card market-trend-risk-card-rolling-drawdown">
              <div class="market-trend-risk-card-head">
                <strong>60D Rolling MDD (%)</strong>
                <span>최근 60거래일 고점 대비</span>
              </div>
              <div class="market-trend-risk-chart-wrap">
                <canvas data-market-trend="risk" data-market-trend-risk="rollingDrawdown60"></canvas>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-market-trend-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.marketTrendRange = button.dataset.marketTrendRange || "3y";
      state.marketTrendCustomStart = "";
      state.marketTrendCustomEnd = "";
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-trend-index]").forEach((button) => {
    button.addEventListener("click", () => {
      state.marketTrendIndex = button.dataset.marketTrendIndex || "sp500";
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-trend-chart-type]").forEach((button) => {
    button.addEventListener("click", () => {
      const chartType = button.dataset.marketTrendChartType;
      if (!MARKET_TREND_PRICE_CHART_TYPES.some((item) => item.key === chartType)) {
        return;
      }
      state.marketTrendChartType = chartType;
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-trend-chart-zoom]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!marketTrendDetailChart) {
        return;
      }
      const action = button.dataset.marketTrendChartZoom;
      if (action === "reset" && typeof marketTrendDetailChart.resetZoom === "function") {
        marketTrendDetailChart.resetZoom();
        fitMarketTrendChartYToVisible(marketTrendDetailChart);
      } else if (action === "in") {
        zoomMarketTrendChartToLatest("in");
      } else if (action === "out") {
        zoomMarketTrendChartToLatest("out");
      }
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-trend-sma]").forEach((button) => {
    button.addEventListener("click", () => {
      const period = Number(button.dataset.marketTrendSma);
      if (!Number.isFinite(period)) {
        return;
      }
      const current = new Set(state.marketTrendSmas ?? []);
      if (current.has(period)) {
        if (current.size === 1) {
          return;
        }
        current.delete(period);
      } else {
        current.add(period);
      }
      state.marketTrendSmas = [...current].sort((a, b) => a - b);
      render();
    });
  });

  const marketTrendStartInput = usOverviewRoot.querySelector("[data-market-trend-start]");
  const marketTrendEndInput = usOverviewRoot.querySelector("[data-market-trend-end]");
  const marketTrendApplyButton = usOverviewRoot.querySelector("[data-market-trend-apply]");
  const marketTrendResetButton = usOverviewRoot.querySelector("[data-market-trend-reset]");

  if (marketTrendApplyButton && marketTrendStartInput && marketTrendEndInput) {
    marketTrendApplyButton.addEventListener("click", () => {
      const startValue = marketTrendStartInput.value || "";
      const endValue = marketTrendEndInput.value || "";
      if (startValue && endValue && startValue > endValue) {
        return;
      }
      state.marketTrendCustomStart = startValue;
      state.marketTrendCustomEnd = endValue;
      render();
    });
  }

  if (marketTrendResetButton) {
    marketTrendResetButton.addEventListener("click", () => {
      state.marketTrendCustomStart = "";
      state.marketTrendCustomEnd = "";
      render();
    });
  }

  const trendCanvas = usOverviewRoot.querySelector('[data-market-trend="sma"]');
  if (trendCanvas) {
    createMarketTrendChart(
      trendCanvas,
      state.marketTrendRange,
      state.marketTrendIndex,
      state.marketTrendCustomStart,
      state.marketTrendCustomEnd,
    );
  }

  usOverviewRoot.querySelectorAll('[data-market-trend="risk"]').forEach((trendRiskCanvas) => {
    createMarketTrendRiskChart(
      trendRiskCanvas,
      state.marketTrendRange,
      state.marketTrendIndex,
      state.marketTrendCustomStart,
      state.marketTrendCustomEnd,
    );
  });
}

function renderMarketOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const marketUpdatedAt = [marketPriceData.updatedAt, marketMacroData.updatedAt].filter(Boolean).sort().slice(-1)[0] || "-";
  const totalBounds = getTotalDashboardBounds();
  const totalStartValue = state.totalDashboardCustomStart || "";
  const totalEndValue = state.totalDashboardCustomEnd || "";
  const totalSeriesItems = getTotalDashboardSeriesItems();
  const selectedTotalBarItems = totalSeriesItems.filter(
    (item) => item.chartType === "bar" && (state.totalDashboardSelection ?? []).includes(item.key),
  );
  const curvePayload = selectedTotalBarItems.length ? buildTotalDashboardBarPayload(state.totalDashboardRange) : null;
  const curveLatest = curvePayload?.regimes.filter(Boolean).at(-1);
  const curveWindow = YIELD_CURVE_WINDOWS.find((item) => item.sessions === state.totalCurveWindow) ?? YIELD_CURVE_WINDOWS[2];
  const totalSeriesMarkup = totalSeriesItems
    .map(
      (item) => `
        <button
          type="button"
          class="total-series-chip${(state.totalDashboardSelection ?? []).includes(item.key) ? " active" : ""}"
          data-total-series="${item.key}"
        >
          <span class="total-series-dot" style="background:${item.color}"></span>
          ${item.label}
        </button>`,
    )
    .join("");
  const totalRangeMarkup = (marketMacroData.ranges ?? [])
    .map(
      (range) => `
        <button
          type="button"
          class="m7-range-chip${state.totalDashboardRange === range.key ? " active" : ""}"
          data-total-range="${range.key}"
        >
          ${range.label}
        </button>`,
    )
    .join("");
  usOverviewRoot.innerHTML = `
    <section class="market-overview market-release-comparison">
      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>Total Dashboard</h2>
            <p>Market series use Start = 100 normalized performance; YTD uses the final valid close of the prior calendar year. US and Japan yields stay on the right axis in raw percent terms.</p>
            <p>월간 지표·GDP는 확인된 미국 발표일부터 적용합니다. CPI·Core CPI·PCE·Core PCE 중 발표일 기록이 시작되기 이전의 과거 구간은 대상월 기준으로 표시합니다. 값은 최신 수정치이며, 과거에 실제 공개된 시점·수치를 복원한 백테스트용 이력은 아닙니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="m7-range-row">${totalRangeMarkup}</div>
            <div class="us-price-updated">Updated ${marketUpdatedAt}</div>
          </div>
        </div>
        <div class="total-date-row">
          <label class="total-date-field">
            <span>Start</span>
            <input
              type="date"
              data-total-start
              min="${totalBounds.min}"
              max="${totalBounds.max}"
              value="${totalStartValue}"
            />
          </label>
          <label class="total-date-field">
            <span>End</span>
            <input
              type="date"
              data-total-end
              min="${totalBounds.min}"
              max="${totalBounds.max}"
              value="${totalEndValue}"
            />
          </label>
          <div class="total-date-actions">
            <button type="button" class="total-date-button" data-total-apply>Apply</button>
            <button type="button" class="total-date-button total-date-button-secondary" data-total-reset>Reset</button>
          </div>
        </div>
        <div class="total-series-row">
          ${totalSeriesMarkup}
        </div>
        <div class="us-price-chart-wrap">
          <canvas data-market-total="overview"></canvas>
        </div>
        ${renderMacroEstimateNotes(getTotalDashboardSelectedItems(), state.totalDashboardCustomEnd)}
        ${
          selectedTotalBarItems.length
            ? `
              <section class="total-spread-panel">
                <div class="total-spread-head">
                  <div>
                    <h3>US 30Y - 10Y Spread</h3>
                    <p>30년물−10년물 · 스프레드 상승 = 스티프닝 / 하락 = 플래트닝</p>
                  </div>
                  <div class="total-curve-controls">
                    <span>국면 비교 기간</span>
                    <div class="total-curve-window" role="group" aria-label="금리 국면 비교 기간">
                      ${YIELD_CURVE_WINDOWS.map((item) => `<button type="button" data-curve-window="${item.sessions}" aria-pressed="${item.sessions === curveWindow.sessions}">${item.label}</button>`).join("")}
                    </div>
                  </div>
                </div>
                ${renderYieldCurveSummary(curveLatest)}
                <div class="total-curve-legend">
                  ${Object.entries(YIELD_CURVE_REGIMES).filter(([key]) => key !== "insufficient").map(([, item]) => `<span><i style="background:${item.color}"></i>${item.label}</span>`).join("")}
                </div>
                <div class="total-spread-chart-wrap">
                  <canvas data-market-total-spread="overview"></canvas>
                </div>
                <p class="total-curve-basis">10Y·30Y 공통 관측일 ${curveWindow.sessions}개 전 대비 · 1bp 미만 변화는 중립 · 불/베어는 채권 가격 기준 · 10Y–30Y 구간만 판정
                  <a href="https://www.cmegroup.com/articles/2024/bond-and-beyond.html" target="_blank" rel="noopener noreferrer">국면 정의</a>
                </p>
              </section>`
            : ""
        }
        ${renderDailyYieldPanels()}
        <details class="yield-decomposition-reference" ${state.yieldDkwOpen ? "open" : ""}><summary>DKW 상세 분해 · 월간 공개 참고</summary>
          ${renderYieldDecompositionPanel()}
        </details>
      </section>
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-total-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.totalDashboardRange = button.dataset.totalRange || "3y";
      state.totalDashboardCustomStart = "";
      state.totalDashboardCustomEnd = "";
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-total-series]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.totalSeries;
      if (!key) {
        return;
      }
      const current = new Set(state.totalDashboardSelection ?? []);
      if (current.has(key)) {
        if (current.size === 1) {
          return;
        }
        current.delete(key);
      } else {
        current.add(key);
      }
      state.totalDashboardSelection = [...current];
      render();
    });
  });

  const totalStartInput = usOverviewRoot.querySelector("[data-total-start]");
  const totalEndInput = usOverviewRoot.querySelector("[data-total-end]");
  const totalApplyButton = usOverviewRoot.querySelector("[data-total-apply]");
  const totalResetButton = usOverviewRoot.querySelector("[data-total-reset]");

  if (totalApplyButton && totalStartInput && totalEndInput) {
    totalApplyButton.addEventListener("click", () => {
      const startValue = totalStartInput.value || "";
      const endValue = totalEndInput.value || "";
      if (startValue && endValue && startValue > endValue) {
        return;
      }
      state.totalDashboardCustomStart = startValue;
      state.totalDashboardCustomEnd = endValue;
      render();
    });
  }

  if (totalResetButton) {
    totalResetButton.addEventListener("click", () => {
      state.totalDashboardCustomStart = "";
      state.totalDashboardCustomEnd = "";
      render();
    });
  }

  const totalCanvas = usOverviewRoot.querySelector('[data-market-total="overview"]');
  if (totalCanvas) {
    createTotalDashboardChart(totalCanvas, state.totalDashboardRange);
  }

  const totalSpreadCanvas = usOverviewRoot.querySelector('[data-market-total-spread="overview"]');
  if (totalSpreadCanvas) {
    createTotalDashboardSpreadChart(totalSpreadCanvas, state.totalDashboardRange);
  }

  usOverviewRoot.querySelectorAll("[data-curve-window]").forEach((button) => {
    button.addEventListener("click", () => {
      const sessions = Number(button.dataset.curveWindow);
      if (!YIELD_CURVE_WINDOWS.some((item) => item.sessions === sessions)) return;
      state.totalCurveWindow = sessions;
      const position = { left: window.scrollX, top: window.scrollY };
      render();
      window.scrollTo({ ...position, behavior: "instant" });
    });
  });

  usOverviewRoot.querySelectorAll("[data-daily-yield-range], [data-daily-yield-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.dailyYieldRange) state.dailyYieldRange = button.dataset.dailyYieldRange;
      if (button.dataset.dailyYieldMode) state.dailyYieldMode = button.dataset.dailyYieldMode;
      const position = { left: window.scrollX, top: window.scrollY };
      render();
      window.scrollTo({ ...position, behavior: "instant" });
    });
  });
  usOverviewRoot.querySelectorAll("[data-daily-yield]").forEach(createDailyYieldChart);
  usOverviewRoot.querySelectorAll("[data-daily-yield-component]").forEach((input) => {
    input.addEventListener("change", () => {
      const kind = input.dataset.yieldKind;
      const key = input.dataset.dailyYieldComponent;
      const stateKey = kind === "acm" ? "acmYieldHidden" : "dailyYieldHidden";
      state[stateKey] = (state[stateKey] ?? []).filter((item) => item !== key);
      if (!input.checked) state[stateKey].push(key);
      const chart = Chart.getChart(usOverviewRoot.querySelector(`[data-daily-yield="${kind}"]`));
      const index = chart?.data.datasets.findIndex((dataset) => dataset.componentKey === key);
      if (index >= 0) { chart.setDatasetVisibility(index, input.checked); chart.update("none"); }
    });
  });
  usOverviewRoot.querySelectorAll("[data-yield-range], [data-yield-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.yieldRange) state.yieldDecompositionRange = button.dataset.yieldRange;
      if (button.dataset.yieldMode) state.yieldDecompositionMode = button.dataset.yieldMode;
      const position = { left: window.scrollX, top: window.scrollY };
      render();
      window.scrollTo({ ...position, behavior: "instant" });
    });
  });
  const decompositionCanvas = usOverviewRoot.querySelector('[data-yield-decomposition="10y"]');
  if (decompositionCanvas) {
    createYieldDecompositionChart(decompositionCanvas);
  }
  usOverviewRoot.querySelector(".yield-decomposition-reference")?.addEventListener("toggle", (event) => {
    state.yieldDkwOpen = event.currentTarget.open;
    if (state.yieldDkwOpen && typeof Chart !== "undefined") Chart.getChart(decompositionCanvas)?.resize();
  });
  usOverviewRoot.querySelectorAll("[data-yield-component]").forEach((input) => {
    input.addEventListener("change", () => {
      const key = input.dataset.yieldComponent;
      state.yieldDecompositionHidden = (state.yieldDecompositionHidden ?? []).filter((item) => item !== key);
      if (!input.checked) state.yieldDecompositionHidden.push(key);
      const chart = Chart.getChart(decompositionCanvas);
      const index = chart?.data.datasets.findIndex((dataset) => dataset.componentKey === key);
      if (index >= 0) {
        chart.setDatasetVisibility(index, input.checked);
        chart.update("none");
      }
    });
  });
}

function renderMarketMacroOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const indicator = getSelectedMacroIndicator();
  const series = getSelectedMacroSeries(indicator);
  const indicators = macroIndicatorsData.indicators ?? [];
  const categories = macroIndicatorsData.categories ?? [];

  const snapshotMarkup = indicators
    .map((entry) => {
      const latestLabel = entry.latestMonth ? formatMonthLabel(entry.latestMonth) : entry.statusNote ?? "manual/source pending";
      const entryKoLabel = getMacroKoreanLabel(entry);
      const seriesMarkup = (entry.series ?? [])
        .map((item) => {
          const latestRelease = item.latestRelease ?? null;
          const itemKoLabel = getMacroKoreanLabel(item);
          const itemKoNote = getMacroKoreanNote(item);
          const chartKind = getMacroSeriesChartKind(item);
          const estimateLabel = item.yoyEstimates?.[item.latestDate] ? " 추정" : "";
          const primaryValue =
            chartKind === "yoy"
              ? formatMacroChangePercent(item.yoyPct)
              : chartKind === "mom_change"
                ? formatMacroDeltaValue(item.unit, item.deltaValue)
                : formatMacroIndicatorValue(item.unit, item.latestValue);
          const primaryLabel = getMacroChartKindLabel(chartKind);
          if (!item.latestDate || !Number.isFinite(Number(item.latestValue))) {
            return `
              <div class="macro-snapshot-stat">
                <span>${item.label}${itemKoLabel ? `<em class="macro-ko-label">${itemKoLabel}</em>` : ""}</span>
                <strong>Pending</strong>
                <small>${entry.statusNote ?? "manual/source pending"}</small>
              </div>
            `;
          }
          return `
            <div class="macro-snapshot-stat">
              <span>${item.label}${itemKoLabel ? `<em class="macro-ko-label">${itemKoLabel}</em>` : ""}</span>
              <strong>${primaryValue}${chartKind === "yoy" ? estimateLabel : ""}</strong>
              <small>${primaryLabel} focus | raw ${formatMacroIndicatorValue(item.unit, item.latestValue)}</small>
              <small>MoM ${formatMacroChangePercent(item.momPct)} | YoY ${formatMacroChangePercent(item.yoyPct)}${estimateLabel}</small>
              <small>${latestRelease ? `Released ${latestRelease.releaseDate ?? "-"} | ${getMacroReleaseBasis(item, latestRelease)}` : "release date pending"}</small>
              <small>${latestRelease ? `Actual ${latestRelease.actual ?? "-"} / Cons ${latestRelease.consensus ?? "-"} / Surprise ${latestRelease.surprise ?? "-"}` : "consensus pending"}</small>
              ${itemKoNote ? `<small class="macro-ko-note">${itemKoNote}</small>` : ""}
            </div>
          `;
        })
        .join("");
      return `
        <article class="macro-snapshot-card">
          <div class="macro-snapshot-head">
            <div>
              <h3>${entry.title}${entryKoLabel ? `<em class="macro-ko-label macro-ko-label-title">${entryKoLabel}</em>` : ""}</h3>
              <p>${entry.category}</p>
            </div>
            <span class="macro-status-pill ${entry.status === "manual" ? "manual" : "auto"}">${entry.status === "manual" ? "Manual" : "Auto"}</span>
          </div>
          <p class="macro-snapshot-date">Latest ${latestLabel}</p>
          <div class="macro-snapshot-stats">${seriesMarkup}</div>
        </article>
      `;
    })
    .join("");

  const coverageRows = indicators
    .map(
      (entry) => `
        <tr>
          <td>${entry.title}</td>
          <td>${entry.availableStartMonth ?? entry.startMonth ?? "-"}</td>
          <td>${entry.sourceLabel ?? "-"}</td>
          <td>${entry.status === "manual" ? (entry.statusNote ?? "manual/source pending") : "ready"}</td>
        </tr>
      `,
    )
    .join("");

  const categoryMarkup = categories
    .map(
      (entry) => `
        <article class="macro-category-card">
          <h3>${entry.label}</h3>
          <div class="macro-category-list">
            ${(entry.items ?? []).map((item) => `<span class="market-rs-chip">${item}</span>`).join("")}
          </div>
        </article>
      `,
    )
    .join("");

  const indicatorOptions = indicators
    .map((entry) => {
      const koLabel = getMacroKoreanLabel(entry);
      return `<option value="${entry.key}"${entry.key === indicator?.key ? " selected" : ""}>${entry.title}${koLabel ? ` (${koLabel})` : ""}</option>`;
    })
    .join("");

  const seriesChips = (indicator?.series ?? [])
    .map(
      (item) => {
        const koLabel = getMacroKoreanLabel(item);
        return `
          <button
            type="button"
            class="market-rs-chip macro-series-chip${item.key === series?.key ? " active" : ""}"
            data-macro-series="${item.key}"
          >${item.label}${koLabel ? `<span>${koLabel}</span>` : ""}</button>
        `;
      },
    )
    .join("");

  const selectedChartKind = getMacroSeriesChartKind(series);
  const selectedKoLabel = getMacroKoreanLabel(series);
  const selectedKoNote = getMacroKoreanNote(series);
  const selectedReleaseBasis = getMacroReleaseBasis(series);
  const selectedYoyEstimate = series?.yoyEstimates?.[series.latestDate];

  const chartMetaMarkup =
    indicator && series
      ? `
        <div class="macro-chart-metrics">
          <div class="market-rs-metric">
            <span>Chart View</span>
            <strong>${getMacroChartKindLabel(selectedChartKind)}</strong>
          </div>
          <div class="market-rs-metric">
            <span>YoY${selectedYoyEstimate ? " (추정)" : ""}</span>
            <strong>${formatMacroChangePercent(series.yoyPct)}</strong>
          </div>
          <div class="market-rs-metric">
            <span>MoM</span>
            <strong>${formatMacroChangePercent(series.momPct)}</strong>
          </div>
          <div class="market-rs-metric">
            <span>Actual</span>
            <strong>${series.latestRelease?.actual ?? formatMacroIndicatorValue(series.unit, series.latestValue)}</strong>
          </div>
          <div class="market-rs-metric">
            <span>Consensus</span>
            <strong>${series.latestRelease?.consensus ?? "-"}</strong>
          </div>
          <div class="market-rs-metric">
            <span>Surprise</span>
            <strong>${series.latestRelease?.surprise ?? "-"}</strong>
          </div>
          <div class="market-rs-metric">
            <span>Release Date</span>
            <strong>${series.latestRelease?.releaseDate ?? "-"}</strong>
          </div>
          <div class="market-rs-metric">
            <span>Release Basis</span>
            <strong>${selectedReleaseBasis}</strong>
          </div>
          <div class="market-rs-metric">
            <span>Coverage</span>
            <strong>${state.macroHistoryMode === "common" ? "2016-01+" : indicator.availableStartMonth ?? indicator.startMonth ?? "-"}</strong>
          </div>
        </div>
      `
      : "";

  const releaseRows = (series?.releaseHistory ?? [])
    .slice()
    .reverse()
    .map(
      (row) => `
        <tr>
          <td>${row.releaseDate}</td>
          <td>${row.reference ?? "-"}</td>
          <td>${row.actual ?? "-"}</td>
          <td>${row.consensus ?? "-"}</td>
          <td>${row.previous ?? "-"}</td>
          <td>${getMacroReleaseBasis(series, row)}</td>
          <td>${row.surprise ?? "-"}</td>
        </tr>
      `,
    )
    .join("");

  const chartBodyMarkup =
    indicator?.status === "manual" || !series?.dates?.length
      ? `
        <div class="market-rs-empty macro-pending-state">
          <strong>${indicator?.title ?? "Selected indicator"}</strong>
          <span>${indicator?.statusNote ?? "manual/source pending"}</span>
          <a href="${indicator?.sourceUrl ?? "#"}" target="_blank" rel="noreferrer">Open source page</a>
        </div>
      `
      : `
        <div class="chart-wrap macro-chart-wrap">
          <canvas data-macro-indicator-chart></canvas>
        </div>
        <p class="market-rs-chart-caption">
          ${indicator?.title ?? "-"} / ${series?.label ?? "-"}${selectedKoLabel ? ` (${selectedKoLabel})` : ""} / ${getMacroChartKindLabel(selectedChartKind)} / ${state.macroHistoryMode === "common" ? "2016-01+ common view" : "full history"}
        </p>
        ${selectedKoNote ? `<p class="macro-ko-chart-note">${selectedKoNote}</p>` : ""}
        ${selectedYoyEstimate ? `<p class="macro-ko-chart-note" data-macro-estimate-note>${escapeHtml(selectedYoyEstimate.note)} <a href="${escapeHtml(selectedYoyEstimate.methodologyUrl)}" target="_blank" rel="noopener noreferrer">산출 근거</a></p>` : ""}
        <div class="macro-release-table-wrap">
          <div class="us-section-head macro-release-head">
            <div>
              <h3>Actual vs Consensus</h3>
              <p>Release basis: ${selectedReleaseBasis}. CPI/PCE/PPI 같은 물가지표 발표 서프라이즈는 시장에서 MoM 컨센서스를 특히 크게 봅니다.</p>
            </div>
          </div>
          <div class="macro-release-chart-wrap">
            <canvas data-macro-release-chart></canvas>
          </div>
          <table class="macro-coverage-table macro-release-table">
            <thead>
              <tr>
                <th>Release</th>
                <th>Ref</th>
                <th>Actual</th>
                <th>Cons</th>
                <th>Prev</th>
                <th>Basis</th>
                <th>Surprise</th>
              </tr>
            </thead>
            <tbody>${releaseRows || '<tr><td colspan="7">Release history pending.</td></tr>'}</tbody>
          </table>
        </div>
      `;
  const macroDashboardItems = getMacroDashboardItems();
  const macroDashboardRangeSource = (marketMacroData.ranges ?? []).length ? marketMacroData.ranges : marketPriceData.ranges ?? [];
  const macroDashboardBounds = getMacroDashboardBounds();
  const macroDashboardStartValue = state.macroDashboardCustomStart || "";
  const macroDashboardEndValue = state.macroDashboardCustomEnd || "";
  const macroDashboardRangeMarkup = macroDashboardRangeSource
    .map(
      (range) => `
        <button
          type="button"
          class="m7-range-chip${state.macroDashboardRange === range.key ? " active" : ""}"
          data-macro-dashboard-range="${range.key}"
        >${range.label}</button>
      `,
    )
    .join("");
  const macroDashboardSelectorMarkup = macroDashboardItems
    .map(
      (item) => `
        <button
          type="button"
          class="market-rs-chip macro-dashboard-chip${state.macroDashboardSelection.includes(item.key) ? " active" : ""}"
          data-macro-dashboard-series="${item.key}"
        >
          <span class="macro-series-dot" style="background:${item.color}"></span>
          ${item.label}
        </button>
      `,
    )
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview market-release-comparison">
      <section class="us-panel macro-panel macro-dashboard-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>Macro Total Dashboard</h2>
            <p class="macro-clean-copy">미국 기준금리, 명목금리, 실질금리, S&P500, 인플레, 고용, 원자재, ISM을 한 그래프에서 비교합니다.</p>
            <p>Rates and macro indicators use the right axes; S&P500 and commodities are normalized to 100 on the left axis.</p>
          </div>
          <div class="m7-range-row">${macroDashboardRangeMarkup}</div>
        </div>
        <div class="macro-dashboard-note">
          <span>실질금리 = US 5Y - 5Y 기대 인플레이션(T5YIE)</span>
          <span>좌측축: 주식/원자재 Start=100</span>
          <span>우측축: 금리/인플레/고용률 %</span>
          <span>ISM축: 50 기준 확산지수</span>
          <span>월간 지표·GDP: 미국 발표일 기준 · 다음 발표까지 유지</span>
          <span>발표일 미확인 구간 제외 · 최신 수정치 사용(당시 발표치 복원 아님)</span>
        </div>
        <div class="total-date-row">
          <label class="total-date-field">
            <span>Start</span>
            <input
              type="date"
              data-macro-dashboard-start
              min="${macroDashboardBounds.min}"
              max="${macroDashboardBounds.max}"
              value="${macroDashboardStartValue}"
            />
          </label>
          <label class="total-date-field">
            <span>End</span>
            <input
              type="date"
              data-macro-dashboard-end
              min="${macroDashboardBounds.min}"
              max="${macroDashboardBounds.max}"
              value="${macroDashboardEndValue}"
            />
          </label>
          <div class="total-date-actions">
            <button type="button" class="total-date-button" data-macro-dashboard-apply>Apply</button>
            <button type="button" class="total-date-button total-date-button-secondary" data-macro-dashboard-reset>Reset</button>
          </div>
        </div>
        <div class="total-series-row total-series-row-left macro-dashboard-series-row">${macroDashboardSelectorMarkup}</div>
        <div class="macro-dashboard-chart-wrap">
          <canvas data-macro-dashboard-chart></canvas>
        </div>
        ${renderMacroEstimateNotes(macroDashboardItems.filter((item) => state.macroDashboardSelection.includes(item.key)), state.macroDashboardCustomEnd)}
      </section>

      <section class="us-panel macro-panel">
        <div class="us-section-head">
          <div>
            <h2>Historical Chart</h2>
            <p class="macro-clean-copy">CPI, PCE, PPI처럼 추세가 중요한 지표는 YoY 중심으로 보고, 실업률과 PMI처럼 레벨이 중요한 지표는 레벨로 봅니다.</p>
            <p>개별 지표는 각 지표별 전체 기간 또는 공통 시작월 2016-01 이후 구간으로 볼 수 있습니다.</p>
          </div>
        </div>
        <div class="market-rs-controls macro-chart-controls">
          <label class="macro-control-field">
            <span class="market-rs-control-label">Indicator</span>
            <select id="macro-indicator-select" class="macro-select">${indicatorOptions}</select>
          </label>
          <div>
            <span class="market-rs-control-label">History</span>
            <div class="market-rs-chip-row">
              <button type="button" class="market-rs-chip${state.macroHistoryMode === "common" ? " active" : ""}" data-macro-mode="common">2016-01+</button>
              <button type="button" class="market-rs-chip${state.macroHistoryMode === "full" ? " active" : ""}" data-macro-mode="full">Full History</button>
            </div>
          </div>
          <div>
            <span class="market-rs-control-label">Series</span>
            <div class="market-rs-chip-row">${seriesChips}</div>
          </div>
        </div>
        ${chartMetaMarkup}
        ${chartBodyMarkup}
      </section>

      <section class="us-panel macro-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>Latest Macro Snapshot</h2>
            <p class="macro-clean-copy">최신 발표월 기준 YoY/MoM, 실제치, 컨센서스, 서프라이즈를 빠르게 확인합니다.</p>
            <p>미국 투자자들이 매달 확인하는 핵심 매크로 지표 10개를 최신 발표월 기준으로 빠르게 확인합니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="us-price-updated">Updated ${macroIndicatorsData.updatedAt ? formatKstDateTime(macroIndicatorsData.updatedAt) : "-"}</div>
          </div>
        </div>
        <div class="macro-snapshot-grid">${snapshotMarkup}</div>
      </section>

      <section class="macro-panel-grid macro-indicator-grid">
        <article class="us-panel">
          <div class="us-section-head">
            <div>
              <h2>Release Coverage</h2>
              <p class="macro-clean-copy">사용 가능 시작월, 데이터 소스, 자동/수동 업데이트 상태를 확인합니다.</p>
              <p>사용 가능 시작월, 데이터 소스, 자동/수동 업데이트 상태를 한 번에 확인합니다.</p>
            </div>
          </div>
          <div class="macro-coverage-table-wrap">
            <table class="macro-coverage-table">
              <thead>
                <tr>
                  <th>Indicator</th>
                  <th>Start</th>
                  <th>Source</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>${coverageRows}</tbody>
            </table>
          </div>
        </article>

        <article class="us-panel">
          <div class="us-section-head">
            <div>
              <h2>Category Grouping</h2>
              <p class="macro-clean-copy">인플레이션, 노동, 수요, 경기순환, 금리민감 지표로 묶었습니다.</p>
              <p>인플레이션, 노동, 수요, 경기순환, 금리민감도로 매크로 지표를 묶었습니다.</p>
            </div>
          </div>
          <div class="macro-category-grid">${categoryMarkup}</div>
        </article>
      </section>
    </section>
  `;

  usOverviewRoot.querySelector("#macro-indicator-select")?.addEventListener("change", (event) => {
    state.macroIndicatorKey = event.target.value;
    const nextIndicator = getSelectedMacroIndicator();
    state.macroSeriesKey = nextIndicator?.series?.[0]?.key ?? "";
    render();
  });

  usOverviewRoot.querySelectorAll("[data-macro-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.macroHistoryMode = button.dataset.macroMode;
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-macro-series]").forEach((button) => {
    button.addEventListener("click", () => {
      state.macroSeriesKey = button.dataset.macroSeries;
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-macro-dashboard-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.macroDashboardRange = button.dataset.macroDashboardRange || "3y";
      state.macroDashboardCustomStart = "";
      state.macroDashboardCustomEnd = "";
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-macro-dashboard-series]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.macroDashboardSeries;
      if (!key) {
        return;
      }
      const selected = new Set(state.macroDashboardSelection);
      if (selected.has(key)) {
        selected.delete(key);
      } else {
        selected.add(key);
      }
      state.macroDashboardSelection = [...selected];
      render();
    });
  });

  const macroDashboardStartInput = usOverviewRoot.querySelector("[data-macro-dashboard-start]");
  const macroDashboardEndInput = usOverviewRoot.querySelector("[data-macro-dashboard-end]");
  const macroDashboardApplyButton = usOverviewRoot.querySelector("[data-macro-dashboard-apply]");
  const macroDashboardResetButton = usOverviewRoot.querySelector("[data-macro-dashboard-reset]");

  if (macroDashboardApplyButton && macroDashboardStartInput && macroDashboardEndInput) {
    macroDashboardApplyButton.addEventListener("click", () => {
      const startValue = macroDashboardStartInput.value || "";
      const endValue = macroDashboardEndInput.value || "";
      if (startValue && endValue && startValue > endValue) {
        return;
      }
      state.macroDashboardCustomStart = startValue;
      state.macroDashboardCustomEnd = endValue;
      render();
    });
  }

  if (macroDashboardResetButton) {
    macroDashboardResetButton.addEventListener("click", () => {
      state.macroDashboardCustomStart = "";
      state.macroDashboardCustomEnd = "";
      render();
    });
  }

  const macroDashboardCanvas = usOverviewRoot.querySelector("[data-macro-dashboard-chart]");
  if (macroDashboardCanvas) {
    createMacroDashboardChart(macroDashboardCanvas, state.macroDashboardRange);
  }

  if (indicator?.status !== "manual" && series?.dates?.length) {
    const canvas = usOverviewRoot.querySelector("[data-macro-indicator-chart]");
    if (canvas) {
      createMacroIndicatorChart(canvas, indicator, series, state.macroHistoryMode);
    }
    const releaseCanvas = usOverviewRoot.querySelector("[data-macro-release-chart]");
    if (releaseCanvas) {
      createMacroReleaseChart(releaseCanvas, series);
    }
  }
}

function renderMarketFxCommoditiesOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const rangeSource = (marketMacroData.ranges ?? []).length ? marketMacroData.ranges : marketPriceData.ranges ?? [];
  const marketUpdatedAt = marketMacroData.updatedAt || marketPriceData.updatedAt || "-";
  const macroPanels = [
    { key: "fx_dashboard", canvas: "fx_dashboard", className: "macro-panel-wide" },
    { key: "energy", canvas: "energy", className: "" },
    { key: "natural_gas", canvas: "natural_gas", className: "" },
    { key: "metals", canvas: "metals", className: "" },
    { key: "strategic", canvas: "strategic", className: "macro-panel-wide" },
    { key: "food", canvas: "food", className: "macro-panel-wide" },
  ]
    .map(({ key, canvas, className }) => {
      const panel = getMarketMacroPanel(key);
      if (!panel) {
        return "";
      }
      const selectedSeries = new Set(getMarketMacroSelection(key));
      const customRange = getMarketMacroCustomRange(key);
      const isFxPanel = key === "fx_dashboard";
      const seriesChips = Object.entries(panel.series ?? {})
        .map(
          ([seriesKey, item]) => `
            <button
              type="button"
              class="m7-range-chip macro-dashboard-chip${selectedSeries.has(seriesKey) ? " active" : ""}"
              data-market-macro-series="${seriesKey}"
              data-market-macro-panel="${key}"
            >
              <i class="macro-series-dot" style="background:${item.color}"></i>
              ${item.name}
            </button>`,
        )
        .join("");
      const fxCurrencyOptions = (selectedCurrency, disabledCurrency) => FX_CURRENCY_OPTIONS
        .map((option) => `
          <option value="${option.key}"${option.key === selectedCurrency ? " selected" : ""}${option.key === disabledCurrency ? " disabled" : ""}>
            ${option.label} · ${option.name}
          </option>
        `)
        .join("");
      const fxPairControls = `
        <div class="fx-pair-controls">
          <label class="fx-pair-field">
            <span>기준 통화</span>
            <select data-fx-base-currency>
              ${fxCurrencyOptions(state.fxBaseCurrency, state.fxQuoteCurrency)}
            </select>
          </label>
          <span class="fx-pair-divider" aria-hidden="true">/</span>
          <label class="fx-pair-field">
            <span>비교 통화</span>
            <select data-fx-quote-currency>
              ${fxCurrencyOptions(state.fxQuoteCurrency, state.fxBaseCurrency)}
            </select>
          </label>
          <div class="fx-pair-reading">
            <strong>${state.fxBaseCurrency} / ${state.fxQuoteCurrency}</strong>
            <span>100 위 = ${state.fxBaseCurrency} 강세 · 100 아래 = ${state.fxBaseCurrency} 약세</span>
          </div>
        </div>
      `;
      const customDateMarkup = `
            <div class="total-date-row market-macro-date-row">
              <label class="total-date-field">
                Start
                <input type="date" value="${customRange.start || ""}" data-market-macro-custom-start="${key}">
              </label>
              <label class="total-date-field">
                End
                <input type="date" value="${customRange.end || ""}" data-market-macro-custom-end="${key}">
              </label>
              <div class="total-date-actions">
                <button type="button" class="total-date-button" data-market-macro-custom-apply="${key}">Apply</button>
                <button type="button" class="total-date-button total-date-button-secondary" data-market-macro-custom-reset="${key}">Reset</button>
              </div>
            </div>
          `;
      return `
        <article class="cloud-panel macro-panel ${className}">
          <div class="us-panel-head">
            <div>
              <h3>${isFxPanel ? "FX Relative Strength" : panel.title}</h3>
              <p>${isFxPanel ? "선택한 기준 통화의 비교 통화 대비 강도를 선택 기간 첫 거래일 100으로 표시합니다." : panel.subtitle}</p>
            </div>
            <div class="m7-range-row">
              ${rangeSource
                .map(
                  (range) => `
                    <button
                      type="button"
                      class="m7-range-chip${getMarketMacroRange(key) === range.key ? " active" : ""}"
                      data-market-macro-range="${range.key}"
                      data-market-macro-panel="${key}"
                    >
                      ${range.label}
                    </button>`,
                )
                .join("")}
            </div>
          </div>
          <div class="macro-panel-meta">
            <span>${panel.source ?? ""}</span>
            <span>${isFxPanel ? "Selected period start = 100" : panel.mode === "normalized" ? "Normalized view" : "Raw level"}</span>
          </div>
          ${isFxPanel ? fxPairControls : `<div class="market-macro-series-row">${seriesChips}</div>`}
          ${customDateMarkup}
          <div class="macro-chart-wrap">
            <canvas data-market-macro="${canvas}"></canvas>
          </div>
        </article>
      `;
    })
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview">
      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>FX & Commodities</h2>
            <p>Select any base and comparison currency for relative-strength tracking, alongside energy, metals, and strategic commodity prices.</p>
          </div>
          <div class="us-price-controls">
            <div class="us-price-updated">Updated ${marketUpdatedAt}</div>
          </div>
        </div>
        <div class="macro-panel-grid">
          ${macroPanels}
        </div>
      </section>
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-market-macro-range]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.marketMacroPanel;
      const rangeKey = button.dataset.marketMacroRange || marketMacroData.defaultRange || "max";
      if (!panelKey) {
        return;
      }
      state.marketMacroRanges = {
        ...state.marketMacroRanges,
        [panelKey]: rangeKey,
      };
      state.marketMacroCustomRanges = {
        ...state.marketMacroCustomRanges,
        [panelKey]: { start: "", end: "" },
      };
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-macro-custom-apply]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.marketMacroCustomApply;
      if (!panelKey) {
        return;
      }
      const startInput = usOverviewRoot.querySelector(`[data-market-macro-custom-start="${panelKey}"]`);
      const endInput = usOverviewRoot.querySelector(`[data-market-macro-custom-end="${panelKey}"]`);
      const start = startInput?.value || "";
      const end = endInput?.value || "";
      if (start && end && start > end) {
        return;
      }
      state.marketMacroCustomRanges = {
        ...state.marketMacroCustomRanges,
        [panelKey]: { start, end },
      };
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-macro-custom-reset]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.marketMacroCustomReset;
      if (!panelKey) {
        return;
      }
      state.marketMacroCustomRanges = {
        ...state.marketMacroCustomRanges,
        [panelKey]: { start: "", end: "" },
      };
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-macro-series]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.marketMacroPanel;
      const seriesKey = button.dataset.marketMacroSeries;
      if (!panelKey || !seriesKey) {
        return;
      }
      const selected = new Set(getMarketMacroSelection(panelKey));
      if (selected.has(seriesKey)) {
        if (selected.size <= 1) {
          return;
        }
        selected.delete(seriesKey);
      } else {
        selected.add(seriesKey);
      }
      state.marketMacroSelections = {
        ...state.marketMacroSelections,
        [panelKey]: [...selected],
      };
      render();
    });
  });

  const fxBaseSelect = usOverviewRoot.querySelector("[data-fx-base-currency]");
  const fxQuoteSelect = usOverviewRoot.querySelector("[data-fx-quote-currency]");
  if (fxBaseSelect) {
    fxBaseSelect.addEventListener("change", () => {
      const nextCurrency = fxBaseSelect.value;
      if (nextCurrency === state.fxQuoteCurrency) {
        state.fxQuoteCurrency = state.fxBaseCurrency;
      }
      state.fxBaseCurrency = nextCurrency;
      render();
    });
  }
  if (fxQuoteSelect) {
    fxQuoteSelect.addEventListener("change", () => {
      const nextCurrency = fxQuoteSelect.value;
      if (nextCurrency === state.fxBaseCurrency) {
        state.fxBaseCurrency = state.fxQuoteCurrency;
      }
      state.fxQuoteCurrency = nextCurrency;
      render();
    });
  }

  ["fx_dashboard", "energy", "natural_gas", "metals", "strategic", "food"].forEach((panelKey) => {
    const canvas = usOverviewRoot.querySelector(`[data-market-macro="${panelKey}"]`);
    if (canvas) {
      createMarketMacroChart(canvas, panelKey, getMarketMacroRange(panelKey));
    }
  });
}

function bindMarketMacroPanelControls(panelKeys) {
  usOverviewRoot.querySelectorAll("[data-market-macro-range]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.marketMacroPanel;
      const rangeKey = button.dataset.marketMacroRange || marketMacroData.defaultRange || "max";
      if (!panelKey) {
        return;
      }
      state.marketMacroRanges = {
        ...state.marketMacroRanges,
        [panelKey]: rangeKey,
      };
      state.marketMacroCustomRanges = {
        ...state.marketMacroCustomRanges,
        [panelKey]: { start: "", end: "" },
      };
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-macro-custom-apply]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.marketMacroCustomApply;
      if (!panelKey) {
        return;
      }
      const startInput = usOverviewRoot.querySelector(`[data-market-macro-custom-start="${panelKey}"]`);
      const endInput = usOverviewRoot.querySelector(`[data-market-macro-custom-end="${panelKey}"]`);
      const start = startInput?.value || "";
      const end = endInput?.value || "";
      if (start && end && start > end) {
        return;
      }
      state.marketMacroCustomRanges = {
        ...state.marketMacroCustomRanges,
        [panelKey]: { start, end },
      };
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-macro-custom-reset]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.marketMacroCustomReset;
      if (!panelKey) {
        return;
      }
      state.marketMacroCustomRanges = {
        ...state.marketMacroCustomRanges,
        [panelKey]: { start: "", end: "" },
      };
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-macro-series]").forEach((button) => {
    button.addEventListener("click", () => {
      const panelKey = button.dataset.marketMacroPanel;
      const seriesKey = button.dataset.marketMacroSeries;
      if (!panelKey || !seriesKey) {
        return;
      }
      const selected = new Set(getMarketMacroSelection(panelKey));
      if (selected.has(seriesKey)) {
        if (selected.size <= 1) {
          return;
        }
        selected.delete(seriesKey);
      } else {
        selected.add(seriesKey);
      }
      state.marketMacroSelections = {
        ...state.marketMacroSelections,
        [panelKey]: [...selected],
      };
      render();
    });
  });

  panelKeys.forEach((panelKey) => {
    const canvas = usOverviewRoot.querySelector(`[data-market-macro="${panelKey}"]`);
    if (canvas) {
      createMarketMacroChart(canvas, panelKey, getMarketMacroRange(panelKey));
    }
  });
}

function renderMarketLiquidityOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const rangeSource = (marketMacroData.ranges ?? []).length ? marketMacroData.ranges : marketPriceData.ranges ?? [];
  const marketUpdatedAt = marketMacroData.updatedAt || marketPriceData.updatedAt || "-";
  const panelKeys = ["liquidity_global_m2", "liquidity_net", "liquidity_tga", "liquidity_sofr_iorb", "liquidity_policy_2y"];
  const liquidityPanels = [
    { key: "liquidity_global_m2", canvas: "liquidity_global_m2", className: "macro-panel-wide" },
    { key: "liquidity_net", canvas: "liquidity_net", className: "" },
    { key: "liquidity_tga", canvas: "liquidity_tga", className: "" },
    { key: "liquidity_sofr_iorb", canvas: "liquidity_sofr_iorb", className: "" },
    { key: "liquidity_policy_2y", canvas: "liquidity_policy_2y", className: "" },
  ]
    .map((panelConfig) => buildMarketMacroPanelCard(panelConfig, rangeSource))
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview">
      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>Liquidity Dashboard</h2>
            <p>Bloomberg-style Global M2 proxy first, followed by Fed net liquidity, Treasury cash balance, reserve-market spread, and Fed policy versus US 2Y.</p>
          </div>
          <div class="us-price-controls">
            <div class="us-price-updated">Updated ${marketUpdatedAt}</div>
          </div>
        </div>
        <div class="macro-panel-grid">
          ${liquidityPanels}
        </div>
      </section>
    </section>
  `;

  bindMarketMacroPanelControls(panelKeys);
}

function renderMarketValuationOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const bounds = getMarketValuationBounds();
  const selected = new Set(getMarketValuationSelection());
  const rangeMarkup = (marketValuationData.ranges ?? [])
    .map(
      (range) => `
        <button
          type="button"
          class="m7-range-chip${state.marketValuationRange === range.key ? " active" : ""}"
          data-market-valuation-range="${range.key}"
        >
          ${range.label}
        </button>`,
    )
    .join("");
  const seriesMarkup = Object.entries(marketValuationData?.series ?? {})
    .map(
      ([key, item]) => `
        <button
          type="button"
          class="total-series-chip${selected.has(key) ? " active" : ""}"
          data-market-valuation-series="${key}"
        >
          <span class="total-series-dot" style="background:${item.color}"></span>
          ${item.label}
        </button>`,
    )
    .join("");
  const snapshotMarkup = Object.entries(marketValuationData?.series ?? {})
    .map(([key, item]) => {
      const lastIndex = (item.values ?? []).findLastIndex((value) => Number.isFinite(Number(value)));
      const latestValue = lastIndex >= 0 ? Number(item.values[lastIndex]) : null;
      const latestDate = lastIndex >= 0 ? item.dates?.[lastIndex] : "";
      return `
        <article class="vix-snapshot-card">
          <span class="vix-snapshot-label">${item.label}</span>
          <strong class="vix-snapshot-value">${formatValuationValue(latestValue, item.formatter)}</strong>
          <span class="vix-snapshot-date">${latestDate || "-"}</span>
        </article>`;
    })
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview">
      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>Valuation Dashboard</h2>
            <p>Shiller CAPE는 현재 S&amp;P 500 가격을 최근 10년 평균 실질 이익으로 나눈 장기 밸류에이션 지표입니다. 경기 사이클에 따른 이익 급등락을 완화해 시장이 장기 이익 대비 비싼지 싼지 확인할 때 씁니다.</p>
            <p>공식 Shiller CAPE는 월간 데이터입니다. Daily CAPE Proxy는 최신 월간 CAPE 기준에 S&amp;P 500 일간 종가 변화를 반영한 추정치이며, 공식 일간 Shiller 데이터는 아닙니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="m7-range-row">${rangeMarkup}</div>
            <div class="us-price-updated">Updated ${marketValuationData.updatedAt || "-"}</div>
          </div>
        </div>
        <div class="total-date-row">
          <label class="total-date-field">
            <span>Start</span>
            <input
              type="date"
              data-market-valuation-start
              min="${bounds.min}"
              max="${bounds.max}"
              value="${state.marketValuationCustomStart || ""}"
            />
          </label>
          <label class="total-date-field">
            <span>End</span>
            <input
              type="date"
              data-market-valuation-end
              min="${bounds.min}"
              max="${bounds.max}"
              value="${state.marketValuationCustomEnd || ""}"
            />
          </label>
          <div class="total-date-actions">
            <button type="button" class="total-date-button" data-market-valuation-apply>Apply</button>
            <button type="button" class="total-date-button total-date-button-secondary" data-market-valuation-reset>Reset</button>
          </div>
        </div>
        <div class="total-series-row">
          ${seriesMarkup}
        </div>
        <div class="vix-snapshot-grid">
          ${snapshotMarkup}
        </div>
        <div class="market-trend-meta">
          <span>Source: ${marketValuationData.source?.name ?? "Shiller data"}</span>
          <span>${marketValuationData.source?.frequency ?? "Monthly"} data</span>
          <span>Daily CAPE Proxy = S&amp;P 500 일간 종가 기반 추정치</span>
        </div>
        <div class="us-price-chart-wrap">
          <canvas data-market-valuation="overview"></canvas>
        </div>
      </section>
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-market-valuation-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.marketValuationRange = button.dataset.marketValuationRange || marketValuationData.defaultRange || "max";
      state.marketValuationCustomStart = "";
      state.marketValuationCustomEnd = "";
      render();
    });
  });

  usOverviewRoot.querySelector("[data-market-valuation-apply]")?.addEventListener("click", () => {
    const start = usOverviewRoot.querySelector("[data-market-valuation-start]")?.value || "";
    const end = usOverviewRoot.querySelector("[data-market-valuation-end]")?.value || "";
    if (start && end && start > end) {
      return;
    }
    state.marketValuationCustomStart = start;
    state.marketValuationCustomEnd = end;
    render();
  });

  usOverviewRoot.querySelector("[data-market-valuation-reset]")?.addEventListener("click", () => {
    state.marketValuationCustomStart = "";
    state.marketValuationCustomEnd = "";
    render();
  });

  usOverviewRoot.querySelectorAll("[data-market-valuation-series]").forEach((button) => {
    button.addEventListener("click", () => {
      const seriesKey = button.dataset.marketValuationSeries;
      if (!seriesKey) {
        return;
      }
      const next = new Set(getMarketValuationSelection());
      if (next.has(seriesKey)) {
        if (next.size <= 1) {
          return;
        }
        next.delete(seriesKey);
      } else {
        next.add(seriesKey);
      }
      state.marketValuationSelection = [...next];
      render();
    });
  });

  const canvas = usOverviewRoot.querySelector("[data-market-valuation='overview']");
  if (canvas) {
    createMarketValuationChart(canvas, state.marketValuationRange);
  }
}

function renderMarketVixOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const vixUpdatedAt = getMarketVixUpdatedAt();
  const familyBounds = getMarketVixBounds("family");
  const metricsBounds = getMarketVixBounds("metrics");
  const metricsRangeMarkup = (marketVixData.ranges ?? [])
    .map(
      (range) => `
        <button
          type="button"
          class="m7-range-chip${state.marketVixMetricsRange === range.key ? " active" : ""}"
          data-market-vix-metrics-range="${range.key}"
        >
          ${range.label}
        </button>`,
    )
    .join("");
  const familyRangeMarkup = (marketVixData.ranges ?? [])
    .map(
      (range) => `
        <button
          type="button"
          class="m7-range-chip${state.marketVixFamilyRange === range.key ? " active" : ""}"
          data-market-vix-family-range="${range.key}"
        >
          ${range.label}
        </button>`,
    )
    .join("");

  const snapshotMarkup = (marketVixData.snapshots ?? [])
    .map((item) => {
      if (item.key === "term-regime") {
        return `
          <article class="vix-snapshot-card vix-regime-card">
            <span class="vix-snapshot-label">${item.label}</span>
            <strong class="vix-snapshot-value">${item.value ?? "-"}</strong>
            <span class="vix-snapshot-note">M1 vs Spot ${formatVixPercent(item.change)} | M2 vs M1 ${formatVixPercent(item.changePct)}</span>
            <span class="vix-snapshot-date">${item.date || "-"}</span>
          </article>
        `;
      }
      const deltaClass = Number(item.changePct) >= 0 ? "positive" : "negative";
      return `
        <article class="vix-snapshot-card">
          <span class="vix-snapshot-label">${item.label}</span>
          <strong class="vix-snapshot-value">${formatVixLevel(item.value)}</strong>
          <span class="vix-snapshot-change ${deltaClass}">${formatVixPercent(item.changePct)}</span>
          <span class="vix-snapshot-date">${item.date || "-"}</span>
        </article>
      `;
    })
    .join("");

  const latestContractsMarkup = ((marketVixData.curve?.latestContracts ?? []) || [])
    .map(
      (contract) => `
        <article class="vix-contract-row">
          <div class="vix-contract-id">
            <strong>${contract.label || "-"}</strong>
            <span>${contract.symbol || "-"}</span>
          </div>
          <span class="vix-contract-expiry">${contract.expiration || "-"}</span>
          <strong class="vix-contract-price">${formatVixLevel(contract.price)}</strong>
        </article>
      `,
    )
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="market-overview market-vix-overview">
      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>VIX Dashboard</h2>
            <p>2018-01-01 이후 안정적으로 수집 가능한 VIX family history와 최신 CBOE settlement curve만 반영했습니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="us-price-updated">Updated ${vixUpdatedAt}</div>
          </div>
        </div>
        <div class="vix-snapshot-grid">
          ${snapshotMarkup}
        </div>
      </section>

      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>VIX Futures Term Structure</h2>
            <p>Front monthly VX settlement curve with previous trading day overlay.</p>
          </div>
          <div class="us-price-controls">
            <div class="us-price-updated">Curve ${marketVixData.curve?.latestDate || "-"}</div>
          </div>
        </div>
        <div class="vix-curve-layout">
          <div class="us-price-chart-wrap">
            <canvas data-market-vix="curve"></canvas>
          </div>
          <aside class="vix-contract-panel">
            <div class="vix-contract-panel-head">
              <div>
                <strong>Latest Settlements</strong>
                <span>VX monthly futures</span>
              </div>
              <span>${marketVixData.curve?.latestDate || "-"}</span>
            </div>
            <div class="vix-contract-list">
              ${latestContractsMarkup || '<div class="vix-contract-empty">No curve data</div>'}
            </div>
          </aside>
        </div>
      </section>

      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>Term Structure Metrics</h2>
            <p>누적된 curve history 안에서만 spot, M1, M2와 premium 흐름을 보여줍니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="m7-range-row">${metricsRangeMarkup}</div>
            <div class="us-price-updated">${marketVixData.source?.futures ?? ""}</div>
          </div>
        </div>
        <div class="total-date-row">
          <label class="total-date-field">
            <span>Start</span>
            <input
              type="date"
              data-vix-metrics-start
              min="${metricsBounds.min}"
              max="${metricsBounds.max}"
              value="${state.marketVixMetricsCustomStart || ""}"
            />
          </label>
          <label class="total-date-field">
            <span>End</span>
            <input
              type="date"
              data-vix-metrics-end
              min="${metricsBounds.min}"
              max="${metricsBounds.max}"
              value="${state.marketVixMetricsCustomEnd || ""}"
            />
          </label>
          <div class="total-date-actions">
            <button type="button" class="total-date-button" data-vix-metrics-apply>Apply</button>
            <button type="button" class="total-date-button total-date-button-secondary" data-vix-metrics-reset>Reset</button>
          </div>
        </div>
        <div class="us-price-chart-wrap">
          <canvas data-market-vix="metrics"></canvas>
        </div>
      </section>

      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>Bond Volatility & Credit Spreads</h2>
            <p>MOVE 채권 변동성 · 미국 회사채 투자등급(IG), BBB, 하이일드(HY), CCC 이하 신용스프레드</p>
          </div>
          <div class="us-price-controls">
            <div class="us-price-updated">MOVE · Yahoo Finance ^MOVE · ${marketVixData.fixedIncome?.move?.latestDate || "-"}</div>
          </div>
        </div>
        <p class="us-price-updated">스프레드는 국채 현물곡선 대비 옵션조정 가산금리(OAS)입니다. 100bp = 1%p. 실제 관측일을 표시하며 미국 채권시장 휴일과 공표 시차로 오늘 날짜와 다를 수 있습니다.</p>
        ${renderVixFixedIncomeControls("move")}
        <div class="us-price-chart-wrap">
          <canvas data-market-vix="move"></canvas>
        </div>
        <div class="vix-fixed-income-grid">${["igSpread", "bbbSpread", "hySpread", "cccSpread"].map(renderVixCreditPanel).join("")}</div>
        <p class="us-price-updated">출처: ICE Data Indices / FRED. FRED 공개 원본은 최근 3년 구간을 제공하며, 이전에 저장한 자료는 보존합니다. ICE 데이터의 재배포·상업적 이용은 별도 이용조건 확인이 필요합니다.</p>
      </section>

      <section class="us-panel us-price-panel">
        <div class="us-section-head us-price-head">
          <div>
            <h2>VIX Family History</h2>
            <p>2018-01-01 이후 수집 가능한 VIX spot 및 term index history입니다.</p>
          </div>
          <div class="us-price-controls">
            <div class="m7-range-row">${familyRangeMarkup}</div>
            <div class="us-price-updated">${marketVixData.source?.family ?? ""}</div>
          </div>
        </div>
        <div class="total-date-row">
          <label class="total-date-field">
            <span>Start</span>
            <input
              type="date"
              data-vix-family-start
              min="${familyBounds.min}"
              max="${familyBounds.max}"
              value="${state.marketVixFamilyCustomStart || ""}"
            />
          </label>
          <label class="total-date-field">
            <span>End</span>
            <input
              type="date"
              data-vix-family-end
              min="${familyBounds.min}"
              max="${familyBounds.max}"
              value="${state.marketVixFamilyCustomEnd || ""}"
            />
          </label>
          <div class="total-date-actions">
            <button type="button" class="total-date-button" data-vix-family-apply>Apply</button>
            <button type="button" class="total-date-button total-date-button-secondary" data-vix-family-reset>Reset</button>
          </div>
        </div>
        <div class="us-price-chart-wrap">
          <canvas data-market-vix="family"></canvas>
        </div>
      </section>
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-market-vix-metrics-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.marketVixMetricsRange = button.dataset.marketVixMetricsRange || marketVixData.defaultRange || "3y";
      state.marketVixMetricsCustomStart = "";
      state.marketVixMetricsCustomEnd = "";
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-vix-family-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.marketVixFamilyRange = button.dataset.marketVixFamilyRange || marketVixData.defaultRange || "3y";
      state.marketVixFamilyCustomStart = "";
      state.marketVixFamilyCustomEnd = "";
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-market-vix-fixed-income-range]").forEach((button) => {
    button.addEventListener("click", () => {
      setMarketVixFixedIncomeWindow(button.dataset.vixSeries, {
        range: button.dataset.marketVixFixedIncomeRange || getMarketVixFixedIncomeDefaultRange(button.dataset.vixSeries),
        start: "", end: "",
      });
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-vix-fixed-income-controls]").forEach((controls) => {
    const seriesKey = controls.dataset.vixFixedIncomeControls;
    const startInput = controls.querySelector("[data-vix-fixed-income-start]");
    const endInput = controls.querySelector("[data-vix-fixed-income-end]");
    controls.querySelector("[data-vix-fixed-income-apply]").addEventListener("click", () => {
      if (!startInput.checkValidity() || !endInput.checkValidity()) {
        startInput.reportValidity();
        endInput.reportValidity();
        return;
      }
      const start = startInput.value || "";
      const end = endInput.value || "";
      if (start && end && start > end) return;
      setMarketVixFixedIncomeWindow(seriesKey, { start, end });
      render();
    });
    controls.querySelector("[data-vix-fixed-income-reset]").addEventListener("click", () => {
      setMarketVixFixedIncomeWindow(seriesKey, { range: getMarketVixFixedIncomeDefaultRange(seriesKey), start: "", end: "" });
      render();
    });
  });

  const vixMetricsStartInput = usOverviewRoot.querySelector("[data-vix-metrics-start]");
  const vixMetricsEndInput = usOverviewRoot.querySelector("[data-vix-metrics-end]");
  const vixMetricsApplyButton = usOverviewRoot.querySelector("[data-vix-metrics-apply]");
  const vixMetricsResetButton = usOverviewRoot.querySelector("[data-vix-metrics-reset]");
  const vixFamilyStartInput = usOverviewRoot.querySelector("[data-vix-family-start]");
  const vixFamilyEndInput = usOverviewRoot.querySelector("[data-vix-family-end]");
  const vixFamilyApplyButton = usOverviewRoot.querySelector("[data-vix-family-apply]");
  const vixFamilyResetButton = usOverviewRoot.querySelector("[data-vix-family-reset]");

  if (vixMetricsApplyButton && vixMetricsStartInput && vixMetricsEndInput) {
    vixMetricsApplyButton.addEventListener("click", () => {
      const startValue = vixMetricsStartInput.value || "";
      const endValue = vixMetricsEndInput.value || "";
      if (startValue && endValue && startValue > endValue) {
        return;
      }
      state.marketVixMetricsCustomStart = startValue;
      state.marketVixMetricsCustomEnd = endValue;
      render();
    });
  }

  if (vixMetricsResetButton) {
    vixMetricsResetButton.addEventListener("click", () => {
      state.marketVixMetricsCustomStart = "";
      state.marketVixMetricsCustomEnd = "";
      render();
    });
  }

  if (vixFamilyApplyButton && vixFamilyStartInput && vixFamilyEndInput) {
    vixFamilyApplyButton.addEventListener("click", () => {
      const startValue = vixFamilyStartInput.value || "";
      const endValue = vixFamilyEndInput.value || "";
      if (startValue && endValue && startValue > endValue) {
        return;
      }
      state.marketVixFamilyCustomStart = startValue;
      state.marketVixFamilyCustomEnd = endValue;
      render();
    });
  }

  if (vixFamilyResetButton) {
    vixFamilyResetButton.addEventListener("click", () => {
      state.marketVixFamilyCustomStart = "";
      state.marketVixFamilyCustomEnd = "";
      render();
    });
  }

  const curveCanvas = usOverviewRoot.querySelector('[data-market-vix="curve"]');
  if (curveCanvas) {
    createMarketVixCurveChart(curveCanvas);
  }

  const metricsCanvas = usOverviewRoot.querySelector('[data-market-vix="metrics"]');
  if (metricsCanvas) {
    createMarketVixMetricsChart(metricsCanvas, state.marketVixMetricsRange);
  }

  const moveCanvas = usOverviewRoot.querySelector('[data-market-vix="move"]');
  if (moveCanvas) {
    createMarketVixFixedIncomeChart(moveCanvas, "move", getMarketVixFixedIncomeWindow("move").range);
  }

  usOverviewRoot.querySelectorAll('[data-vix-credit-chart]').forEach((canvas) => {
    const seriesKey = canvas.dataset.vixCreditChart;
    createMarketVixFixedIncomeChart(canvas, seriesKey, getMarketVixFixedIncomeWindow(seriesKey).range);
  });

  const familyCanvas = usOverviewRoot.querySelector('[data-market-vix="family"]');
  if (familyCanvas) {
    createMarketVixFamilyChart(familyCanvas, state.marketVixFamilyRange);
  }
}

function getUsMarginAdjustment(company, quarter) {
  return (company.marginAdjustments ?? []).find((adjustment) => adjustment.quarter === quarter) ?? null;
}

function buildUsAdjustedMarginSeries(company) {
  return (company.opm ?? []).map((value, index) => {
    if (!Number.isFinite(value)) {
      return null;
    }
    const adjustment = getUsMarginAdjustment(company, company.labels?.[index]);
    if (!adjustment || !Number.isFinite(adjustment.reportedImpactPp)) {
      return value;
    }
    return Number((value - adjustment.reportedImpactPp).toFixed(1));
  });
}

function buildUsMarginAdjustmentNote(company) {
  const adjustments = company.marginAdjustments ?? [];
  if (!adjustments.length) {
    return "";
  }

  const marginLabel = company.marginLabel ?? "OPM";
  const rows = adjustments
    .map((adjustment) => {
      const index = company.labels?.indexOf(adjustment.quarter) ?? -1;
      const reported = index >= 0 ? company.opm?.[index] : null;
      const adjusted = Number.isFinite(reported) && Number.isFinite(adjustment.reportedImpactPp)
        ? Number((reported - adjustment.reportedImpactPp).toFixed(1))
        : null;
      const displayQuarter = index >= 0
        ? getCompanyDisplayQuarterLabels({ ...company, labels: [adjustment.quarter] })[0]
        : adjustment.quarter;
      const values = Number.isFinite(reported) && Number.isFinite(adjusted)
        ? `${reported.toFixed(1)}% -> ${adjusted.toFixed(1)}%`
        : "";

      return `
        <div class="us-margin-adjustment-row">
          <span><strong>${escapeHtml(displayQuarter)} ${escapeHtml(marginLabel)}</strong> ${escapeHtml(values)} · ${escapeHtml(adjustment.label)}</span>
          <a href="${escapeHtml(adjustment.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(adjustment.sourceLabel ?? "Source")}</a>
        </div>`;
    })
    .join("");

  return `
    <div class="us-margin-adjustment-note">
      <span class="us-margin-adjustment-kicker">Adjusted margin bridge</span>
      ${rows}
    </div>`;
}

function createUsMarginChart(canvas, company) {
  if (typeof Chart === "undefined") {
    return;
  }

  const marginLabel = company.marginLabel ?? "OPM";
  const adjustedMargin = buildUsAdjustedMarginSeries(company);
  const hasAdjustments = (company.marginAdjustments ?? []).length > 0;
  const datasets = [
    {
      label: hasAdjustments ? `Adjusted ${marginLabel}` : `Reported ${marginLabel}`,
      data: adjustedMargin,
      borderColor: "#2563eb",
      backgroundColor: "#2563eb",
      borderWidth: 2.2,
      tension: 0.25,
      pointRadius: hasAdjustments ? 1.6 : 0,
      pointHoverRadius: 4,
    },
  ];

  if (hasAdjustments) {
    datasets.push({
      label: `Reported ${marginLabel}`,
      data: company.opm,
      borderColor: "#8d8d86",
      backgroundColor: "#8d8d86",
      borderWidth: 1.6,
      borderDash: [5, 4],
      tension: 0.25,
      pointRadius: 0,
      pointHoverRadius: 4,
    });
  }

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: company.displayLabels ?? company.labels,
      datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            afterBody: (items) => {
              const index = items?.[0]?.dataIndex;
              const adjustment = Number.isInteger(index)
                ? getUsMarginAdjustment(company, company.labels?.[index])
                : null;
              if (!adjustment) {
                return "";
              }
              const impact = adjustment.reportedImpactPp > 0
                ? `+${adjustment.reportedImpactPp.toFixed(1)}pp in reported margin`
                : `${adjustment.reportedImpactPp.toFixed(1)}pp in reported margin`;
              return [`${adjustment.label}: ${impact}`, adjustment.detail];
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#8d8d86" },
          border: { color: "#d8d8d2" },
        },
        y: {
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${value}%`,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function formatUsBillions(value) {
  return Number.isFinite(value) ? `$${value.toFixed(1)}B` : "-";
}

function formatUsPercent(value) {
  return Number.isFinite(value) ? `${value.toFixed(1)}%` : "-";
}

function buildUsSegmentHistoryMap(segment, company, quarterLabels) {
  const historyMap = new Map();

  if (Array.isArray(segment.history)) {
    segment.history.forEach((entry) => {
      historyMap.set(entry.quarter, {
        revenue: Number.isFinite(entry.revenue) ? entry.revenue : null,
        yoy: Number.isFinite(entry.yoy) ? entry.yoy : null,
        opm: Number.isFinite(entry.opm) ? entry.opm : null,
      });
      });

    const allQuarterLabels = Array.isArray(company?.labels) ? company.labels : quarterLabels;
    quarterLabels.forEach((label) => {
      if (!historyMap.has(label)) {
        historyMap.set(label, { revenue: null, yoy: null, opm: null });
      }
      const point = historyMap.get(label);
      if (!Number.isFinite(point?.yoy)) {
        const labelIndex = allQuarterLabels.indexOf(label);
        if (labelIndex >= 4) {
          const priorLabel = allQuarterLabels[labelIndex - 4];
          const priorPoint = historyMap.get(priorLabel);
          if (Number.isFinite(point?.revenue) && Number.isFinite(priorPoint?.revenue) && priorPoint.revenue !== 0) {
            point.yoy = Number((((point.revenue - priorPoint.revenue) / priorPoint.revenue) * 100).toFixed(1));
          }
        }
      }
    });
    return historyMap;
  }

  quarterLabels.forEach((label) => {
    historyMap.set(label, { revenue: null, yoy: null, opm: null });
  });

  const latestLabel = quarterLabels[quarterLabels.length - 1];
  const priorYearLabel = quarterLabels[quarterLabels.length - 5];
  const latestYoy = Number.isFinite(segment.latestRevenue) && Number.isFinite(segment.priorRevenue) && segment.priorRevenue !== 0
    ? Number((((segment.latestRevenue - segment.priorRevenue) / segment.priorRevenue) * 100).toFixed(1))
    : null;

  if (priorYearLabel && historyMap.has(priorYearLabel)) {
    historyMap.set(priorYearLabel, {
      revenue: Number.isFinite(segment.priorRevenue) ? segment.priorRevenue : null,
      yoy: null,
      opm: null,
    });
  }

  if (latestLabel && historyMap.has(latestLabel)) {
    historyMap.set(latestLabel, {
      revenue: Number.isFinite(segment.latestRevenue) ? segment.latestRevenue : null,
      yoy: latestYoy,
      opm: Number.isFinite(segment.opm) ? segment.opm : null,
    });
  }

  return historyMap;
}

function buildUsSegmentTable(company) {
  const marginLabel = company.segmentMarginLabel ?? company.marginLabel ?? "OPM";
  const recentQuarterLabels = (company.labels ?? []).slice(-8).reverse();
  const displayQuarterLabels = getCompanyDisplayQuarterLabels(company, 8).reverse();

  const superHead = displayQuarterLabels
    .map((label) => `<span class="us-quarter-group">${label}</span>`)
    .join("");

  const subHead = recentQuarterLabels
    .map(() => `<span>Rev</span><span>YoY</span><span>${marginLabel}</span>`)
    .join("");

  const rows = company.segments
    .map((segment) => {
      const historyMap = buildUsSegmentHistoryMap(segment, company, recentQuarterLabels);
      const metrics = recentQuarterLabels
        .map((label) => {
          const point = historyMap.get(label) ?? { revenue: null, yoy: null, opm: null };
          const yoyClass = Number.isFinite(point.yoy)
            ? point.yoy > 0
              ? "is-positive"
              : point.yoy < 0
                ? "is-negative"
                : ""
            : "";
          const opmClass = Number.isFinite(point.opm)
            ? point.opm > 0
              ? "is-positive"
              : point.opm < 0
                ? "is-negative"
                : ""
            : "";

          return `
            <span>${formatUsBillions(point.revenue)}</span>
            <span class="${yoyClass}">${formatUsPercent(point.yoy)}</span>
            <span class="us-opm-value">${formatUsPercent(point.opm)}</span>`;
        })
        .join("");

      return `
        <div class="us-segment-row us-segment-grid">
          <span class="us-segment-name">${segment.name}</span>
          ${metrics}
        </div>`;
    })
    .join("");

  return `
    <div class="us-segment-block">
      <div class="us-segment-title">Segment 8Q Snapshot</div>
      <div class="us-segment-scroll">
        <div class="us-segment-table">
          <div class="us-segment-superhead us-segment-grid">
            <span class="us-sticky-cell">Segment</span>
            ${superHead}
          </div>
          <div class="us-segment-head us-segment-grid">
            <span class="us-sticky-cell">Metric</span>
            ${subHead}
          </div>
          ${rows}
        </div>
      </div>
      <p class="us-segment-note">${marginLabel} is shown only when a company officially discloses the relevant segment margin or segment profit detail. If not disclosed, it remains N/A.</p>
    </div>
  `;
}

function renderUSOverview() {
  usOverviewRoot.classList.remove("hidden");
  companyGrid.innerHTML = "";
  companyGrid.classList.add("hidden");

  const m7Markup = usOverviewData.m7Quarterly
    .map(
      (company) => `
        <article class="us-mini-card">
          <div class="us-panel-head">
            <div>
              <h3>${company.name}</h3>
              <p>Last 12 fiscal quarters. Margin is adjusted only for separately quantified non-recurring operating items.</p>
            </div>
          </div>
          <div class="us-mini-chart-wrap">
            <canvas data-us-quarterly="${company.name}"></canvas>
          </div>
          <div class="us-mini-chart-wrap us-mini-chart-wrap-secondary">
            <canvas data-us-margin="${company.name}"></canvas>
          </div>
          ${buildUsMarginAdjustmentNote(company)}
          ${buildUsSegmentTable(company)}
        </article>`,
    )
    .join("");

  const rangeMarkup = (m7PriceData.ranges ?? [])
    .map(
      (range) => `
        <button
          type="button"
          class="m7-range-chip${state.m7PriceRange === range.key ? " active" : ""}"
          data-m7-range="${range.key}"
        >
          ${range.label}
        </button>`,
    )
    .join("");
  const isMarketCapMode = state.m7PriceMode === "marketCap";
  const modeMarkup = [
    { key: "relative", label: "Relative Performance" },
    { key: "marketCap", label: "Market Cap" },
  ]
    .map(
      (mode) => `
        <button
          type="button"
          class="m7-mode-chip${state.m7PriceMode === mode.key ? " active" : ""}"
          data-m7-mode="${mode.key}"
          aria-pressed="${state.m7PriceMode === mode.key ? "true" : "false"}"
        >
          ${mode.label}
        </button>`,
    )
    .join("");

  usOverviewRoot.innerHTML = `
    <section class="us-panel us-price-panel">
      <div class="us-section-head us-price-head">
        <div>
          <h2>${isMarketCapMode ? "M7 Market Capitalization" : "M7 Relative Performance"}</h2>
          <p>${
            isMarketCapMode
              ? `Daily market capitalization based on close and historical shares outstanding. Max begins ${m7PriceData.startDate ?? "2017-01-01"}.`
              : `Daily close normalized to 100 at the selected start date. YTD uses the final valid close of the prior calendar year. Max begins ${m7PriceData.startDate ?? "2017-01-01"}.`
          }</p>
        </div>
        <div class="us-price-controls">
          <div class="m7-mode-row" role="group" aria-label="M7 chart mode">${modeMarkup}</div>
          <div class="m7-range-row">${rangeMarkup}</div>
          <div class="us-price-updated">Updated ${m7PriceData.updatedAt || "-"}</div>
        </div>
      </div>
      <div class="us-price-chart-wrap">
        <canvas data-m7-chart="performance"></canvas>
      </div>
    </section>
    <section class="us-m7-section">
      <div class="us-section-head">
        <div>
          <h2>M7 Quarterly Earnings</h2>
          <p>${escapeHtml(usOverviewData.marginAdjustmentPolicy ?? "Reported margins are preserved; adjusted margins appear only where a separately quantified non-recurring operating item is disclosed.")}</p>
        </div>
      </div>
      <div class="us-mini-grid">${m7Markup}</div>
    </section>
  `;

  usOverviewRoot.querySelectorAll("[data-m7-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.m7PriceRange = button.dataset.m7Range || m7PriceData.defaultRange || "max";
      render();
    });
  });

  usOverviewRoot.querySelectorAll("[data-m7-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.m7PriceMode = button.dataset.m7Mode === "marketCap" ? "marketCap" : "relative";
      render();
    });
  });

  const m7Canvas = usOverviewRoot.querySelector('[data-m7-chart="performance"]');
  if (m7Canvas) {
    if (isMarketCapMode) {
      createM7MarketCapChart(m7Canvas, state.m7PriceRange);
    } else {
      createM7RelativeChart(m7Canvas, state.m7PriceRange);
    }
  }

  usOverviewData.m7Quarterly.forEach((company) => {
    const canvas = usOverviewRoot.querySelector(`[data-us-quarterly="${company.name}"]`);
    const latestTwelveLabels = (company.labels ?? []).slice(-12);
    const displayLabels = getCompanyDisplayQuarterLabels(company, 12);
    const chartCompany = {
      ...company,
      labels: latestTwelveLabels,
      displayLabels,
      revenue: (company.revenue ?? []).slice(-12),
      revenueYoy: (company.revenueYoy ?? []).slice(-12),
      opm: (company.opm ?? []).slice(-12),
      marginAdjustments: (company.marginAdjustments ?? []).filter((adjustment) => latestTwelveLabels.includes(adjustment.quarter)),
    };
    if (canvas) {
      createUsQuarterlyChart(canvas, chartCompany);
    }
    const marginCanvas = usOverviewRoot.querySelector(`[data-us-margin="${company.name}"]`);
    if (marginCanvas) {
      createUsMarginChart(marginCanvas, chartCompany);
    }
  });
}

function createRevenueChart(canvas, company) {
  if (typeof Chart === "undefined") {
    return;
  }

  const axisSeries = buildSeriesForAxis(convertRevenueSeries(company, company.bars), company.month);
  const yoySeries = buildSeriesForAxis(company.yoyLine, company.month);
  const momSeries = buildSeriesForAxis(company.momLine, company.month);

  const grayBars = axisSeries.aligned.map((value, index) => {
    if (value === null) {
      return "rgba(0,0,0,0)";
    }
    const lightness = 26 + index * 2;
    return `hsl(0, 0%, ${Math.min(lightness, 48)}%)`;
  });

  const chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: axisSeries.labels,
      datasets: [
        {
          type: "bar",
          label: "Revenue",
          data: axisSeries.aligned,
          backgroundColor: grayBars,
          borderWidth: 0,
          borderRadius: 3,
          yAxisID: "yRevenue",
          order: 3,
        },
        {
          type: "line",
          label: "YoY%",
          data: yoySeries.aligned,
          borderColor: "#d93025",
          backgroundColor: "#d93025",
          borderWidth: 2.4,
          tension: 0.32,
          pointRadius: 0,
          spanGaps: false,
          yAxisID: "yPercent",
          order: 1,
        },
        {
          type: "line",
          label: "MoM%",
          data: momSeries.aligned,
          borderColor: "#2563eb",
          backgroundColor: "#2563eb",
          borderWidth: 2.4,
          tension: 0.32,
          pointRadius: 0,
          spanGaps: false,
          yAxisID: "yPercent",
          order: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#8d8d86",
            autoSkip: true,
            maxTicksLimit: 8,
            maxRotation: 0,
            callback: (value, index) => {
              const label = axisSeries.labels[index];
              if (!label) {
                return "";
              }
              const [, month] = label.split("/");
              return month === "01" ? label : "";
            },
          },
          border: { color: "#d8d8d2" },
          title: {
            display: true,
            text: "Monthly timeline from 2021/01",
            color: "#8d8d86",
          },
        },
        yRevenue: {
          position: "left",
          beginAtZero: true,
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          ticks: {
            color: "#8d8d86",
            callback: (value) => revenueTickLabel(value),
            maxTicksLimit: 4,
          },
          border: { color: "#d8d8d2" },
        },
        yPercent: {
          position: "right",
          grid: { drawOnChartArea: false },
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${value}%`,
            maxTicksLimit: 4,
          },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function createYearlyChart(canvas, company) {
  if (typeof Chart === "undefined") {
    return;
  }

  const yearlyValues = company.yearly.series.flatMap((series) =>
    series.values.filter((value) => value !== null && value !== undefined),
  );
  const minValue = yearlyValues.length ? Math.min(...yearlyValues) : -20;
  const maxValue = yearlyValues.length ? Math.max(...yearlyValues) : 100;
  const yMin = Math.min(-50, Math.floor(minValue / 50) * 50);
  const yMax = Math.max(100, Math.ceil(maxValue / 50) * 50);

  const chart = new Chart(canvas, {
    type: "line",
    data: {
      labels: company.yearly.labels,
      datasets: company.yearly.series.map((series, index) => ({
        label: series.year,
        data: series.values,
        borderColor: yearColors[index % yearColors.length],
        backgroundColor: yearColors[index % yearColors.length],
        borderWidth: index === company.yearly.series.length - 1 ? 2.4 : 2,
        tension: 0.28,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHitRadius: 10,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "nearest", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "center",
          labels: {
            color: "#66665f",
            usePointStyle: true,
            boxWidth: 8,
            boxHeight: 8,
          },
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => `${context.dataset.label}: ${context.parsed.y}%`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#8d8d86",
            callback: (value, index) => {
              const label = company.yearly.labels[index];
              return label ? `${Number.parseInt(label, 10)}M` : "";
            },
          },
          border: { color: "#d8d8d2" },
          title: {
            display: true,
            text: "Monthly YoY checkpoints",
            color: "#8d8d86",
          },
        },
        y: {
          min: yMin,
          max: yMax,
          ticks: {
            color: "#8d8d86",
            callback: (value) => `${value}%`,
            maxTicksLimit: 5,
          },
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          border: { color: "#d8d8d2" },
        },
      },
    },
  });

  charts.push(chart);
}

function filteredCompanies() {
  const filtered = companies.filter((company) => {
    const matchesCountry = company.country === "Taiwan";
    const matchesSector = state.sector === "All" ? true : company.sector === state.sector;
    const matchesQuery = company.name.toLowerCase().includes(state.query.toLowerCase().trim());
    return matchesCountry && matchesSector && matchesQuery;
  });

  const sorted = [...filtered];
  if (state.sort === "marketCapDesc") {
    sorted.sort((a, b) => (b.marketCap?.[state.currency] ?? -Infinity) - (a.marketCap?.[state.currency] ?? -Infinity));
  } else if (state.sort === "marketCapAsc") {
    sorted.sort((a, b) => (a.marketCap?.[state.currency] ?? Infinity) - (b.marketCap?.[state.currency] ?? Infinity));
  } else if (state.sort === "nameAsc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  return sorted;
}

function renderCountries() {
  countrySwitch.innerHTML = "";
  Object.entries(primaryTabMeta).forEach(([tabKey, meta]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `country-button${state.tab === tabKey ? " active" : ""}${meta.className ? ` ${meta.className}` : ""}`;
    button.textContent = meta.label;
    button.addEventListener("click", () => {
      if (tabKey !== "Taiwan") setScreeningContext("us");
      state.tab = tabKey;
      if (tabKey === "Taiwan") {
        state.currency = meta.defaultCurrency;
      } else {
        state.currency = "USD";
      }
      if (tabKey === "Screening") {
        state.screeningView = meta.defaultView;
        state.rsHistoryRange = "1y";
        state.query = "";
        if (searchInput) {
          searchInput.value = "";
        }
      } else if (tabKey === "Market") {
        state.marketView = meta.defaultView;
        state.marketIndexView = "Trend";
      } else if (tabKey === "Tech") {
        state.techView = meta.defaultView;
        state.aiMarketView = "Overview";
      } else if (tabKey === "Flows") {
        state.flowsView = meta.defaultView;
      } else if (tabKey === "Research") {
        state.researchView = meta.defaultView;
      }
      state.sector = "All";
      render();
    });
    countrySwitch.appendChild(button);
  });
}

function renderSubtabs() {
  subtabSwitch.innerHTML = "";
  let entries = [];
  let activeKey = "";
  let setActive = null;

  if (state.tab === "Taiwan") {
    entries = Object.entries({ Taiwan: { label: "Taiwan" }, HongKongRS: { label: "Hong Kong · RS" }, HongKongTrend: { label: "Hong Kong · 추세스코어" }, ChinaRS: { label: "China · RS" }, ChinaTrend: { label: "China · 추세스코어" } });
    activeKey = state.asiaView;
    setActive = (viewKey) => { state.asiaView = viewKey; };
  } else if (state.tab === "Screening") {
    entries = Object.entries(screeningSubtabMeta);
    activeKey = state.screeningView;
    setActive = (viewKey) => {
      state.screeningView = viewKey;
      if (viewKey === "Company") state.companyTicker = "";
      if (viewKey === "RS") state.rsHistoryRange = "1y";
      state.query = "";
      if (searchInput) searchInput.value = "";
    };
  } else if (state.tab === "Market") {
    entries = Object.entries(marketSubtabMeta);
    activeKey = state.marketView;
    setActive = (viewKey) => {
      state.marketView = viewKey;
      if (viewKey === "Index") state.marketIndexView = "Trend";
    };
  } else if (state.tab === "Tech") {
    entries = Object.entries(techSubtabMeta);
    activeKey = state.techView;
    setActive = (viewKey) => {
      state.techView = viewKey;
      if (viewKey === "AIData") state.aiMarketView = "Overview";
    };
  } else if (state.tab === "Flows") {
    entries = Object.entries(flowsSubtabMeta);
    activeKey = state.flowsView;
    setActive = (viewKey) => {
      state.flowsView = viewKey;
    };
  } else if (state.tab === "Research") {
    entries = Object.entries(researchSubtabMeta);
    activeKey = state.researchView;
    setActive = (viewKey) => {
      state.researchView = viewKey;
    };
  } else {
    subtabSwitch.classList.add("hidden");
    return;
  }

  subtabSwitch.classList.remove("hidden");
  subtabSwitch.classList.add("subtab-switch");
  entries.forEach(([viewKey, meta]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `subtab-chip is-${state.tab.toLowerCase()}${activeKey === viewKey ? " active" : ""}`;
    button.textContent = meta.label;
    button.addEventListener("click", () => {
      setActive?.(viewKey);
      render();
    });
    subtabSwitch.appendChild(button);
  });
}

function renderNestedSubtabs() {
  if (!nestedSubtabSwitch || !nestedSubtabRow) {
    return;
  }
  nestedSubtabSwitch.innerHTML = "";
  let entries = [];
  let activeKey = "";
  let setActive = null;

  if (state.tab === "Market" && state.marketView === "Index") {
    entries = Object.entries(marketIndexSubtabMeta);
    activeKey = state.marketIndexView;
    setActive = (viewKey) => {
      state.marketIndexView = viewKey;
    };
  } else if (state.tab === "Tech" && state.techView === "AIData") {
    entries = Object.entries(aiMarketSections);
    activeKey = state.aiMarketView;
    setActive = (key) => { state.aiMarketView = key; };
  }

  if (!entries.length) {
    nestedSubtabRow.classList.add("hidden");
    return;
  }

  nestedSubtabRow.classList.remove("hidden");
  entries.forEach(([viewKey, meta]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `nested-subtab-chip${activeKey === viewKey ? " active" : ""}`;
    button.textContent = meta.label;
    button.addEventListener("click", () => {
      setActive?.(viewKey);
      render();
    });
    nestedSubtabSwitch.appendChild(button);
  });
}

function renderCurrencies() {
  currencySwitch.innerHTML = "";
  if (state.tab !== "Taiwan" || getAsiaScreeningRegion()) {
    return;
  }
  primaryTabMeta.Taiwan.currencies.forEach((currency) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `currency-button${state.currency === currency ? " active" : ""}`;
    button.textContent = currency === "NTD" ? "NT$" : currency;
    button.addEventListener("click", () => {
      state.currency = currency;
      render();
    });
    currencySwitch.appendChild(button);
  });
}

function renderSectors() {
  sectorChips.innerHTML = "";
  if (state.tab !== "Taiwan" || getAsiaScreeningRegion()) {
    sectorChips.classList.add("hidden");
    return;
  }
  sectorChips.classList.remove("hidden");
  availableSectors().forEach((sector) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chip${state.sector === sector ? " active" : ""}`;
    button.textContent = sector;
    button.addEventListener("click", () => {
      state.sector = sector;
      render();
    });
    sectorChips.appendChild(button);
  });
}

function renderSummary(list) {
  if (state.tab === "TradeData") {
    summaryText.textContent = "";
    return;
  }

  if (state.tab === "Screening") {
    if (state.screeningView === "VIX") {
      summaryText.textContent = "2018-01-01 이후 수집 가능한 VIX family history와 최신 CBOE settlement curve";
    } else if (state.screeningView === "Breadth") {
      summaryText.textContent = "Daily market breadth dashboard workspace";
    } else if (["RS", "RSSmallCap"].includes(state.screeningView)) {
      summaryText.textContent = "StockEasy-style RS leaderboard with short-term ranks, new-high monitors, and searchable daily trend";
    } else if (state.screeningView === "TrendScore") {
      summaryText.textContent = "NASDAQ100, S&P500, and Russell 2000 trend score rankings with daily rank history";
    } else if (["Company", "AssetReturns", "MarketScorecard"].includes(state.screeningView)) {
      summaryText.textContent = "";
    } else {
      summaryText.textContent = "CANSLIM coverage, financial trends, and earnings-surprise history across the RS universe";
    }
    return;
  }

  if (state.tab === "Market") {
    if (state.marketView === "Index") {
      summaryText.textContent =
        state.marketIndexView === "Trend"
          ? "Major index trend dashboard with SMA, ATR, drawdown, and rolling MDD"
          : "Price dashboard for major indexes and the cross-asset total dashboard";
      return;
    }
    if (state.marketView === "FxCommodities") {
      summaryText.textContent = "FX & Commodities dashboard for dollar, energy, metals, uranium spot, iron ore, and LNG futures";
      return;
    }
    if (state.marketView === "Liquidity") {
      summaryText.textContent = "Daily liquidity dashboard for Fed net liquidity, TGA balance, SOFR-IORB spread, Fed policy versus US 2Y, and global M2 proxy";
      return;
    }
    if (state.marketView === "Macro") {
      summaryText.textContent = "US monthly macro dashboard with snapshot, coverage, categories, and history";
      return;
    }
    if (state.marketView === "Valuation") {
      summaryText.textContent = "Long-term valuation dashboard using Shiller CAPE and S&P 500 monthly data";
      return;
    }
    return;
  }

  if (state.tab === "Tech") {
    if (state.techView === "Cloud") {
      summaryText.textContent = "Cloud revenue, growth, margin, RPO, ARR, and hyperscaler GPU pricing";
    } else if (state.techView === "AIData") {
      summaryText.textContent = "";
    } else if (state.techView === "BigTech") {
      summaryText.textContent = "Big tech capex & cash flow dashboard";
    } else {
      summaryText.textContent = state.techView === "MemorySpot" ? "Memory data dashboard workspace" : "GPU rental price dashboard workspace";
    }
    return;
  }

  if (state.tab === "DailyBriefing") {
    summaryText.textContent = "US daily market briefing with curated heatmap, key headlines, and Korean mover notes";
    return;
  }

  if (state.tab === "Flows") {
    summaryText.textContent =
      state.flowsView === "EtfStatus"
        ? "Issuer-based ETF price and primary-market fund-flow tracking"
        : "DTCC-reported 5Y single-name CDS transaction spreads for major US technology companies";
    return;
  }

  if (state.tab === "Research") {
    if (state.researchView === "DataCenter") {
      summaryText.textContent = "AI data-center deals, power capacity, partners, locations, and construction status";
    } else if (state.researchView === "MuseAI" || state.researchView === "Cybersecurity") {
      summaryText.textContent = "";
    } else if (state.researchView === "MemoryCapa") {
      summaryText.textContent = "DRAM, NAND, and HDD capacity roadmap with source-linked expansion milestones";
    } else if (state.researchView === "M7") {
      summaryText.textContent = "Magnificent Seven quarterly fundamentals and relative performance";
    } else if (state.researchView === "PowerInfra") {
      summaryText.textContent = "데이터센터 전력망 스트레스를 보는 일별 전력 허브 가격 대시보드";
    } else if (state.researchView === "BriefingPrint") {
      summaryText.textContent = "";
    } else if (state.researchView === "Calendar") {
      summaryText.textContent = "향후 4주 일정 · 각국 현지 발표일 · KST 시각 병기";
    } else {
      summaryText.textContent = "Focused market-cap and cross-market research comparisons";
    }
    return;
  }

  summaryText.textContent = `${primaryTabMeta.Taiwan.label} ${list.length} companies`;

  const avgYoY =
    list.length > 0
      ? (list.reduce((sum, company) => sum + company.yoy, 0) / list.length).toFixed(1)
      : "0.0";
  const avgMoM =
    list.length > 0
      ? (list.reduce((sum, company) => sum + company.mom, 0) / list.length).toFixed(1)
      : "0.0";
  summaryText.textContent = `${primaryTabMeta.Taiwan.label} ${list.length} companies · Avg YoY ${avgYoY}% · Avg MoM ${avgMoM}% · ${currencyMeta[state.currency].label.trim()} · ${state.sector}`;
}

function renderCards(list) {
  destroyCharts();
  companyGrid.innerHTML = "";

  if (list.length === 0) {
    companyGrid.innerHTML = `<div class="empty-state">No companies match the current country, sector, or search filter.</div>`;
    return;
  }

  list.forEach((company) => {
    const fragment = cardTemplate.content.cloneNode(true);
    fragment.querySelector(".company-name").textContent = company.name;
    fragment.querySelector(".revenue-value").textContent = formatMarketCap(company);
    fragment.querySelector(".latest-revenue-value").textContent = formatRevenue(company);

    const momNode = fragment.querySelector(".mom-value");
    momNode.textContent = formatDelta(company.mom);
    if (company.mom < 0) {
      momNode.classList.add("negative");
    }

    const yoyNode = fragment.querySelector(".yoy-value");
    yoyNode.textContent = formatDelta(company.yoy);
    if (company.yoy < 0) {
      yoyNode.classList.add("negative");
    }

    fragment.querySelector(".reporting-month").textContent = company.month;
    const metricCaptions = fragment.querySelectorAll(".metric-caption span");
    if (metricCaptions.length >= 5) {
      metricCaptions[1].textContent = "Market Cap";
      metricCaptions[2].textContent = "Revenue";
      metricCaptions[3].textContent = "MoM";
      metricCaptions[4].textContent = "YoY";
    }
    fragment.querySelector(".sector-pill").textContent = company.sector;
    fragment.querySelector(".chart-panel .axis-caption").textContent = "Monthly revenue and growth trend";
    fragment.querySelector(".trend-panel .axis-caption").textContent = "Compare the same months across years";

    companyGrid.appendChild(fragment);
    const card = companyGrid.lastElementChild;

    try {
      createRevenueChart(card.querySelector(".revenue-chart"), company);
      createYearlyChart(card.querySelector(".yearly-chart"), company);
    } catch (error) {
      card.querySelector(".chart-panel").insertAdjacentHTML(
        "beforeend",
        `<p class="axis-caption">Chart render error</p>`,
      );
      card.querySelector(".trend-panel").insertAdjacentHTML(
        "beforeend",
        `<p class="axis-caption">Chart render error</p>`,
      );
      console.error("Chart render failed:", company.name, error);
    }
  });
}

const TOKEN_PRICE_SERIES = [
  { key: "overall", label: "전체", color: "#176b87" },
  { key: "closed", label: "Closed", color: "#c93d32" },
  { key: "open", label: "Open", color: "#2f8a57" },
];
const TOKEN_PRICE_RANGES = [["1M", 30], ["3M", 90], ["Max", null]];
const TOKEN_PRICE_DEFAULT_RANGE = "Max";

function buildTokenPriceChartData(series, days) {
  const allDates = TOKEN_PRICE_SERIES.flatMap(({ key }) => (series[key] ?? []).map(({ date }) => date)).sort();
  const dayMs = 86400000;
  const end = Date.parse(allDates.at(-1));
  const first = Date.parse(allDates[0]);
  const start = days ? Math.max(first, end - (days - 1) * dayMs) : first;
  const labels = [];
  for (let time = start; time <= end; time += dayMs) {
    labels.push(new Date(time).toISOString().slice(0, 10));
  }
  const datasets = TOKEN_PRICE_SERIES.map(({ key, label, color }) => {
    const byDate = new Map((series[key] ?? []).map((point) => [point.date, point.value]));
    const data = labels.map((date) => byDate.get(date) ?? null);
    const present = data.filter((value) => value !== null);
    return {
      label,
      data,
      borderColor: color,
      backgroundColor: color,
      borderWidth: 2.2,
      pointRadius: present.length <= 31 ? 2.6 : 0,
      pointHoverRadius: 5,
      spanGaps: false,
      tension: 0,
    };
  });
  return { labels, datasets };
}

function createTokenPriceIndexChart(panel) {
  const canvas = panel?.querySelector("#token-price-index-chart");
  if (typeof Chart === "undefined" || !canvas) return;
  const series = tokenPriceIndexData.series ?? {};
  const ranges = panel.querySelectorAll("[data-token-price-range]");
  const toggles = panel.querySelectorAll("[data-token-price-series]");
  const visible = TOKEN_PRICE_SERIES.map(({ key }) => key === "overall" && Boolean(series[key]?.length));
  const daysForRange = (label) => TOKEN_PRICE_RANGES.find(([range]) => range === label)?.[1];
  const chart = new Chart(canvas, {
    type: "line",
    data: buildTokenPriceChartData(series, daysForRange(TOKEN_PRICE_DEFAULT_RANGE)),
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => items[0]?.label ?? "",
            label: (context) => `${context.dataset.label}: $${Number(context.parsed.y).toFixed(4)} / 1M tokens`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "#777770", maxRotation: 0, autoSkip: true, maxTicksLimit: 7,
            callback(value) { return this.getLabelForValue(value).slice(5); },
          },
          border: { color: "#d8d8d2" },
        },
        y: {
          grid: { color: "rgba(70, 70, 66, 0.10)" },
          ticks: { color: "#777770", callback: (value) => `$${Number(value).toFixed(2)}` },
          border: { display: false },
          title: { display: true, text: "USD / 1M tokens", color: "#777770" },
        },
      },
    },
  });
  charts.push(chart);
  const syncToggles = () => {
    const visibleCount = visible.filter(Boolean).length;
    toggles.forEach((button, i) => {
      button.setAttribute("aria-pressed", String(visible[i]));
      button.disabled = !series[TOKEN_PRICE_SERIES[i].key]?.length || (visible[i] && visibleCount === 1);
      chart.setDatasetVisibility(i, visible[i]);
    });
    chart.update("none");
  };
  syncToggles();
  ranges.forEach((button) => button.addEventListener("click", () => {
    chart.data = buildTokenPriceChartData(series, daysForRange(button.dataset.tokenPriceRange));
    ranges.forEach((item) => item.setAttribute("aria-pressed", String(button === item)));
    syncToggles();
  }));
  toggles.forEach((button, i) => button.addEventListener("click", () => {
    visible[i] = !visible[i];
    syncToggles();
  }));
}

function renderTokenPriceOverview() {
  destroyCharts();
  usOverviewRoot.classList.remove("hidden");
  companyGrid.classList.add("hidden");
  companyGrid.innerHTML = "";

  const latest = tokenPriceIndexData.latest ?? {};
  const overall = latest.overall ?? {};
  const comparison = tokenPriceIndexData.comparison?.values ?? [];
  const comparisonDate = tokenPriceIndexData.comparison?.date;
  const comparisonMax = Math.max(...comparison.map((item) => Number(item.value) || 0), 1);
  const comparisonMarkup = comparison
    .map((item) => {
      const value = Number(item.value);
      const width = Math.max(6, (value / comparisonMax) * 100);
      return `
        <div class="token-price-tier-row token-price-tier-${escapeHtml(item.key)}">
          <div>
            <strong>${escapeHtml(item.label)}</strong>
            <span>${escapeHtml(item.ticker)}</span>
          </div>
          <div class="token-price-tier-bar"><i style="width:${width.toFixed(1)}%"></i></div>
          <strong>$${Number.isFinite(value) ? value.toFixed(2) : "-"}</strong>
          <small>${escapeHtml(comparisonDate || "-")} 기준</small>
        </div>`;
    })
    .join("");

  const formatPct = (value) => {
    if (!Number.isFinite(value)) return "-";
    return `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
  };
  const dailyChange = latest.dailyChangePct;
  const publicWindowChange = latest.publicWindowChangePct;
  const premium = latest.closedOpenPremium;
  const chartSeries = tokenPriceIndexData.series ?? {};
  const seriesCoverage = TOKEN_PRICE_SERIES.map(({ key, label }) => {
    const points = chartSeries[key] ?? [];
    return points.length ? `${label} ${points[0].date}~${points.at(-1).date}` : `${label} 미공개`;
  });
  usOverviewRoot.innerHTML = `
    <section class="token-price-page">
      <header class="token-price-hero">
        <div>
          <p>SILICON DATA · SDLLMTK</p>
          <h2>LLM Token Expenditure Index</h2>
          <span>실제 사용·지출 집중도를 반영한 AI 추론 토큰 시장가격</span>
        </div>
        <div class="token-price-source">
          <span>Updated ${escapeHtml(tokenPriceIndexData.updatedAt || "-")}</span>
          <a href="${escapeHtml(tokenPriceIndexData.source?.portalUrl || "https://portal.silicondata.com/token-index-chart")}" target="_blank" rel="noopener noreferrer">Silicon Data 공식값</a>
        </div>
      </header>

      <div class="token-price-kpis">
        <div><span>전체 시장 · SDLLMTK</span><strong>$${Number(overall.value).toFixed(2)}</strong><small>USD / 1M tokens · ${escapeHtml(overall.date || "-")}</small></div>
        <div><span>일간 변화</span><strong class="${dailyChange > 0 ? "is-cost-up" : dailyChange < 0 ? "is-cost-down" : ""}">${formatPct(dailyChange)}</strong><small>공식 직전 관측치 대비</small></div>
        <div><span>공개 구간 변화</span><strong class="${publicWindowChange > 0 ? "is-cost-up" : publicWindowChange < 0 ? "is-cost-down" : ""}">${formatPct(publicWindowChange)}</strong><small>공개 포털 누적 시작점 대비</small></div>
        <div><span>Closed / Open Premium</span><strong>${Number.isFinite(premium) ? `${premium.toFixed(2)}x` : "-"}</strong><small>${comparisonDate ? `${escapeHtml(comparisonDate)} 기준` : "공통 관측일 없음"}</small></div>
      </div>

      <article class="us-panel token-price-chart-panel">
        <div class="token-price-section-head">
          <div><h3>Token Expenditure 타임라인</h3><p>USD / 1M tokens · 공식 일별 관측값</p></div>
          <div class="token-price-chart-controls" role="group" aria-label="차트 기간">
            ${TOKEN_PRICE_RANGES.map(([range]) => `<button type="button" data-token-price-range="${range}" aria-pressed="${range === TOKEN_PRICE_DEFAULT_RANGE}">${range}</button>`).join("")}
          </div>
        </div>
        <div class="token-price-chart-controls token-price-chart-legend" role="group" aria-label="표시 지수">
          ${TOKEN_PRICE_SERIES.map(({ key, label, color }) => `<button type="button" data-token-price-series="${key}" aria-pressed="${key === "overall" && Boolean(chartSeries[key]?.length)}"><i aria-hidden="true" style="--token-series-color:${color}"></i>${label}</button>`).join("")}
        </div>
        <div class="token-price-chart"><canvas id="token-price-index-chart" role="img" aria-label="전체, Closed, Open 토큰 지출 지수의 일별 추이"></canvas></div>
        <div class="token-price-coverage"><span>확보 이력</span>${seriesCoverage.map((period) => `<span>${escapeHtml(period)}</span>`).join("")}</div>
      </article>

      <div class="token-price-lower-grid">
        <article class="us-panel token-price-tier-panel">
          <div class="token-price-section-head"><div><h3>시장 구성별 최신 레벨</h3><p>동일 기준일의 전체·Closed·Open 지수를 비교합니다.</p></div><span>$/1M tokens</span></div>
          <div class="token-price-tier-list">${comparisonMarkup || '<p class="token-price-data-limit">세 지수가 모두 공개된 관측일이 없습니다.</p>'}</div>
        </article>
        <article class="us-panel token-price-method-panel">
          <div class="token-price-section-head"><div><h3>산식과 해석</h3><p>정가 평균이 아니라 시장 사용과 지출이 반영된 지수</p></div></div>
          <dl>
            <div><dt>가중 방식</dt><dd>${escapeHtml(tokenPriceIndexData.methodology?.aggregation || "")}</dd></div>
            <div><dt>정규화</dt><dd>${escapeHtml(tokenPriceIndexData.methodology?.normalization || "")}</dd></div>
            <div><dt>포함 범위</dt><dd>${escapeHtml(tokenPriceIndexData.methodology?.coverage || "")}</dd></div>
            <div><dt>투자 해석</dt><dd>${escapeHtml(tokenPriceIndexData.methodology?.interpretation || "")}</dd></div>
            <div><dt>공개 한계</dt><dd>${escapeHtml(tokenPriceIndexData.methodology?.publicDataLimit || "")}</dd></div>
          </dl>
          <a href="${escapeHtml(tokenPriceIndexData.source?.productUrl || "https://www.silicondata.com/products/silicon-index/llm-token-expenditure-index")}" target="_blank" rel="noopener noreferrer">Silicon Data Methodology 보기</a>
        </article>
      </div>
    </section>`;

  createTokenPriceIndexChart(usOverviewRoot.querySelector(".token-price-chart-panel"));
}

const OPENROUTER_COLORS = [
  "#ff5ca8",
  "#1888ff",
  "#ff6b45",
  "#8b5cf6",
  "#22c55e",
  "#f59e0b",
  "#14b8a6",
  "#64748b",
  "#ef4444",
  "#84cc16",
  "#06b6d4",
  "#a855f7",
  "#c4c4c4",
];

const OPENROUTER_OPENNESS = {
  all: { label: "All models", color: "#475569" },
  open: { label: "Open weights", color: "#0f9f6e" },
  closed: { label: "Closed API", color: "#dc5b4d" },
  unknown: { label: "Verification needed", color: "#a16207" },
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatOpenrouterCount(value, unit = "tokens") {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return "-";
  }
  const suffix = unit === "tokens" ? " tokens" : "";
  if (Math.abs(numeric) >= 1e12) {
    return `${(numeric / 1e12).toFixed(2)}T${suffix}`;
  }
  if (Math.abs(numeric) >= 1e9) {
    return `${(numeric / 1e9).toFixed(2)}B${suffix}`;
  }
  if (Math.abs(numeric) >= 1e6) {
    return `${(numeric / 1e6).toFixed(1)}M${suffix}`;
  }
  if (Math.abs(numeric) >= 1e3) {
    return `${(numeric / 1e3).toFixed(1)}K${suffix}`;
  }
  return `${Math.round(numeric).toLocaleString("en-US")}${suffix}`;
}

function formatOpenrouterChange(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return "";
  }
  const sign = numeric > 0 ? "+" : "";
  return `${sign}${Math.round(numeric).toLocaleString("en-US")}%`;
}

function getOpenrouterOpenness(value) {
  return OPENROUTER_OPENNESS[value] ?? OPENROUTER_OPENNESS.unknown;
}

function createOpenrouterStackedChart(canvas, chartData, { compact = false } = {}) {
  if (typeof Chart === "undefined" || !canvas || !chartData) {
    return;
  }
  const labels = chartData.dates ?? [];
  const isLog = state.openrouterScale === "log" && !compact;
  const datasets = (chartData.series ?? []).map((series, index) => ({
    label: series.label ?? series.key,
    data: (series.values ?? []).map((value) => {
      const numeric = Number(value);
      if (!Number.isFinite(numeric)) {
        return null;
      }
      return isLog && numeric <= 0 ? null : numeric;
    }),
    backgroundColor: series.color ?? (series.key === "Others" ? "rgba(160, 160, 160, 0.42)" : OPENROUTER_COLORS[index % OPENROUTER_COLORS.length]),
    borderColor: "#ffffff",
    borderWidth: compact ? 0 : 1,
    stack: "openrouter",
  }));
  const chart = new Chart(canvas, {
    type: "bar",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "bottom",
          align: "start",
          labels: {
            boxWidth: 10,
            boxHeight: 10,
            color: "#56564f",
            font: { size: compact ? 10 : 11 },
          },
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${formatOpenrouterCount(context.parsed.y, chartData.unit)}`,
          },
        },
      },
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: {
            color: "#77766d",
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: compact ? 4 : 7,
          },
        },
        y: {
          stacked: true,
          type: isLog ? "logarithmic" : "linear",
          min: isLog ? 1 : undefined,
          grid: { color: "rgba(17, 24, 39, 0.08)" },
          ticks: {
            color: "#77766d",
            callback: (value) => formatOpenrouterCount(value, chartData.unit).replace(" tokens", ""),
          },
        },
      },
    },
  });
  charts.push(chart);
}

function renderOpenrouterLeaderboardRows(rows) {
  return rows.slice(0, 20).map((row) => {
    const changeText = formatOpenrouterChange(row.change);
    const changeClass = Number(row.change) >= 0 ? "is-positive" : "is-negative";
    const openness = getOpenrouterOpenness(row.openness);
    const displayRank = row.categoryRank ?? row.rank;
    const rankCaption = row.categoryRank ? `overall #${row.rank}` : "overall";
    return `
      <div class="openrouter-rank-row">
        <div class="openrouter-rank-index">${displayRank}.<small>${rankCaption}</small></div>
        <div class="openrouter-model-dot">${escapeHtml((row.author ?? "?").slice(0, 2).toUpperCase())}</div>
        <div class="openrouter-rank-name">
          <strong>${escapeHtml(row.name)}</strong>
          <span>by ${escapeHtml(row.author)}${row.variant ? ` / ${escapeHtml(row.variant)}` : ""} <b class="openrouter-openness-tag" style="--openness-color:${openness.color}">${escapeHtml(openness.label)}</b></span>
        </div>
        <div class="openrouter-rank-value">
          <strong>${formatOpenrouterCount(row.tokens)}</strong>
          ${changeText ? `<span class="${changeClass}">${changeText}</span>` : "<span>-</span>"}
        </div>
      </div>
    `;
  }).join("");
}

function getOpenrouterUsageSelection() {
  const usage = openrouterRankingsData.weeklyUsage;
  const companies = [...(usage?.companies ?? [])];
  const members = ["openai", "anthropic"].map((key) => companies.find((item) => item.key === key));
  if (members.every(Boolean)) {
    companies.push({
      key: "openai-anthropic", label: "OpenAI + Anthropic", members: ["openai", "anthropic"],
      tokens: members.reduce((sum, item) => sum + item.tokens, 0),
      modelCount: members.reduce((sum, item) => sum + item.modelCount, 0),
      models: members.flatMap((item) => item.models).sort((a, b) => b.tokens - a.tokens),
    });
  }
  const company = companies.find((item) => item.key === state.openrouterUsageCompany) ?? companies[0];
  const model = company?.models.find((item) => item.key === state.openrouterUsageModel);
  if (company) state.openrouterUsageCompany = company.key;
  if (!model) state.openrouterUsageModel = "all";
  return { usage, companies, company, model };
}

function getOpenrouterUsageHistory(usage, company, model) {
  const history = model ? usage.modelHistory : usage.companyHistory;
  const dates = history?.dates ?? [];
  const keys = model ? [model.key] : (company.members ?? [company.key]);
  const values = dates.map((_, index) => {
    const parts = keys.map((key) => history?.series?.[key]?.[index]);
    return parts.every((value) => typeof value === "number" && Number.isFinite(value))
      ? parts.reduce((sum, value) => sum + value, 0) : null;
  });
  const dayMs = 86400000;
  const cutoff = Date.parse(`${usage.asOf}T00:00:00Z`) + dayMs;
  const partial = dates.map((date) => Date.parse(`${date}T00:00:00Z`) + 7 * dayMs > cutoff);
  const growth = values.map((value, index) => {
    const previous = values[index - 1];
    const consecutive = index > 0 && Date.parse(dates[index]) - Date.parse(dates[index - 1]) === 7 * dayMs;
    if (!consecutive || partial[index] || partial[index - 1] || value == null || previous == null || previous <= 0) return null;
    return (value / previous - 1) * 100;
  });
  return { dates, values, partial, growth };
}

function renderOpenrouterUsageSection() {
  const { usage, companies, company, model } = getOpenrouterUsageSelection();
  if (!company) return "";
  const tokens = model?.tokens ?? company.tokens;
  const share = usage.totalTokens > 0 ? tokens / usage.totalTokens * 100 : 0;
  const history = getOpenrouterUsageHistory(usage, company, model);
  const hasHistory = history.values.some((value) => value != null);
  const companyOptions = companies.map((item) => `<option value="${escapeHtml(item.key)}"${item.key === company.key ? " selected" : ""}>${escapeHtml(item.label)}</option>`).join("");
  const modelOptions = company.models.map((item) => `<option value="${escapeHtml(item.key)}"${item.key === model?.key ? " selected" : ""}>${escapeHtml(item.label)}</option>`).join("");
  const preferred = ["openai", "anthropic", "openai-anthropic", "google", "deepseek", "x-ai", "qwen", "minimax", "z-ai"];
  const buttons = preferred.map((key) => companies.find((item) => item.key === key)).filter(Boolean).map((item) =>
    `<button type="button" class="market-rs-chip${item.key === company.key ? " active" : ""}" data-openrouter-company="${escapeHtml(item.key)}" aria-pressed="${item.key === company.key}">${escapeHtml(item.label)}</button>`).join("");
  return `<article class="us-panel openrouter-usage-panel">
    <div class="openrouter-section-head">
      <div><h3>회사 · 모델별 주간 사용량</h3><p>OpenRouter 공개 트래픽 · 입력 + 출력 토큰</p></div>
      <a href="${escapeHtml(usage.sourceUrl)}" target="_blank" rel="noreferrer">원천 데이터 ↗</a>
    </div>
    <div class="openrouter-usage-controls">
      <div class="market-rs-chip-row">${buttons}</div>
      <div class="openrouter-usage-selects">
        <label>회사<select id="openrouter-usage-company">${companyOptions}</select></label>
        <label>모델<select id="openrouter-usage-model"><option value="all">전체 모델 합산</option>${modelOptions}</select></label>
      </div>
    </div>
    <div class="openrouter-usage-summary">
      <div><span>${escapeHtml(model?.label ?? company.label)} · 최근 7일</span><strong>${formatOpenrouterCount(tokens)}</strong><small>${escapeHtml(usage.windowStart)} ~ ${escapeHtml(usage.asOf)} UTC${usage.stale ? " · 이전 정상 수집값" : ""}</small></div>
      <div><span>OpenRouter 전체 대비</span><strong>${share.toFixed(2)}%</strong><small>토큰 사용량 점유율</small></div>
      <div><span>${escapeHtml(company.label)} 합산</span><strong>${formatOpenrouterCount(company.tokens)}</strong><small>${company.modelCount}개 모델/variant · 무료/유료 포함</small></div>
    </div>
    <div class="openrouter-usage-chart-head"><h4>${escapeHtml(model?.label ?? company.label)} 주간 추이</h4>
      <div class="market-rs-chip-row">${[["1m", "1M"], ["3m", "3M"], ["6m", "6M"], ["1y", "1Y"]].map(([key, label]) => `<button type="button" class="market-rs-chip${state.openrouterUsageRange === key ? " active" : ""}" data-openrouter-usage-range="${key}">${label}</button>`).join("")}</div>
    </div>
    <div class="openrouter-usage-chart"><canvas id="openrouter-company-usage-chart"></canvas></div>
    ${hasHistory ? "" : '<p class="openrouter-caption">선택 항목의 주별 이력은 원천에서 미공개입니다. 위 최근 7일 합계와 아래 모델별 사용량은 공개된 전체 주간 모델 데이터 기준입니다.</p>'}
    <p class="openrouter-caption">막대: 주간 토큰(왼쪽) · 선: WoW 성장률(오른쪽, 전주 대비 %). 진행 중인 주는 연한 막대만 표시하며 WoW는 제외합니다. 추이는 원천의 주별 구간이라 최근 7일 합계와 기간이 다릅니다. 미공개 값은 비워두며 합산은 두 회사 값이 모두 있는 주만 표시합니다.</p>
    <div class="openrouter-usage-table-head"><h4>${escapeHtml(company.label)} 모델별 최근 7일</h4><span>사용량 내림차순 · 전체 ${company.modelCount}개</span></div>
    <div class="openrouter-usage-table-wrap"><table class="openrouter-usage-table">
      <thead><tr><th>모델</th><th>주간 토큰</th><th>회사 내 비중</th></tr></thead><tbody>
      ${company.models.map((item) => `<tr class="${model?.key === item.key ? "is-selected" : ""}"><td><button type="button" data-openrouter-model="${escapeHtml(item.key)}">${escapeHtml(item.label)}</button></td><td>${formatOpenrouterCount(item.tokens)}</td><td>${company.tokens > 0 ? (item.tokens / company.tokens * 100).toFixed(2) : "0.00"}%</td></tr>`).join("")}
      </tbody></table></div>
    <p class="openrouter-caption">회사 합계는 상위 100개로 자르기 전 공개된 전체 모델/variant 데이터를 합산하며, 동일 회사의 namespace를 통합합니다.${company.authors?.length > 1 ? ` ${escapeHtml(company.label)} 포함: ${company.authors.map(escapeHtml).join(", ")}.` : ""} 과거 그래프는 원천이 상위 회사/모델만 개별 공개하므로 순위 밖 기간은 빈칸입니다. 각 회사의 전체 API·ChatGPT·Claude 이용량이나 이용자 수가 아닙니다. Source: <a href="https://openrouter.ai/rankings" target="_blank" rel="noreferrer">OpenRouter</a> · CC BY 4.0</p>
  </article>`;
}

function createOpenrouterUsageChart() {
  const canvas = usOverviewRoot.querySelector("#openrouter-company-usage-chart");
  const { usage, company, model } = getOpenrouterUsageSelection();
  if (!canvas || !company || typeof Chart === "undefined") return;
  const history = getOpenrouterUsageHistory(usage, company, model);
  const limit = { "1m": 5, "3m": 14, "6m": 27, "1y": 53 }[state.openrouterUsageRange] ?? 53;
  const labels = history.dates.slice(-limit);
  const values = history.values.slice(-limit);
  const growth = history.growth.slice(-limit);
  const partial = history.partial.slice(-limit);
  const chart = new Chart(canvas, {
    type: "bar",
    data: { labels, datasets: [{ type: "bar", label: model?.label ?? company.label, data: values,
      yAxisID: "y", backgroundColor: partial.map((inProgress) => inProgress ? "rgba(8,127,140,0.3)" : "#087f8c"),
      borderWidth: 0, maxBarThickness: 30, categoryPercentage: 0.8, barPercentage: 0.85, order: 1,
    }, { type: "line", label: "WoW 성장률", data: growth, yAxisID: "yGrowth",
      borderColor: "#d7791c", backgroundColor: "#d7791c", borderWidth: 2,
      pointRadius: 2, pointHoverRadius: 5, tension: 0.15, spanGaps: false, fill: false, order: 0,
    }] },
    options: { responsive: true, maintainAspectRatio: false, animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: { legend: { position: "bottom", align: "start", labels: { boxWidth: 10, boxHeight: 10 } }, tooltip: { callbacks: {
        title: (items) => `${items[0]?.label ?? ""} 주${partial[items[0]?.dataIndex] ? " (진행 중)" : ""}`,
        label: (context) => context.dataset.yAxisID === "yGrowth"
          ? `WoW: ${context.parsed.y > 0 ? "+" : ""}${context.parsed.y.toFixed(2)}%`
          : `${context.dataset.label}: ${formatOpenrouterCount(context.parsed.y)}`,
        afterBody: (items) => partial[items[0]?.dataIndex] ? "주간 집계 진행 중 · WoW 제외" : "",
      } } },
      scales: { x: { grid: { display: false }, ticks: { maxRotation: 0, maxTicksLimit: 7 } },
        y: { beginAtZero: true, title: { display: true, text: "주간 토큰" },
          ticks: { callback: (value) => formatOpenrouterCount(value).replace(" tokens", "") },
          grid: { color: "rgba(17,24,39,0.07)" } },
        yGrowth: { position: "right", title: { display: true, text: "WoW 성장률 (%)", color: "#a65911" },
          ticks: { color: "#a65911", callback: (value) => `${value}%` },
          grid: { drawOnChartArea: false } } },
    },
  });
  charts.push(chart);
}

function bindOpenrouterUsageControls() {
  const chooseCompany = (key) => {
    state.openrouterUsageCompany = key;
    state.openrouterUsageModel = "all";
    renderOpenrouterOverview();
  };
  usOverviewRoot.querySelectorAll("[data-openrouter-company]").forEach((button) => {
    button.addEventListener("click", () => chooseCompany(button.dataset.openrouterCompany));
  });
  usOverviewRoot.querySelector("#openrouter-usage-company")?.addEventListener("change", (event) => chooseCompany(event.target.value));
  usOverviewRoot.querySelector("#openrouter-usage-model")?.addEventListener("change", (event) => {
    state.openrouterUsageModel = event.target.value;
    renderOpenrouterOverview();
  });
  usOverviewRoot.querySelectorAll("[data-openrouter-model]").forEach((button) => {
    button.addEventListener("click", () => {
      state.openrouterUsageModel = button.dataset.openrouterModel;
      renderOpenrouterOverview();
    });
  });
  usOverviewRoot.querySelectorAll("[data-openrouter-usage-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.openrouterUsageRange = button.dataset.openrouterUsageRange;
      renderOpenrouterOverview();
    });
  });
}

function renderOpenrouterOverview() {
  destroyCharts();
  companyGrid.classList.add("hidden");
  usOverviewRoot.classList.remove("hidden");
  const topChart = openrouterRankingsData.charts?.models;
  const views = openrouterRankingsData.leaderboardViews ?? [];
  const activeView = views.some((view) => view.key === state.openrouterLeaderboardView)
    ? state.openrouterLeaderboardView
    : "week";
  state.openrouterLeaderboardView = activeView;
  const rows = openrouterRankingsData.leaderboards?.[activeView] ?? [];
  const availableOpenness = new Set(rows.map((row) => row.openness || "unknown"));
  if (state.openrouterOpennessFilter !== "all" && !availableOpenness.has(state.openrouterOpennessFilter)) {
    state.openrouterOpennessFilter = "all";
  }
  const filteredRows = (state.openrouterOpennessFilter === "all"
    ? rows
    : rows.filter((row) => (row.openness || "unknown") === state.openrouterOpennessFilter))
    .map((row, index) => ({
      ...row,
      categoryRank: state.openrouterOpennessFilter === "all" ? undefined : index + 1,
    }));
  const latestRows = rows.slice(0, 6);
  const dailyUsage = openrouterRankingsData.dailyUsage;
  const secondaryKeys = ["marketShare", "tools", "images", "imageOutput", "naturalLanguage"];
  const latestDate = topChart?.dates?.length
    ? topChart.dates[topChart.dates.length - 1]
    : openrouterRankingsData.updatedAt ?? "-";
  const scaleButtons = `
    <div class="openrouter-scale-toggle">
      <button type="button" class="${state.openrouterScale === "linear" ? "active" : ""}" data-openrouter-scale="linear">Linear</button>
      <button type="button" class="${state.openrouterScale === "log" ? "active" : ""}" data-openrouter-scale="log">Log</button>
    </div>
  `;
  const viewButtons = views.map((view) => `
    <button type="button" class="market-rs-chip${activeView === view.key ? " active" : ""}" data-openrouter-view="${view.key}">
      ${escapeHtml(view.label)}
    </button>
  `).join("");
  const opennessButtons = ["all", "open", "closed", "unknown"]
    .filter((key) => key === "all" || availableOpenness.has(key))
    .map((key) => `
      <button type="button" class="market-rs-chip${state.openrouterOpennessFilter === key ? " active" : ""}" data-openrouter-openness="${key}">
        ${escapeHtml(getOpenrouterOpenness(key).label)}
      </button>
    `).join("");
  const statCards = latestRows.map((row) => `
    <article class="openrouter-stat-card">
      <span>#${row.categoryRank ?? row.rank}${row.categoryRank ? ` / overall #${row.rank}` : ""}</span>
      <strong>${escapeHtml(row.name)}</strong>
      <small>by ${escapeHtml(row.author)}</small>
      <b>${formatOpenrouterCount(row.tokens)}</b>
    </article>
  `).join("");
  const secondaryCards = secondaryKeys.map((key) => {
    const chart = openrouterRankingsData.charts?.[key];
    if (!chart) {
      return "";
    }
    return `
      <article class="us-panel openrouter-secondary-card">
        <div class="openrouter-section-head">
          <div>
            <h3>${escapeHtml(chart.title)}</h3>
            <p>${escapeHtml(chart.subtitle)}</p>
          </div>
        </div>
        <div class="openrouter-mini-chart"><canvas data-openrouter-chart="${key}"></canvas></div>
      </article>
    `;
  }).join("");

  usOverviewRoot.innerHTML = `
    <section class="openrouter-page">
      <div class="openrouter-hero">
        <div>
          <h2>AI Model Rankings</h2>
          <p>Based on benchmarks and real usage data from millions of users accessing models through OpenRouter.</p>
        </div>
        <div class="openrouter-source">
          <span>Updated ${escapeHtml(openrouterRankingsData.updatedAt || "-")}</span>
          <a href="${escapeHtml(openrouterRankingsData.source?.url ?? "https://openrouter.ai/rankings")}" target="_blank" rel="noreferrer">OpenRouter</a>
        </div>
      </div>

      ${renderOpenrouterUsageSection()}
      <article class="us-panel openrouter-chart-panel">
        <div class="openrouter-section-head">
          <div>
            <h3>Top Models</h3>
            <p>Weekly usage of models across OpenRouter</p>
          </div>
          ${scaleButtons}
        </div>
        <div class="openrouter-chart-wrap"><canvas id="openrouter-top-models-chart"></canvas></div>
        <p class="openrouter-caption">Latest weekly bucket: ${escapeHtml(latestDate)}</p>
      </article>

      <div class="openrouter-stat-grid">${statCards}</div>

      <article class="us-panel openrouter-leaderboard-panel">
        <div class="openrouter-section-head">
          <div>
            <h3>LLM Leaderboard by Model Type</h3>
            <p>가중치 공개 여부 기준 랭킹입니다. Overall은 OpenRouter 전체 순위이며, 애매한 모델은 별도로 남깁니다.</p>
          </div>
          <div class="openrouter-leaderboard-controls">
            <div class="market-rs-chip-row">${viewButtons}</div>
            <div class="market-rs-chip-row">${opennessButtons}</div>
          </div>
        </div>
        <div class="openrouter-leaderboard-grid">${renderOpenrouterLeaderboardRows(filteredRows) || "<p>No models match this classification.</p>"}</div>
      </article>

      <article class="us-panel openrouter-daily-usage-panel">
        <div class="openrouter-section-head">
          <div>
            <h3>${escapeHtml(dailyUsage?.title || "Daily Usage: Open vs Closed")}</h3>
            <p>${escapeHtml(dailyUsage?.subtitle || "OpenRouter daily token usage by model-weight availability")}</p>
          </div>
        </div>
        ${dailyUsage?.dates?.length
          ? `<div class="openrouter-daily-chart-wrap"><canvas id="openrouter-daily-usage-chart"></canvas></div>
             <p class="openrouter-caption">${escapeHtml(dailyUsage.coverage || "")}</p>`
          : `<div class="openrouter-data-unavailable"><strong>Daily usage data is ready to connect.</strong><span>${escapeHtml(dailyUsage?.coverage || "OpenRouter daily dataset is not available yet.")}</span></div>`}
      </article>

      <section class="openrouter-secondary-grid">
        ${secondaryCards}
      </section>
    </section>
  `;

  createOpenrouterUsageChart();
  bindOpenrouterUsageControls();
  createOpenrouterStackedChart(document.querySelector("#openrouter-top-models-chart"), topChart);
  if (dailyUsage?.dates?.length) {
    const coloredDailyUsage = {
      ...dailyUsage,
      series: (dailyUsage.series ?? []).map((series) => ({
        ...series,
        color: getOpenrouterOpenness(series.key).color,
      })),
    };
    createOpenrouterStackedChart(document.querySelector("#openrouter-daily-usage-chart"), coloredDailyUsage);
  }
  secondaryKeys.forEach((key) => {
    createOpenrouterStackedChart(usOverviewRoot.querySelector(`[data-openrouter-chart="${key}"]`), openrouterRankingsData.charts?.[key], { compact: true });
  });
  usOverviewRoot.querySelectorAll("[data-openrouter-scale]").forEach((button) => {
    button.addEventListener("click", () => {
      state.openrouterScale = button.dataset.openrouterScale || "linear";
      renderOpenrouterOverview();
    });
  });
  usOverviewRoot.querySelectorAll("[data-openrouter-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.openrouterLeaderboardView = button.dataset.openrouterView || "week";
      renderOpenrouterOverview();
    });
  });
  usOverviewRoot.querySelectorAll("[data-openrouter-openness]").forEach((button) => {
    button.addEventListener("click", () => {
      state.openrouterOpennessFilter = button.dataset.openrouterOpenness || "all";
      renderOpenrouterOverview();
    });
  });
}

function prepareMarketRsSearchBox() {
  const box = searchInput?.closest(".searchbox");
  rsSearchFocusSnapshot = document.activeElement === searchInput && box ? {
    start: searchInput.selectionStart,
    end: searchInput.selectionEnd,
    direction: searchInput.selectionDirection,
    top: box.getBoundingClientRect().top,
  } : null;
  // Keep the original input and its listeners alive when the RS markup is replaced.
  if (box && toolbarRow && box.parentElement !== toolbarRow) toolbarRow.prepend(box);
}

function mountMarketRsSearchBox() {
  const box = searchInput?.closest(".searchbox");
  const slot = usOverviewRoot.querySelector("[data-rs-search-slot]");
  if (!box || !slot) return;
  slot.appendChild(box);
  if (rsSearchFocusSnapshot) {
    const snapshot = rsSearchFocusSnapshot;
    searchInput.focus({ preventScroll: true });
    searchInput.setSelectionRange(snapshot.start, snapshot.end, snapshot.direction);
    window.scrollTo({ left: window.scrollX,
      top: window.scrollY + box.getBoundingClientRect().top - snapshot.top, behavior: "instant" });
  }
  rsSearchFocusSnapshot = null;
}

function render() {
  prepareCompanyViewRender();
  prepareBriefingRsChartRender();
  prepareMarketRsSearchBox();
  syncDashboardRoute();
  destroyCharts();
  const asiaRegion = getAsiaScreeningRegion();
  const asiaReady = !asiaRegion || ensureAsiaScreeningLoaded(asiaRegion);
  if (!asiaRegion) setScreeningContext(state.tab === "Screening" && state.screeningView === "RSSmallCap" ? "us-small" : "us");
  else if (asiaReady) setScreeningContext(asiaRegion);
  ensureValidSelection();
  const showRsToolbar = Boolean(asiaRegion) || (state.tab === "Screening" && ["RS", "RSSmallCap", "TrendScore", "Canslim"].includes(state.screeningView));
  const inlineRsSearch = !asiaRegion && state.tab === "Screening" && ["RS", "RSSmallCap", "TrendScore"].includes(state.screeningView);
  if (toolbarRow) {
    toolbarRow.classList.toggle("hidden", state.tab !== "Taiwan" && (!showRsToolbar || inlineRsSearch));
  }
  if (sortBox) {
    sortBox.classList.toggle("hidden", state.tab !== "Taiwan" || Boolean(asiaRegion));
  }
  if (searchInput) {
    if (showRsToolbar) {
      if (["RS", "RSSmallCap"].includes(state.screeningView)) {
        searchInput.placeholder = "Search ticker or company...";
      } else if (state.screeningView === "TrendScore") {
        searchInput.placeholder = "Search trend score ticker...";
      } else if (state.screeningView === "Canslim") {
        searchInput.placeholder = "Search CANSLIM ticker...";
      } else {
        searchInput.placeholder = "Search ticker or company...";
      }
    } else {
      searchInput.placeholder = "Search company...";
    }
  }
  headerCalendarLink?.classList.toggle("active", state.tab === "Research" && state.researchView === "Calendar");
  renderCountries();
  renderSubtabs();
  renderNestedSubtabs();
  renderCurrencies();
  renderSectors();

  if (asiaRegion) {
    renderAsiaScreening(asiaRegion);
    return;
  }

  if (state.tab === "DailyBriefing") {
    renderSummary([]);
    renderMarketBriefingOverview();
    return;
  }

  if (state.tab === "TradeData") {
    renderSummary([]);
    renderTradeDataOverview();
    return;
  }

  if (state.tab === "Screening") {
    renderSummary([]);
    if (state.screeningView === "VIX") renderMarketVixOverview();
    else if (state.screeningView === "Breadth") renderMarketBreadthOverview();
    else if (["RS", "RSSmallCap"].includes(state.screeningView)) renderMarketRsOverview();
    else if (state.screeningView === "TrendScore") renderMarketTrendScoreOverview();
    else if (state.screeningView === "Company") renderCompanyOverview();
    else if (state.screeningView === "AssetReturns") renderAssetReturnsOverview();
    else if (state.screeningView === "MarketScorecard") renderMarketScorecard();
    else renderMarketCanslimOverview();
    return;
  }

  if (state.tab === "Market") {
    renderSummary([]);
    if (state.marketView === "Index") {
      if (state.marketIndexView === "Total") renderMarketOverview();
      else renderIndexTrendOverview();
      return;
    }
    if (state.marketView === "FxCommodities") {
      renderMarketFxCommoditiesOverview();
      return;
    }
    if (state.marketView === "Liquidity") {
      renderMarketLiquidityOverview();
      return;
    }
    if (state.marketView === "Macro") {
      renderMarketMacroOverview();
      return;
    }
    if (state.marketView === "Valuation") {
      renderMarketValuationOverview();
      return;
    }
    return;
  }

  if (state.tab === "Tech") {
    renderSummary([]);
    if (state.techView === "Cloud") {
      renderCloudOverview();
      return;
    }
    if (state.techView === "AIData") {
      aiMarketSections[state.aiMarketView].render();
      return;
    }
    if (state.techView === "BigTech") {
      renderCapexOverview();
      return;
    }
    if (state.techView === "GPUCloud") renderGpuCloudOverview();
    else renderMemorySpotOverview();
    return;
  }

  if (state.tab === "Flows") {
    renderSummary([]);
    if (state.flowsView === "Cds") renderStudyCdsOverview();
    else renderStudyEtfTrackingOverview();
    return;
  }

  if (state.tab === "Research") {
    renderSummary([]);
    if (state.researchView === "BriefingPrint") {
      renderStudyBriefingPrintOverview();
      return;
    }
    if (state.researchView === "Cybersecurity") {
      renderCybersecurityOverview();
      return;
    }
    if (state.researchView === "MuseAI") {
      renderStudyMuseAIOverview();
      return;
    }
    if (state.researchView === "DataCenter") {
      renderStudyDataCenterOverview();
      return;
    }
    if (state.researchView === "MemoryCapa") {
      renderStudyMemoryCapaOverview();
      return;
    }
    if (state.researchView === "M7") {
      renderUSOverview();
      return;
    }
    if (state.researchView === "PowerInfra") {
      renderInfraOverview();
      return;
    }
    if (state.researchView === "Calendar") {
      renderStudyCalendarOverview();
      return;
    }
    renderStudyOverview();
    return;
  }

  usOverviewRoot.classList.add("hidden");
  usOverviewRoot.innerHTML = "";
  companyGrid.classList.remove("hidden");
  const list = filteredCompanies();
  renderSummary(list);
  renderCards(list);
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  if (searchRenderTimer) {
    window.clearTimeout(searchRenderTimer);
    searchRenderTimer = null;
  }
  if (event.isComposing) return;
  if (state.tab === "Screening" || getAsiaScreeningRegion()) {
    searchRenderTimer = window.setTimeout(() => {
      searchRenderTimer = null;
      if (getAsiaScreeningRegion() ? state.asiaView.endsWith("RS") : ["RS", "RSSmallCap"].includes(state.screeningView)) {
        resetRsCardLimit();
      } else if (getAsiaScreeningRegion() || state.screeningView === "TrendScore") {
        resetTrendScoreCardLimit();
      }
      if (state.screeningView === "Canslim") {
        resetCanslimCardLimit();
      }
      render();
    }, 120);
    return;
  }
  render();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  render();
});

isApplyingDashboardRoute = true;
const initialDashboardRouteHash = applyDashboardRouteFromHash();
isApplyingDashboardRoute = false;
if (window.location.hash !== initialDashboardRouteHash) {
  syncDashboardRoute({ replace: true });
}
window.addEventListener("popstate", handleDashboardRouteChange);
window.addEventListener("hashchange", handleDashboardRouteChange);

render();
refreshBrandMeta();
