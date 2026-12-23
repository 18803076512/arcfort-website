#!/usr/bin/env node

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  brandFilter,
  commercialFilter,
  machineGuideFilter,
  machineGuideUrl,
  compareSearchMarkets,
  runMarketReport,
  searchReportDay,
  lastSearchReportEnd,
} from "./search-console-markets.ts";

const base = "Filter,Value\r\nSearch type,Web\r\nDate,Custom";
const scoped = base + "\r\nPage,+" + commercialFilter;
const asOf = "2026-03-03";
type Row = [country: string, clicks: number, impressions: number, position?: number];

function source(start: number, rows: Row[], filters = scoped) {
  const clicks = rows.reduce((n, row) => n + row[1], 0);
  const impressions = rows.reduce((n, row) => n + row[2], 0);
  const days = Array.from({ length: 28 }, (_, i) => {
    const date = new Date(Date.UTC(2026, 0, start + i)).toISOString().slice(0, 10);
    return [date, i ? 0 : clicks, i ? 0 : impressions, i ? "" : "12.8"].join(",");
  });
  return {
    chart: ["\uFEFFDate,Clicks,Impressions,Position", ...days.reverse()].join("\r\n"),
    countries: [
      "Country,Clicks,Impressions,Position",
      ...rows.map((r) => r.join(",") + (r.length === 3 ? "," : "")),
    ].join("\n"),
    filters,
  };
}

const prior = source(1, [
  ["US", 0, 50, 11],
  ["CA", 2, 50, 18],
]);
const current = source(29, [
  ["China", 100, 500, 10],
  ["Hong Kong", 5, 100, 10],
  ["澳门", 7, 60, 11],
  ["TW", 8, 82, 12],
  ["United States", 4, 52, 10],
  ["United Kingdom", 3, 75, 15],
  ["Canada", 3, 100, 12],
  ["France", 3, 75, 13],
  ["Italy", 1, 90, 1],
  ["Germany", 10, 49, 13],
]);
const priority = (latest = current, before = prior, date = asOf) =>
  compareSearchMarkets("--priority", before, latest, date);

test("uses overseas commercial clicks, then impressions and country code, with both thresholds", () => {
  const report = priority();
  assert.equal(report.current.start, "2026-01-29");
  assert.equal(report.current.end, "2026-02-25");
  assert.equal(report.eligibleMarkets, 4);
  assert.deepEqual(
    report.candidates.map((x) => x.country),
    ["US", "CA", "FR"],
  );
  assert.deepEqual(report.candidates[0].clicks, { delta: 4, percent: null });
  assert.deepEqual(report.candidates[1].impressions, { delta: 50, percent: 100 });
  assert.equal(report.candidates[2].previous, null);
  assert.equal(report.candidates[2].clicks, null);
  assert.equal(report.chartTotals.current?.clicks, 144);
  assert.equal(report.chartTotals.current?.averagePosition, 12.8);
  assert.equal(report.observedOverseasRows.current?.clicks, 24);
  assert.equal(report.observedOverseasRows.current?.impressions, 441);
  assert.equal(report.observedOverseasRows.current?.ctrPercent, 5.44);
  assert.equal(report.observedOverseasRows.previous?.averagePosition, 14.5);
});

test("retains a single qualifying country without filling empty slots", () => {
  const report = priority(
    source(29, [
      ["日本", 2, 50],
      ["France", 1, 100],
    ]),
  );
  assert.equal(report.eligibleMarkets, 1);
  assert.equal(report.candidates[0].country, "JP");
  assert.equal(report.candidates[0].current?.averagePosition, null);
  assert.equal(report.candidates.length, 1);
});

test("missing and zero are distinct, including empty country tables", () => {
  const report = priority(source(29, []), source(1, [["US", 0, 0]]));
  assert.equal(report.chartTotals.current?.ctrPercent, null);
  assert.equal(report.observedOverseasRows.previous?.clicks, 0);
  assert.equal(report.observedOverseasRows.current, null);
  assert.equal(report.observedOverseasRows.clicks, null);
  assert.equal(report.eligibleMarkets, 0);
});

test("unknown countries and partial country exports never drive a ranking or growth claim", () => {
  const unknown = priority(
    source(29, [
      ["Canada", 8, 100],
      ["private-input", 12, 116],
    ]),
  );
  assert.equal(unknown.current.unknownCountryRows, 1);
  assert.equal(unknown.eligibleMarkets, null);
  assert.doesNotMatch(JSON.stringify(unknown), /private-input/);
  const partial = priority({
    ...current,
    countries: current.countries.split("\n").slice(0, -1).join("\n"),
  });
  assert.equal(partial.current.countryTotalsDifferFromChart, true);
  assert.equal(partial.observedOverseasRows.impressions, null);
  assert.equal(partial.chartTotals.current?.clicks, 144);
  assert.deepEqual(partial.candidates, []);
  const badPrior = priority(current, { ...prior, countries: "Country,Clicks,Impressions" });
  assert.equal(badPrior.candidates.length, 3);
  assert.equal(badPrior.observedOverseasRows.clicks, null);
});

test("historical periods stay readable without producing current market choices", () => {
  assert.equal(priority(current, prior, "2026-04-01").eligibleMarkets, 4);
  const old = priority(current, prior, "2026-04-02");
  assert.equal(old.stale, true);
  assert.equal(old.eligibleMarkets, null);
  assert.equal(old.chartTotals.current?.clicks, 144);
});

test("whole-site and negative query filters report counts but never market choices", () => {
  for (const scope of ["--site", "--nonbrand"] as const) {
    const filters = scope === "--site" ? base : base + "\nQuery,- " + brandFilter;
    const report = compareSearchMarkets(
      scope,
      { ...prior, filters },
      { ...current, filters },
      asOf,
    );
    assert.equal(report.eligibleMarkets, null);
    assert.equal(report.observedOverseasRows.current?.clicks, 24);
    assert.deepEqual(report.candidates, []);
  }
  assert.throws(() => compareSearchMarkets("--site", prior, current, asOf), /范围/);
  assert.throws(
    () =>
      compareSearchMarkets(
        "--nonbrand",
        { ...prior, filters: base + "\nQuery,+" + brandFilter },
        current,
        asOf,
      ),
    /范围/,
  );
});

test("accepts Chinese headers, reordered columns, CSV quoting and optional rank", () => {
  const cn = source(29, [["英国", 2, 50]]);
  cn.filters = "筛选器,值\n搜索类型,网页\n日期,自定义\n网页," + commercialFilter;
  cn.chart = cn.chart.replace(
    "Date,Clicks,Impressions,Position",
    "日期,点击次数,展示次数,平均排名",
  );
  cn.countries = '展示次数,国家/地区,点击次数\n50,"英国",2';
  const report = priority(cn);
  assert.equal(report.candidates[0].country, "GB");
  assert.equal(report.candidates[0].current?.averagePosition, null);
});

test("rejects invalid dates, gaps, overlapping windows and unfinished periods", () => {
  const bad = (chart: string) => priority({ ...current, chart });
  assert.throws(() => bad(current.chart.replace("2026-02-01", "2026-02-30")), /28 天/);
  assert.throws(() => bad(current.chart.replace("2026-02-01", "2026-02-02")), /28 天/);
  assert.throws(() => bad(current.chart.split("\n").slice(0, -1).join("\n")), /28 天/);
  for (const start of [28, 30]) assert.throws(() => priority(source(start, [])), /相邻/);
  assert.throws(() => priority(current, prior, "2026-02-25"), /结束/);
});

test("rejects mixed search scopes, reversed operators and unexpected device filters", () => {
  for (const filters of [
    base,
    scoped.replace("Web", "Image"),
    scoped.replace("+", "-"),
    scoped + "\nDevice,Desktop",
    scoped + "\nDate,Custom",
  ]) {
    assert.throws(() => priority({ ...current, filters }));
  }
});

test("rejects mismatched totals, duplicate country labels, malformed metrics and ambiguous headers", () => {
  const bad = (countries: string) =>
    priority({ ...current, countries: "Country,Clicks,Impressions\n" + countries });
  assert.throws(() => bad("US,200,300"), /合计/);
  assert.throws(() => bad("US,1,3\nUnited States,2,5"), /重复/);
  for (const value of ["-1", "", "1.5", "999999999999999999999", "11"])
    assert.throws(() => bad("US," + value + ",10"), /整数/);
  assert.throws(
    () => priority({ ...current, countries: "Country,Clicks,Impressions,点击次数" }),
    /Clicks/,
  );
  assert.throws(() => bad("US,2"), /列数/);
  assert.throws(
    () => priority({ ...current, countries: "Country,Clicks,Impressions,Position\nUS,2,50,-5" }),
    /排名/,
  );
});

test("offline CLI shows reproducible filters and never echoes private directory names", () => {
  const help = runMarketReport(["--help"]);
  assert.equal(help.exitCode, 0);
  assert.ok(help.output.includes(commercialFilter));
  assert.ok(help.output.includes(brandFilter));
  const failure = runMarketReport([
    "--priority",
    "private-fixture-directory",
    "private-fixture-directory",
  ]);
  assert.equal(failure.exitCode, 1);
  assert.doesNotMatch(failure.output, /private-fixture-directory/);
});

test("requires an exact chart match for explicit numeric, Chinese and English date ranges", () => {
  const period = (range: string) => ({
    ...current,
    filters: scoped.replace("Custom", '"' + range + '"'),
  });
  for (const range of [
    "2026-01-29 - 2026-02-25",
    "2026/1/29–2026/2/25",
    "2026年1月29日至2026年2月25日",
    "Jan 29, 2026 - Feb 25, 2026",
    "January 29, 2026 to February 25, 2026",
  ])
    assert.equal(priority(period(range)).current.dateFilter, "matched");
  for (const range of [
    "2026-01-30 - 2026-02-25",
    "2026年1月29日 至 2026年2月28日",
    "Jan 29, 2026 - Feb 30, 2026",
    "2026/02/25–2026/01/29",
  ])
    assert.throws(() => priority(period(range)), /每日图表不一致/);
  assert.throws(() => priority(current, period("2025-12-01 - 2025-12-28")), /每日图表不一致/);
});

test("localized and omitted date labels need operator verification without inferring a format", () => {
  for (const label of ["Custom", "自定义", "02/03/26 - 03/02/26", "LAST_LABEL_UNRECOGNIZED"]) {
    const result = priority({ ...current, filters: scoped.replace("Custom", label) });
    assert.equal(result.current.dateFilter, "operator-review");
    assert.equal(result.eligibleMarkets, 4);
    assert.equal(JSON.stringify(result).includes("LAST_LABEL_UNRECOGNIZED"), false);
  }
  assert.equal(
    priority({ ...current, filters: scoped.replace("Date,Custom\r\n", "") }).current.dateFilter,
    "operator-review",
  );
});

test("Pacific dates across UTC midnight, DST changes and leap day retain the three-day buffer", () => {
  for (const [stamp, expected] of [
    ["2026-12-21T07:59:59Z", "2026-12-20"],
    ["2026-12-21T08:00:00Z", "2026-12-21"],
    ["2026-07-21T06:59:59Z", "2026-07-20"],
    ["2026-07-21T07:00:00Z", "2026-07-21"],
    ["2026-03-08T10:00:00Z", "2026-03-08"],
    ["2026-11-01T09:00:00Z", "2026-11-01"],
  ])
    assert.equal(searchReportDay(new Date(stamp)), expected);
  assert.equal(lastSearchReportEnd("2024-03-03"), "2024-02-29");
  assert.equal(lastSearchReportEnd("2026-01-02"), "2025-12-30");
  for (const asOf of ["2026-02-25", "2026-02-26", "2026-02-27"])
    assert.throws(() => priority(current, prior, asOf), /太平洋/);
  assert.equal(priority(current, prior, "2026-02-28").eligibleMarkets, 4);
});

test("nonbrand scope excludes Ailesen and rejects a legacy filter in either period", () => {
  const old = "(?i)arc[ ._-]*fort|埃勒森";
  assert.equal(brandFilter, old + "|ailesen");
  const rule = new RegExp(brandFilter.slice(4), "i");
  for (const name of [
    "ArcFort",
    "ARC FORT Weld",
    "埃勒森",
    "Renqiu Ailesen Welding",
    "ailesen welding",
  ]) {
    assert.equal(rule.test(name), true);
  }
  assert.equal(rule.test("mig contact tip wholesale"), false);
  const prev = { ...prior, filters: base + "\nQuery,- " + brandFilter };
  const after = { ...current, filters: base + "\nQuery," + brandFilter };
  const report = compareSearchMarkets("--nonbrand", prev, after, asOf);
  assert.equal(report.brandFilterVersion, "arcfort-ailesen-v2");
  assert.equal("brandFilterVersion" in priority(), false);
  assert.deepEqual(report.candidates, []);
  const oldPrev = { ...prev, filters: base + "\nQuery,- " + old };
  const oldAfter = { ...after, filters: base + "\nQuery," + old };
  for (const [a, b] of [
    [oldPrev, after],
    [prev, oldAfter],
    [oldPrev, oldAfter],
  ]) {
    assert.throws(() => compareSearchMarkets("--nonbrand", a, b, asOf), /旧版非品牌筛选/);
  }
});

test("rejects contradictory relative periods on either side without guessing calendar dates", () => {
  for (const label of [
    "Last 7 days",
    "Last 3 months",
    "Past 24 hours",
    "previous 2 weeks",
    "最近 ７ 天",
    "过去3个月",
    "近 16 个月",
    "前 12 个月",
  ]) {
    const filters = scoped.replace("Custom", label);
    assert.throws(() => priority({ ...current, filters }), /相对周期/);
    assert.throws(() => priority(current, { ...prior, filters }), /相对周期/);
  }
  for (const label of ["Last 28 days", "过去 4 周", "近 28 天", "Last 1 month"]) {
    const result = priority({ ...current, filters: scoped.replace("Custom", label) });
    assert.equal(result.current.dateFilter, "operator-review");
    assert.equal(result.eligibleMarkets, 4);
  }
});

const guided = base + "\r\nPage,+" + machineGuideFilter;
const guideReport = (a = guided, b = guided) =>
  compareSearchMarkets(
    "--machine-guide",
    { ...prior, filters: a },
    { ...current, filters: b },
    asOf,
  );

test("guide outputs every visible overseas country in code order without producing priorities", () => {
  const r = guideReport();
  assert.equal(r.page, "https://www.arcfortweld.com/guides/welding-machine-sourcing-checklist");
  assert.equal(r.searchEngine, "Google");
  assert.equal(r.eligibleMarkets, null);
  assert.deepEqual(r.candidates, []);
  assert.deepEqual(
    r.guideCountries?.map((x) => x.country),
    ["CA", "DE", "FR", "GB", "IT", "US"],
  );
  assert.equal(r.guideCountries?.find((x) => x.country === "DE")?.previous, null);
  assert.equal(r.guideCountries?.find((x) => x.country === "US")?.previous?.clicks, 0);
  assert.equal(r.guideCountries?.find((x) => x.country === "IT")?.current?.clicks, 1);
  assert.equal(r.guideCountries?.find((x) => x.country === "CA")?.clicks?.delta, 1);
  assert.equal(r.observedOverseasRows.current?.clicks, 24);
  assert.equal(priority().guideCountries, undefined);
  assert.equal(r.observedOverseasRows.current?.impressions, 441);
  assert.match(runMarketReport(["--help"]).output, /--machine-guide/);
});

test("guide accepts only the single anchored URL and requires a positive Page filter", () => {
  const re = new RegExp(machineGuideFilter);
  assert.ok(re.test(machineGuideUrl));
  for (const url of [
    machineGuideUrl + "/",
    machineGuideUrl + "?a=1",
    machineGuideUrl.replace("www.", ""),
    machineGuideUrl.replace("www.", "wwwX"),
    machineGuideUrl.replace("https", "http"),
  ]) {
    assert(!re.test(url));
  }
  assert.equal(
    guideReport(guided.replace("Page,+", "网页,"), guided.replace("Page,+", "页面,+ ")).page,
    machineGuideUrl,
  );
  for (const wrong of [
    scoped,
    base,
    base + "\r\nQuery,-" + brandFilter,
    guided.replace("Page,+", "Page,-"),
    guided.replace("Page", "Query"),
    guided.replace("^", ""),
    guided.slice(0, -1),
    guided.replace("https:", "http:"),
    guided.replace(machineGuideFilter, machineGuideUrl),
    guided + "\nCountry,USA",
    guided.replace("Web", "Image"),
    guided.replace("Custom", "Last 3 months"),
  ]) {
    assert.throws(() => guideReport(wrong, guided));
    assert.throws(() => guideReport(guided, wrong));
  }
  for (const scope of ["--priority", "--site", "--nonbrand"] as const) {
    assert.throws(() =>
      compareSearchMarkets(
        scope,
        { ...prior, filters: guided },
        { ...current, filters: guided },
        asOf,
      ),
    );
  }
});

test("guide retains prior-only countries and suppresses changes on incomplete data", () => {
  const clean = source(
    1,
    [
      ["Japan", 2, 10],
      ["US", 3, 20],
    ],
    guided,
  );
  const newer = source(
    29,
    [
      ["US", 2, 10],
      ["Unknown", 1, 1],
    ],
    guided,
  );
  const r = compareSearchMarkets("--machine-guide", clean, newer, asOf);
  assert.equal(r.current.unknownCountryRows, 1);
  assert.equal(r.guideCountries?.[0].country, "JP");
  assert.equal(r.guideCountries?.[0].current, null);
  assert.equal(r.guideCountries?.[1].clicks, null);
  assert.equal(r.guideCountries?.[1].impressions, null);
  assert.equal(r.observedOverseasRows.clicks, null);
  assert.deepEqual(r.candidates, []);
});
