---
type: Protocol
title: Frontier Status Protocol
description: How status in data/models.json is computed by scripts/frontier-status.js — a major-lab flagship recency override
  plus a per-tier benchmark rule — so frontier is a derived signal that never goes stale by hand.
tags:
- protocols
generated:
  by: human:maia
  at: '2026-07-29T01:59:47Z'
---

# Frontier Status Protocol

**Trigger:** run automatically as the last step of the [new model release protocol](./NEW_MODEL_RELEASE_PROTOCOL.md) and the [news scan protocol](./NEWS_SCAN_PROTOCOL.md). Can also be run standalone whenever Maia asks to "recompute frontier status" or "audit frontier statuses."

**Goal:** keep `status` in `data/models.json` an accurate, mechanically-derived signal of "genuinely near the top of current capability" — not a manually-remembered label that quietly goes stale.

## The rule

A model qualifies as `"frontier"` one of two ways:

### A. Major-lab recency override — **flagship tier only**

If the model is from OpenAI, Anthropic, Google, or Meta, **is `tier: flagship`**, and is the single most recent release in its `(company, tier)` group, released within the last 3 months, it's automatically `"frontier"` — **no benchmark data required.**

The tier restriction is the point of the rule, not a detail: the argument for trusting a model into `frontier` sight-unseen is that a major lab's *top-of-line* release is reliably near-SOTA. A `balanced` or `fast` release is positioned on price and latency instead, so it has to clear the benchmark bar in Rule B like everything else. (Narrowed 2026-07-29 — before this, Gemini 3.5 Flash-Lite held `frontier` purely for shipping the same day as the stronger Gemini 3.6 Flash, while scoring 0.46 against a 0.84 bar.) These labs' newest flagship releases are trusted to be near-SOTA the moment they ship, and a model must never lose frontier status just because benchmark numbers haven't been published yet (labs frequently delay SWE-bench/AIME figures by weeks). This is a deliberate trade-off: it accepts that a major lab's newest release might occasionally be a modest bump, in exchange for never wrongly demoting a genuinely frontier model for a data-availability gap.

### B. General rule (everyone else, and major-lab models outside the window above)

Within its `tier` (`flagship` / `balanced` / `fast`):

1. **Recency** — released within the last 9 months. Older models age out automatically, even with no successor.
2. **Capability bar** — its composite benchmark score is within 15% of the best composite score among other recent, rankable models in the same tier (models covered by the override in A are excluded from this comparison pool). Being newest isn't sufficient; a new release with weaker benchmarks than the current leader doesn't qualify.
3. **Verified data** — has at least 3 non-null benchmark scores. A recent model below that threshold becomes `"unknown"` rather than being guessed into `"frontier"` or `"superseded"` — it genuinely can't be judged yet. Run the stats-filler or data-gap-finder protocol on it, then re-run this script.
4. **Independent check** — if the model has an `aaIndex` (Artificial Analysis Intelligence Index), it must be at least half the best `aaIndex` among models released in the last 9 months in the same tier (that best includes override-qualified models). A model below that floor is `"superseded"` whatever its composite says, and can't set the tier's top composite. It still counts toward each benchmark's 0–1 scale: removing low scorers from the scale narrows it and pushes unrelated models below the bar (tested 2026-12-14: doing so cost GPT-6 Sol, Inkling 2 Small and DeepSeek V4.1 Flash their Frontier status). A model with no `aaIndex` skips this check.

**Why the independent check exists (added 2026-12-14):** the composite trusts whatever scores a lab publishes and averages only the benchmarks a model reports. Nanbeige4.3-3B cleared the fast-tier bar on three self-reported scores, one of them the tier's best SWE-bench Pro, while Artificial Analysis' own testing put it at 15 against 37 for Claude Haiku 5.5 and 41 for Muse Ember 1.1.

**Recording `aaIndex`:** `{ score, effort, version, checked }`, read from the model's page on artificialanalysis.ai. Record it only when AA scored the model's highest listed effort setting (a model AA scored only at `low` while it offers `max`, like Kimi K3, gets `null`), take the best score across the settings AA lists, and record the index version shown on the page. Index versions aren't comparable: when AA moves to a new version, re-read every recorded value rather than mixing them. Never take it from a third-party summary or from an older note.

Everything within the recency window that clears the data bar but not the capability bar becomes `"superseded"`. Everything outside the recency window becomes `"superseded"` regardless of data completeness — age alone is disqualifying, so an old model with no benchmarks doesn't get `"unknown"`, it's just old. `"deprecated"` is never touched by this — it's a manual signal set only when a lab officially retires a model (e.g. pulls it from their API).

**`"unknown"` vs `"superseded"`:** `unknown` means "too new/undercovered to judge" — it's an honest admission of missing data, not a verdict. `superseded` means "we have enough to judge, and it doesn't clear the bar" (or it's simply aged out). Don't conflate them: a brand-new model with zero benchmarks is `unknown`, not `superseded`, even though both render outside the "Frontier" filter.

The composite score normalizes each benchmark key (0–1) across the tier's rankable candidate set for that run (excluding override-qualified models), then averages whichever keys a model has non-null values for. This keeps the comparison relative to the current field rather than all of history.

**Why the override exists:** the general rule alone punished models with incomplete benchmark data even when they were clearly strong (e.g. GPT-5.6 missed the capability bar by 0.008 on a 5-of-7 benchmark subset purely because OpenAI hadn't published its SWE-bench/AIME scores yet). Rather than loosen the bar for everyone — which would let a smaller lab's untested new release qualify just for being newest — the override is scoped narrowly to labs whose flagship releases are reliably frontier-caliber on reputation alone.

## Steps

1. Every model must have a `tier` (`flagship` | `balanced` | `fast`) set — see `protocols/MODEL_ENTRY_STYLE_GUIDE.md` for how to classify a new one.
2. Run the script, review the printed diff:
   ```bash
   node scripts/frontier-status.js
   ```
3. If the changes look right, apply them:
   ```bash
   node scripts/frontier-status.js --apply
   ```
4. For anything that moved to `"unknown"`, run the stats-filler or data-gap-finder protocol on those model IDs, then re-run this script.
5. Re-run the data integrity check and `npm run build` (per the release protocol's validate step).
6. Report to Maia: what changed status and why, and what's still blocked on missing benchmark data.

## Tuning

`RECENCY_MONTHS` (9), `CAPABILITY_THRESHOLD` (0.85), `AA_FLOOR` (0.5), `MAJOR_LABS` (`openai`, `anthropic`, `google`, `meta`), `MAJOR_LAB_RECENCY_MONTHS` (3), and `MAJOR_LAB_OVERRIDE_TIERS` (`flagship`) are constants at the top of `scripts/frontier-status.js`. If Maia asks to loosen/tighten the definition or change which labs get the recency override, change them there — this file and the script are the single source of truth for the rule; don't hand-edit `status` values outside of this process (except `"deprecated"`, which stays manual).
