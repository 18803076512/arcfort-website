#!/usr/bin/env node

import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { siteConfig } from "../lib/content/site.ts";
import { parseCsv } from "./product-import-utils.ts";
import {
  assessSearchConsoleFreshness,
  isValidIsoEvidenceDate,
} from "./search-console-freshness.ts";

const priorityPages = [
  "distributor-supply",
  "oem-service",
  "products/mig-mag-torch-parts",
  "products/tig-torch-parts",
  "products/plasma-cutting-consumables",
];

export const commercialFilter = `^${siteConfig.url.replaceAll(".", "\\.")}/(${priorityPages.join("|")})$`;
export const machineGuideUrl = siteConfig.url + "/guides/welding-machine-sourcing-checklist";
export const machineGuideFilter = `^${machineGuideUrl.replaceAll(".", "\\.")}$`;
const legacyBrandFilter = "(?i)arc[ ._-]*fort|埃勒森";
export const brandFilter = legacyBrandFilter + "|ailesen";
const brandFilterVersion = "arcfort-ailesen-v2";
type Scope = "--site" | "--priority" | "--nonbrand" | "--machine-guide";
type Counts = { clicks: number; impressions: number; position: number | null };
type Source = { chart: string; countries: string; filters: string };
const day = 86_400_000;
const help = `node --experimental-strip-types scripts/search-console-markets.ts <范围> <前28天目录> <后28天目录>
每个目录只读取 Chart.csv 或 Dates.csv、Countries.csv、Filters.csv。请确认域名资源为 arcfortweld.com，搜索类型为网页，日期已完整。
按美国太平洋日期排除当天和此前两天。dateFilter 为 operator-review 时请对照原报告复核起止日期。
--site       无额外筛选
--priority   网页必须匹配正则  ${commercialFilter}
--machine-guide   焊机采购指南单页，网页必须匹配正则  ${machineGuideFilter}
仅用于 Google 网页搜索，不能用 Bing 或邮件数量代替，不参与重点市场筛选。
--nonbrand   查询必须不匹配正则  ${brandFilter}
品牌口径第 2 版包含 Ailesen。请用同一新版正则重新导出前后两期。
详见 docs/seo/search-console-markets.md。仅 --priority 可产生候选市场。`;

class InputError extends Error {}
function check(valid: unknown, message: string): asserts valid {
  if (!valid) throw new InputError(message);
}

function table(csv: string, fields: string[][]) {
  const [headers, ...rows] = parseCsv(csv.replace(/^\uFEFF/, ""));
  check(headers && new Set(headers).size === headers.length, "CSV 表头缺失或重复。");
  const columns = fields.map((names) => {
    const matches = headers.flatMap((name, i) => (names.includes(name.trim()) ? [i] : []));
    check(matches.length === 1, `请检查 ${names[0]} 列，使用未开启比较的单周期 CSV。`);
    return matches[0];
  });
  const positions = headers.flatMap((name, i) =>
    ["Position", "Average position", "排名", "平均排名"].includes(name.trim()) ? [i] : [],
  );
  check(positions.length <= 1, "排名列重复。");
  if (positions.length) columns.push(positions[0]);
  return rows.map((row) => {
    check(row.length === headers.length, "CSV 列数不一致。");
    return columns.map((i) => row[i].trim());
  });
}

// Search Console daily reports follow Pacific calendar days, including DST transitions.
export function searchReportDay(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function lastSearchReportEnd(asOf: string) {
  check(isValidIsoEvidenceDate(asOf), "复核日无效。");
  return new Date(Date.parse(asOf) - 3 * day).toISOString().slice(0, 10);
}

// A relative period cannot prove the actual dates. Reject labels that cannot span 28 days.
function checkRelativePeriod(label: string) {
  const text = label.normalize("NFKC").trim().replace(/\s+/g, " ");
  const period =
    /^(?:last|past|previous) (\d+) (hours?|days?|weeks?|months?|years?)$/i.exec(text) ??
    /^(?:过去|最近|近|前) *(\d+) *(?:个 *)?(小时|天|日|周|星期|月|年)$/.exec(text);
  if (!period) return;
  const amount = Number(period[1]);
  const unit = period[2];
  // A single calendar month might be February, so leave it for the operator to review.
  const plausible =
    (/^(?:days?|天|日)$/i.test(unit) && amount === 28) ||
    (/^(?:weeks?|周|星期)$/i.test(unit) && amount === 4) ||
    (/^(?:months?|月)$/i.test(unit) && amount === 1) ||
    (/^(?:hours?|小时)$/i.test(unit) && amount === 672);
  check(plausible, "筛选表的相对周期与 28 天不符。请用自定义日期重新导出对应周期。");
}

// Only cross-check complete, unambiguous date pairs. Never infer numeric month/day order.
function verifyDateRange(label: string, start: string, end: string) {
  checkRelativePeriod(label);
  const months =
    "January February March April May June July August September October November December".split(
      " ",
    );
  const standard = label
    .replace(/(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/g, "$1-$2-$3")
    .replace(
      /\b([a-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})\b/gi,
      (text, name: string, d: string, y: string) => {
        const m = months.findIndex((month) =>
          [month, month.slice(0, 3)].some((part) => part.toLowerCase() === name.toLowerCase()),
        );
        return m < 0 ? text : [y, m + 1, d].join("-");
      },
    );
  const dates = standard.match(
    /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\s*(?:[-–—~～至到]|to)\s*(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/i,
  );
  if (!dates) return "operator-review";
  const iso = (i: number) =>
    [dates[i], dates[i + 1].padStart(2, "0"), dates[i + 2].padStart(2, "0")].join("-");
  check(
    iso(1) === start && iso(4) === end,
    "筛选条件中的日期与每日图表不一致，请从同一批导出重新选择文件。",
  );
  return "matched";
}

function validateFilters(csv: string, scope: Scope) {
  const rows = table(csv, [
    ["Filter", "过滤条件", "筛选器", "过滤器", "筛选条件"],
    ["Value", "值"],
  ]);
  const isPage = scope === "--priority" || scope === "--machine-guide";
  const expected =
    scope === "--machine-guide"
      ? machineGuideFilter
      : scope === "--priority"
        ? commercialFilter
        : brandFilter;
  let web = false;
  let scoped = false;
  let dateLabel = "";
  for (const [name, value] of rows) {
    if (["Date", "日期"].includes(name)) {
      check(!dateLabel && value, "日期筛选缺失或重复。");
      dateLabel = value;
      continue;
    }
    if (["Search type", "搜索类型"].includes(name)) {
      check(!web && ["Web", "网页", "网络"].includes(value), "请用网页搜索的单周期报告。");
      web = true;
      continue;
    }
    const matched = isPage
      ? ["Page", "网页", "页面"].includes(name)
      : scope === "--nonbrand" && ["Query", "查询"].includes(name);
    // Some exports omit the operator. The explicit CLI scope also attests the UI selection.
    const signed = (isPage ? "+" : "-") + expected;
    const normalized = value.replace(/^([+-])\s+/, "$1");
    if (scope === "--nonbrand" && matched) {
      check(
        ![legacyBrandFilter, "-" + legacyBrandFilter].includes(normalized),
        "检测到旧版非品牌筛选。请用含 Ailesen 的新版正则重新导出前后两期。",
      );
    }
    check(
      !scoped && matched && [expected, signed].includes(normalized),
      "过滤条件与选定范围不符。请按 --help 核对筛选项和正则。",
    );
    scoped = true;
  }
  check(web && (scope === "--site" || scoped), "缺少搜索类型或范围筛选条件。");
  return dateLabel;
}

// Report only normalized codes. Unknown labels, queries, account names and paths never reach stdout.
const countries = new Map<string, string>();
const isoRegions =
  `AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ
BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM
DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS
GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN
KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ
MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM
PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV
SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI
VN VU WF WS YE YT ZA ZM ZW`.split(/\s+/);
for (const locale of ["en", "zh-CN"]) {
  const names = new Intl.DisplayNames(locale, { type: "region" });
  for (const code of isoRegions) {
    countries.set(code.toLowerCase(), code);
    countries.set(names.of(code)!.toLowerCase(), code);
  }
}
countries.set("turkey", "TR");
countries.set("uk", "GB");
countries.set("usa", "US");
for (const [label, code] of Object.entries({
  香港: "HK",
  澳门: "MO",
  中国台湾: "TW",
  中国香港: "HK",
  中国澳门: "MO",
  中国大陆: "CN",
  "hong kong": "HK",
  macao: "MO",
  macau: "MO",
  "mainland china": "CN",
}))
  countries.set(label, code);

function metrics(clicks: string, impressions: string, position?: string): Counts {
  const valid = (n: string) => /^\d+$/.test(n) && Number.isSafeInteger(Number(n));
  check(
    valid(clicks) && valid(impressions) && Number(clicks) <= Number(impressions),
    "点击次数和展示次数须为有效非负整数，且点击不超过展示。",
  );
  const rank =
    position && !["-", "—", "–"].includes(position) && Number(impressions)
      ? Number(position)
      : null;
  check(rank === null || (Number.isFinite(rank) && rank >= 1), "请检查排名数据。");
  return { clicks: Number(clicks), impressions: Number(impressions), position: rank };
}

function sum(all: Counts[]): Counts {
  let clicks = 0,
    impressions = 0,
    weighted = 0;
  let complete = true;
  for (const row of all) {
    clicks += row.clicks;
    impressions += row.impressions;
    if (row.impressions && row.position === null) complete = false;
    else weighted += row.impressions * (row.position ?? 0);
  }
  check(Number.isSafeInteger(impressions), "总展示量超出安全计算范围。");
  return { clicks, impressions, position: impressions && complete ? weighted / impressions : null };
}

function summary(counts: Counts) {
  return {
    clicks: counts.clicks,
    impressions: counts.impressions,
    averagePosition: counts.position === null ? null : Number(counts.position.toFixed(2)),
    ctrPercent: counts.impressions
      ? Number(((100 * counts.clicks) / counts.impressions).toFixed(2))
      : null,
  };
}

function period(source: Source, scope: Scope) {
  const dateLabel = validateFilters(source.filters, scope);
  const counts = [
    ["Clicks", "点击次数", "点击量"],
    ["Impressions", "展示次数", "展示量"],
  ];
  const dates = table(source.chart, [["Date", "日期"], ...counts]).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  check(
    dates.length === 28 &&
      dates.every(
        ([d], i) =>
          isValidIsoEvidenceDate(d) && Date.parse(d) === Date.parse(dates[0][0]) + day * i,
      ),
    "Chart.csv 必须是连续的 28 天，日期用 YYYY-MM-DD。",
  );
  const dateFilter = verifyDateRange(dateLabel, dates[0][0], dates[27][0]);
  const chart = sum(dates.map(([, c, i, p]) => metrics(c, i, p)));
  const market = new Map<string, Counts>();
  const all = table(source.countries, [["Country", "国家/地区", "国家或地区", "国家"], ...counts]);
  let unknown = 0;
  const countryRows = all.map(([name, c, i, p]) => {
    const count = metrics(c, i, p);
    const code = countries.get(name.toLowerCase());
    if (!code) unknown++;
    else {
      check(!market.has(code), "国家或地区重复，请检查导出维度。");
      market.set(code, count);
    }
    return count;
  });
  const observed = sum(countryRows);
  check(
    observed.clicks <= chart.clicks && observed.impressions <= chart.impressions,
    "国家行合计超过同期图表，请核对文件所属导出批次。",
  );
  // The overseas subset excludes CN/HK/MO/TW and unrecognized rows by reporting convention.
  for (const code of ["CN", "HK", "MO", "TW"]) market.delete(code);
  const overseas = market.size ? sum([...market.values()]) : null;
  return {
    dateFilter,
    start: dates[0][0],
    end: dates[27][0],
    chart,
    market,
    overseas,
    unknown,
    coverageGap: observed.clicks !== chart.clicks || observed.impressions !== chart.impressions,
  };
}

function comparison(previous: Counts | null, current: Counts | null, comparable = true) {
  function change(metric: "clicks" | "impressions") {
    if (!comparable || !previous || !current) return null;
    const delta = current[metric] - previous[metric];
    return {
      delta,
      percent: previous[metric] ? Number(((100 * delta) / previous[metric]).toFixed(2)) : null,
    };
  }
  return {
    previous: previous && summary(previous),
    current: current && summary(current),
    clicks: change("clicks"),
    impressions: change("impressions"),
  };
}

export function compareSearchMarkets(scope: Scope, prior: Source, latest: Source, asOf: string) {
  const before = period(prior, scope),
    now = period(latest, scope);
  check(
    Date.parse(before.end) + day === Date.parse(now.start),
    "两个 28 天周期必须前后相邻且不重叠。",
  );
  check(
    now.end <= lastSearchReportEnd(asOf),
    "请选择已结束的日期范围，排除美国太平洋日期当天及之前两天。",
  );
  const freshness = assessSearchConsoleFreshness(asOf, now.end);
  const eligible = [...now.market]
    .filter(([, m]) => m.clicks >= 2 && m.impressions >= 50)
    .sort(
      ([a, x], [b, y]) =>
        y.clicks - x.clicks || y.impressions - x.impressions || a.localeCompare(b),
    );
  const canRank = scope === "--priority" && !freshness.stale && !now.unknown && !now.coverageGap;
  const comparable = !before.unknown && !before.coverageGap && !now.unknown && !now.coverageGap;
  const interval = (p: ReturnType<typeof period>) => ({
    start: p.start,
    dateFilter: p.dateFilter,
    end: p.end,
    unknownCountryRows: p.unknown,
    countryTotalsDifferFromChart: p.coverageGap,
  });
  return {
    scope,
    ...(scope === "--nonbrand" ? { brandFilterVersion } : {}),
    ...(scope === "--machine-guide"
      ? {
          searchEngine: "Google",
          page: machineGuideUrl,
          // List both periods alphabetically. Missing countries stay null instead of zero.
          guideCountries: [...new Set([...before.market.keys(), ...now.market.keys()])]
            .sort()
            .map((country) => ({
              country,
              ...comparison(
                before.market.get(country) ?? null,
                now.market.get(country) ?? null,
                comparable,
              ),
            })),
        }
      : {}),
    asOf,
    previous: interval(before),
    current: interval(now),
    ...freshness,
    chartTotals: comparison(before.chart, now.chart),
    observedOverseasRows: comparison(before.overseas, now.overseas, comparable),
    eligibleMarkets: canRank ? eligible.length : null,
    candidates: canRank
      ? eligible.slice(0, 3).map(([country, row]) => ({
          country,
          ...comparison(before.market.get(country) ?? null, row, comparable),
        }))
      : [],
    note:
      scope === "--machine-guide"
        ? "只分析焊机采购指南的 Google 网页搜索表现，不参与五页市场筛选。Bing 引荐和邮件收件需单独核对。"
        : scope !== "--priority"
          ? "仅统计所选范围。筛选市场请选择五个重点页。"
          : freshness.stale
            ? "历史数据，暂缓选市场。"
            : !canRank
              ? "本期存在未知国家或数据缺口，核对后重跑。"
              : eligible.length < 3
                ? "合格市场不足三个，保留现有候选，继续观察。"
                : "候选待结合产品匹配度与真实询盘复核。",
  };
}

function readExport(directory: string): Source {
  function csv(name: string) {
    const file = join(directory, name + ".csv");
    const stat = statSync(file);
    check(stat.isFile() && stat.size <= 1024 * 1024, "每份明细应为 1 MB 以内的 CSV 文件。");
    return readFileSync(file, "utf8");
  }
  const daily = ["Chart", "Dates"].filter((name) => existsSync(join(directory, name + ".csv")));
  check(daily.length === 1, "每个目录应包含 Chart.csv 或 Dates.csv 中的一个。");
  return { chart: csv(daily[0]), countries: csv("Countries"), filters: csv("Filters") };
}

export function runMarketReport(args: string[]) {
  const [scope, previous, current, ...extra] = args;
  if (scope === "--help") return { exitCode: 0, output: help };
  try {
    check(
      (scope === "--site" ||
        scope === "--priority" ||
        scope === "--nonbrand" ||
        scope === "--machine-guide") &&
        previous &&
        current &&
        !extra.length,
      help,
    );
    const report = compareSearchMarkets(
      scope,
      readExport(previous),
      readExport(current),
      searchReportDay(),
    );
    return { exitCode: 0, output: JSON.stringify(report, null, 2) };
  } catch (error) {
    return {
      exitCode: 1,
      output:
        error instanceof InputError
          ? error.message
          : "无法读取导出，请核对目录、CSV 文件名和读取权限。",
    };
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { exitCode, output } = runMarketReport(process.argv.slice(2));
  if (exitCode) console.error(output);
  else console.log(output);
  process.exitCode = exitCode;
}
