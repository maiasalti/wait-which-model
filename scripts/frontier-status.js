#!/usr/bin/env node
/**
 * Recomputes "frontier" status per protocols/FRONTIER_STATUS_PROTOCOL.md.
 *
 * Two ways a model qualifies as "frontier":
 *
 *   A. Major-lab recency override: if the model is from a lab in MAJOR_LABS,
 *      sits in a tier listed in MAJOR_LAB_OVERRIDE_TIERS, and is the most
 *      recent release in its (company, tier) group (same-day releases all
 *      count), released within MAJOR_LAB_RECENCY_MONTHS, it's automatically
 *      "frontier" — no benchmark data required. These labs' newest flagship
 *      releases are trusted to be near-SOTA even before benchmarks are
 *      published, and a model must never lose frontier status just because
 *      data isn't published yet. Non-flagship tiers are excluded: a cheap
 *      fast-tier model is positioned on price and latency rather than
 *      capability, so trusting it into "frontier" sight-unseen doesn't hold.
 *
 *   B. General rule, for everyone else, within its tier (flagship / balanced
 *      / fast):
 *      1. Released within RECENCY_MONTHS of today, AND
 *      2. Has at least MIN_BENCHMARKS non-null benchmark scores — a recent
 *         model below that threshold becomes "unknown" rather than guessed
 *         into frontier or superseded; it needs a stats-filler pass before it
 *         can be judged at all, AND
 *      3. Composite score is within CAPABILITY_THRESHOLD of the best
 *         composite score among rankable candidates in its tier, AND
 *      4. Independent sanity check: if the model has an Artificial Analysis
 *         Intelligence Index (`aaIndex`), it must be at least AA_FLOOR of the
 *         best aaIndex among in-window models in its tier. A model below that
 *         floor is "superseded" and cannot set the tier's top composite. It
 *         stays in the cohort that scales each benchmark: dropping it there
 *         narrows the scale and pushes unrelated models below the bar.
 *         Models with no aaIndex skip this check. (Added 2026-12-14: Nanbeige
 *         4.3-3B cleared the composite bar on three self-reported scores while
 *         AA put it at 15 against 37 for Claude Haiku 5.5.)
 *
 * Everything outside the recency window becomes "superseded" — age alone is
 * disqualifying regardless of data completeness. Models already "deprecated"
 * are never touched — that status is a manual signal (lab retired the model)
 * this script has no way to infer.
 *
 * Usage:
 *   node scripts/frontier-status.js            # print proposed changes only
 *   node scripts/frontier-status.js --apply     # write changes to models.json
 */

const fs = require("fs");
const path = require("path");
const {
  MIN_BENCHMARKS,
  countBenchmarks,
  isRankable,
  compositeScores,
} = require("./lib/composite.js");

const RECENCY_MONTHS = 9;
const CAPABILITY_THRESHOLD = 0.85; // must be within 15% of the tier's top composite score
const AA_FLOOR = 0.5; // aaIndex must be at least half the tier's best aaIndex
const MAJOR_LABS = ["openai", "anthropic", "google", "meta"];
const MAJOR_LAB_RECENCY_MONTHS = 3;
// Tiers the override applies to. Scoped to flagship because the reputational
// argument behind it — "this lab's newest release is near-SOTA on trust alone"
// — only holds for a lab's top-of-line model. A cheap fast-tier release is
// positioned on price and latency, not capability, so it has to clear the
// benchmark bar like anything else. (Narrowed 2026-07-29: the override was
// promoting Gemini 3.5 Flash-Lite, which scores 0.46 against a 0.84 bar,
// purely for shipping the same day as its stronger Flash sibling.)
const MAJOR_LAB_OVERRIDE_TIERS = ["flagship"];

const MODELS_PATH = path.join(__dirname, "..", "data", "models.json");

function monthsAgo(dateStr, now) {
  const d = new Date(dateStr);
  return (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
}

function main() {
  const apply = process.argv.includes("--apply");
  const now = new Date();
  const models = JSON.parse(fs.readFileSync(MODELS_PATH, "utf8"));

  const byTier = new Map();
  for (const m of models) {
    if (!byTier.has(m.tier)) byTier.set(m.tier, []);
    byTier.get(m.tier).push(m);
  }

  const changes = []; // { id, from, to, reason }
  const nextStatus = new Map(); // id -> status (only for models this script decides)
  const overridden = new Set(); // ids decided by the major-lab override, skip general rule

  // A. Major-lab recency override, computed per (company, tier).
  const byCompanyTier = new Map();
  for (const m of models) {
    if (!MAJOR_LABS.includes(m.company)) continue;
    if (!MAJOR_LAB_OVERRIDE_TIERS.includes(m.tier)) continue;
    const key = `${m.company}::${m.tier}`;
    if (!byCompanyTier.has(key)) byCompanyTier.set(key, []);
    byCompanyTier.get(key).push(m);
  }
  for (const group of byCompanyTier.values()) {
    const newestDate = group.reduce((a, b) => (a.releaseDate > b.releaseDate ? a : b)).releaseDate;
    // Same-day releases (e.g. a Flash + Flash-Lite pair) all share the override.
    for (const newest of group.filter((m) => m.releaseDate === newestDate)) {
      if (newest.status === "deprecated") continue;
      if (monthsAgo(newest.releaseDate, now) > MAJOR_LAB_RECENCY_MONTHS) continue;
      overridden.add(newest.id);
      nextStatus.set(newest.id, "frontier");
      if (newest.status !== "frontier") {
        changes.push({
          id: newest.id,
          from: newest.status,
          to: "frontier",
          reason: `most recent ${newest.company} release in its tier, within ${MAJOR_LAB_RECENCY_MONTHS}mo (major-lab override)`,
        });
      }
    }
  }

  // B. General rule for everything not covered by the override above.
  for (const [tier, fullGroup] of byTier) {
    const group = fullGroup.filter((m) => !overridden.has(m.id));
    const candidates = group.filter((m) => monthsAgo(m.releaseDate, now) <= RECENCY_MONTHS);
    // Best independent score among every in-window model in the tier,
    // including ones the major-lab override already decided.
    const aaScores = fullGroup
      .filter((m) => m.aaIndex && monthsAgo(m.releaseDate, now) <= RECENCY_MONTHS)
      .map((m) => m.aaIndex.score);
    const aaBest = aaScores.length ? Math.max(...aaScores) : null;
    const failsAa = (m) => aaBest != null && m.aaIndex != null && m.aaIndex.score < aaBest * AA_FLOOR;
    const rankable = candidates.filter((m) => isRankable(m));

    const composite = compositeScores(rankable);

    // A model failing the AA check still sits in the cohort (so the benchmark
    // scale is the same with or without the check) but cannot set the bar.
    const barSetters = rankable.filter((m) => !failsAa(m));
    const topScore = barSetters.length ? Math.max(...barSetters.map((m) => composite.get(m.id))) : 0;

    for (const m of group) {
      if (m.status === "deprecated") continue; // manual-only, never auto-touched

      const inWindow = monthsAgo(m.releaseDate, now) <= RECENCY_MONTHS;
      const isRankable = rankable.includes(m);
      const aaFail = inWindow && failsAa(m) && countBenchmarks(m) >= MIN_BENCHMARKS;

      let decided;
      let reason;
      if (!inWindow) {
        decided = "superseded";
        reason = `released ${monthsAgo(m.releaseDate, now)}mo ago (> ${RECENCY_MONTHS}mo recency window)`;
      } else if (aaFail) {
        decided = "superseded";
        reason = `Artificial Analysis index ${m.aaIndex.score} vs tier best ${aaBest} (need >= ${(aaBest * AA_FLOOR).toFixed(1)})`;
      } else if (!isRankable) {
        decided = "unknown";
        reason = `only ${countBenchmarks(m)}/${MIN_BENCHMARKS} required benchmarks — needs stats-filler pass before it can be ranked`;
      } else {
        decided = composite.get(m.id) >= topScore * CAPABILITY_THRESHOLD ? "frontier" : "superseded";
        reason = `composite ${composite.get(m.id).toFixed(2)} vs tier top ${topScore.toFixed(2)} (need >= ${(CAPABILITY_THRESHOLD * topScore).toFixed(2)})`;
      }

      nextStatus.set(m.id, decided);
      if (decided !== m.status) {
        changes.push({ id: m.id, from: m.status, to: decided, reason });
      }
    }
  }

  if (changes.length === 0) {
    console.log("No status changes needed.");
  } else {
    console.log(`Proposed status changes (${changes.length}):`);
    for (const c of changes) {
      console.log(`  ${c.id.padEnd(24)} ${c.from} -> ${c.to}   (${c.reason})`);
    }
  }

  if (apply && changes.length > 0) {
    const updated = models.map((m) =>
      nextStatus.has(m.id) ? { ...m, status: nextStatus.get(m.id) } : m
    );
    fs.writeFileSync(MODELS_PATH, JSON.stringify(updated, null, 2) + "\n");
    console.log(`\nApplied ${changes.length} change(s) to ${path.relative(process.cwd(), MODELS_PATH)}.`);
  } else if (changes.length > 0) {
    console.log("\nRun again with --apply to write these changes.");
  }
}

main();
