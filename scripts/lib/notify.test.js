// scripts/lib/notify.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { newModelIds, isUsableSha, parseModelIds, sentThisWeek, weekStart, lastBroadcastSentAt } = require("./notify.js");

const mk = (...ids) => ids.map((id) => ({ id }));

test("newModelIds returns ids present after but not before, in after order", () => {
  assert.deepEqual(newModelIds(mk("a", "b"), mk("b", "c", "a", "d")), ["c", "d"]);
});

test("newModelIds is empty when nothing was added, even if something was removed or reordered", () => {
  assert.deepEqual(newModelIds(mk("a", "b"), mk("b")), []);
  assert.deepEqual(newModelIds(mk("a", "b"), mk("b", "a")), []);
});

test("newModelIds treats an empty before list as everything new", () => {
  assert.deepEqual(newModelIds([], mk("x")), ["x"]);
});

test("isUsableSha rejects missing and all-zero shas", () => {
  assert.equal(isUsableSha(undefined), false);
  assert.equal(isUsableSha(""), false);
  assert.equal(isUsableSha("0000000000000000000000000000000000000000"), false);
  assert.equal(isUsableSha("b6f2a4e"), true);
});

test("parseModelIds returns an empty array for undefined, empty, or whitespace-only input", () => {
  assert.deepEqual(parseModelIds(undefined), []);
  assert.deepEqual(parseModelIds(""), []);
  assert.deepEqual(parseModelIds("   "), []);
});

test("parseModelIds splits on commas, trims whitespace, and drops empty entries", () => {
  assert.deepEqual(parseModelIds(" a, b ,,c "), ["a", "b", "c"]);
});

test("parseModelIds de-duplicates, keeping first-occurrence order", () => {
  assert.deepEqual(parseModelIds("a,b,a"), ["a", "b"]);
});

const { buildEmail, escapeHtml } = require("./notify.js");

const companies = [{ id: "google", name: "Google DeepMind" }, { id: "anthropic", name: "Anthropic" }];
const model = (over) => ({
  id: "gemini-3-8-flash", name: "Gemini 3.8 Flash", company: "google", tier: "fast",
  releaseDate: "2026-09-02", availability: "general",
  strengths: ["Streams fast and stays on task in long agent loops"], ...over,
});
const SITE = "https://www.waitwhichmodel.fyi";

test("subject lists every model name, comma-separated, untruncated", () => {
  const one = buildEmail([model()], companies, SITE);
  assert.equal(one.subject, "NEW model release: Gemini 3.8 Flash");
  const three = buildEmail(
    [model(), model({ id: "b", name: "Gemini 3.8 Flash Cyber" }), model({ id: "c", name: "Qwen3.8-Max-0902" })],
    companies, SITE,
  );
  assert.equal(three.subject, "NEW model release: Gemini 3.8 Flash, Gemini 3.8 Flash Cyber, Qwen3.8-Max-0902");
});

test("subject strips CR/LF from model names so header injection can't smuggle a Bcc", () => {
  const { subject } = buildEmail([model({ name: "Foo\r\nBcc: x@y" })], companies, SITE);
  assert.equal(subject, "NEW model release: Foo Bcc: x@y");
  assert.doesNotMatch(subject, /[\r\n]/);
});

test("html links each model to its page and carries lab, tier, date and first strength", () => {
  const { html } = buildEmail([model()], companies, SITE);
  assert.match(html, /href="https:\/\/www\.waitwhichmodel\.fyi\/models\/gemini-3-8-flash"/);
  assert.match(html, /Google DeepMind/);
  assert.match(html, /Fast/);
  assert.match(html, /2026-09-02/);
  assert.match(html, /Streams fast and stays on task/);
  assert.match(html, /href="https:\/\/www\.waitwhichmodel\.fyi"/);
});

test("restricted-access line appears only when availability is restricted", () => {
  assert.doesNotMatch(buildEmail([model()], companies, SITE).html, /Restricted access/);
  assert.match(buildEmail([model({ availability: "restricted" })], companies, SITE).html, /Restricted access/);
  assert.match(buildEmail([model({ availability: "restricted" })], companies, SITE).text, /Restricted access/);
});

test("restricted-access line does not appear for self-host availability", () => {
  const { html, text } = buildEmail([model({ availability: "self-host" })], companies, SITE);
  assert.doesNotMatch(html, /Restricted access/);
  assert.doesNotMatch(text, /Restricted access/);
});

test("model names and strengths are escaped in html", () => {
  const { html } = buildEmail([model({ name: "Foo <Bar> & Baz", strengths: ["a < b"] })], companies, SITE);
  assert.match(html, /Foo &lt;Bar&gt; &amp; Baz/);
  assert.match(html, /a &lt; b/);
  assert.doesNotMatch(html, /<Bar>/);
});

test("the unsubscribe placeholder is present in html and text", () => {
  const { html, text } = buildEmail([model()], companies, SITE);
  assert.match(html, /\{\{\{RESEND_UNSUBSCRIBE_URL\}\}\}/);
  assert.match(text, /\{\{\{RESEND_UNSUBSCRIBE_URL\}\}\}/);
});

test("text version has one paragraph per model with the link", () => {
  const { text } = buildEmail([model(), model({ id: "b", name: "Second" })], companies, SITE);
  assert.match(text, /Gemini 3\.8 Flash\n/);
  assert.match(text, /https:\/\/www\.waitwhichmodel\.fyi\/models\/b/);
});

test("a model with no strengths and an unknown company still renders", () => {
  const { html } = buildEmail([model({ strengths: [], company: "nobody" })], companies, SITE);
  assert.match(html, /nobody/);
});

test("escapeHtml covers the five characters", () => {
  assert.equal(escapeHtml(`<a href="x">'&'</a>`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
});

test("lastBroadcastSentAt picks the newest sent broadcast and ignores drafts, other segments and unsent rows", () => {
  const list = [
    { id: "1", status: "sent", sent_at: "2026-09-21T19:28:43Z", segment_id: "seg" },
    { id: "2", status: "draft", sent_at: null, segment_id: "seg" },
    { id: "3", status: "sent", sent_at: "2026-09-15T10:00:00Z", segment_id: "seg" },
    { id: "4", status: "sent", sent_at: "2026-09-22T00:00:00Z", segment_id: "other" },
  ];
  assert.equal(lastBroadcastSentAt(list, "seg"), "2026-09-21T19:28:43Z");
  assert.equal(lastBroadcastSentAt(list), "2026-09-22T00:00:00Z");
  assert.equal(lastBroadcastSentAt([], "seg"), undefined);
  assert.equal(lastBroadcastSentAt(undefined, "seg"), undefined);
});

test("sentThisWeek blocks a second email in the same Monday–Sunday UTC week only", () => {
  const wed = Date.parse("2026-12-16T12:00:00Z"); // a Wednesday
  assert.equal(sentThisWeek("2026-12-14T00:00:00Z", wed), true); // Monday 00:00, same week
  assert.equal(sentThisWeek("2026-12-15T09:00:00Z", wed), true);
  assert.equal(sentThisWeek("2026-12-13T23:59:59Z", wed), false); // previous Sunday
  const mon = Date.parse("2026-12-21T09:00:00Z"); // following Monday's digest run
  assert.equal(sentThisWeek("2026-12-15T09:00:00Z", mon), false);
  const sun = Date.parse("2026-12-20T23:00:00Z");
  assert.equal(sentThisWeek("2026-12-14T09:00:00Z", sun), true);
  assert.equal(sentThisWeek(undefined, wed), false);
  assert.equal(sentThisWeek("not a date", wed), false);
});

test("weekStart is Monday 00:00 UTC, including on a Sunday", () => {
  assert.equal(new Date(weekStart(Date.parse("2026-12-20T23:00:00Z"))).toISOString(), "2026-12-14T00:00:00.000Z");
  assert.equal(new Date(weekStart(Date.parse("2026-12-14T00:00:00Z"))).toISOString(), "2026-12-14T00:00:00.000Z");
});

