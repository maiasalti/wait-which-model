import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEFAULT_COMPARE_STATE, DEFAULT_PICKS, stateToQuery, queryToState } from "./compare-url.ts";

test("default state serialises to an empty query", () => {
  assert.equal(stateToQuery(DEFAULT_COMPARE_STATE), "");
});

test("round-trips a fully populated state", () => {
  const state = {
    filters: {
      window: "1y" as const,
      companies: ["openai", "anthropic"],
      weights: "closed" as const,
      frontierOnly: true,
      benchmark: "hle" as const,
      minScore: 40,
      maxInputPrice: 5,
      search: "opus",
    },
    picks: ["gpt-4", "claude-opus-4-8"],
    headToHead: ["sweBenchPro" as const, "hle" as const],
    diffBaseline: "gpt-4",
    diffOthers: ["claude-opus-4-8"],
  };
  assert.deepEqual(queryToState(new URLSearchParams(stateToQuery(state))), state);
});

test("omits every parameter still at its default", () => {
  const q = stateToQuery({ ...DEFAULT_COMPARE_STATE, filters: { ...DEFAULT_COMPARE_STATE.filters, search: "gpt" } });
  assert.equal(q, "q=gpt");
});

test("an empty query yields the defaults", () => {
  assert.deepEqual(queryToState(new URLSearchParams("")), DEFAULT_COMPARE_STATE);
});

test("ignores junk values rather than throwing", () => {
  const s = queryToState(new URLSearchParams("window=banana&min=notanumber&bench=nope"));
  assert.equal(s.filters.window, DEFAULT_COMPARE_STATE.filters.window);
  assert.equal(s.filters.minScore, null);
  assert.equal(s.filters.benchmark, DEFAULT_COMPARE_STATE.filters.benchmark);
});

test("a baseline with no comparison models still round-trips", () => {
  const state = { ...DEFAULT_COMPARE_STATE, diffBaseline: "gpt-4", diffOthers: [] };
  assert.deepEqual(queryToState(new URLSearchParams(stateToQuery(state))), state);
});

test("the four default picks are omitted from the query", () => {
  assert.equal(stateToQuery(DEFAULT_COMPARE_STATE), "");
});

test("an absent picks param yields the defaults, an empty one yields none", () => {
  assert.deepEqual(queryToState(new URLSearchParams("")).picks, DEFAULT_PICKS);
  assert.deepEqual(queryToState(new URLSearchParams("picks=")).picks, []);
});

test("a deselected-everything state round-trips", () => {
  const state = { ...DEFAULT_COMPARE_STATE, picks: [] };
  assert.deepEqual(queryToState(new URLSearchParams(stateToQuery(state))), state);
});

const benchmarkMeta = JSON.parse(
  readFileSync(new URL("../data/benchmarks.json", import.meta.url), "utf8")
) as { key: string; unit: string; retired?: boolean }[];

test("every non-retired benchmark key survives the URL round-trip", () => {
  for (const b of benchmarkMeta.filter((x) => !x.retired)) {
    const s = queryToState(new URLSearchParams(`bench=${b.key}`));
    assert.equal(s.filters.benchmark, b.key);
  }
});

test("a retired benchmark in a shared link falls back to the default", () => {
  const retired = benchmarkMeta.filter((x) => x.retired);
  assert.ok(retired.length > 0, "fixture: at least one key is retired");
  for (const b of retired) {
    const s = queryToState(new URLSearchParams(`bench=${b.key}`));
    assert.equal(s.filters.benchmark, DEFAULT_COMPARE_STATE.filters.benchmark);
  }
});

test("companies default to the frontier labs; an empty co param means all", () => {
  assert.deepEqual(queryToState(new URLSearchParams("")).filters.companies, DEFAULT_COMPARE_STATE.filters.companies);
  assert.deepEqual(queryToState(new URLSearchParams("co=")).filters.companies, []);
  const all = { ...DEFAULT_COMPARE_STATE, filters: { ...DEFAULT_COMPARE_STATE.filters, companies: [] } };
  assert.equal(stateToQuery(all), "co=");
  assert.deepEqual(queryToState(new URLSearchParams(stateToQuery(all))), all);
});

test("the default labs in a different order are still omitted", () => {
  const reordered = [...DEFAULT_COMPARE_STATE.filters.companies].reverse();
  const q = stateToQuery({ ...DEFAULT_COMPARE_STATE, filters: { ...DEFAULT_COMPARE_STATE.filters, companies: reordered } });
  assert.equal(q, "");
});

test("legacy open=1 links still mean open weights only", () => {
  assert.equal(queryToState(new URLSearchParams("open=1")).filters.weights, "open");
});

test("an unknown weights value falls back to all", () => {
  assert.equal(queryToState(new URLSearchParams("weights=banana")).filters.weights, "all");
});

test("head-to-head accepts exactly the non-retired percentage benchmarks", () => {
  for (const b of benchmarkMeta) {
    const { headToHead } = queryToState(new URLSearchParams(`h2h=${b.key}`));
    assert.deepEqual(headToHead, b.unit === "%" && !b.retired ? [b.key] : null, b.key);
  }
});

test("head-to-head: absent or all means all, empty means none, junk is dropped", () => {
  const h2h = (q: string) => queryToState(new URLSearchParams(q)).headToHead;
  const all = benchmarkMeta.filter((b) => b.unit === "%" && !b.retired).map((b) => b.key);
  assert.equal(h2h(""), null);
  assert.equal(h2h(`h2h=${all.join(",")}`), null);
  assert.deepEqual(h2h("h2h="), []);
  assert.deepEqual(h2h("h2h=banana,hle"), ["hle"]);
  assert.equal(h2h("h2h=banana"), null);
});

test("the head-to-head choice leaves picks and filters alone", () => {
  const before = queryToState(new URLSearchParams("bench=hle&min=40&picks=gpt-4,gpt-5"));
  const after = queryToState(new URLSearchParams(stateToQuery({ ...before, headToHead: ["sweBench"] })));
  assert.deepEqual(after, { ...before, headToHead: ["sweBench"] });
});
