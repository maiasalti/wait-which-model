import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PROMPT_CHAR_BUDGET, recommenderDirectory } from "./recommender-directory.ts";

const all = JSON.parse(readFileSync(new URL("../data/models.json", import.meta.url), "utf8"));
const models = all.filter((m: { type?: string; status: string }) => (m.type ?? "llm") === "llm" && m.status !== "deprecated");
const bare = {
  ...models[0], id: "acme-1", name: "Acme 1", company: "acme", releaseDate: "2026-01-02", status: "superseded", tier: "fast",
  modality: "text", availability: "general", openWeights: false, contextWindow: 1048576, maxOutput: null, knowledgeCutoff: null,
  pricing: { inputPerMTok: 0, outputPerMTok: 2 }, costPerTask: { usd: null, effort: null }, benchmarks: { hle: 40, aime: 90, sweBench: null },
  strengths: ["s1", "s2"], weaknesses: ["w1", "w2"], notes: "long",
};
const M = (id: string, releaseDate: string, status = "superseded") => ({ ...bare, id, name: id, releaseDate, status });

test("every eligible model is offered, within the budget, with a strength and a weakness", () => {
  const { included, text } = recommenderDirectory(models, ["mmluPro", "aime"]);
  assert.ok(text.length <= PROMPT_CHAR_BUDGET);
  assert.equal(included.length, models.length);
  const lines = text.split("\n");
  assert.equal(lines.length, models.length);
  included.forEach((m: typeof bare, i: number) => {
    assert.ok(lines[i].startsWith(m.id + " | "), m.id);
    if (m.strengths.length) assert.match(lines[i], / \| good: /, m.id);
    if (m.weaknesses.length) assert.match(lines[i], / \| bad: /, m.id);
  });
});

test("a line leaves out defaults, unknowns, notes and retired benchmarks", () => {
  assert.equal(
    recommenderDirectory([bare], ["aime"]).text,
    "acme-1 | acme | 2026-01 | superseded | fast | context=1M | pricing=0/2 | hle=40 | good: s1; s2 | bad: w1; w2"
  );
});

test("a line states what is not the default, and separators in text cannot split it", () => {
  const m = { ...bare, name: "Acme One", modality: "multimodal", availability: "self-host", openWeights: true, strengths: ["a | b"], weaknesses: [] };
  assert.equal(
    recommenderDirectory([m], ["aime"]).text,
    "acme-1 | Acme One | acme | 2026-01 | superseded | fast | multimodal | availability=self-host (ONLY for people running models on their own hardware) | openWeights | context=1M | pricing=0/2 | hle=40 | good: a / b"
  );
});

test("when space is short, older models lose detail before any model is dropped", () => {
  const list = [M("old", "2024-01-01"), M("top", "2023-01-01", "frontier"), M("new", "2026-01-01")];
  const full = recommenderDirectory(list, [], 1e6);
  const tight = recommenderDirectory(list, [], full.text.length);
  assert.deepEqual(tight.included.map((m) => m.id), ["top", "new", "old"]);
  assert.deepEqual(tight.text.split("\n").map((l) => l.includes("s2")), [true, true, false]);
  assert.ok(tight.text.split("\n")[2].includes("good: s1 | bad: w1"));
});
