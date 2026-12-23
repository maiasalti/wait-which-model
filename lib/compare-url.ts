import type { BenchmarkKey, Filters, TimeWindow, WeightsFilter } from "./types";
import { DEFAULT_FILTERS } from "./filter.ts";

export interface CompareState {
  filters: Filters;
  picks: string[];
  /** Benchmarks on the head-to-head chart. `null` means all of them, so a
   *  benchmark added later shows up without anyone re-selecting. */
  headToHead: BenchmarkKey[] | null;
  diffBaseline: string | null;
  diffOthers: string[];
}

/** The Compare page opens with these four selected. They live here rather than
 *  in the component so they are the CANONICAL default: `stateToQuery` can then
 *  omit them, keeping an untouched Compare page on a clean bare URL instead of
 *  rewriting the address bar to `?picks=...` the moment it mounts. */
export const DEFAULT_PICKS = [
  "claude-fable-5",
  "claude-opus-4-8",
  "gpt-5-5",
  "gemini-3-1-pro",
];

export const DEFAULT_COMPARE_STATE: CompareState = {
  filters: DEFAULT_FILTERS,
  picks: DEFAULT_PICKS,
  headToHead: null,
  diffBaseline: null,
  diffOthers: [],
};

const sameList = (a: string[], b: string[]) =>
  a.length === b.length && a.every((v, i) => v === b[i]);

/** Order-insensitive: the rail appends companies in click order, so the default
 *  five re-selected in another order is still the default. */
const sameSet = (a: string[], b: string[]) =>
  a.length === b.length && a.every((v) => b.includes(v));

const WINDOWS: TimeWindow[] = ["3m", "6m", "1y", "2y", "3y", "all"];
/** Mirrors the non-retired keys in data/benchmarks.json (a test pins the two
 *  together). Kept literal because this module runs under `node --test`, which
 *  cannot resolve the `@/` JSON alias. A retired key in a shared link falls back
 *  to the default benchmark rather than selecting something the picker no longer
 *  offers. */
const BENCHMARKS: BenchmarkKey[] = [
  "gpqaDiamond", "sweBench", "sweBenchPro", "terminalBench",
  "hle", "lmarenaElo", "gdpvalAA", "arcAgi2",
];

/** The head-to-head chart's axis is a percentage, so it takes only the "%"
 *  benchmarks (same test pin as above). */
const HEAD_TO_HEAD: BenchmarkKey[] = [
  "gpqaDiamond", "sweBench", "sweBenchPro", "terminalBench", "hle", "arcAgi2",
];

/** `h2h=` (empty) means the user switched every benchmark off; a list with
 *  nothing recognisable in it is a mangled link and falls back to all. */
function headToHeadFrom(raw: string | null): BenchmarkKey[] | null {
  if (raw == null) return null;
  const keys = HEAD_TO_HEAD.filter((k) => list(raw).includes(k));
  if (keys.length === HEAD_TO_HEAD.length) return null;
  return keys.length > 0 || raw === "" ? keys : null;
}

const num = (raw: string | null): number | null => {
  if (raw == null) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
};

const list = (raw: string | null): string[] =>
  raw ? raw.split(",").filter(Boolean) : [];

/** Only non-default values are emitted, so an untouched Compare page keeps a
 *  clean bare URL and a shared link shows exactly what was changed. */
export function stateToQuery(
  state: CompareState,
  defaults: CompareState = DEFAULT_COMPARE_STATE
): string {
  const p = new URLSearchParams();
  const f = state.filters;
  const d = defaults.filters;

  if (f.window !== d.window) p.set("window", f.window);
  // An empty `co=` is meaningful: the user cleared the default labs to see
  // every company, and a shared link must keep that.
  if (!sameSet(f.companies, d.companies)) p.set("co", f.companies.join(","));
  if (f.weights !== "all") p.set("weights", f.weights);
  if (f.frontierOnly) p.set("frontier", "1");
  if (f.benchmark !== d.benchmark) p.set("bench", f.benchmark);
  if (f.minScore != null) p.set("min", String(f.minScore));
  if (f.maxInputPrice != null) p.set("max", String(f.maxInputPrice));
  if (f.search) p.set("q", f.search);
  if (!sameList(state.picks, defaults.picks)) p.set("picks", state.picks.join(","));
  if (state.headToHead) p.set("h2h", state.headToHead.join(","));
  if (state.diffBaseline) p.set("base", state.diffBaseline);
  if (state.diffOthers.length) p.set("vs", state.diffOthers.join(","));

  return p.toString();
}

/** Unrecognised values fall back to defaults rather than throwing — a shared
 *  link must never break the page, however mangled it arrives. */
/** `defaults` lets the page pass in a data-derived default (the benchmark is
 *  chosen from the data, which this module cannot import under `node --test`). */
export function queryToState(
  params: URLSearchParams,
  defaults: CompareState = DEFAULT_COMPARE_STATE
): CompareState {
  const d = defaults.filters;
  const window = params.get("window");
  const bench = params.get("bench");

  return {
    filters: {
      window: WINDOWS.includes(window as TimeWindow)
        ? (window as TimeWindow)
        : d.window,
      // Same `has` rule as picks: absent = default labs, `co=` = all companies.
      companies: params.has("co") ? list(params.get("co")) : d.companies,
      // `open=1` is the pre-November-2026 form of `weights=open`; old shared links keep working.
      weights: (["open", "closed"] as WeightsFilter[]).includes(params.get("weights") as WeightsFilter)
        ? (params.get("weights") as WeightsFilter)
        : params.get("open") === "1"
          ? "open"
          : "all",
      frontierOnly: params.get("frontier") === "1",
      benchmark: BENCHMARKS.includes(bench as BenchmarkKey)
        ? (bench as BenchmarkKey)
        : d.benchmark,
      minScore: num(params.get("min")),
      maxInputPrice: num(params.get("max")),
      search: params.get("q") ?? "",
    },
    // `has` not `get`: an absent param means "untouched, use defaults", while
    // an explicitly empty `picks=` means the user deselected everything and
    // wants that shared.
    picks: params.has("picks") ? list(params.get("picks")) : defaults.picks,
    headToHead: headToHeadFrom(params.get("h2h")),
    diffBaseline: params.get("base"),
    diffOthers: list(params.get("vs")),
  };
}
