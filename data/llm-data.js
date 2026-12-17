window.llmDashboardData = {
  "updatedAt": "2026-12-04",
  "colors": {
    "openai": "#111827",
    "anthropic": "#d97745"
  },
  "snapshots": [
    {
      "provider": "OpenAI",
      "kind": "reported",
      "metric": "보도된 연환산 매출 런레이트",
      "value": "$50B 내외",
      "asOf": "2026-11 기준 · 2026-12-03 보도",
      "tone": "openai",
      "sourceUrl": "https://www.wsj.com/tech/ai/anthropic-ipo-openai-funding-a98add56"
    },
    {
      "provider": "Anthropic",
      "kind": "reported",
      "metric": "공시된 연환산 매출 런레이트",
      "value": "$81B 내외",
      "asOf": "2026-10 기준 · 2026-11-10 공시",
      "tone": "anthropic",
      "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm"
    },
    {
      "provider": "OpenAI",
      "kind": "tracking",
      "metric": "TickerTrends ARR 추정치",
      "value": "$56.25B",
      "asOf": "2026-11-25 · 관측 기준",
      "tone": "openai",
      "sourceUrl": "https://blog.tickertrends.io/p/openai-arr-growth-slowdown"
    },
    {
      "provider": "Anthropic",
      "kind": "tracking",
      "metric": "TickerTrends ARR 추정치",
      "value": "$82.33B",
      "asOf": "2026-10-30 · 관측 기준",
      "tone": "anthropic",
      "sourceUrl": "https://blog.tickertrends.io/p/anthropics-october-arr-topped-80b"
    }
  ],
  "revenue": {
    "title": "OpenAI vs Anthropic 매출 런레이트",
    "subtitle": "실선: 회사 발표·언론 보도 · 점선: TickerTrends 추정치 · 단위 $B",
    "labels": [
      "2023-12",
      "2024-01",
      "2024-06",
      "2024-12",
      "2025-05",
      "2025-06",
      "2025-08",
      "2025-12",
      "2026-01",
      "2026-02",
      "2026-03",
      "2026-04",
      "2026-05",
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11"
    ],
    "series": [
      {
        "key": "openai",
        "name": "OpenAI 회사 발표·보도",
        "mode": "actual",
        "values": [
          1.6,
          null,
          3.4,
          5.5,
          null,
          10,
          13,
          20,
          null,
          25,
          null,
          null,
          null,
          null,
          30,
          null,
          50,
          null,
          50
        ],
        "observations": {
          "2026-07": {
            "provider": "openai",
            "kind": "reported",
            "value": 30,
            "date": "2026-07-15",
            "asOf": null,
            "observationMonth": "2026-07",
            "publishedAt": "2026-10-08",
            "dateBasis": "month-via-epoch",
            "sourceUrl": "https://www.ft.com/content/b66a9858-f8fb-46cb-b506-44bfe26fca2a?syn-25a6b1a6=1",
            "sourceTitle": "Epoch AI: OpenAI 30B July",
            "verificationUrl": "https://epoch.ai/data/ai_companies_revenue_reports.csv",
            "sourceName": "Epoch AI 공개 집계",
            "qualifier": "approximately",
            "note": "Epoch AI가 원문 출처와 함께 제공한 회사 전체 런레이트입니다. 기준 월만 표시하며 데이터셋의 일자를 정확한 관측일로 단정하지 않습니다. 후속 FT 보도에서 클라우드 파트너 매출을 gross-up한 이전 수치와 구분해 수정한 값입니다.",
            "originalSourceNotes": "Bloomberg previously reported that OpenAI had exceeded $40B in annualized revenue in August. However, a later FT report provided further context that the $40B figure was the result of an investor analysis grossing up OpenAI's revenue to include cloud provider revenue that wasn't shared with OpenAI. FT reported that OpenAI was near 30bn annualized in July.",
            "confidence": "Likely",
            "status": "reported",
            "reportedAt": "2026-10-08",
            "revisions": [
              {
                "value": 40,
                "sourceLabel": "Bloomberg · 2026-08-13 보도 · $40B 초과",
                "sourceUrl": "https://finance.yahoo.com/technology/ai/articles/openai-revenue-run-rate-tops-213604019.html"
              }
            ]
          },
          "2026-09": {
            "provider": "openai",
            "kind": "reported",
            "value": 50,
            "date": "2026-09-01",
            "asOf": null,
            "observationMonth": "2026-09",
            "publishedAt": "2026-10-08",
            "dateBasis": "observation-month",
            "sourceUrl": "https://www.axios.com/2026/10/08/openai-50-billion-arr-anthropic-revenue-accounting",
            "sourceTitle": "OpenAI annualized revenue $20 billion less than previously reported",
            "verificationUrl": "https://epoch.ai/data/ai_companies_revenue_reports.csv",
            "sourceName": "Axios / FT 정정 보도",
            "qualifier": "approximately",
            "note": "9월 기준 약 $50B. $70B는 클라우드 파트너 몫을 gross-up한 비교치로, OpenAI에 귀속되는 매출 기준과 다름. 기준 월만 확인되어 특정 기준일은 지정하지 않음. Epoch CSV의 보도일 2026-09-08은 관측일보다 빨라 자동 반영하지 않고 원문 게시일 2026-10-08로 검증해 보완함.",
            "status": "reported",
            "reportedAt": "2026-10-08"
          },
          "2026-11": {
            "provider": "openai",
            "kind": "reported",
            "value": 50,
            "date": "2026-11-30",
            "asOf": null,
            "observationMonth": "2026-11",
            "publishedAt": "2026-12-03",
            "dateBasis": "month-via-epoch",
            "sourceUrl": "https://www.wsj.com/tech/ai/anthropic-ipo-openai-funding-a98add56",
            "sourceTitle": "Epoch AI: Nov 50B",
            "verificationUrl": "https://epoch.ai/data/ai_companies_revenue_reports.csv",
            "sourceName": "Epoch AI 공개 집계",
            "qualifier": "approximately",
            "note": "Epoch AI가 원문 출처와 함께 제공한 회사 전체 런레이트입니다. 기준 월만 표시하며 데이터셋의 일자를 정확한 관측일로 단정하지 않습니다.",
            "originalSourceNotes": "Per WSJ: \"It ended the month of November with $50 billion in a measure of its annualized revenue, roughly where it stood two months earlier, the people said.\"",
            "confidence": "Likely",
            "status": "reported",
            "reportedAt": "2026-12-03"
          }
        },
        "sourceLabels": [
          "The Information",
          null,
          "The Information",
          "Reuters",
          null,
          "OpenAI / Reuters",
          "Axios",
          "OpenAI CFO",
          null,
          "The Information / Reuters",
          null,
          null,
          null,
          null,
          "Epoch AI 공개 집계 · 2026-10-08 · 2026-07 기준",
          null,
          "Axios / FT 정정 보도 · 2026-10-08 · 2026-09 기준",
          null,
          "Epoch AI 공개 집계 · 2026-12-03 · 2026-11 기준"
        ]
      },
      {
        "key": "openai",
        "name": "OpenAI 추적치",
        "mode": "tracking",
        "values": [
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          21.4,
          23.9,
          26.9,
          28.8,
          33,
          37.3,
          42.6,
          44.5,
          50.44,
          55.2,
          56.25
        ],
        "sourceLabels": [
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          "TickerTrends · Jan 19",
          "TickerTrends · Feb 14",
          "TickerTrends · Mar 13",
          "TickerTrends · Apr 8",
          "TickerTrends · May 30",
          "TickerTrends · Jun 25",
          "TickerTrends 추정 · 기준일 2026-07-29",
          "TickerTrends 추정 · 기준일 2026-08-27",
          "TickerTrends 추정 · 게시일 기준 · 관측일 미공개 2026-09-29",
          "TickerTrends 추정 · 기준일 2026-10-02",
          "TickerTrends 추정 · 기준일 2026-11-25"
        ],
        "observations": {
          "2026-07": {
            "provider": "openai",
            "value": 42.6,
            "date": "2026-07-29",
            "asOf": "2026-07-29",
            "publishedAt": "2026-07-30",
            "dateBasis": "observation",
            "sourceUrl": "https://blog.tickertrends.io/p/openai-arr-growth-accelerated-july-2026",
            "sourceTitle": "OpenAI ARR Growth Accelerated Into July",
            "status": "tracking"
          },
          "2026-08": {
            "provider": "openai",
            "value": 44.5,
            "date": "2026-08-27",
            "asOf": "2026-08-27",
            "publishedAt": "2026-12-04",
            "dateBasis": "observation",
            "sourceUrl": "https://blog.tickertrends.io/p/openai-arr-growth-slowdown",
            "sourceTitle": "TickerTrends Tracked a Slowdown in OpenAI’s ARR Growth",
            "status": "tracking"
          },
          "2026-09": {
            "provider": "openai",
            "value": 50.44,
            "date": "2026-09-29",
            "asOf": null,
            "publishedAt": "2026-09-29",
            "dateBasis": "publication",
            "sourceUrl": "https://blog.tickertrends.io/p/openai-and-anthropic-arr-tracking",
            "sourceTitle": "OpenAI and Anthropic ARR Tracking",
            "status": "tracking"
          },
          "2026-10": {
            "provider": "openai",
            "value": 55.2,
            "date": "2026-10-02",
            "asOf": "2026-10-02",
            "publishedAt": "2026-12-04",
            "dateBasis": "observation",
            "sourceUrl": "https://blog.tickertrends.io/p/openai-arr-growth-slowdown",
            "sourceTitle": "TickerTrends Tracked a Slowdown in OpenAI’s ARR Growth",
            "status": "tracking"
          },
          "2026-11": {
            "provider": "openai",
            "value": 56.25,
            "date": "2026-11-25",
            "asOf": "2026-11-25",
            "publishedAt": "2026-12-04",
            "dateBasis": "observation",
            "sourceUrl": "https://blog.tickertrends.io/p/openai-arr-growth-slowdown",
            "sourceTitle": "TickerTrends Tracked a Slowdown in OpenAI’s ARR Growth",
            "status": "tracking"
          }
        }
      },
      {
        "key": "anthropic",
        "name": "Anthropic 회사 발표·보도",
        "mode": "actual",
        "values": [
          null,
          0.087,
          null,
          1,
          3,
          null,
          5,
          9,
          null,
          14,
          19,
          30,
          47,
          null,
          65,
          null,
          71,
          81.0,
          null
        ],
        "observations": {
          "2026-07": {
            "asOf": "2026-07-31",
            "reportedAt": "2026-08-17",
            "status": "reported",
            "qualifier": "more-than",
            "sourceUrl": "https://www.aol.com/articles/anthropic-revenue-run-rate-tops-213602000.html",
            "note": "Reuters가 투자자에게 공유된 수치를 관계자에게 확인. Bloomberg 최초 보도. 공식 공시나 감사된 연매출이 아님."
          },
          "2026-10": {
            "provider": "anthropic",
            "kind": "reported",
            "value": 81.0,
            "date": "2026-10-31",
            "asOf": "2026-10-31",
            "observationMonth": "2026-10",
            "publishedAt": "2026-11-10",
            "dateBasis": "month-via-epoch",
            "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm",
            "sourceTitle": "Epoch AI: October 2026 81B",
            "verificationUrl": "https://epoch.ai/data/ai_companies_revenue_reports.csv",
            "sourceName": "SEC 공시 · Epoch AI",
            "qualifier": "approximately",
            "note": "10월 말 연환산 매출 런레이트로, 11월 10일 S-1/A 공시 기준입니다.",
            "originalSourceNotes": "Revenue run rate was $81bn as of October 31, per Anthropic's S-1 amendment. ",
            "confidence": "Confident",
            "sourceKind": "filing",
            "status": "reported",
            "reportedAt": "2026-11-10"
          },
          "2026-09": {
            "provider": "anthropic",
            "kind": "reported",
            "value": 71,
            "date": "2026-09-30",
            "asOf": "2026-09-30",
            "observationMonth": "2026-09",
            "publishedAt": "2026-11-10",
            "dateBasis": "month-via-epoch",
            "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm",
            "sourceTitle": "Epoch AI: September 2026 71B",
            "verificationUrl": "https://epoch.ai/data/ai_companies_revenue_reports.csv",
            "sourceName": "SEC 공시 · Epoch AI",
            "qualifier": "approximately",
            "note": "9월 말 런레이트는 10월 말 $81B에서 공시된 전월 대비 증가액 $10B를 뺀 값입니다.",
            "originalSourceNotes": "per S-1: \"Additionally, our Run-Rate Revenue was approximately $81 billion as of October 31, 2026, up $10 billion from September 30, 2026\"",
            "confidence": "Confident",
            "sourceKind": "filing",
            "status": "reported",
            "reportedAt": "2026-11-10"
          }
        },
        "sourceLabels": [
          null,
          "Anthropic",
          null,
          "Reuters",
          "Reuters",
          null,
          "Anthropic",
          "Anthropic / Bloomberg",
          null,
          "Anthropic",
          "Bloomberg",
          "Anthropic",
          "Anthropic",
          null,
          "Reuters / Bloomberg · 2026-08-17 보도 · $65B 초과",
          null,
          "SEC 공시 · Epoch AI · 2026-11-10 · 2026-09 기준",
          "SEC 공시 · Epoch AI · 2026-11-10 · 2026-10 기준",
          null
        ]
      },
      {
        "key": "anthropic",
        "name": "Anthropic 추적치",
        "mode": "tracking",
        "values": [
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          10.2,
          14.9,
          21.7,
          35.6,
          54.6,
          69.6,
          74.1,
          null,
          76.8,
          82.33,
          null
        ],
        "sourceLabels": [
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          "TickerTrends · Jan 19",
          "TickerTrends · Feb 26",
          "TickerTrends · Mar 21",
          "TickerTrends · Apr 27",
          "TickerTrends · May 21",
          "TickerTrends · Jun 27",
          "TickerTrends 추정 · 게시일 기준 · 관측일 미공개 2026-07-23",
          null,
          "TickerTrends 추정 · 게시일 기준 · 관측일 미공개 2026-09-29",
          "TickerTrends 추정 · 기준일 2026-10-30",
          null
        ],
        "observations": {
          "2026-07": {
            "provider": "anthropic",
            "value": 74.1,
            "date": "2026-07-23",
            "asOf": null,
            "publishedAt": "2026-07-23",
            "dateBasis": "publication",
            "sourceUrl": "https://blog.tickertrends.io/p/anthropic-vs-openai-arr-tracking",
            "sourceTitle": "Anthropic Is Tracking Above OpenAI in ARR, but Its Growth Is Beginning to Decelerate",
            "status": "tracking"
          },
          "2026-09": {
            "provider": "anthropic",
            "value": 76.8,
            "date": "2026-09-29",
            "asOf": null,
            "publishedAt": "2026-09-29",
            "dateBasis": "publication",
            "sourceUrl": "https://blog.tickertrends.io/p/openai-and-anthropic-arr-tracking",
            "sourceTitle": "OpenAI and Anthropic ARR Tracking",
            "status": "tracking"
          },
          "2026-10": {
            "provider": "anthropic",
            "value": 82.33,
            "date": "2026-10-30",
            "asOf": "2026-10-30",
            "publishedAt": "2026-11-06",
            "dateBasis": "observation",
            "sourceUrl": "https://blog.tickertrends.io/p/anthropics-october-arr-topped-80b",
            "sourceTitle": "Anthropic’s October ARR Topped $80B Consistent With TickerTrends Tracking",
            "status": "tracking"
          }
        }
      }
    ]
  },
  "methodology": [
    "실선은 회사 발표·언론 보도, 점선은 TickerTrends 추정치입니다. 추정치를 회사 공식 ARR로 해석하지 않습니다.",
    "월별로 가장 최근 공개된 추정치를 표시합니다. 별도 관측일이 없으면 게시일 기준이며, 실제 관측일과 구분합니다. 새 수치가 없으면 기존 값과 날짜를 유지합니다.",
    "연환산 런레이트는 최근 매출을 연간으로 환산한 속도 지표이며, 감사된 연간 매출이나 계약 잔고 기준 SaaS ARR과는 다릅니다.",
    "두 회사의 클라우드 파트너 매출 총액·순액 인식 방식이 달라 완전히 동일한 회계 기준 비교는 아닙니다. 빈 구간을 잇는 선은 일별 관측치나 보간한 데이터가 아닙니다.",
    "OpenAI는 2026-10-08 정정 보도에 따라 7월 약 $30B, 9월 약 $50B를 반영했습니다. 이전 $40B·$70B는 클라우드 파트너 몫을 포함한 gross-up 비교치여서 현재 보도 시계열과 구분합니다. 7월 이전 값까지 모두 재작성된 순액 시계열은 아닙니다.",
    "TickerTrends RSS와 Epoch AI 공개 매출 이력을 매일 확인합니다. 분기 매출을 4배한 값이나 전망치를 새로운 ARR로 넣지 않으며, 새 숫자가 공개되지 않으면 수치 기준일을 유지하고 최근 확인 시각만 갱신합니다."
  ],
  "sources": [
    {
      "label": "Anthropic: 7월 말 $65B 초과 (Reuters 2026-08-17, AOL 전재)",
      "url": "https://www.aol.com/articles/anthropic-revenue-run-rate-tops-213602000.html"
    },
    {
      "label": "이전 OpenAI $40B 보도: 후속 정정 전 gross-up 수치 (Bloomberg 2026-08-13)",
      "url": "https://finance.yahoo.com/technology/ai/articles/openai-revenue-run-rate-tops-213604019.html"
    },
    {
      "label": "이전 OpenAI 보도 기준일 대조 자료 (TickerTrends 2026-08-14, 현재 값은 정정 반영)",
      "url": "https://blog.tickertrends.io/p/openai-arr-tracking-44-3b-bloomberg-40b-run-rate"
    },
    {
      "label": "매출 비교 유의사항: 클라우드 파트너 총액·순액 인식 (Axios 2026-09-03)",
      "url": "https://www.axios.com/2026/09/03/anthropic-and-openais-revenue-chasm-explained"
    },
    {
      "label": "TickerTrends: OpenAI vs Anthropic ARR tracking (Jul 23, 2026)",
      "url": "https://blog.tickertrends.io/p/anthropic-vs-openai-arr-tracking"
    },
    {
      "label": "OpenAI revenue: Reuters / The Information",
      "url": "https://uk.finance.yahoo.com/news/openai-tops-25-billion-annualized-033836274.html"
    },
    {
      "label": "OpenAI revenue: Reuters ($10B, June 2025)",
      "url": "https://m.investing.com/news/stock-market-news/openais-annualized-revenue-hits-10-billion-up-from-55-billion-in-december-2024-4087508"
    },
    {
      "label": "Anthropic Series F: $5B run-rate and 300K business customers",
      "url": "https://www.anthropic.com/news/anthropic-raises-series-f-at-usd183b-post-money-valuation"
    },
    {
      "label": "Anthropic Series H: $47B run-rate",
      "url": "https://www.anthropic.com/news/series-h"
    },
    {
      "label": "TickerTrends: OpenAI ARR Growth Accelerated Into July",
      "url": "https://blog.tickertrends.io/p/openai-arr-growth-accelerated-july-2026"
    },
    {
      "label": "TickerTrends: OpenAI and Anthropic ARR Tracking",
      "url": "https://blog.tickertrends.io/p/openai-and-anthropic-arr-tracking"
    },
    {
      "label": "Epoch AI: OpenAI 30B July",
      "url": "https://www.ft.com/content/b66a9858-f8fb-46cb-b506-44bfe26fca2a?syn-25a6b1a6=1"
    },
    {
      "label": "Epoch AI 공개 매출 이력: 원문 교차 확인",
      "url": "https://epoch.ai/data/ai_companies_revenue_reports.csv"
    },
    {
      "label": "Epoch AI: July 2026 65B",
      "url": "https://www.bloomberg.com/news/articles/2026-08-17/anthropic-revenue-run-rate-surpasses-65-billion-ahead-of-ipo"
    },
    {
      "label": "OpenAI annualized revenue $20 billion less than previously reported",
      "url": "https://www.axios.com/2026/10/08/openai-50-billion-arr-anthropic-revenue-accounting"
    },
    {
      "label": "Epoch AI: October 2026 81B",
      "url": "https://www.ft.com/content/314e17df-e7af-4814-b208-70a0557cb452?syn-25a6b1a6=1"
    },
    {
      "label": "Epoch AI: September 2026 71B",
      "url": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm"
    },
    {
      "label": "Epoch AI: Nov 50B",
      "url": "https://www.wsj.com/tech/ai/anthropic-ipo-openai-funding-a98add56"
    },
    {
      "label": "TickerTrends Tracked a Slowdown in OpenAI’s ARR Growth",
      "url": "https://blog.tickertrends.io/p/openai-arr-growth-slowdown"
    },
    {
      "label": "Anthropic’s October ARR Topped $80B Consistent With TickerTrends Tracking",
      "url": "https://blog.tickertrends.io/p/anthropics-october-arr-topped-80b"
    }
  ],
  "arrRefresh": {
    "checkedAt": "2026-12-17T01:39:47.158495+00:00",
    "sources": [
      {
        "key": "tickertrends",
        "url": "https://blog.tickertrends.io/feed",
        "status": "ok",
        "observations": 9,
        "reviewWarnings": 2
      },
      {
        "key": "epoch",
        "url": "https://epoch.ai/data/ai_companies_revenue_reports.csv",
        "status": "ok",
        "observations": 5,
        "reviewWarnings": 1
      }
    ]
  }
};
