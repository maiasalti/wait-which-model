/** Pure helpers behind scripts/notify-new-models.js — no I/O, so they run
 *  under `node --test` without git, network or secrets. */

/** Ids present in `after` and absent from `before`, in `after` order. This is
 *  the site's own definition of "a model was added": a new id in models.json. */
function newModelIds(before, after) {
  const seen = new Set(before.map((m) => m.id));
  return after.filter((m) => !seen.has(m.id)).map((m) => m.id);
}

/** GitHub sends an all-zero `before` sha on branch creation; a rewritten
 *  history can leave one that no longer exists. Neither is a diff base. */
function isUsableSha(sha) {
  return typeof sha === "string" && sha.length > 0 && !/^0+$/.test(sha);
}

/** Parses the MODEL_IDS override: a comma-separated list of model ids, with
 *  whitespace trimmed, empty entries dropped, and duplicates removed
 *  (first occurrence wins, order preserved). `undefined`/""/whitespace all
 *  mean "no override" and return []. */
function parseModelIds(raw) {
  if (raw === undefined) return [];
  const ids = raw
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  return [...new Set(ids)];
}

/** Latest `sent_at` among broadcasts Resend reports as sent, optionally only
 *  those to one segment. Resend's own history is the source of truth for
 *  "when did we last email", so a crash after a send can never resend. */
function lastBroadcastSentAt(broadcasts, segmentId) {
  let latest;
  for (const b of broadcasts || []) {
    if (b.status !== "sent" || !b.sent_at) continue;
    if (segmentId && b.segment_id && b.segment_id !== segmentId) continue;
    if (!latest || Date.parse(b.sent_at) > Date.parse(latest)) latest = b.sent_at;
  }
  return latest;
}

/** Start (ms) of the calendar week containing `ms`: Monday 00:00 UTC. */
function weekStart(ms) {
  const d = new Date(ms);
  const sinceMonday = (d.getUTCDay() + 6) % 7; // Mon=0 … Sun=6
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - sinceMonday);
}

/** True when a broadcast already went out in the current calendar week
 *  (Monday–Sunday, UTC): subscribers get at most one email a week. An
 *  unparsable or missing timestamp never blocks a send. */
function sentThisWeek(lastSentAt, nowMs) {
  if (!lastSentAt) return false;
  const t = Date.parse(lastSentAt);
  if (Number.isNaN(t)) return false;
  return t >= weekStart(nowMs);
}

const TIER_LABELS = { flagship: "Flagship", balanced: "Balanced", fast: "Fast" };

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** One email per push: every added model, in models.json order. Inline styles
 *  only — email clients strip <style>. Names and strengths are data, so they
 *  are escaped; the unsubscribe placeholder is substituted by Resend per
 *  recipient and must appear verbatim. */
function buildEmail(models, companies, siteUrl) {
  const companyName = (id) => companies.find((c) => c.id === id)?.name ?? id;
  const subject =
    "NEW model release: " + models.map((m) => String(m.name).replace(/[\r\n]+/g, " ")).join(", ");

  const blocks = models.map((m) => {
    const url = `${siteUrl}/models/${m.id}`;
    const meta = [companyName(m.company), TIER_LABELS[m.tier] ?? m.tier, `released ${m.releaseDate}`].join(" · ");
    const restricted = m.availability === "restricted";
    const teaser = m.strengths?.[0] ?? "";
    return {
      html: `
        <div style="padding:16px 0;border-bottom:1px solid #e5e7eb">
          <a href="${escapeHtml(url)}" style="font-size:18px;font-weight:600;color:#1d4ed8;text-decoration:none">${escapeHtml(m.name)}</a>
          <div style="margin-top:4px;font-size:13px;color:#6b7280">${escapeHtml(meta)}</div>
          ${restricted ? `<div style="margin-top:4px;font-size:13px;color:#b45309">Restricted access — not generally available yet.</div>` : ""}
          ${teaser ? `<div style="margin-top:8px;font-size:14px;color:#111827">${escapeHtml(teaser)}</div>` : ""}
        </div>`,
      text: [
        m.name,
        meta,
        restricted ? "Restricted access — not generally available yet." : null,
        teaser || null,
        url,
      ].filter(Boolean).join("\n"),
    };
  });

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f9fafb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;padding:24px">
    <h1 style="margin:0 0 4px;font-size:20px">${escapeHtml(subject)}</h1>
    <p style="margin:0 0 8px;font-size:13px;color:#6b7280">${models.length === 1 ? "A new model" : `${models.length} new models`} just landed on Wait Which Model?</p>
    ${blocks.map((b) => b.html).join("")}
    <p style="margin:20px 0 0;font-size:14px"><a href="${escapeHtml(siteUrl)}" style="color:#1d4ed8">See every model →</a></p>
    <p style="margin:24px 0 0;font-size:12px;color:#9ca3af">You're getting this because you subscribed at waitwhichmodel.fyi. <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#9ca3af">Unsubscribe</a>.</p>
  </div>
</body></html>`;

  const text = [
    subject,
    "",
    ...blocks.map((b) => b.text + "\n"),
    `See every model: ${siteUrl}`,
    "",
    "You're getting this because you subscribed at waitwhichmodel.fyi.",
    "Unsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}",
  ].join("\n");

  return { subject, html, text };
}

module.exports = { newModelIds, isUsableSha, parseModelIds, buildEmail, escapeHtml, TIER_LABELS, sentThisWeek, weekStart, lastBroadcastSentAt };
