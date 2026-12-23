const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("path");
const { checkData, loadData } = require("./integrity.js");

const base = () => ({
  companies: [
    { id: "anthropic", color: "#D97757", notable: true },
    { id: "tiny-lab", color: null, notable: false },
  ],
  models: [{ id: "m1", company: "anthropic", releaseDate: "2026-01-01", openWeights: false, license: null, predecessorId: null, retirementDate: null, pricing: {}, costPerTask: {}, speed: {}, aaIndex: null, benchmarks: {} }],
  news: [{ id: "n1", modelIds: ["m1"] }],
  reigns: [],
  directory: {},
});

// A directory entry that passes every per-entry rule, for tests that break one.
const entry = (extra) => ({ releaseDate: "2026-01-01", notable: false, links: { official: "https://x" }, ...extra });

test("clean data passes", () => assert.deepEqual(checkData(base()), []));

test("missing directory files are fine (none exist until their stage ships)", () => {
  assert.deepEqual(checkData({ ...base(), directory: {} }), []);
});

test("the existing model rules still hold", () => {
  const d = base();
  d.models.push({ ...d.models[0] });
  d.models.push({ ...d.models[0], id: "m2", company: "nope" });
  d.models.push({ ...d.models[0], id: "m3", predecessorId: "m3" });
  d.models.push({ ...d.models[0], id: "m4", license: { spdx: "MIT" } });
  d.models.push({ ...d.models[0], id: "m5", retirementDate: "2025-01-01" });
  const errs = checkData(d).join("\n");
  for (const s of ["duplicate model id m1", "unknown company nope", "self-predecessor m3", "closed model with license m4", "retirement before release m5"])
    assert.match(errs, new RegExp(s));
});

test("a null pricing/costPerTask/speed/benchmarks object is caught", () => {
  const d = base();
  d.models[0] = { ...d.models[0], pricing: null, speed: undefined };
  const errs = checkData(d).join("\n");
  assert.match(errs, /pricing must be an object on m1/);
  assert.match(errs, /speed must be an object on m1/);
});

test("predecessor cycles are caught", () => {
  const d = base();
  d.models = [
    { ...d.models[0], id: "a", predecessorId: "b" },
    { ...d.models[0], id: "b", predecessorId: "a" },
  ];
  assert.match(checkData(d).join("\n"), /predecessor cycle/);
});

test("overlapping reigns in a tier are caught", () => {
  const d = base();
  d.reigns = [
    { modelId: "m1", tier: "flagship", start: "2026-01-01", end: "2026-06-01" },
    { modelId: "m1", tier: "flagship", start: "2026-03-01", end: null },
  ];
  assert.match(checkData(d).join("\n"), /overlapping reigns in tier flagship/);
});

test("a null colour is only allowed on a non-notable company", () => {
  const d = base();
  d.companies[0].color = null;
  assert.match(checkData(d).join("\n"), /notable company anthropic has no colour/);
});

test("directory entries: unique ids, known companies, resolvable model refs", () => {
  const d = base();
  d.directory.harnesses = [
    { id: "h1", company: "anthropic", supportedModels: ["m1", "ghost"], scores: [{ benchmark: "terminalBench", modelId: "ghost2", score: 50 }] },
    { id: "h1", company: "nobody", supportedModels: "any", scores: [] },
  ];
  d.directory.agents = [{ id: "a1", company: "tiny-lab", underlyingModels: ["ghost3"] }];
  const errs = checkData(d).join("\n");
  for (const s of ["duplicate harnesses id h1", "harnesses h1: unknown company nobody", "harnesses h1: unknown model ghost$", "harnesses h1: unknown model ghost2", "agents a1: unknown model ghost3"])
    assert.match(errs, new RegExp(s, "m"));
});

test("features are limited to the five frontier labs", () => {
  const d = base();
  d.directory.features = [{ id: "f1", company: "tiny-lab", modelIds: [] }];
  assert.match(checkData(d).join("\n"), /features f1: company tiny-lab is not one of/);
});

test("news refs must resolve to their type's file", () => {
  const d = base();
  d.directory.agents = [entry({ id: "a1", company: "anthropic", underlyingModels: [] })];
  d.news[0].refs = [{ type: "agent", id: "a1" }, { type: "agent", id: "a2" }, { type: "widget", id: "x" }];
  const errs = checkData(d).join("\n");
  assert.match(errs, /news n1: unknown agent a2/);
  assert.match(errs, /news n1: unknown ref type widget/);
  assert.doesNotMatch(errs, /a1/);
});

test("duplicate news ids are caught", () => {
  const d = base();
  d.news.push({ id: "n1", modelIds: [] });
  assert.match(checkData(d).join("\n"), /duplicate news id n1/);
});

test("the repo's real data passes", () => {
  assert.deepEqual(checkData(loadData(path.join(__dirname, "..", "data"))), []);
});

test("a news item without a modelIds array is caught (model pages call .includes on it)", () => {
  const d = base();
  d.news.push({ id: "n2" });
  assert.match(checkData(d).join("\n"), /news n2: modelIds missing/);
});

test("directory entries need a date, a notable flag, an official link, and no leftover sources", () => {
  const d = base();
  d.directory["image-models"] = [
    { id: "i1", company: "anthropic", releaseDate: "Oct 2026", links: {}, sources: [], scores: { aaImageArenaElo: 1100 } },
  ];
  d.directory.features = [entry({ id: "f1", company: "anthropic", modelIds: [], releaseDate: undefined, launchDate: "2026-02-01" })];
  const errs = checkData(d).join("\n");
  for (const s of ["i1: releaseDate is not YYYY-MM-DD or null", "i1: notable must be a boolean", "i1: links.official missing", 'i1: research-only "sources"'])
    assert.ok(errs.includes(s), s);
  assert.doesNotMatch(errs, /f1/);
});

test("a null releaseDate is allowed, a null launchDate is not", () => {
  const d = base();
  d.directory.agents = [entry({ id: "a1", company: "anthropic", underlyingModels: [], releaseDate: null })];
  d.directory.features = [entry({ id: "f1", company: "anthropic", modelIds: [], releaseDate: undefined, launchDate: null })];
  const errs = checkData(d).join("\n");
  assert.doesNotMatch(errs, /a1/);
  assert.match(errs, /f1: launchDate is not YYYY-MM-DD$/m);
});

test("harness scores must name their model", () => {
  const d = base();
  d.directory.harnesses = [entry({ id: "h1", company: "anthropic", supportedModels: "any", scores: [{ benchmark: "terminalBench", score: 50 }] })];
  const errs = checkData(d).join("\n");
  assert.match(errs, /h1: score without modelId/);
  assert.match(errs, /h1: score without leaderboard version/);
});

test("aaIndex must be present and well formed", () => {
  const d = base();
  delete d.models[0].aaIndex;
  assert.deepEqual(checkData(d), ["missing aaIndex on m1"]);
  d.models[0].aaIndex = { score: 40, effort: "max", version: "v5.0.2", checked: "2026-12-14" };
  assert.deepEqual(checkData(d), []);
  d.models[0].aaIndex = { score: "40", effort: "max", version: "v5.0.2", checked: "2026-12-14" };
  assert.deepEqual(checkData(d), ["bad aaIndex on m1"]);
});

test("company profiles need a known company and a source for their facts", () => {
  const p = { id: "anthropic", about: "x", headquarters: null, founders: [], ownership: null, sources: ["https://x"] };
  assert.deepEqual(checkData({ ...base(), profiles: [p] }), []);
  const errs = checkData({ ...base(), profiles: [{ ...p, sources: [] }, { ...p, id: "nope" }, p] }).join("\n");
  for (const s of ["facts without a source", "unknown company nope", "duplicate company profile anthropic"])
    assert.match(errs, new RegExp(s));
});
