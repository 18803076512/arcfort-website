#!/usr/bin/env node

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  brandFilter,
  commercialFilter,
  compareSearchMarkets,
  runMarketReport,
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
