import { test } from "node:test";
import assert from "node:assert/strict";
import { newsAboutCompany } from "./company-news.ts";

const N = (id: string, extra: object) => ({ id, companies: [] as string[], modelIds: [] as string[], ...extra });

test("a story counts by id, by plain name, by model or by directory entry", () => {
  const news = [
    N("by-id", { companies: ["acme"] }),
    N("by-name", { companies: ["Acme Labs"] }),
    N("by-model", { companies: ["other"], modelIds: ["acme-1"] }),
    N("by-ref", { refs: [{ type: "agent", id: "helper" }] }),
    N("wrong-kind", { refs: [{ type: "harness", id: "helper" }] }),
    N("near-miss", { companies: ["Acme Labs Europe"], modelIds: ["acme-10"] }),
  ];
  const got = newsAboutCompany(news, { id: "acme", name: "Acme Labs" }, {
    modelIds: new Set(["acme-1"]),
    refs: new Set(["agent:helper"] as const),
  });
  assert.deepEqual(got.map((n) => n.id), ["by-id", "by-name", "by-model", "by-ref"]);
});
