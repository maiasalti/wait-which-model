---
type: Data Gap Report
title: Stats gaps ledger
description: Cells researched by the stats-filler protocol that could not be verified, so re-runs skip them. Remove a row
  to have the next run re-check it.
tags:
- data
generated:
  by: human:maia
  at: '2026-08-16T00:27:36Z'
---

# Stats gaps ledger

Cells researched by the stats-filler protocol that could **not** be verified, so re-runs skip them. Remove a row to have the next run re-check it.

Sweep sources checked on 2026-07-04: LMArena (arena.ai) leaderboard, llm-stats.com (ARC-AGI-2, HLE, MMLU-Pro), benchlm.ai, Artificial Analysis (HLE/AIME pages + model pages), lastexam.ai, vals.ai, official lab announcements/model cards.

| model-id | field | checked | reason |
|---|---|---|---|
| gpt-4 | mmluPro | 2026-07-04 | MMLU-Pro (May 2024) postdates model; original GPT-4 not in TIGER-Lab results or trackers |
| gpt-4 | sweBench | 2026-07-04 | predates SWE-bench Verified; only full-split assisted figures exist (not comparable) |
| gpt-4 | aime | 2026-07-04 | never publicly evaluated on AIME |
| gpt-4 | hle | 2026-07-04 | predates benchmark (HLE Jan 2025); never evaluated |
| gpt-4 | arcAgi2 | 2026-07-04 | predates benchmark (Mar 2025); not on any ARC-AGI-2 leaderboard |
| gpt-4-turbo | sweBench | 2026-07-04 | predates SWE-bench Verified; no comparable public figure |
| gpt-4-turbo | aime | 2026-07-04 | never publicly evaluated on AIME |
| gpt-4-turbo | hle | 2026-07-04 | predates benchmark; not on official HLE leaderboard |
| gpt-4-turbo | arcAgi2 | 2026-07-04 | predates benchmark; never evaluated |
| gpt-4o | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards (llm-stats, benchlm, ARC Prize) |
| o1 | mmluPro | 2026-07-04 | OpenAI never reported; no verifiable third-party figure found |
| o1 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards; near-0% unofficial claims only |
| gpt-4-1 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| gpt-5-1 | mmluPro | 2026-07-04 | OpenAI stopped reporting MMLU-Pro; no distinct GPT-5.1 figure found |
| gpt-5-1 | aime | 2026-07-04 | no distinct GPT-5.1 AIME figure (GPT-5 figures widely conflated) |
| gpt-5-1 | arcAgi2 | 2026-07-04 | ambiguous "17% ARC-AGI" claims don't specify v1 vs v2; unverifiable |
| gpt-5-5 | mmluPro | 2026-07-04 | not reported by OpenAI; only implausible third-party figure (58.0) found — rejected |
| gpt-5-5 | aime | 2026-07-04 | not reported; AIME saturated, OpenAI moved to newer math evals |
| claude-3-opus | aime | 2026-07-04 | never publicly evaluated on AIME |
| claude-3-opus | hle | 2026-07-04 | predates benchmark; never evaluated |
| claude-3-opus | arcAgi2 | 2026-07-04 | predates benchmark; never evaluated |
| claude-3-5-sonnet | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| claude-3-7-sonnet | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| claude-sonnet-4 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards (Opus 4 was tested, Sonnet 4 was not) |
| claude-opus-4-1 | mmluPro | 2026-07-04 | Anthropic never reported; no verifiable third-party figure |
| claude-opus-4-1 | hle | 2026-07-04 | no public figure distinct from Opus 4 / 4.5 found |
| claude-opus-4-1 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| claude-sonnet-4-5 | mmluPro | 2026-07-04 | Anthropic never reported; no verifiable third-party figure |
| claude-haiku-4-5 | mmluPro | 2026-07-04 | not reported; AA publishes only composite index for Haiku 4.5 |
| claude-haiku-4-5 | hle | 2026-07-04 | not on official HLE / llm-stats / AA leaderboards |
| claude-haiku-4-5 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| claude-opus-4-5 | mmluPro | 2026-07-04 | Anthropic retired saturated benchmarks; no verifiable figure |
| claude-opus-4-5 | aime | 2026-07-04 | not reported; no verifiable third-party figure |
| claude-opus-4-5 | hle | 2026-07-04 | not on checked HLE leaderboards (Opus 4.6+ figures only) |
| claude-opus-4-8 | mmluPro | 2026-07-04 | Anthropic retired saturated benchmarks from official reporting |
| claude-opus-4-8 | aime | 2026-07-04 | not reported (Anthropic dropped AIME); no verifiable third-party figure |
| claude-fable-5 | mmluPro | 2026-07-04 | Anthropic retired saturated benchmarks; BenchLM hides non-public rows |
| claude-fable-5 | aime | 2026-07-04 | not reported; no verifiable third-party figure |
| claude-fable-5 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards as of July 2026 — **superseded 2026-09-22: ARC Prize results page (anthropic-claude-fable-5) gives a verified 89.2% at max effort ($5.45/task) — filled** |
| gemini-1-5-pro | sweBench | 2026-07-04 | Google never reported SWE-bench for 1.5 Pro; no comparable figure |
| gemini-1-5-pro | aime | 2026-07-04 | never publicly evaluated on AIME |
| gemini-1-5-pro | arcAgi2 | 2026-07-04 | predates benchmark; never evaluated |
| gemini-2-0-flash | aime | 2026-07-04 | Google reported MATH, not AIME; no public AIME figure |
| gemini-2-0-flash | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| gemini-3-1-pro | mmluPro | 2026-07-04 | not reported by Google; not on MMLU-Pro trackers |
| gemini-3-5-flash | mmluPro | 2026-07-29 | absent from official DeepMind model card (card lists MMMU-Pro 83.6%, a different multimodal benchmark — do not conflate) |
| gemini-3-5-flash | gpqaDiamond | 2026-07-29 | absent from official DeepMind model card; only an approximate "~92.2%" third-party claim exists |
| gemini-3-5-flash | aime | 2026-07-29 | absent from official DeepMind model card; not reported at I/O 2026 |
| llama-3-1-405b | sweBench | 2026-07-04 | Meta reported HumanEval, not SWE-bench; no public figure |
| llama-3-1-405b | aime | 2026-07-04 | Meta reported MATH, not AIME; no public figure |
| llama-3-1-405b | hle | 2026-07-04 | predates benchmark; not on official HLE leaderboard |
| llama-3-1-405b | arcAgi2 | 2026-07-04 | predates benchmark; never evaluated |
| llama-4-maverick | sweBench | 2026-07-04 | Meta never reported; not on SWE-bench leaderboard |
| llama-4-maverick | aime | 2026-07-04 | Meta reported MATH-500, not AIME |
| llama-4-maverick | hle | 2026-07-04 | not on HLE leaderboards |
| llama-4-maverick | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| muse-spark | mmluPro | 2026-07-04 | not reported (MMMU-Pro 80.5 is multimodal, a different benchmark) |
| muse-spark | aime | 2026-07-04 | not reported by Meta or trackers |
| muse-spark | maxOutput | 2026-07-04 | closed hosted model; not disclosed |
| muse-spark | inputPrice | 2026-07-04 | no public API — private-preview pricing undisclosed |
| muse-spark | outputPrice | 2026-07-04 | no public API — private-preview pricing undisclosed |
| muse-spark | knowledgeCutoff | 2026-07-04 | not disclosed (AA lists it as not disclosed) |
| grok-3 | sweBench | 2026-07-04 | xAI never reported SWE-bench for Grok 3; no verifiable figure |
| grok-3 | hle | 2026-07-04 | no Grok 3 figure on HLE leaderboards (Grok 4 figures only) |
| grok-3 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| grok-4-1 | mmluPro | 2026-07-04 | xAI reported EQ/writing benchmarks at launch; no academic figures |
| grok-4-1 | sweBench | 2026-07-04 | no public figure distinct from Grok 4 |
| grok-4-1 | aime | 2026-07-04 | no public figure distinct from Grok 4 |
| grok-4-1 | hle | 2026-07-04 | no public figure distinct from Grok 4 |
| grok-4-1 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| grok-4-3 | mmluPro | 2026-07-04 | AA benchmark chart referenced but no exact public number retrievable |
| grok-4-3 | sweBench | 2026-07-04 | no exact public figure found (AA/OpenRouter pages omit it) — **superseded 2026-11-13: filled (71.4)** |
| grok-4-3 | aime | 2026-07-04 | no public figure; search results conflate with Grok 4 |
| grok-4-3 | hle | 2026-07-04 | no public figure; search results conflate with Grok 4 |
| grok-4-3 | lmarenaElo | 2026-07-04 | not in LMArena top listings as of July 2026 — **superseded 2026-11-13: filled (1442)** |
| grok-4-3 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards (Grok 4.20 tested, 4.3 not) |
| grok-4-3 | maxOutput | 2026-07-04 | xAI documents no fixed output cap — no number to record |
| grok-4-3 | knowledgeCutoff | 2026-07-04 | not disclosed by xAI |
| mistral-large-2 | sweBench | 2026-07-04 | Mistral reported HumanEval, not SWE-bench; no public figure |
| mistral-large-2 | aime | 2026-07-04 | never publicly evaluated on AIME |
| mistral-large-2 | hle | 2026-07-04 | predates benchmark; not on HLE leaderboards |
| mistral-large-2 | arcAgi2 | 2026-07-04 | predates benchmark; never evaluated |
| mistral-medium-3 | sweBench | 2026-07-04 | no public SWE-bench Verified figure found |
| mistral-medium-3 | aime | 2026-07-04 | no public AIME figure found |
| mistral-medium-3 | hle | 2026-07-04 | not on HLE leaderboards |
| mistral-medium-3 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| mistral-large-3 | mmluPro | 2026-07-04 | only vague "low eighties" third-party claim; no exact figure |
| mistral-large-3 | sweBench | 2026-07-04 | only rank-style third-party data (vals.ai); no exact score |
| mistral-large-3 | aime | 2026-07-04 | Mistral's 85% AIME figure is for Ministral 3 14B reasoning, not Large 3 |
| mistral-large-3 | hle | 2026-07-04 | not on HLE leaderboards; non-reasoning model |
| mistral-large-3 | lmarenaElo | 2026-07-04 | Mistral cites rank ("#2 OSS non-reasoning") but no Elo number found |
| mistral-large-3 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| mistral-large-3 | knowledgeCutoff | 2026-07-04 | not disclosed (HF card and docs omit it) |
| mistral-small-4 | sweBench | 2026-07-04 | not reported (Mistral cites LiveCodeBench/AA LCR instead) |
| mistral-small-4 | aime | 2026-07-04 | only relative claim ("matches GPT-OSS 120B"); no number |
| mistral-small-4 | hle | 2026-07-04 | not on HLE leaderboards |
| mistral-small-4 | arcAgi2 | 2026-07-04 | only relative claim on ARC-AGI tasks; no exact ARC-AGI-2 number |
| mistral-small-4 | maxOutput | 2026-07-04 | not specified in model card or docs |
| mistral-small-4 | knowledgeCutoff | 2026-07-04 | not disclosed |
| deepseek-v3 | hle | 2026-07-04 | HLE postdates model; not on official leaderboard |
| deepseek-v3 | arcAgi2 | 2026-07-04 | predates benchmark; never evaluated |
| deepseek-v3-2 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| deepseek-v4 | aime | 2026-07-04 | DeepSeek reports GSM8K/HMMT-style evals; no AIME figure found |
| deepseek-v4 | lmarenaElo | 2026-07-04 | not in LMArena top listings as of July 2026 |
| deepseek-v4 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| deepseek-v4 | knowledgeCutoff | 2026-07-04 | not disclosed |
| qwen3-235b | sweBench | 2026-07-04 | Alibaba never reported SWE-bench Verified for this variant |
| qwen3-235b | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| qwen3-max | hle | 2026-07-04 | not on HLE leaderboards |
| qwen3-max | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| qwen3-5 | aime | 2026-07-04 | Alibaba reports HMMT, not AIME, for Qwen3.5 |
| qwen3-5 | hle | 2026-07-04 | only the 27B variant's figure published; 397B not evaluated — **superseded 2026-11-13: filled (28.7)** |
| qwen3-5 | lmarenaElo | 2026-07-04 | not in LMArena top listings — **superseded 2026-11-13: filled (1441)** |
| qwen3-5 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| qwen3-5 | knowledgeCutoff | 2026-07-04 | not disclosed |
| qwen3-7-max | aime | 2026-07-04 | Alibaba reports HMMT 2026 (97.1) instead of AIME |
| qwen3-7-max | lmarenaElo | 2026-07-04 | not in LMArena top listings as of July 2026 |
| qwen3-7-max | arcAgi2 | 2026-07-04 | single ambiguous "12.4% ARC-AGI" blog claim; version unclear — rejected |
| qwen3-7-max | knowledgeCutoff | 2026-07-04 | not disclosed |
| kimi-k2 | arcAgi2 | 2026-07-04 | not on ARC-AGI-2 leaderboards |
| kimi-k2-thinking | arcAgi2 | 2026-07-04 | not in Moonshot's model-card benchmark table or tracker leaderboards |
| kimi-k3 | mmluPro | 2026-07-21 | only third-party blog aggregators (78.5) days after launch; not in Moonshot's own table (which reports MMMU-Pro 81.6, a different multimodal benchmark) — rejected |
| kimi-k3 | sweBench | 2026-07-21 | Moonshot reports its own coding suite (DeepSWE 67.5, Terminal-Bench 2.1 88.3, FrontierSWE 81.2, SWE Marathon 42.0) instead of standard SWE-bench Verified; a 76.8/49% figure appears on some aggregator sites but is unconfirmed/contradictory |
| kimi-k3 | aime | 2026-07-21 | conflicting unofficial figures (88% vs 96.1%) across secondary sources, neither traceable to an official table |
| kimi-k3 | arcAgi2 | 2026-07-21 | ~~not on ARC-AGI-2 leaderboards as of July 2026; one blog cites "ARC-AGI: 8%" with version unclear — rejected~~ **superseded 2026-08-18: ARC Prize published a verified 60.4% (max effort, $1.59/task) on 2026-07-31 — filled** |
| kimi-k3 | knowledgeCutoff | 2026-07-21 | not disclosed by Moonshot in launch materials or API docs |

Data-gap-finder sweep on 2026-07-22 (models released within the last 6 months, primary sources only: lab announcements/model cards, arena.ai, official benchmark leaderboards).

| model-id | field | checked | reason |
|---|---|---|---|
| glm-5-2 | sweBench | 2026-07-22 | Zhipu/Z.ai's official reporting and HF model card give SWE-bench Pro (62.1), not SWE-bench Verified; no verified figure published |
| gpt-5-6 | sweBench | 2026-07-22 | OpenAI's GPT-5.6 announcement omits SWE-bench Verified (leads instead with Terminal-Bench, Agents' Last Exam, BrowseComp, OSWorld); no primary-source figure found |
| gpt-5-6 | aime | 2026-07-22 | not reported by OpenAI for GPT-5.6; no distinct primary-source figure found (only unrelated GPT-5 base figures) |
| soofi-s-30b-a3b | sweBench | 2026-07-22 | not evaluated in SOOFI consortium's technical report (arXiv:2607.09424) or HF model card |
| soofi-s-30b-a3b | aime | 2026-07-22 | not evaluated in arXiv:2607.09424 (Minerva Math/GSM8K reported instead) |
| soofi-s-30b-a3b | hle | 2026-07-22 | not evaluated in arXiv:2607.09424 or HF org page |
| soofi-s-30b-a3b | lmarenaElo | 2026-07-22 | not listed on arena.ai as of July 2026 |
| soofi-s-30b-a3b | arcAgi2 | 2026-07-22 | not evaluated in arXiv:2607.09424 (GPQA-Diamond/ARC-Challenge reported, not ARC-AGI-2) |
| soofi-s-30b-a3b | contextWindow | 2026-07-22 | ambiguous in arXiv:2607.09424 — base checkpoint iter_1056000 (the released model) is evaluated before the long-context Phase 3 extension to 1M tokens; a separate "Soofi S long context" checkpoint is benchmarked on RULER, so no single confirmed context-window figure for the released weights |
| soofi-s-30b-a3b | maxOutput | 2026-07-22 | not disclosed — research-preview checkpoint with no serving/API documentation |
| soofi-s-30b-a3b | inputPrice | 2026-07-22 | no public API — open-weights research preview only |
| soofi-s-30b-a3b | outputPrice | 2026-07-22 | no public API — open-weights research preview only |
| soofi-s-30b-a3b | knowledgeCutoff | 2026-07-22 | not stated in arXiv:2607.09424 or Hugging Face org page |

Stats-filler sweep on 2026-07-27. Sources checked: arena.ai text leaderboard, Artificial Analysis (model pages + gpqa-diamond / humanitys-last-exam / mmlu-pro evaluation leaderboards), BenchLM model + benchmark leaderboards (arcAgi2, mmluPro), ARC Prize verified-results pages, llm-stats ARC-AGI-v2, vals.ai MMLU-Pro, OpenRouter, official lab material (blog.google Gemini 3.6 Flash / 3.5 Flash-Lite post, anthropic.com/news/claude-opus-5, ai.meta.com Muse Spark 1.1 evaluation report, docs.x.ai Grok 4.5).

| model-id | field | checked | reason |
|---|---|---|---|
| claude-opus-5 | mmluPro | 2026-07-27 | not in Anthropic's announcement or system card; absent from AA's and BenchLM's MMLU-Pro leaderboards (both stop at Opus 4.5/4.6). A "91.59%" figure appears only in a search snippet attributed to vals.ai and could not be reproduced on the vals.ai page — rejected |
| claude-opus-5 | aime | 2026-07-27 | not published; Anthropic leads with Frontier-Bench v0.1 (43.3%), GDPval-AA v2 and ARC-AGI-3 instead |
| claude-opus-5 | lmarenaElo | 2026-07-27 | no Claude Opus 5 listing on arena.ai's text leaderboard as of 2026-07-27 (three days post-launch); BenchLM also shows Arena Elo "Not listed" — **superseded 2026-09-22: arena.ai now lists claude-opus-5-high at 1493 (max 1487) — filled** |
| claude-sonnet-5 | mmluPro | 2026-07-27 | not in Anthropic's system card; not on AA or BenchLM MMLU-Pro leaderboards |
| claude-sonnet-5 | aime | 2026-07-27 | Anthropic did not publish AIME for Sonnet 5; no third-party figure found |
| claude-sonnet-5 | arcAgi2 | 2026-07-27 | not on ARC Prize, BenchLM (19 models) or llm-stats ARC-AGI-2 leaderboards |
| claude-fable-5 | mmluPro | 2026-07-27 | re-checked: a "91.50%" vals.ai figure surfaced in search snippets but the vals.ai MMLU-Pro page could not be made to show it, and AA/BenchLM MMLU-Pro leaderboards omit Fable 5 — unverifiable, still null |
| gemini-3-6-flash | mmluPro | 2026-07-29 | absent from official DeepMind model card; Google published no academic table; BenchLM lists only MMMU-Pro 83.2 (a different, multimodal benchmark) |
| gemini-3-6-flash | sweBench | 2026-07-29 | Google reports SWE-Bench Pro 58.7% and DeepSWE v1.1 49% instead; no SWE-bench Verified figure |
| gemini-3-6-flash | aime | 2026-07-29 | not reported at launch; not on any tracker |
| gemini-3-6-flash | arcAgi2 | 2026-07-29 | ~~not on ARC Prize, BenchLM or llm-stats ARC-AGI-2 leaderboards~~ **superseded 2026-08-18: ARC Prize has since published a verified 60.4% ($0.61/task) — filled** |
| gemini-3-5-flash-lite | mmluPro | 2026-07-29 | absent from official DeepMind model card; BenchLM lists only MMMU-Pro 79.0 (different benchmark) |
| gemini-3-5-flash-lite | sweBench | 2026-07-29 | Google reports SWE-Bench Pro 54.2%; no SWE-bench Verified figure |
| gemini-3-5-flash-lite | aime | 2026-07-29 | not reported at launch; not on any tracker |
| gemini-3-5-flash-lite | arcAgi2 | 2026-07-29 | not on ARC-AGI-2 leaderboards |
| qwen3-8-max | mmluPro | 2026-08-06 | re-checked after 2026-08-03 GA launch. Not in Alibaba's own benchmark table (Aug 3 announcement) or on Artificial Analysis's mmlu-pro evaluation leaderboard (AA's Intelligence Index v4.1 no longer includes MMLU-Pro as a component) |
| qwen3-8-max | sweBench | 2026-08-06 | Alibaba's own table reports SWE-bench Pro 67.7, not SWE-bench Verified (different benchmark, not the variant this field tracks); AA has no dedicated SWE-bench Verified leaderboard entry for this model either (dropped from Intelligence Index v4.1) |
| qwen3-8-max | aime | 2026-08-06 | not in Alibaba's official benchmark table; absent from Artificial Analysis's aime-2025 evaluation leaderboard (not part of Intelligence Index v4.1) |
| qwen3-8-max | arcAgi2 | 2026-08-06 | not in Alibaba's official benchmark table; not on ARC Prize's arcprize.org/leaderboard as of 2026-08-06 |
| qwen3-8-max | costPerTask.usd | 2026-08-06 | Artificial Analysis's structured data does report a per-task figure (costPerIntelligenceIndexTask ≈ $3.26) but lists Qwen3.8 Max as a single, undifferentiated configuration with no disclosed reasoning-effort label (unlike sibling comparisons such as "GPT-5.6 Sol (high/xhigh/max)"); left unset per this run's mandatory usd/effort pairing rather than guess an effort tier |
| qwen3-8-max | costPerTask.effort | 2026-08-06 | same — no effort tier disclosed by Artificial Analysis for this model |
| qwen3-8-max | speed.outputTokensPerSec | 2026-08-06 | Artificial Analysis reports outputSpeed ≈ 61.8 t/s but, as above, discloses no effort tier for this model; left unset per the mandatory speed/effort pairing |
| qwen3-8-max | speed.timeToFirstTokenSec | 2026-08-06 | same — AA reports TTFT ≈ 2.56s but with no disclosed effort tier |
| qwen3-8-max | speed.effort | 2026-08-06 | same — no effort tier disclosed by Artificial Analysis for this model |
| qwen3-8-max | knowledgeCutoff | 2026-08-06 | re-checked after GA launch; not disclosed on Alibaba's Aug 3 announcement, Alibaba Cloud Model Studio's model-info page, or Artificial Analysis's model page |
| muse-spark-1-1 | mmluPro | 2026-07-27 | Meta's Muse Spark 1.1 Evaluation Report is a safety/preparedness document with no MMLU/GPQA/AIME/ARC table; not on MMLU-Pro leaderboards |
| muse-spark-1-1 | sweBench | 2026-07-27 | Meta reports SWE-Bench Pro 61.5% and "24 of 42 SWE-Bench Verified Hard tasks resolved at least once" — neither is a SWE-bench Verified score |
| muse-spark-1-1 | aime | 2026-07-27 | not in Meta's evaluation report or on trackers |
| muse-spark-1-1 | arcAgi2 | 2026-07-27 | only the original Muse Spark (42.5%) is on the ARC-AGI-2 leaderboards; 1.1 has not been tested |
| muse-spark-1-1 | knowledgeCutoff | 2026-07-27 | not stated in Meta's evaluation report or Meta Model API docs |
| grok-4-5 | mmluPro | 2026-07-27 | xAI published no classic academic benchmarks at launch; not on MMLU-Pro leaderboards |
| grok-4-5 | sweBench | 2026-07-27 | xAI leads with SWE-Bench Pro 64.7% / SWE Marathon 29.0%; no SWE-bench Verified figure |
| grok-4-5 | aime | 2026-07-27 | not published by xAI; no third-party figure |
| grok-4-5 | maxOutput | 2026-07-27 | xAI's docs (docs.x.ai/developers/models/grok-4.5) document the 500K context and tiered pricing but state no output cap; a "30K" figure appears only on secondary blogs |
| gemma-4 | sweBench | 2026-07-27 | Google published no coding table; only SWE-Rebench 41.6% (a different split) is available via BenchLM |
| gemma-4 | arcAgi2 | 2026-07-27 | not on ARC Prize, BenchLM or llm-stats ARC-AGI-2 leaderboards |
| gemma-4 | maxOutput | 2026-07-27 | not specified on OpenRouter, Artificial Analysis or BenchLM for the 31B variant; a "262,144" figure seen in one search snippet just echoes the context window |
| gpt-5-6-terra | mmluPro | 2026-07-29 | OpenAI published only agentic suites per tier; no per-tier academic table |
| gpt-5-6-terra | gpqaDiamond | 2026-07-29 | not on Artificial Analysis' Terra model page (Intelligence Index only); a 92.5% figure appears on routing catalogues but is untraceable to a primary source |
| gpt-5-6-terra | sweBench | 2026-07-29 | not published for any GPT-5.6 tier |
| gpt-5-6-terra | aime | 2026-07-29 | not published for any GPT-5.6 tier |
| gpt-5-6-terra | hle | 2026-07-29 | component of AA's Intelligence Index but not broken out per tier |
| gpt-5-6-terra | lmarenaElo | 2026-07-29 | no gpt-5.6-terra listing on arena.ai (only the Sol variants) |
| gpt-5-6-terra | arcAgi2 | 2026-07-29 | ARC Prize published Sol only; Terra untested — **superseded 2026-09-22: ARC Prize has since published a Terra results page — 83.9% at max effort — filled** |
| gpt-5-6-terra | knowledgeCutoff | 2026-07-29 | not disclosed per tier; Sol's 2026-02 not confirmed to apply to Terra |
| nemotron-3-ultra | mmluPro | 2026-07-29 | NVIDIA's technical report has ablation/quantisation tables rather than one headline model table; could not attribute a final-model figure |
| nemotron-3-ultra | gpqaDiamond | 2026-07-29 | same — report shows both 'GPQA Diamond' and 'GPQA no tools' rows across many configs; no unambiguous final figure |
| nemotron-3-ultra | sweBench | 2026-07-29 | not reported for Ultra — **superseded 2026-09-22: NVIDIA's BF16 model card on Hugging Face has a single evaluation table with SWE-Bench Verified 70.7 — filled (Terminal Bench 2.1 56.4 and HLE no-tools 26.7 filled from the same table)** |
| nemotron-3-ultra | aime | 2026-07-29 | not reported; report cites IMO AnswerBench instead |
| nemotron-3-ultra | hle | 2026-07-29 | multiple HLE rows across ablations (no-tools and with-tools); no unambiguous final figure — **superseded 2026-09-22: model card table gives "HLE (no tools)" 26.7 / "HLE (with tools)" 37.4 — filled with the no-tools figure** |
| nemotron-3-ultra | lmarenaElo | 2026-07-29 | no Nemotron 3 Ultra listing on arena.ai |
| nemotron-3-ultra | arcAgi2 | 2026-07-29 | not tested by ARC Prize |
| nemotron-3-super | gpqaDiamond | 2026-07-29 | reported 79.23 is labelled 'GPQA no tools', which NVIDIA's report treats as distinct from GPQA Diamond |
| nemotron-3-super | lmarenaElo | 2026-07-29 | no Nemotron 3 Super listing on arena.ai |
| nemotron-3-super | arcAgi2 | 2026-07-29 | not tested by ARC Prize |

Weekly release-scan sweep on 2026-08-02 (new model: DeepSeek-V4-Flash-0731, released 2026-07-31). Sources checked: DeepSeek API changelog coverage, Artificial Analysis model/comparison pages, Hugging Face model card, TechTimes, MarkTechPost, OfficeChai, XenoSpectrum. WebFetch was unavailable for primary-source pages this run (proxy returned 403 on all fetches, including non-target control URLs); findings rest on WebSearch-synthesized excerpts from the sources above, cross-checked across at least two independent outlets each.

| model-id | field | checked | reason |
|---|---|---|---|
| deepseek-v4-flash-0731 | mmluPro | 2026-08-02 | not broken out for this build in any source found; only a vague "close to V4-Pro-Max" claim, no number |
| deepseek-v4-flash-0731 | sweBench | 2026-08-02 | DeepSeek reports DeepSWE and DSBench-FullStack instead of SWE-bench Verified; no comparable figure |
| deepseek-v4-flash-0731 | aime | 2026-08-02 | not reported by DeepSeek or Artificial Analysis for this build |
| deepseek-v4-flash-0731 | lmarenaElo | 2026-08-02 | not listed on arena.ai as of 2026-08-02 |
| deepseek-v4-flash-0731 | knowledgeCutoff | 2026-08-02 | not disclosed for the 0731 build specifically; only an unverifiable inference that it matches the April preview's cutoff |
| deepseek-v4-flash-0731 | costPerTask.usd | 2026-08-02 | Artificial Analysis states only an approximate "~$0.03 at max effort"; the precise `intelligenceIndexCostPerTask.cost.total` figure this field requires could not be retrieved (AA's model page returned 403 on direct fetch) |

Stats-filler sweep on 2026-08-03, scoped to `laguna-s-2-1`. Sources checked: poolside.ai/blog/introducing-laguna-s-2-1, Hugging Face model cards (poolside/Laguna-S-2.1 and Laguna-S-2.1-FP8), OpenRouter, Artificial Analysis (model slug 404, open-source model list, creator filter), arena.ai text leaderboard, BenchLM model page, ARC Prize leaderboard, llm-stats/pricepertoken HLE + MMLU-Pro leaderboards, The Decoder, VentureBeat, MarkTechPost.

| model-id | field | checked | reason |
|---|---|---|---|
| laguna-s-2-1 | mmluPro | 2026-08-03 | never evaluated — poolside published agentic coding evals only; BenchLM shows "not listed" and the model is absent from MMLU-Pro leaderboards |
| laguna-s-2-1 | gpqaDiamond | 2026-08-03 | never evaluated — no knowledge/science benchmark in poolside's blog or model card, and no third-party run found |
| laguna-s-2-1 | sweBench | 2026-08-03 | poolside reports SWE-bench Multilingual (78.5) and SWE-Bench Pro public (59.4), not SWE-bench Verified; neither is a Verified score and no Verified figure exists for this model (its sibling XS 2.1 does have one — do not carry it across) |
| laguna-s-2-1 | aime | 2026-08-03 | never evaluated — coding specialist, no maths benchmark published or run by any tracker |
| laguna-s-2-1 | hle | 2026-08-03 | never evaluated — not on Artificial Analysis, llm-stats or pricepertoken HLE leaderboards |
| laguna-s-2-1 | lmarenaElo | 2026-08-03 | no poolside/Laguna entry on arena.ai's text leaderboard (385 models) as of 2026-08-03 |
| laguna-s-2-1 | arcAgi2 | 2026-08-03 | not on ARC Prize or BenchLM ARC-AGI-2 leaderboards; never tested |
| laguna-s-2-1 | costPerTask.usd | 2026-08-03 | Artificial Analysis does not cover poolside at all — no model page (404), and poolside is absent from AA's open-source model list and creator filter, so there is no Intelligence Index cost-per-task figure at any effort level |
| laguna-s-2-1 | costPerTask.effort | 2026-08-03 | same — no AA coverage, so no effort level to record |

New-model-release research on 2026-08-05, scoped to `claude-sonnet-4-6`. Sources checked: anthropic.com/news/claude-sonnet-4-6, Claude Sonnet 4.6 system card (www-cdn.anthropic.com/78073f739564e986ff3e28522761a7a0b4484f84.pdf), platform.claude.com/docs/en/about-claude/models/overview, platform.claude.com/docs/en/about-claude/model-deprecations, docs.aws.amazon.com Bedrock model card, arena.ai text leaderboard, artificialanalysis.ai model pages (claude-sonnet-4-6 and claude-sonnet-4-6-adaptive).

| model-id | field | checked | reason |
|---|---|---|---|
| claude-sonnet-4-6 | mmluPro | 2026-08-05 | not reported — the system card's capability table reports MMMLU (89.3%) and MMMU-Pro (multimodal), neither of which is MMLU-Pro; not found on any MMLU-Pro leaderboard |
| claude-sonnet-4-6 | terminalBench | 2026-08-05 | system card reports Terminal-Bench **2.0** only (59.1%, default thinking); per house style 2.0 scores aren't comparable to the tracked 2.1 metric, so left null and the 2.0 figure recorded in notes instead |

New-model-release research on 2026-08-06, scoped to `mach-1-additive-35b`. Sources checked: withsyzygy.com/mach-1, withsyzygy.com/about, X/@syzygyeng announcement post, Hugging Face org and model page (SyzygyResearch/Mach-1-Additive-35B, incl. raw README/config.json/LICENSE), Hugging Face API metadata, GitHub org SyzygyResearch, search for Artificial Analysis/OpenRouter/LMArena coverage.

| model-id | field | checked | reason |
|---|---|---|---|
| mach-1-additive-35b | mmluPro | 2026-08-06 | Syzygy publishes only retention % vs its teacher (Qwen3.6-35B-A3B) across 12 evals (MMLU-Redux, not MMLU-Pro, among them); no absolute score on any tracked benchmark |
| mach-1-additive-35b | gpqaDiamond | 2026-08-06 | not evaluated/published anywhere found |
| mach-1-additive-35b | sweBench | 2026-08-06 | not evaluated/published; closest reported evals are BFCL-v3 and τ²-bench, both as retention % |
| mach-1-additive-35b | terminalBench | 2026-08-06 | not evaluated/published |
| mach-1-additive-35b | aime | 2026-08-06 | only AIME25/AIME26 *retention* percentages (99.1%/99.5%) vs teacher published, not an absolute score |
| mach-1-additive-35b | hle | 2026-08-06 | not evaluated/published |
| mach-1-additive-35b | lmarenaElo | 2026-08-06 | no LMArena listing found; too new (released 2026-08-03) |
| mach-1-additive-35b | arcAgi2 | 2026-08-06 | not evaluated/published |
| mach-1-additive-35b | maxOutput | 2026-08-06 | not disclosed in model card, config.json, or landing page |
| mach-1-additive-35b | knowledgeCutoff | 2026-08-06 | not disclosed by Syzygy; teacher model's cutoff not confirmed either |
| mach-1-additive-35b | speed | 2026-08-06 | not covered by Artificial Analysis; Syzygy's own claim ("up to 120 tokens/sec" on consumer hardware) is vendor-reported, not an AA measurement, so left null per the required AA sourcing and quoted in notes instead |
| mach-1-additive-35b | costPerTask | 2026-08-06 | no public API and no Artificial Analysis coverage |
| mach-1-additive-35b | pricing | 2026-08-06 | no public API — weights-only / local inference, no per-token price exists |

New-model-release research on 2026-08-07, scoped to `seed-2-0-pro` and `seed-2-1-pro` (new company ByteDance). Sources checked: Seed2.0 Model Card PDF (lf3-static.bytednsdoc.com, official ByteDance Seed technical report, full text/tables extracted directly), seed.bytedance.com blog posts for Seed2.0 and Seed2.1, research.doubao.com/en/seed2, docs.volcengine.com model docs, artificialanalysis.ai (searched, no Doubao Seed 2.x Pro coverage found), llm-stats.com, CloudPrice, datanorth.ai, aibase.com, llmreference.com, benchquill.com, ofox.ai.

| model-id | field | checked | reason |
|---|---|---|---|
| seed-2-0-pro | terminalBench | 2026-08-07 | official model card Table 11 reports Terminal-Bench **2.0** (55.8), not the tracked 2.1 metric; recorded in notes instead |
| seed-2-0-pro | lmarenaElo | 2026-08-07 | model card cites only a leaderboard rank ("ranks 6th... as of Feb 16, 2026"), not an Elo score; no exact figure found on arena.ai |
| seed-2-0-pro | costPerTask.usd/.effort | 2026-08-07 | Artificial Analysis has no model page for Doubao Seed 2.0 Pro found |
| seed-2-0-pro | speed | 2026-08-07 | same — no Artificial Analysis coverage found |
| seed-2-0-pro | knowledgeCutoff | 2026-08-07 | not stated in the official model card; a third-party "January 2024" claim (llm-stats.com) is implausibly stale for a Feb 2026 SOTA-claiming release and was rejected as unreliable |
| seed-2-0-pro | contextWindow/maxOutput | 2026-08-07 | not found on an official ByteDance spec page; used third-party API-tracker consensus (256K/128K) instead, flagged as secondary-sourced in notes |
| seed-2-1-pro | mmluPro/gpqaDiamond/sweBench/terminalBench/aime/hle/lmarenaElo/arcAgi2 | 2026-08-07 | ByteDance published no model card or benchmark table for Seed 2.1 at launch (confirmed via research.doubao.com/en/seed2, which lists only the Seed2.0 model card); official blog makes qualitative claims only ("leading scores on Terminal Bench 2.1, SWE-Pro and SciCode") with no numbers |
| seed-2-1-pro | costPerTask/speed | 2026-08-07 | no Artificial Analysis coverage found |
| seed-2-1-pro | knowledgeCutoff | 2026-08-07 | not published by ByteDance for Seed 2.1 (explicitly noted as unpublished by multiple secondary sources) |
| seed-2-1-pro | maxOutput | 2026-08-07 | conflicting/confused third-party figures (some list max output equal to the 256K context window, which reads like a table-parsing error); left null rather than guess |

New-model-release research on 2026-08-07, scoped to `minimax-m2`, `minimax-m2-5` and `minimax-m3` (new company MiniMax). Sources checked: minimax.io/news (m2, m25) and minimax.io/blog/minimax-m3, huggingface.co/MiniMaxAI model cards (M2, M2.5, M3) and their README/LICENSE files, github.com/MiniMax-AI license files, platform.minimax.io/docs (release-notes/models, guides/text-generation), artificialanalysis.ai model pages, openrouter.ai listings, aiknowledgecutoff.com.

| model-id | field | checked | reason |
|---|---|---|---|
| minimax-m2 | terminalBench | 2026-08-07 | HF README reports "Terminal-Bench: 46.3" with no version label (2.0 vs 2.1); not the confirmed 2.1 metric this field tracks |
| minimax-m2 | lmarenaElo | 2026-08-07 | no MiniMax-M2 text-arena Elo found on arena.ai |
| minimax-m2 | arcAgi2 | 2026-08-07 | not on ARC Prize's official leaderboard or any tracker checked |
| minimax-m2 | maxOutput | 2026-08-07 | MiniMax's own API docs state no max-output figure; a third-party 131,072 (OpenRouter) figure was not corroborated by an official source |
| minimax-m2 | knowledgeCutoff | 2026-08-07 | not stated by MiniMax; third-party trackers (aiknowledgecutoff.com) don't list a cutoff for M2 specifically |
| minimax-m2 | costPerTask.usd/.effort | 2026-08-07 | Artificial Analysis renders the per-task figure as a JS/SVG chart not extractable via static fetch |
| minimax-m2-5 | mmluPro | 2026-08-07 | absent from MiniMax's own Hugging Face benchmark table; a third-party 74% figure is uncorroborated and inconsistent with M2's official 82 given M2.5's gains elsewhere |
| minimax-m2-5 | terminalBench | 2026-08-07 | no Terminal-Bench 2.1 figure found for M2.5 specifically |
| minimax-m2-5 | lmarenaElo | 2026-08-07 | no MiniMax-M2.5 text-arena Elo found on arena.ai |
| minimax-m2-5 | arcAgi2 | 2026-08-07 | not on ARC Prize's official leaderboard or any tracker checked |
| minimax-m2-5 | maxOutput | 2026-08-07 | not stated in MiniMax's official docs; conflicting uncorroborated third-party figures (8K vs 196,608) found |
| minimax-m2-5 | knowledgeCutoff | 2026-08-07 | not stated by MiniMax |
| minimax-m2-5 | costPerTask.usd/.effort | 2026-08-07 | same JS/SVG rendering issue on Artificial Analysis |
| minimax-m3 | mmluPro | 2026-08-07 | MiniMax's launch benchmark table is an embedded image, not machine-readable; no independent source reproduced this score |
| minimax-m3 | gpqaDiamond | 2026-08-07 | same — image-only benchmark table, not reproduced elsewhere |
| minimax-m3 | aime | 2026-08-07 | same — image-only benchmark table, not reproduced elsewhere |
| minimax-m3 | hle | 2026-08-07 | same — image-only benchmark table, not reproduced elsewhere |
| minimax-m3 | lmarenaElo | 2026-08-07 | no MiniMax-M3 text-arena Elo found on arena.ai — **superseded 2026-09-22: arena.ai now lists minimax-m3 at 1441 — filled** |
| minimax-m3 | arcAgi2 | 2026-08-07 | not on ARC Prize's official leaderboard or any tracker checked |
| minimax-m3 | maxOutput | 2026-08-07 | MiniMax's own docs describe only "up to 1M tokens context window with a guaranteed minimum of 512K," no separate max-output figure stated |
| minimax-m3 | knowledgeCutoff | 2026-08-07 | not stated by MiniMax; a third-party "January 2026" claim found in search snippets was not traced to a primary source |
| minimax-m3 | costPerTask.usd/.effort | 2026-08-07 | same JS/SVG rendering issue on Artificial Analysis |

New-model-release research on 2026-08-07, scoped to `gpt-oss-120b` and `gpt-oss-20b`. Sources checked: openai.com/index/introducing-gpt-oss/ (403 on direct fetch, used via search cache), huggingface.co/openai/gpt-oss-120b and /gpt-oss-20b model cards, arxiv.org/html/2508.10925v1 (official model card, Table 3), developers.openai.com/api/docs/models/gpt-oss-120b and /gpt-oss-20b, docs.aws.amazon.com Bedrock model cards, artificialanalysis.ai model pages for both, openrouter.ai listings, vals.ai Terminal-Bench 2.1 leaderboard, Hacker News threads on real-world use.

| model-id | field | checked | reason |
|---|---|---|---|
| gpt-oss-120b | terminalBench | 2026-08-07 | only a Terminal-Bench **2.0** figure (18.7±2.7%) found, not the tracked 2.1 metric; recorded in notes instead |
| gpt-oss-120b | lmarenaElo | 2026-08-07 | not found on arena.ai's current leaderboard or in any tracker with an exact Elo number |
| gpt-oss-120b | arcAgi2 | 2026-08-07 | not on ARC Prize's official leaderboard or any tracker checked |
| gpt-oss-120b | costPerTask.usd | 2026-08-07 | Artificial Analysis' model page renders the per-task figure as a JS/SVG chart not extractable via static fetch; only the total cost to run the full Intelligence Index suite ($94.61–$96.28, not a per-task figure) was textually retrievable |
| gpt-oss-120b | costPerTask.effort | 2026-08-07 | same — no per-task figure to attach an effort label to |
| gpt-oss-20b | terminalBench | 2026-08-07 | only Terminal-Bench **2.0** figures found (conflicting: 3.1% vs 3.4%), not the tracked 2.1 metric; recorded in notes instead |
| gpt-oss-20b | lmarenaElo | 2026-08-07 | not found on arena.ai's current leaderboard with an exact Elo number |
| gpt-oss-20b | arcAgi2 | 2026-08-07 | not on ARC Prize's official leaderboard or any tracker checked |
| gpt-oss-20b | costPerTask.usd | 2026-08-07 | same JS/SVG rendering issue as gpt-oss-120b; only total suite cost ($32.69) was textually retrievable |
| gpt-oss-20b | costPerTask.effort | 2026-08-07 | same — no per-task figure to attach an effort label to |

New-model-release research on 2026-08-06, scoped to `ling-2-6-1t`. Sources checked: huggingface.co/inclusionAI/Ling-2.6-1T (model page, raw README, raw config.json — no raw config found, benchmark table appears to be an embedded image not extractable via text fetch), github.com/inclusionAI/Ling-V2 (does not cover the 1T-scale checkpoints), arxiv.org/abs/2606.15079 (Ling and Ring 2.6 Technical Report — PDF not machine-readable via fetch tool), artificialanalysis.ai/models/ling-2-6-1t, openrouter.ai/inclusionai/ling-2.6-1t, ant-ling.com and developer.ant-ling.com/en/blogs, plus aggregator cross-checks (aiflashreport.com, howaiworks.ai, i-scoop.eu, phemex.com, ufukozen.com) and Chinese coverage (yicai.com, ithome.com, chinaz.com, sohu.com) for the announcement date.

| model-id | field | checked | reason |
|---|---|---|---|
| ling-2-6-1t | mmluPro | 2026-08-06 | not reported in any source found (official or third-party) |
| ling-2-6-1t | terminalBench | 2026-08-06 | aiflashreport.com reports "TerminalBench-Hard: 31.1%", a different variant from the tracked Terminal-Bench 2.1; not recorded per house style |
| ling-2-6-1t | lmarenaElo | 2026-08-06 | no arena.ai listing found as of 2026-08-06 |
| ling-2-6-1t | arcAgi2 | 2026-08-06 | not reported by Ant Group or on ARC Prize/tracker leaderboards |
| ling-2-6-1t | knowledgeCutoff | 2026-08-06 | not disclosed in the HF model card, technical report abstract, or any secondary source found |
| ling-2-6-1t | costPerTask | 2026-08-06 | Artificial Analysis' model page did not surface an Intelligence Index cost-per-task figure via available fetch; only a composite Intelligence Index score (~26, "estimated") was retrievable |
| ling-2-6-1t | speed | 2026-08-06 | Artificial Analysis' page reported output speed as "N/A"/unmeasured at time of check |
| ling-2-6-1t | releaseDate | 2026-08-06 | sources conflict: Chinese press (yicai.com, ithome.com, chinaz.com, sohu.com) converge on an April 24 announcement with April 30 open-source date; Artificial Analysis and aiflashreport.com both state April 23; phemex.com states April 27. Used the April 24 date (best-corroborated across independent outlets); April 30 open-source date noted separately in the model's `notes` |
| ling-2-6-1t | predecessorId | 2026-08-06 | secondary sources name different predecessors inconsistently (phemex.com says Ling-1T; howaiworks.ai says Ling-2.5-1T/Ring-2.5-1T from 2026-02-15); no explicit primary-source replacement statement found, and neither candidate is tracked in this dataset regardless — left null |

New-model-release research on 2026-08-07, scoped to `ernie-5-0` and `ernie-5-1` (Baidu, new company). Sources checked: ernie.baidu.com/blog (5.0 launch post, 5.1 release post, LMArena-update posts for both preview builds), arxiv.org/abs/2602.04705 (ERNIE 5.0 Technical Report), arena.ai/leaderboard/text (official LMArena leaderboard), artificialanalysis.ai (searched, no ERNIE 5.0/5.1 model page found — only "ERNIE 5.0 Thinking Preview", a different variant), llmreference.com, apidog.com API guides, aigazine.com and felloai.com hands-on coverage, VentureBeat, the-decoder.com.

| model-id | field | checked | reason |
|---|---|---|---|
| ernie-5-0 | sweBench | 2026-08-07 | not reported in the Technical Report (which covers LiveCodeBench/HumanEval+ instead) or any independent leaderboard found |
| ernie-5-0 | terminalBench | 2026-08-07 | not reported anywhere found |
| ernie-5-0 | arcAgi2 | 2026-08-07 | not on ARC Prize's official leaderboard or any tracker checked |
| ernie-5-0 | knowledgeCutoff | 2026-08-07 | not disclosed by Baidu in the model card, technical report, or any secondary source |
| ernie-5-0 | costPerTask | 2026-08-07 | Artificial Analysis has not indexed ERNIE 5.0 (only a separate "ERNIE 5.0 Thinking Preview" variant with $0 pricing shown, evidently a free-preview listing, not usable as this model's cost) |
| ernie-5-0 | speed | 2026-08-07 | same — no AA measurement for this specific checkpoint |
| ernie-5-1 | mmluPro | 2026-08-07 | Baidu's own release post says only "approaches leading closed-source models," no exact figure given; a third-party aggregator figure (85.6) could not be corroborated against a primary source, so left null rather than used |
| ernie-5-1 | gpqaDiamond | 2026-08-07 | same as mmluPro — no exact official figure; an uncorroborated third-party figure (82.1) not used |
| ernie-5-1 | sweBench | 2026-08-07 | not reported by Baidu or found on any independent leaderboard |
| ernie-5-1 | terminalBench | 2026-08-07 | not reported anywhere found |
| ernie-5-1 | hle | 2026-08-07 | not reported anywhere found |
| ernie-5-1 | arcAgi2 | 2026-08-07 | not on ARC Prize's official leaderboard or any tracker checked |
| ernie-5-1 | knowledgeCutoff | 2026-08-07 | not disclosed by Baidu anywhere found |
| ernie-5-1 | costPerTask | 2026-08-07 | Artificial Analysis has not indexed ERNIE 5.1 as of this check |
| ernie-5-1 | speed | 2026-08-07 | same — no AA measurement found |

New-model-release research on 2026-08-07, scoped to `nova-premier` and `nova-2-pro` (Amazon, new company). Sources checked: aws.amazon.com/blogs/aws (Nova Premier launch post), docs.aws.amazon.com/bedrock/latest/userguide (Nova Premier and Nova 2 Lite model-card pages — Nova 2 Pro's returns 404), docs.aws.amazon.com/nova/latest/nova2-userguide (What is Nova 2 / What's new in Nova 2), assets.amazon.science/.../nova-2-0-technical-report2.pdf (official Nova 2 Family Technical Report, PDF, rendered via pdftotext), artificialanalysis.ai/models/nova-premier and /nova-2-0-pro and /nova-2-0-pro-reasoning-medium, TechCrunch, aboutamazon.com re:Invent announcement.

| model-id | field | checked | reason |
|---|---|---|---|
| nova-premier | terminalBench | 2026-08-07 | only a Terminal-Bench **1.0** figure (11.3%) found in the official technical report, not the tracked 2.1 metric; recorded in notes instead |
| nova-premier | hle | 2026-08-07 | not reported by Amazon or found on any independent leaderboard |
| nova-premier | arcAgi2 | 2026-08-07 | not reported by Amazon or found on any independent leaderboard |
| nova-premier | lmarenaElo | 2026-08-07 | Nova Premier is not listed on arena.ai's Text leaderboard |
| nova-premier | costPerTask | 2026-08-07 | Artificial Analysis' Nova Premier page shows only a composite Intelligence Index score (13), not a per-task USD figure |
| nova-2-pro | terminalBench | 2026-08-07 | only a Terminal-Bench **1.0** figure (41.3%) found in the official technical report, not the tracked 2.1 metric; recorded in notes instead |
| nova-2-pro | hle | 2026-08-07 | not reported by Amazon or found on any independent leaderboard |
| nova-2-pro | arcAgi2 | 2026-08-07 | not reported by Amazon or found on any independent leaderboard |
| nova-2-pro | lmarenaElo | 2026-08-07 | not listed on arena.ai's Text leaderboard as of this check |
| nova-2-pro | costPerTask | 2026-08-07 | neither the non-reasoning nor medium-reasoning Artificial Analysis pages for Nova 2.0 Pro Preview publish a per-task USD figure |
| nova-2-pro | knowledgeCutoff | 2026-08-07 | not disclosed by Amazon anywhere found (Nova 2 Lite's cutoff, Oct 2025, is published, but Pro's specifically is not) |

New-model-release research on 2026-08-07, scoped to `command-a` and `command-a-plus` (Cohere, new company). Sources checked: cohere.com/blog (Command A and Command A+ announcement posts), docs.cohere.com (command-a, command-a-plus, models list, pricing/rate-limits pages), huggingface.co/CohereLabs (c4ai-command-a-03-2025 and command-a-plus-05-2026 model cards), artificialanalysis.ai/models/command-a and /command-a-plus, openrouter.ai/cohere/command-a, arena.ai/leaderboard/text (no Cohere models present).

| model-id | field | checked | reason |
|---|---|---|---|
| command-a | mmluPro / gpqaDiamond / sweBench / terminalBench / aime / hle / lmarenaElo / arcAgi2 | 2026-08-07 | Cohere's launch blog renders its comparison charts as images, not extractable text; not on arena.ai; Artificial Analysis' page gives only a composite Intelligence Index score (7), not isolable per-benchmark figures |
| command-a | costPerTask | 2026-08-07 | Artificial Analysis' Command A page doesn't surface a per-task USD figure, only pricing and the composite index |
| command-a-plus | mmluPro / gpqaDiamond / sweBench / terminalBench / aime / hle / lmarenaElo / arcAgi2 | 2026-08-07 | Cohere's own announcement reports only Cohere-specific/multimodal suites (MMMU, MathVista, CharXiv, τ²-Bench, Terminal-Bench Hard) and a composite AA Intelligence Index (37), none of which map onto the tracked eight keys; not on arena.ai |
| command-a-plus | pricing (input/output) | 2026-08-07 | neither Cohere's pricing page nor docs list a rate for command-a-plus-05-2026 (both defer to a sales-contact flow); Artificial Analysis shows $0.00/$0.00, read as an unpopulated placeholder rather than a real price and not used |
| command-a-plus | costPerTask | 2026-08-07 | same placeholder issue — AA shows $0.00 cost per task for this model, not used |
| command-a-plus | knowledgeCutoff | 2026-08-07 | not disclosed by Cohere anywhere found |
| gpt-5-6-cyber | mmluPro / gpqaDiamond / sweBench / terminalBench / aime / hle / lmarenaElo / arcAgi2 | 2026-08-12 | OpenAI published only cyber-specific evals for this model (Advanced Cybersecurity Completion Rate 95.0%, ExploitGym, Preparedness cyber rating High) — none map onto the tracked eight keys; no third-party general-capability scores exist because access is gated behind Daybreak Red, and it is absent from arena.ai and Artificial Analysis |
| grok-4-6 | mmluPro / gpqaDiamond / sweBench / aime / hle / lmarenaElo | 2026-08-14 | xAI's own card reports only deepSwe, CursorBench, FrontierCode, SWE-Marathon, Terminal-Bench 3.0, APEX-Agents, DeepSearchQA and CyberGym — none map to these keys; AA publishes the composite index plus Terminal-Bench 2.1 (recorded) but no per-benchmark breakdown for the rest; no arena.ai listing exists, and the widely-quoted "1753 Elo" is GDPval-AA v2, not LMArena. (arcAgi2 was originally in this row; superseded 2026-08-18 when ARC Prize published a verified 67.1% ($0.76/task) — filled) |
| qwen3-8-2-4t-a95b | mmluPro / sweBench / aime / lmarenaElo / arcAgi2 | 2026-08-14 | absent from Alibaba's own model-card benchmark table (which reports GPQA Diamond, Terminal-Bench 2.1, HLE, SWE-bench Pro, Deep SWE, PaperBench and IFBench); SWE-bench Pro 67.7 is not the Verified variant tracked here; no arena.ai listing for the open-weight variant |
| nemotron-3-5-lightning | aime / lmarenaElo / arcAgi2 | 2026-08-14 | not in NVIDIA's model-card benchmark table (which covers MMLU-Pro, GPQA Diamond, SWE-bench Verified, Terminal-Bench 2.1, HLE, SciCode, IFBench and AA-LCR); no arena.ai listing |

New-model-release research on 2026-08-16, scoped to `gemini-3-7-flash`, `qwen3-8-27b` and `glm-5-3`. WebFetch returned `EGRESS_BLOCKED` for nearly every target domain this session (blog.google, deepmind.google, ai.google.dev, artificialanalysis.ai, huggingface.co, docs.z.ai, marktechpost.com, venturebeat.com, openrouter.ai, and most secondary trackers; storage.googleapis.com PDFs were reachable but image-based/not machine-readable) — findings rest on WebSearch-synthesized excerpts, cross-checked across multiple independent outlets each where possible.

| model-id | field | checked | reason |
|---|---|---|---|
| gemini-3-7-flash | mmluPro | 2026-08-16 | not reported by Google at launch (headline table is DeepSWE v1.1/FrontierCode 1.1/AutomationBench/WebDev Arena instead); not found on any MMLU-Pro tracker |
| gemini-3-7-flash | sweBench | 2026-08-16 | Google published no SWE-bench Verified figure for 3.7 Flash (DeepSWE v1.1 65.3% and FrontierCode 1.1 Main 43.6% reported instead, neither of which is SWE-bench) |
| gemini-3-7-flash | aime | 2026-08-16 | not reported by Google; not found on any AIME tracker |
| gemini-3-7-flash | lmarenaElo | 2026-08-16 | ~~not found on arena.ai's text leaderboard; only the separate WebDev Arena Elo (1588, a different arena) was published~~ **superseded 2026-09-03: arena.ai now lists 'gemini-3.7-flash-high' at 1491 (rank 11, preliminary) — filled** |
| gemini-3-7-flash | arcAgi2 | 2026-08-16 | ~~not reported by Google; not found on ARC Prize or tracker leaderboards~~ **superseded 2026-09-03: ARC Prize has since published a verified 84.6% at high effort ($0.25/task; arcprize.org/results/google-gemini-3-7-flash) — filled** |
| qwen3-8-27b | mmluPro | 2026-08-16 | not in Alibaba's own release material or on any MMLU-Pro tracker found |
| qwen3-8-27b | sweBench | 2026-08-16 | Alibaba reports SWE-bench Pro (61.7%), not the Verified variant this field tracks |
| qwen3-8-27b | aime | 2026-08-16 | no AIME figure published or found on any tracker |
| qwen3-8-27b | hle | 2026-08-16 | secondary coverage references the model's HLE standing relative to Qwen3.7-Plus and Opus 4.6 Max without giving an absolute score; no exact figure traceable to a primary source |
| qwen3-8-27b | lmarenaElo | 2026-08-16 | no arena.ai text-leaderboard listing found |
| qwen3-8-27b | arcAgi2 | 2026-08-16 | not reported by Alibaba; not on ARC Prize or tracker leaderboards |
| qwen3-8-27b | knowledgeCutoff | 2026-08-16 | not disclosed by Alibaba in the GitHub repo, HF listing (blocked from direct fetch) or any secondary source found; explicitly called out as undisclosed by one source |
| glm-5-3 | mmluPro / gpqaDiamond / sweBench / aime / hle / lmarenaElo / arcAgi2 | 2026-08-16 | Z.ai's launch benchmark table is entirely agentic/coding/cyber (Terminal-Bench 2.1/3.0, DeepSWE v1.1, SWE-Marathon v1.1, AutomationBench, Agents' Last Exam, CyberGym) — none of the tracked knowledge/reasoning keys were re-reported, consistent with Z.ai's stated "same base model, post-training only" framing; not on arena.ai or Artificial Analysis (too new, no public API pricing or weights yet) — **lmarenaElo superseded 2026-09-22: arena.ai now lists glm-5.3-max at 1483 — filled; the other cells stand** |
| glm-5-3 | knowledgeCutoff | 2026-08-16 | not disclosed for the 5.3 post-training run specifically; GLM-5.2's cutoff (2026-03) is not confirmed to carry over |
| glm-5-3 | pricing (input/output) | 2026-08-16 | Z.ai's official pricing table still ends at GLM-5.2 with no GLM-5.3 row; only the GLM Coding Plan's flat monthly subscription tiers ($18/$80/$168) are public, not a per-token rate |

New-model-release research on 2026-08-18 (daily sweep), scoped to `deepseek-v4-pro-0813` (released 2026-08-13; missed by the 08-14 and 08-17 scans). WebFetch was not permitted at all this session — findings rest on WebSearch-synthesized excerpts, cross-checked across at least two independent outlets each. Sources checked: DeepSeek's Hugging Face model card (huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813, via mirrored README text on Fireworks/DeepInfra), DeepSeek's API-pricing post on X (x.com/deepseek_ai/status/2087864589895798968), Artificial Analysis model/providers pages and X post, Vals AI model page, arena.ai, ARC Prize, SCMP, TechTimes, Yahoo/Quartz, Engadget, InfoWorld, Fortune, MindStudio, codersera, dsv4pro.novcog.us.com, gHacks, OfficeChai, aihubmix.

| model-id | field | checked | reason |
|---|---|---|---|
| deepseek-v4-pro-0813 | mmluPro | 2026-08-18 | not in DeepSeek's 0813 card table as reported by any outlet; the 87.5 aggregators carry is April's preview (V4-Pro-Max) figure, not re-run for 0813 |
| deepseek-v4-pro-0813 | aime | 2026-08-18 | not reported by DeepSeek, Artificial Analysis or Vals AI for this build |
| deepseek-v4-pro-0813 | lmarenaElo | 2026-08-18 | no 0813-specific text-arena listing found; only an approximate "~1450" for the un-dated "DeepSeek V4 Pro" and a Code Arena WebDev score (1607, a different arena) — **superseded 2026-09-22: arena.ai now lists deepseek-v4-pro-high-20260813 at 1463 — filled** |
| deepseek-v4-pro-0813 | arcAgi2 | 2026-08-18 | ARC Prize has verified V4-Flash-0731 (61.4%) but published no V4-Pro-0813 result as of this check — **superseded 2026-09-22: ARC Prize results page (deepseek-v4-pro-0813) gives 61.3% at max effort ($0.60/task) — filled** |
| deepseek-v4-pro-0813 | knowledgeCutoff | 2026-08-18 | not disclosed anywhere in DeepSeek's documentation for V4 or the 0813 build; explicitly called out as unpublished by secondary coverage |
| deepseek-v4-pro-0813 | costPerTask.usd | 2026-08-18 | Artificial Analysis publishes only the total Intelligence Index evaluation cost ($604.51 at max effort) in reachable excerpts; the per-task `intelligenceIndexCostPerTask.cost.total` figure could not be retrieved (AA page not fetchable this session) — never derive it |

Stats-filler sweep on 2026-08-18 (daily sweep, unattended). WebFetch was not permitted at all this session — every finding rests on WebSearch-synthesised excerpts, cross-checked across at least two independent outlets or an official/leaderboard excerpt. Sources checked: arena.ai (via its X announcements and llm-stats/swfte/metatext relays), ARC Prize verified leaderboard and x.com/arcprize posts, Artificial Analysis (Terminal-Bench v2.1 evaluation leaderboard, Muse Spark 1.2 / Muse Glimmer / Inkling articles, model pages for GLM-5.x, Qwen3.8 27B, Qwen3.8 2.4T A95B, Muse Glimmer, Inkling), Vals AI Terminal-Bench 2.1, BenchLM, tbench.ai (Terminal-Bench 2.1 published 2026-04-30), Anthropic/Meta/OpenAI/NVIDIA/Thinking Machines/poolside/Alibaba launch material as relayed by Vellum, codersera, llm-stats, MarkTechPost, kingy.ai, orcarouter, eesel. Rows below are cells researched this pass and left null; three ledger rows above (grok-4-6 arcAgi2, gemini-3-6-flash arcAgi2, kimi-k3 arcAgi2) were superseded because ARC Prize published verified results after those rows were logged — see the amended rows.

| model-id | field | checked | reason |
|---|---|---|---|
| muse-spark-1-2 | mmluPro | 2026-08-18 | not published by Meta; not on Artificial Analysis (Intelligence Index v4.1.1 dropped MMLU-Pro) or any MMLU-Pro tracker found |
| muse-spark-1-2 | sweBench | 2026-08-18 | Meta reports SWE-bench Pro / DeepSWE-style suites, no SWE-bench Verified figure; none found on trackers |
| muse-spark-1-2 | aime | 2026-08-18 | not published by Meta; not on AA's AIME 2025 leaderboard excerpts |
| muse-spark-1-2 | arcAgi2 | 2026-08-18 | ARC Prize's verified board (as relayed by search) lists the original Muse Spark (42.5%) only; 1.2 not tested as of this check |
| muse-spark-1-2 | knowledgeCutoff | 2026-08-18 | not stated on developer.meta.com model page, Meta's research blog post, or OpenRouter listing |
| muse-glimmer | maxOutput | 2026-08-18 | not stated by Meta; Artificial Analysis gives only the 131K context window |
| muse-glimmer | costPerTask.usd/.effort | 2026-08-18 | Artificial Analysis has now indexed Muse Glimmer (high) at Intelligence Index 35, but reachable excerpts give only the total suite cost ($105.03) and per-token price ($0.32/$1.35), not the per-task figure — never derive it |
| gpt-5-6-cyber | costPerTask | 2026-08-18 | Artificial Analysis has not indexed the Daybreak Red-gated model (search surfaces only Sol/Terra pages) |
| gpt-5-6-sol | aime | 2026-08-18 | OpenAI published no AIME for the GPT-5.6 family; not on Artificial Analysis's AIME 2025 leaderboard excerpts (not part of Intelligence Index v4.1) |
| gpt-5-6-luna | mmluPro | 2026-08-18 | OpenAI published no per-tier academic table; BenchLM/BenchmarkList list the benchmark name without a Luna score |
| gpt-5-6-luna | aime | 2026-08-18 | same — OpenAI explicitly did not publish AIME for the 5.6 family; no third-party run found |
| grok-4-6 | maxOutput | 2026-08-18 | xAI's docs document context and tiered pricing but no output cap (same as Grok 4.5 / 4.3); no number to record |
| qwen3-8-2-4t-a95b | knowledgeCutoff | 2026-08-18 | not disclosed by Alibaba; Artificial Analysis model page excerpt lists no cutoff |
| qwen3-8-2-4t-a95b | costPerTask.usd/.effort | 2026-08-18 | Artificial Analysis has a model page (Intelligence Index 58, $2/$6 per MTok, "4 of 4" cost band) but the exact per-task USD figure was not retrievable from search excerpts and no effort tier is stated |
| qwen3-8-27b | costPerTask.usd/.effort | 2026-08-18 | Artificial Analysis model page shows Intelligence Index 52 but pricing $0.00/$0.00 and "Cost per Intelligence Index task: Unknown" |
| glm-5-3 | costPerTask.usd/.effort | 2026-08-18 | Artificial Analysis has no GLM-5.3 page yet (GLM-5.2 max is the latest); Z.ai's pricing table also still ends at 5.2 |
| qwen3-7-flash | mmluPro / gpqaDiamond / sweBench / terminalBench / aime / hle / lmarenaElo / arcAgi2 | 2026-08-18 | Alibaba published no benchmark table, eval name or percentage for the Flash model (confirmed by two independent reviews); not indexed by Artificial Analysis (no model page), arena.ai or ARC Prize |
| qwen3-7-flash | knowledgeCutoff | 2026-08-18 | not disclosed in the QwenCloud changelog entry or Model Studio docs found |
| qwen3-7-flash | costPerTask.usd/.effort | 2026-08-18 | no Artificial Analysis model page exists for Qwen3.7 Flash |
| laguna-xs-2-1 | mmluPro / gpqaDiamond / aime / hle / lmarenaElo / arcAgi2 | 2026-08-18 | poolside publishes agentic-coding evals only (SWE-bench Verified/Multilingual/Pro, Terminal-Bench 2.0); no knowledge/maths/reasoning benchmark in the HF card, NVIDIA Build card or technical report excerpts; not on arena.ai or ARC Prize |
| laguna-xs-2-1 | terminalBench | 2026-08-18 | poolside reports Terminal-Bench **2.0** (37.5%) only, not the tracked 2.1 metric |
| laguna-xs-2-1 | knowledgeCutoff | 2026-08-18 | not disclosed by poolside in any source found |
| laguna-xs-2-1 | costPerTask.usd/.effort | 2026-08-18 | Artificial Analysis does not cover poolside (no model page, as with Laguna S 2.1) |
| inkling | maxOutput | 2026-08-18 | Thinking Machines' model card and Artificial Analysis state no max-output figure (only 256K Tinker / 1M open-weights context) |
| inkling | knowledgeCutoff | 2026-08-18 | model card says only "limited to information available as of its training cutoff" with no date; third-party reviews explicitly note it is unpublished |
| inkling | costPerTask.usd/.effort | 2026-08-18 | Artificial Analysis lists Inkling (xhigh) at Intelligence Index 41 and 25K output tokens per task, but the per-task USD figure was not retrievable from excerpts — never derive it |
| inkling-small | maxOutput | 2026-08-18 | not stated on Thinking Machines' Inkling-Small model card or Artificial Analysis |
| inkling-small | knowledgeCutoff | 2026-08-18 | not stated on the model card (same wording as Inkling); unpublished per third-party reviews |
| nemotron-3-ultra | maxOutput | 2026-08-18 | NVIDIA's own docs state no output cap in the material seen; a 65,536 / "66K" figure appears only on third-party API listings (Puter, Together, DeepInfra) |
| nemotron-3-super | maxOutput | 2026-08-18 | only a third-party "up to 32,768 output tokens" listing found, not an NVIDIA figure |
| nemotron-3-super | knowledgeCutoff | 2026-08-18 | sources conflict — most model-card relays say pre-training cutoff June 2025 (post-training February 2026) but the HF Base page reportedly says December 2025; unresolved without fetching the cards |
| gpt-5-5 | terminalBench | 2026-08-18 | no OpenAI-reported Terminal-Bench 2.1 figure (GPT-5.5 launched 2026-04-23, a week before 2.1 was published; OpenAI's headline 82.7% is 2.0); Anthropic's Opus 4.8 comparison table gives 78.2 on Terminus-2 and mentions 83.4 via Codex CLI — conflicting harnesses, third-party-run, so left null pending a primary figure |
| hy3 | mmluPro / aime / arcAgi2 | 2026-08-18 | Tencent's Hy3 image table (transcribed by launch coverage) has no MMLU-Pro or AIME row (USAMO 2026 72.0 reported instead); the only MMLU-Pro figure found (65.8) is for the Hy3 pre-trained *base* checkpoint in the April Hy3-preview README, not the released post-trained model — rejected; not on ARC Prize's verified board as relayed by search |
| hy3 | knowledgeCutoff | 2026-08-18 | not disclosed by Tencent in any source found |
| longcat-2-0 | mmluPro / sweBench / aime / lmarenaElo / arcAgi2 | 2026-08-18 | Meituan's harness table has no MMLU-Pro/AIME/SWE-bench Verified rows (SWE-bench Pro and Multilingual instead); no arena.ai listing or ARC Prize result surfaced by this pass's sweeps |
| longcat-2-0 | knowledgeCutoff | 2026-08-18 | not disclosed by Meituan |
| motif-3-beta | mmluPro / sweBench / aime / lmarenaElo / arcAgi2 | 2026-08-18 | Motif publishes no benchmark table beyond the Artificial Analysis index; AA's per-benchmark breakdown covers GPQA/HLE/Terminal-Bench only; no arena.ai or ARC Prize listing surfaced |
| motif-3-beta | maxOutput / inputPrice / outputPrice / knowledgeCutoff / costPerTask | 2026-08-18 | preview checkpoint with no hosted API — no per-token price exists, so no AA cost per task; max output and cutoff not stated in the HF card |

New-model-release research on 2026-08-18 (daily sweep follow-up), scoped to `motif-3` (final release, announced 2026-08-13). WebFetch unavailable this session — WebSearch excerpts only, cross-checked across TechTimes (articles/324260), Digital Today (digitaltoday.co.kr/en/view/92837), BigGo Finance, orcarouter, AI Weekly, the mirrored Hugging Face card text (huggingface.co/Motif-Technologies/Motif-3), the technical report listing (arxiv.org/abs/2608.09119) and Artificial Analysis (artificialanalysis.ai/models/motif-3).

| model-id | field | checked | reason |
|---|---|---|---|
| motif-3 | mmluPro | 2026-08-18 | the technical report's MMLU-Pro row is for the pretrained base model (Table 4), not the instruct release; no instruct figure surfaced |
| motif-3 | aime | 2026-08-18 | not in Motif's card table (which reports SWE-bench Verified, Terminal-Bench 2.1, GPQA Diamond, τ²-Bench Telecom, AA-Omniscience) and not found on any tracker |
| motif-3 | hle | 2026-08-18 | not in Motif's card table; Artificial Analysis' per-benchmark breakdown for the final release could not be read (only the composite index of 47 surfaced) |
| motif-3 | lmarenaElo | 2026-08-18 | no arena.ai listing found for Motif-3 or Motif-3-Beta |
| motif-3 | arcAgi2 | 2026-08-18 | not on ARC Prize; never tested |
| motif-3 | maxOutput / pricing (input/output) / knowledgeCutoff / costPerTask | 2026-08-18 | no inference provider or aggregator hosts the model, so no per-token price and no AA cost per task exist; max output and knowledge cutoff are not stated in the card or report as far as reachable excerpts show |
| motif-3 | speed | 2026-08-18 | Artificial Analysis lists no hosted endpoint for the final release, so no throughput/latency measurement |
| hy4-preview | sweBench | 2026-08-31 | Tencent's benchmark appendix (model-card image at huggingface.co/tencent/Hy4-preview/resolve/main/assets/benchmark-appendix.jpg, read directly) has no SWE-bench Verified row — only SWE-bench Pro 65.7 and SWE-bench Multilingual 82.9; no third-party Verified run found |
| hy4-preview | mmluPro / aime / arcAgi2 | 2026-08-31 | absent from Tencent's appendix table (its math rows are MathArena Apex 2025, HorizonMath, ArXivMath, BrokenArXiv); not indexed by Artificial Analysis and not on ARC Prize's board as relayed by search |
| hy4-preview | lmarenaElo | 2026-08-31 | not on arena.ai's text leaderboard as of its 2026-08-27 update (only Hy3, 1456); Arena's 2026-08-30 X post gives a WebDev Code Arena AutoEval of 1633, which is a different board and an automated score |
| hy4-preview | knowledgeCutoff | 2026-08-31 | not disclosed on the tencent.com announcement, HF card, GitHub README or Tencent Cloud's Hy4 preview FAQ (tencentcloud.com/techpedia/148044) |
| claude-fable-5-1 | gpqaDiamond | 2026-09-02 | Anthropic dropped GPQA from official reporting; not among the Fable 5.1 variants on Artificial Analysis' gpqa-diamond leaderboard as of launch day, and Vals AI's GPQA page shows no usable Fable 5.1 figure (search excerpts relay an anomalous 0.0% for it) — rejected |
| claude-fable-5-1 | sweBench | 2026-09-02 | Anthropic no longer reports SWE-bench Verified (Terminal-Bench 4.0 / Terminal-Bench-Science instead); Vals AI's SWE-bench Verified board has no Fable 5.1 entry as of 2026-09-02 |
| claude-fable-5-1 | aime | 2026-09-02 | Anthropic retired AIME from reporting as saturated; no third-party AIME run found for Fable 5.1 |
| claude-fable-5-1 | lmarenaElo | 2026-09-02 | not yet on arena.ai's text leaderboard one day after release (claude-fable-5 still tops it at 1507); re-check |

| glm-5-3 | mmluPro / gpqaDiamond / sweBench / aime / hle / lmarenaElo / arcAgi2 | 2026-08-16 | Z.ai's launch benchmark table is entirely agentic/coding/cyber (Terminal-Bench 2.1/3.0, DeepSWE v1.1, SWE-Marathon v1.1, AutomationBench, Agents' Last Exam, CyberGym) — none of the tracked knowledge/reasoning keys were re-reported, consistent with Z.ai's stated "same base model, post-training only" framing; not on arena.ai; Artificial Analysis now lists it (Intelligence Index 60 at max effort) but AA per-benchmark cells were not readable via search snippets on 2026-09-02 — **lmarenaElo superseded 2026-09-22: arena.ai now lists glm-5.3-max at 1483 — filled; the other cells stand** |
Release-protocol research on 2026-09-02 (daily sweep), scoped to `hy4-preview` (released 2026-08-28). WebFetch was unavailable this session; findings rest on WebSearch excerpts restricted to primary domains, cross-checked across independent trackers where possible.
| hy4-preview | mmluPro | 2026-09-02 | not in Tencent's launch chart (GPQA Diamond, HLE, Terminal-Bench 2.1, SWE-bench Pro/Multilingual, DeepSWE, SkillsBench, HorizonMath, BioMysteryBench); no tracker figure found |
| hy4-preview | sweBench | 2026-09-02 | Tencent's chart reports SWE-bench Pro (65.7) and Multilingual (82.9), not Verified; the HF community-eval PR (discussions/3) covers the same set, and no Verified figure surfaced on any leaderboard |
| hy4-preview | hle | 2026-09-02 | no-tools figure (43.4%) appears only in a single transcription set of Tencent's chart image (Medium/DataLearner); with-tools 55.4% is corroborated but is not the cell this site records — both kept in notes, cell null until the chart is readable or AA runs it |
| hy4-preview | aime | 2026-09-02 | not reported by Tencent; no third-party figure traceable to a primary source |
| hy4-preview | lmarenaElo | 2026-09-02 | arena.ai changelog lists hy4-preview on the Code Arena only; no text-leaderboard entry or score found |
| hy4-preview | arcAgi2 | 2026-09-02 | not reported by Tencent; not on the ARC Prize leaderboard |
| hy4-preview | costPerTask | 2026-09-02 | Artificial Analysis has not listed the model (searches on artificialanalysis.ai return only Hy3/Hy3-preview) |
| hy4-preview | knowledgeCutoff | 2026-09-02 | not disclosed on the HF model card, GitHub README, Tencent press release, or Tencent Cloud FAQ per any excerpt found |
| qwen3-8-flash-next | mmluPro | 2026-09-02 | the only MMLU-Pro figure in Qwen's card (73.23) is for the pretrained Qwen3.8-Flash-Next-Base checkpoint, not the released post-trained model; no post-trained figure on any tracker |
| qwen3-8-flash-next | sweBench | 2026-09-02 | Qwen reports SWE-bench Pro (62.5, Claude Code harness) and SWE-bench Multilingual (81.0), not the Verified variant this field tracks |
| qwen3-8-flash-next | terminalBench | 2026-09-02 | Qwen's card references a Terminal-Bench 2.0 (Harbor/Terminus-2) harness but no figure surfaced; AA folds TB 2.1 into its index without publishing the component; no 2.1 figure found |
| qwen3-8-flash-next | aime | 2026-09-02 | no AIME/HMMT figure in Qwen's card, blog, or on any tracker found |
| qwen3-8-flash-next | lmarenaElo | 2026-09-02 | arena.ai has it only in Agent Arena (#24 overall, #7 open) and Code Arena: WebDev (1617 AutoEval); no text-leaderboard Elo |
| qwen3-8-flash-next | arcAgi2 | 2026-09-02 | not reported by Qwen; no arcprize.org leaderboard entry |
| qwen3-8-flash-next | knowledgeCutoff | 2026-09-02 | not disclosed in the Qwen blog, HF model card, GitHub README, or on the AA page |
| qwen3-8-flash-next | costPerTask.effort / speed.effort | 2026-09-02 | Artificial Analysis lists a single unsuffixed "Qwen3.8-Flash-Next" variant with no disclosed effort tier (model default is xhigh); left null rather than assume |

Release-protocol research on 2026-09-03, scoped to `gemini-3-8-flash` and `gemini-3-8-flash-cyber` (both announced 2026-09-02). Sources read: Google's launch post, the DeepMind model card, the evaluation-methodology PDF (storage.googleapis.com/deepmind-media/gemini/gemini_3-8_flash_model_evaluation.pdf), ai.google.dev model/pricing/deprecations/changelog pages, the Fairwind Program page, Artificial Analysis model and evaluation pages, arena.ai and arcprize.org.
| gemini-3-8-flash | mmluPro | 2026-09-03 | not in Google's evaluation table (DeepSWE, GDPval-AA, Vals Finance, Harvey, Terminal-Bench 2.1/4.0, GDP.PDF, CharXiv, LVBench, HLE-Verified, OSWorld, BioMysteryBench, LABBench2); no tracker figure found |
| gemini-3-8-flash | sweBench | 2026-09-03 | Google published no SWE-bench Verified figure (DeepSWE v1.1 73.7% instead); not on any Verified leaderboard found |
| gemini-3-8-flash | sweBenchPro | 2026-09-03 | not in Google's evaluation table or model card; DataCamp quotes 61.6% (and 60.4% for 3.7 Flash) alongside a Terminal-Bench 90.8% that contradicts Google's own 89.4%, so the DataCamp figures are not traceable to a primary source — rejected |
| gemini-3-8-flash | aime | 2026-09-03 | not reported by Google; no tracker figure found |
| gemini-3-8-flash | arcAgi2 | 2026-09-03 | arcprize.org/results/google-gemini-3-8-flash returns 404 one day after launch; not on the ARC Prize leaderboard yet — re-check (3.7 Flash was verified on its launch day) — **superseded 2026-10-08: ARC Prize results page now gives 89.2% at high effort; filled** |
| gemini-3-8-flash | gdpvalAA (3.7 Flash conflict) | 2026-09-03 | for the record: Google's 3.8 Flash table cites 3.7 Flash at 1482 while AA's gdpval-aa board lists 3.7 Flash (high) at 1516, (medium) 1492, (low) 1446 — 3.7 Flash's cell left null pending a stable AA figure; 3.8 Flash's 1545 agrees across both sources |
| gemini-3-8-flash-cyber | mmluPro / gpqaDiamond / sweBench / sweBenchPro / terminalBench / aime / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-09-03 | Google reports only cyber evals (CWE-Bench 47.2% pass@1, CyberGym "surpasses 3.5 Flash Cyber", >70% internal 20-language discovery, Chrome 2.6x patches, Wiz recall); no model card exists (deepmind.google/models/model-cards/gemini-3-8-flash-cyber/ 404) and Google does not state that 3.8 Flash's scores apply; Fairwind gating rules out third-party indexing |
| gemini-3-8-flash-cyber | contextWindow / maxOutput / knowledgeCutoff | 2026-09-03 | no model card or docs page publishes them; Google says only that both models share 'the same foundational intelligence' — not copied from 3.8 Flash |
| gemini-3-8-flash-cyber | inputPrice / outputPrice | 2026-09-03 | not on ai.google.dev pricing; the Fairwind page says only 'a fraction of the operating cost of traditional frontier models' — no figure |
| gemini-3-8-flash-cyber | costPerTask | 2026-09-03 | not indexed by Artificial Analysis; vetted-access gating makes indexing unlikely |

Release-protocol research on 2026-09-03 (daily sweep), scoped to `gemini-3-8-flash` (released 2026-09-02), `qwen3-8-max-0902` (2026-09-02) and `deepseek-v4-flash-vision-exp` (2026-08-21, missed by earlier sweeps). WebFetch was denied for every URL this session; findings rest on WebSearch excerpts of primary pages (blog.google, ai.google.dev, deepmind.google model card, docs.cloud.google.com, x.com/Alibaba_Qwen, x.com/arena, x.com/ArtificialAnlys, api-docs.deepseek.com, huggingface.co) cross-checked across independent trackers and launch coverage (Artificial Analysis articles, OfficeChai, The Register, 9to5Google, CellCog, TheNextWeb, OpenRouter).
| gemini-3-8-flash | mmluPro | 2026-09-03 | not in Google's launch table (Terminal-Bench 2.1/4.0, HLE-Verified, DeepSWE v1, OSWorld-2.0, Vals Finance Agent, Harvey legal, CharXiv, LVBench); AA's index no longer carries MMLU-Pro; no tracker figure found |
| gemini-3-8-flash | sweBench | 2026-09-03 | Google reports SWE-Bench Pro ("barely moved" from 3.7 Flash) and DeepSWE v1 71.0%, not Verified; BenchmarkList's 68.70% has no stated source and looks like an older Flash model's figure — rejected |
| gemini-3-8-flash | aime | 2026-09-03 | not reported by Google; not on any AIME tracker found |
| gemini-3-8-flash | arcAgi2 | 2026-09-03 | ARC Prize has published no 3.8 Flash result (arcprize.org/results shows 3.7 Flash only); BenchmarkList's 33.60% is Gemini 3 Flash Preview's December 2025 score, misattributed — **superseded 2026-10-08: ARC Prize results page now gives 89.2% at high effort; filled** |
| deepseek-v4-flash-vision-exp | mmluPro | 2026-09-03 | not in DeepSeek's eleven-benchmark launch table; not on any tracker found |
| deepseek-v4-flash-vision-exp | gpqaDiamond | 2026-09-03 | not published by DeepSeek; AA folds it into the model's Intelligence Index (51, max effort) but the per-eval figure was not readable via search snippets |
| deepseek-v4-flash-vision-exp | sweBench | 2026-09-03 | DeepSeek reports DeepSWE 59.3, not SWE-bench Verified |
| deepseek-v4-flash-vision-exp | aime | 2026-09-03 | not reported by DeepSeek or found on any tracker |
| deepseek-v4-flash-vision-exp | hle | 2026-09-03 | same as gpqaDiamond — inside AA's index, per-eval figure not readable |
| deepseek-v4-flash-vision-exp | lmarenaElo | 2026-09-03 | no arena.ai listing found |
| deepseek-v4-flash-vision-exp | arcAgi2 | 2026-09-03 | not reported by DeepSeek; not on ARC Prize's leaderboard |
| deepseek-v4-flash-vision-exp | costPerTask | 2026-09-03 | AA covers the model (max effort) but only the whole-index run total ($235.89) surfaced; the per-task figure this site records was not readable and must not be derived |
| deepseek-v4-flash-vision-exp | knowledgeCutoff | 2026-09-03 | not disclosed on the HF card, API release note or any coverage found |
| deepseek-v4-flash-vision-exp | maxOutput | 2026-09-03 | sources say "384,000" / "384K"; recorded 393,216 to match the sibling 0731 entry's reading of DeepSeek's 384K recommendation — confirm the exact cap on api-docs.deepseek.com when fetchable |
| qwen3-8-max-0902 | mmluPro / gpqaDiamond / sweBench / terminalBench / aime / hle / lmarenaElo / arcAgi2 | 2026-09-03 | Qwen's 0902 table is coding/agent only (Terminal-Bench 3.0 29.0%, DeepSWE 1.1 69.3%, NL2Repo 64.9%, ProgramBench, SWE-Marathon, CoWorkBench, JobBench, Toolathlon, AutomationBench, two visual-reasoning sets) — no tracked key; TB 3.0 is not the 2.1 cell; the GPQA 92.6 / HLE 43.6 / TB 2.1 86.6 figures in coverage are the August Qwen3.8-Max numbers, not re-runs; Arena lists it only on Code Arena: WebDev (1691), no Text Arena Elo; ARC Prize has not tested it |
| qwen3-8-max-0902 | costPerTask | 2026-09-03 | Artificial Analysis shows a single "Qwen3.8 Max" listing (Index 58) with no separate 0902 snapshot and no disclosed effort tier — cannot attribute a per-task figure to this snapshot |
| qwen3-8-max-0902 | knowledgeCutoff | 2026-09-03 | not disclosed in Qwen's X post or on the QwenCloud / Model Studio pages per any excerpt found |
| qwen3-8-max-0902 | contextWindow (precision) | 2026-09-03 | recorded Qwen's own "1M context tokens"; Model Studio's exact usable-input figure for this snapshot (the sibling qwen3-8-max records 983,616) was not readable — re-check alibabacloud.com/help/en/model-studio/qwen3-8-max when fetchable |
Stats-filler sweep on 2026-09-03 (daily sweep), two batches: (a) recent/unknown/frontier models with open cells, (b) a Terminal-Bench 2.1 and Artificial Analysis cost-per-task leaderboard pass over older models. WebFetch was denied for every URL this session and the shared WebSearch budget ran out mid-run, so tbench.ai, vals.ai, artificialanalysis.ai and lab pages were never read directly; every fill and gap rests on WebSearch excerpts cross-checked across independent outlets. Cells that were merely unreadable this session (AA chart-rendered figures, unread model cards, single uncorroborated excerpts) are deliberately NOT logged here so the next run re-checks them — see the sweep PR body for that list. Sources consulted via excerpts: arena.ai + Arena's X posts; AA model pages and the terminalbench-v2-1 board; tbench.ai 2.1 leaderboard/announcement; vals.ai TB 2.1 and its BenchLM/Snorkel mirrors; benchmarklist.com; ARC Prize, llm-stats and Epoch ARC-AGI-2 boards; OpenAI DevDay post and model docs; Meta's Muse Spark 1.2 launch chart (as transcribed by Medium, kingy.ai, eesel); developer.meta.com / NVIDIA NIM cards; Thinking Machines model cards; poolside blog and HF/NVIDIA Laguna cards; HF cards for Ornith, Motif-3, Hy3, LongCat-2.0, Qwen3.8-2.4T, Nemotron 3 Ultra, Soofi-S; help.aliyun.com qwen3.7-flash page; Z.ai docs via DataCamp/Semgrep; DeepSeek's V4-Pro-0813 comparison table via MindStudio/codersera; Alibaba's Qwen3.8-Max table via DataCamp/Together.
| qwen3-7-flash | mmluPro | 2026-09-03 | no benchmark published by Alibaba (QwenCloud changelog only); not indexed by Artificial Analysis (only Qwen3.7 Max/Plus and Qwen3.8-Flash-Next appear); BenchLM page is spec-only |
| qwen3-7-flash | gpqaDiamond | 2026-09-03 | same — no Alibaba figure, no AA page, no tracker figure |
| qwen3-7-flash | sweBench | 2026-09-03 | same — no figure anywhere found |
| qwen3-7-flash | terminalBench | 2026-09-03 | same — no figure anywhere found |
| qwen3-7-flash | aime | 2026-09-03 | same — no figure anywhere found |
| qwen3-7-flash | hle | 2026-09-03 | same — no figure anywhere found |
| qwen3-7-flash | lmarenaElo | 2026-09-03 | no qwen3.7-flash listing on arena.ai's text leaderboard found |
| qwen3-7-flash | arcAgi2 | 2026-09-03 | not on ARC Prize or tracker ARC-AGI-2 leaderboards |
| qwen3-7-flash | knowledgeCutoff | 2026-09-03 | not stated on help.aliyun.com's qwen3.7-flash model-info page (per excerpts), the QwenCloud changelog, OrcaRouter or BenchLM |
| qwen3-7-flash | costPerTask | 2026-09-03 | Artificial Analysis has no Qwen3.7 Flash model page, so no Intelligence Index cost-per-task figure exists |
| muse-spark-1-2 | mmluPro | 2026-09-03 | not published by Meta (launch material is three agentic bar charts); AA's Intelligence Index v4.1.1 no longer includes MMLU-Pro; no tracker figure found |
| muse-spark-1-2 | sweBench | 2026-09-03 | Meta published no SWE-bench Verified figure for 1.2 (only a 42.9% 'hard subset' preparedness figure, not a Verified score) |
| muse-spark-1-2 | aime | 2026-09-03 | not published by Meta; no tracker figure found |
| muse-spark-1-2 | arcAgi2 | 2026-09-03 | no Muse Spark 1.2 result on arcprize.org, llm-stats or Epoch AI ARC-AGI-2 boards; only the original Muse Spark (42.5%) has been tested |
| muse-glimmer | mmluPro | 2026-09-03 | not in Meta's model card (which reports MMMU-Pro 74%, a different multimodal benchmark); not on AA's MMLU-Pro leaderboard per excerpts |
| muse-glimmer | lmarenaElo | 2026-09-03 | no Muse Glimmer listing on arena.ai's text leaderboard found |
| muse-glimmer | arcAgi2 | 2026-09-03 | not on ARC Prize or tracker ARC-AGI-2 leaderboards |
| muse-glimmer | maxOutput | 2026-09-03 | developer.meta.com and NVIDIA NIM cards state only a combined input+output context of 131,072 tokens; OpenRouter's 'max output 131,072' echoes the context window, so no distinct output cap is published |
| ornith-1-5-397b | inputPrice | 2026-09-03 | open weights only — BenchLM and Benchgen state DeepReinforce has announced no hosted API tier; Hugging Face has no inference-provider mapping; not on OpenRouter, Together, Fireworks or Nebius |
| ornith-1-5-397b | outputPrice | 2026-09-03 | same — no hosted API or per-token price exists |
| ornith-1-5-397b | costPerTask | 2026-09-03 | Artificial Analysis has not indexed Ornith-1.5-397B, and with no hosted price there is no cost-per-task figure |
| laguna-xs-2-1 | mmluPro | 2026-09-03 | never evaluated — poolside publishes agentic coding evals only; absent from MMLU-Pro trackers |
| laguna-xs-2-1 | gpqaDiamond | 2026-09-03 | never evaluated — no knowledge/science benchmark in poolside's blog or model card; no third-party run found |
| laguna-xs-2-1 | terminalBench | 2026-09-03 | poolside reports Terminal-Bench 2.0 (37.5%) only; no 2.1 figure from poolside, Vals, AA or BenchLM |
| laguna-xs-2-1 | aime | 2026-09-03 | never evaluated — coding specialist; no maths benchmark published or run by any tracker |
| laguna-xs-2-1 | hle | 2026-09-03 | never evaluated — not on AA, llm-stats or other HLE boards |
| laguna-xs-2-1 | lmarenaElo | 2026-09-03 | no poolside/Laguna entry on arena.ai's text leaderboard |
| laguna-xs-2-1 | arcAgi2 | 2026-09-03 | not on ARC Prize or tracker ARC-AGI-2 leaderboards |
| laguna-xs-2-1 | costPerTask | 2026-09-03 | Artificial Analysis still does not cover poolside models, so no Intelligence Index cost-per-task figure exists |
| inkling | mmluPro | 2026-09-03 | model card reports Global-MMLU-Lite 88.7%, not MMLU-Pro; AA's index no longer includes MMLU-Pro; no tracker figure |
| inkling | maxOutput | 2026-09-03 | model card states no output cap — only 64K/256K Tinker context tiers and a 256K max-token trajectory limit used for coding evals |
| inkling-small | mmluPro | 2026-09-03 | model card reports Global-MMLU-Lite 86.7%, not MMLU-Pro; no tracker figure |
| inkling-small | maxOutput | 2026-09-03 | not stated in the Inkling-Small model card or on OpenRouter/AA per excerpts |
| inkling-small | knowledgeCutoff | 2026-09-03 | Inkling-Small model card gives only generic 'limited to its training cutoff' language with no date (unlike Inkling's April 2026); nothing on AA or OpenRouter |
| motif-3-beta | mmluPro | 2026-09-03 | Motif publishes no benchmark table (OrcaRouter: no MMLU, GPQA or HumanEval scores published for Motif-3); AA's Motif 3 (Beta) page exposes only the composite Intelligence Index |
| motif-3-beta | sweBench | 2026-09-03 | not published by Motif or measured by any tracker found |
| motif-3-beta | aime | 2026-09-03 | not published by Motif or measured by any tracker found |
| motif-3-beta | lmarenaElo | 2026-09-03 | no Motif listing on arena.ai's text leaderboard |
| motif-3-beta | arcAgi2 | 2026-09-03 | no ARC-AGI scores published for Motif-3 and none on ARC Prize |
| motif-3-beta | maxOutput | 2026-09-03 | HF model card states only the 262,144 context length; the max_new_tokens=512 in its sample code is an example, not a cap |
| motif-3-beta | inputPrice | 2026-09-03 | no hosted API — only the free chat.motiftech.io demo; no aggregator serves it |
| motif-3-beta | outputPrice | 2026-09-03 | same — no per-token price exists |
| motif-3-beta | knowledgeCutoff | 2026-09-03 | not stated in the HF model card or any coverage found |
| motif-3-beta | costPerTask | 2026-09-03 | AA has a Motif 3 (Beta) page but with no hosted price there is no cost-per-task figure |
| hy3 | mmluPro | 2026-09-03 | Tencent's Hy3 card reports MMLU 5-shot 79.26 (not MMLU-Pro); no MMLU-Pro figure from Tencent or trackers |
| hy3 | aime | 2026-09-03 | Tencent reports IMOAnswerBench / FrontierScience-Olympiad / a Tsinghua PhD qualifying exam instead of AIME; no tracker figure |
| hy3 | arcAgi2 | 2026-09-03 | not on ARC Prize or tracker ARC-AGI-2 leaderboards |
| hy3 | knowledgeCutoff | 2026-09-03 | not stated in the HF model card, GitHub README or any coverage found |
| longcat-2-0 | mmluPro | 2026-09-03 | not in Meituan's HF benchmark table; the only MMLU-Pro figure found (77.02) belongs to LongCat-Next, a different model |
| longcat-2-0 | sweBench | 2026-09-03 | Meituan reports SWE-bench Pro 59.5 and Multilingual 77.3, not Verified; the 60.40 Verified figure found belongs to LongCat-Flash, a different model |
| longcat-2-0 | aime | 2026-09-03 | not in Meituan's benchmark table; no tracker figure |
| longcat-2-0 | lmarenaElo | 2026-09-03 | no LongCat listing on arena.ai's text leaderboard found |
| longcat-2-0 | arcAgi2 | 2026-09-03 | not on ARC Prize or tracker ARC-AGI-2 leaderboards |
| longcat-2-0 | knowledgeCutoff | 2026-09-03 | not stated in the HF model card or any coverage found |
| gpt-5-6-luna | mmluPro | 2026-09-03 | OpenAI published no MMLU-Pro; the only figure found (84.7%) is a blog's own plain-MMLU test and was rejected |
| gpt-5-6-luna | aime | 2026-09-03 | OpenAI did not publish AIME for any GPT-5.6 tier; no exact third-party score found |
| qwen3-8-2-4t-a95b | knowledgeCutoff | 2026-09-03 | not stated in the HF model card, DeepInfra listing, NVIDIA serving blog or MindStudio overview |
| nemotron-3-ultra | maxOutput | 2026-09-03 | NVIDIA's cards state only the 1M max context; no output cap published |
| soofi-s-30b-a3b | terminalBench | 2026-09-03 | not evaluated in arXiv:2607.09424 or the HF card (base model; only HumanEval/MBPP coding evals); no tracker run |
| soofi-s-30b-a3b | costPerTask | 2026-09-03 | no public API and no Artificial Analysis coverage |
| gpt-5-6-sol | aime | 2026-09-03 | OpenAI published no AIME for GPT-5.6; the only figure found is a percentile rank on AIME 2026, not a score |
| muse-spark | terminalBench | 2026-09-03 | Meta's April 2026 launch reported Terminal-Bench 2.0 only (59.0); 2.1 figures exist only for the 1.1+ builds |
| muse-spark | costPerTask | 2026-09-03 | no public API pricing (private preview), so AA publishes no per-task cost for the original Muse Spark; AA per-task figures exist only for the 1.2/1.3 builds |
| claude-haiku-4-5 | terminalBench | 2026-09-03 | only a Terminal-Bench 2.0 figure found (41.6), not 2.1; no 2.1 row on any board excerpt |
| claude-sonnet-4-5 | terminalBench | 2026-09-03 | the widely quoted 50.0 is Anthropic's launch-era (pre-2.0) Terminal-Bench figure — not comparable; no 2.1 row surfaced on tbench.ai/vals.ai/AA excerpts |
| deepseek-v3-2 | terminalBench | 2026-09-03 | DeepSeek's V3.2 paper reports Terminal-Bench 2.0 (38.2 pass@1), not 2.1; no 2.1 row surfaced |
| gpt-5 | terminalBench | 2026-09-03 | LayerLens reports 42.5 (Terminus 2) with no version label, and TB 2.1 postdates the model by eight months; no 2.1 row surfaced |
| claude-opus-4-1 | terminalBench | 2026-09-03 | the 46.5 in circulation is Anthropic's launch-era (pre-2.0) score, not 2.1; no 2.1 row surfaced |
| kimi-k2-thinking | terminalBench | 2026-09-03 | only Terminal-Bench 2.0 figures exist (36.0 pass@1 in DeepSeek's V3.2 paper); no 2.1 row surfaced |
| kimi-k2 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 (2026-04-19) by nine months; not in any 2.1 leaderboard excerpt |
| grok-4 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by nine months; not in any 2.1 leaderboard excerpt |
| claude-opus-4 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by eleven months; not in any 2.1 leaderboard excerpt |
| claude-sonnet-4 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by eleven months; not in any 2.1 leaderboard excerpt |
| mistral-medium-3 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by eleven months; not in any 2.1 leaderboard excerpt |
| qwen3-235b | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by a year; not in any 2.1 leaderboard excerpt |
| o3 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by a year; not in any 2.1 leaderboard excerpt |
| gpt-4-1 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by a year; not in any 2.1 leaderboard excerpt |
| llama-4-maverick | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by a year; not in any 2.1 leaderboard excerpt |
| gemini-2-5-pro | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by a year; not in any 2.1 leaderboard excerpt |
| claude-3-7-sonnet | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by 14 months; not in any 2.1 leaderboard excerpt |
| grok-3 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by 14 months; not in any 2.1 leaderboard excerpt |
| deepseek-r1 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by 15 months; not in any 2.1 leaderboard excerpt |
| deepseek-v3 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by 16 months; not in any 2.1 leaderboard excerpt |
| gemini-2-0-flash | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by 16 months; not in any 2.1 leaderboard excerpt |
| o1 | terminalBench | 2026-09-03 | predates Terminal-Bench 2.1 by 16 months; not in any 2.1 leaderboard excerpt |
| mistral-large-2 | terminalBench | 2026-09-03 | predates Terminal-Bench (all versions); never evaluated on any board excerpt |
| llama-3-1-405b | terminalBench | 2026-09-03 | predates Terminal-Bench (all versions); never evaluated on any board excerpt |
| claude-3-5-sonnet | terminalBench | 2026-09-03 | predates Terminal-Bench (all versions); never evaluated on any board excerpt |
| gpt-4o | terminalBench | 2026-09-03 | predates Terminal-Bench (all versions); never evaluated on any board excerpt |
| claude-3-opus | terminalBench | 2026-09-03 | predates Terminal-Bench (all versions); never evaluated on any board excerpt |
| gemini-1-5-pro | terminalBench | 2026-09-03 | predates Terminal-Bench (all versions); never evaluated on any board excerpt |
| gpt-4-turbo | terminalBench | 2026-09-03 | predates Terminal-Bench (all versions); never evaluated on any board excerpt |
| gpt-4 | terminalBench | 2026-09-03 | predates Terminal-Bench (all versions); never evaluated on any board excerpt |
| gpt-6-astra | sweBench | 2026-09-04 | OpenAI stopped publishing SWE-bench Verified in Feb 2026; no Verified score in the launch table or system card |
| gpt-6-astra | sweBenchPro | 2026-09-04 | Not on the Scale/SWE-bench Pro public leaderboard as of 2026-09-04; OpenAI reported DeepSWE v1.1 74.1 instead |
| gpt-6-astra | terminalBench | 2026-09-04 | OpenAI reports Terminal-Bench 4.0 (57.7%); no 2.1 run published, and versions are not comparable — **superseded 2026-10-06: Vals AI TB 2.1 lists gpt-6-astra at 87.27% (max) — filled as third-party** |
| gpt-6-astra | hle | 2026-09-04 | Only a with-tools figure published (57.2%); no no-tools score from OpenAI or AA |
| gpt-6-astra | lmarenaElo | 2026-09-04 | Not yet rated on LMArena/Arena text leaderboard — **superseded 2026-09-22: arena.ai now lists gpt-6-astra-max at 1480±12 — filled** |
| gpt-6-astra | gdpvalAA | 2026-09-04 | AA's launch article cites only a ~80 Elo regression vs GPT-5.6 Sol, no absolute rating |
| gpt-6-astra | arcAgi2 | 2026-09-04 | ARC Prize published only ARC-AGI-3 results; secondary claims of a 95.0% ARC-AGI-2 score are unverified by ARC Prize — **superseded 2026-09-22: ARC Prize's results page (openai-gpt-6-astra) now carries ARC-AGI-2 95.0% at max effort — filled** |
| gpt-6-astra | mmluPro | 2026-09-04 | Retired benchmark; not in OpenAI's launch table |
| gpt-6-astra | aime | 2026-09-04 | Retired benchmark; not in OpenAI's launch table |
| muse-spark-1-3 | maxOutput | 2026-09-04 | not stated on developer.meta.com's Muse Spark page, Meta's research blog post, or the OpenRouter listing (which echoes the 1,048,576 context window) |
| muse-spark-1-3 | knowledgeCutoff | 2026-09-04 | not disclosed by Meta on the model page or launch post; Artificial Analysis' model page leaves it blank |
| muse-spark-1-3 | mmluPro | 2026-09-04 | not published by Meta (launch material is agent/coding/instruction-following/long-context charts); AA's Intelligence Index v4.1.1 no longer includes MMLU-Pro |
| muse-spark-1-3 | aime | 2026-09-04 | not published by Meta; no tracker figure found |
| muse-spark-1-3 | sweBench | 2026-09-04 | Meta reports DeepSWE v1.1 (75.4) and SWEAtlas CodeBase QnA (59.4), neither a SWE-bench Verified score; none found on trackers |
| muse-spark-1-3 | sweBenchPro | 2026-09-04 | not reported for 1.3 by Meta or any tracker found (1.1 was the last Muse Spark with a SWE-bench Pro figure) |
| muse-spark-1-3 | arcAgi2 | 2026-09-04 | no Muse Spark 1.3 result on ARC Prize, llm-stats or Epoch AI ARC-AGI-2 boards; only the original Muse Spark (42.5%) has been tested |
| muse-spark-1-3 | lmarenaElo | 2026-09-04 | no Muse Spark 1.3 listing on arena.ai's text leaderboard two days after launch — **superseded 2026-09-22: arena.ai now lists muse-spark-1.3-max at 1493 — filled** |

Weekly release-scan sweep on 2026-09-13, scoped to `fugu-max` and `fugu-ultra-v2` (both 2026-09-11); `deepseek-v4-1-flash` was independently researched and committed the same day (see the 2026-09-15 sweep below for its remaining gaps). WebFetch returned EGRESS_BLOCKED for every domain tried this session (api-docs.deepseek.com, huggingface.co, openrouter.ai, deepseek.com, artificialanalysis.ai, datanorth.ai, heise.de, cellcog.ai, bitrue.com, anthropic.com) — findings rest entirely on WebSearch-synthesized excerpts, cross-checked across at least two independent outlets each where possible. Sources checked via excerpts: Sakana's own site (sakana.ai/fugu-max-release, sakana.ai/fugu, sakana.ai/company-info), OpenRouter, modelgrep.com, datanorth.ai, orcarouter.ai, marktechpost.com, alphasignal.ai, theroboticsmedia.com, pondero.ai, forkast.news.

| fugu-max | gpqaDiamond | 2026-09-13 | Sakana's launch post claims a best-overall score but renders the actual percentage only in a chart image, not extractable text; no third-party leaderboard listing found — **superseded 2026-11-13: filled (95.5)** |
| fugu-max | terminalBench | 2026-09-13 | same chart-image issue as gpqaDiamond; Sakana claims best-overall on Terminal-Bench 2.1 but no numeric figure found in text — **superseded 2026-11-13: filled (89.5)** |
| fugu-max | sweBench | 2026-09-13 | not reported; Sakana's own evals (SWEFish, AutomationBench) don't map to SWE-bench Verified |
| fugu-max | sweBenchPro | 2026-09-13 | not reported by Sakana; not on the SWE-bench Pro public leaderboard |
| fugu-max | hle | 2026-09-13 | not found in any text-extractable source for this specific model |
| fugu-max | mmluPro | 2026-09-13 | not reported |
| fugu-max | aime | 2026-09-13 | not reported |
| fugu-max | lmarenaElo | 2026-09-13 | no arena.ai listing found |
| fugu-max | arcAgi2 | 2026-09-13 | not reported |
| fugu-max | gdpvalAA | 2026-09-13 | Sakana reports its own "GDP.pdf" (a Surge AI benchmark), a different benchmark from Artificial Analysis' GDPval-AA v2 — no mapping made; AA has not scored any Fugu model |
| fugu-max | costPerTask.usd | 2026-09-13 | no Artificial Analysis Intelligence Index page exists for any Fugu model as of this check |
| fugu-max | speed | 2026-09-13 | no Artificial Analysis measurement exists; third-party OpenRouter/ModelGrep throughput numbers are not AA-sourced and conflict with each other (13-72 tok/s across trackers), so none were recorded per the AA-only rule for this field |
| fugu-ultra-v2 | gpqaDiamond | 2026-09-13 | same chart-image issue as fugu-max; Sakana reportedly evaluated it but no extractable numeric figure found for the v2.0 build specifically (a 95.5% figure found in comparisons is attributed to the original June 2026 Fugu/Fugu Ultra, not confirmed as the v2.0 build's own score) — **superseded 2026-11-13: filled (95.5)** |
| fugu-ultra-v2 | terminalBench | 2026-09-13 | same issue; an 82.1% figure found in comparisons is attributed to the original Fugu Ultra, not confirmed as v2.0-specific |
| fugu-ultra-v2 | sweBench | 2026-09-13 | not reported; Sakana's own SWE Bench Pro claim doesn't specify a numeric score in extractable text |
| fugu-ultra-v2 | sweBenchPro | 2026-09-13 | Sakana claims state-of-the-art on SWE-bench Pro but the number is only in a chart image |
| fugu-ultra-v2 | hle | 2026-09-13 | Sakana says it evaluated HLE (incl. multimodal, no tools) but no extractable numeric score found |
| fugu-ultra-v2 | mmluPro | 2026-09-13 | not reported |
| fugu-ultra-v2 | aime | 2026-09-13 | not reported |
| fugu-ultra-v2 | lmarenaElo | 2026-09-13 | no arena.ai listing found |
| fugu-ultra-v2 | arcAgi2 | 2026-09-13 | not reported |
| fugu-ultra-v2 | gdpvalAA | 2026-09-13 | Sakana's "GDP.pdf" is a different, Surge-AI-authored benchmark, not Artificial Analysis' GDPval-AA v2 — no mapping made; AA has not scored any Fugu model |
| fugu-ultra-v2 | costPerTask.usd | 2026-09-13 | no Artificial Analysis Intelligence Index page exists for any Fugu model |
| fugu-ultra-v2 | speed | 2026-09-13 | no Artificial Analysis measurement exists; third-party trackers disagree (49-55 tok/s range) and are not AA-sourced, so left null per the AA-only rule |

Weekly release-scan sweep on 2026-09-15, scoped to `deepseek-v4-1-flash` (2026-09-10).

| deepseek-v4-1-flash | mmluPro | 2026-09-15 | DeepSeek publishes MMLU-Pro only for the base model (74.1, 5-shot) in the HF card; no instruct-model figure, and AA's Intelligence Index v4.3 no longer includes MMLU-Pro |
| deepseek-v4-1-flash | sweBench | 2026-09-15 | DeepSeek reports DeepSWE v1.1 (74.2), not SWE-bench Verified; Vals AI's model page lists no SWE-bench Verified run for it |
| deepseek-v4-1-flash | sweBenchPro | 2026-09-15 | not in DeepSeek's launch table; not on the Scale SWE-bench Pro public leaderboard as of 2026-09-15 |
| deepseek-v4-1-flash | aime | 2026-09-15 | not published by DeepSeek (reports MathArena Apex 65.6 and Codeforces 3471 instead); AA's index no longer carries AIME |
| deepseek-v4-1-flash | lmarenaElo | 2026-09-15 | no V4.1-Flash listing on arena.ai's text leaderboard (only deepseek-v4-pro variants, ranks 50/57); Design Arena's 1347 is a different arena — **superseded 2026-10-08: arena.ai text board now lists deepseek-v4.1-flash-max at 1474 ±7; filled** |
| deepseek-v4-1-flash | arcAgi2 | 2026-09-15 | ARC Prize has verified V4-Flash-0731 (61.4%) but has no V4.1-Flash results page (arcprize.org/results/deepseek-v4-1-flash returns 404) — **superseded 2026-10-27: ARC Prize verified result published — filled** |
| deepseek-v4-1-flash | knowledgeCutoff | 2026-09-15 | not disclosed in DeepSeek's HF card, API docs or launch post; AA's model page records knowledgeCutoffDate null |
| jev | gpqaDiamond, sweBench, sweBenchPro, terminalBench, hle, lmarenaElo, gdpvalAA, arcAgi2, mmluPro, aime | 2026-09-21 | not applicable, not merely unpublished: Jev is a typed-decision model that cannot generate text, so no generative benchmark can be run on it; independent evals (priorbench/jev, scienthoon/jev-ood-calibration, beri.net) measure classification accuracy and calibration only |
| jev | maxOutput | 2026-09-21 | no output-token limit published; output is a fixed set of typed values, not a token stream, and output tokens are unmetered |
| jev | knowledgeCutoff | 2026-09-21 | not disclosed on TypeSafe's models page, blog or docs |
| jev | costPerTask | 2026-09-21 | no Artificial Analysis coverage of any TypeSafe model as of launch |

Stats-filler sweep on 2026-09-22 (first pass over the new `sweBenchPro` / `gdpvalAA` keys plus a re-check of frontier/unknown models). Sources checked: labs.scale.com SWE-Bench Pro public leaderboard and the SWE-Bench Pro paper (arXiv 2509.16941), arena.ai text leaderboard (2026-09-13 update), arcprize.org/results index and per-model pages, artificialanalysis.ai/evaluations/gdpval-aa (now v2.1), AA model pages, tbench.ai/Snorkel and BenchLM Terminal-Bench 2.1 boards, llm-stats SWE-bench Pro board, official model cards (Google DeepMind 3.1 Pro / 3.7 Flash, Hugging Face cards for DeepSeek-V4-Pro, Ornith-1.5-397B, GLM-5.3, GLM-5.3-Flash, Kimi K3, MiniMax M2/M2.5, Nemotron 3 Ultra), Meta's Muse Spark Eval Methodology PDF, Anthropic/OpenAI launch coverage (openai.com and Anthropic's Fable 5 page were not fetchable; system-card PDFs too large). **GDPval-AA note:** Artificial Analysis rescaled its board to v2.1 between the last sweep and this one; every `gdpvalAA` cell on record is a v2 figure, so no v2.1 figures were filled — the rows below carry the v2.1 ratings seen so a future migration of the key is cheap.

| model-id | field | checked | reason |
|---|---|---|---|
| gpt-4 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gpt-4 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gpt-4-turbo | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gpt-4-turbo | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gpt-4o | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gpt-4o | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| o1 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| o1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gpt-4-1 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gpt-4-1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| o3 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| o3 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gpt-5 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gpt-5-1 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gpt-5-1 | terminalBench | 2026-09-22 | not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards; OpenAI reported 2.0 only |
| gpt-5-1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-3-opus | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| claude-3-opus | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-3-5-sonnet | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| claude-3-5-sonnet | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-3-7-sonnet | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| claude-3-7-sonnet | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-opus-4 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| claude-opus-4 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-sonnet-4 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-opus-4-1 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| claude-opus-4-1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-sonnet-4-5 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-haiku-4-5 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-opus-4-5 | terminalBench | 2026-09-22 | not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards; Anthropic reported 2.0 only |
| claude-opus-4-5 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gemini-1-5-pro | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gemini-1-5-pro | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gemini-2-0-flash | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gemini-2-0-flash | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gemini-2-5-pro | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gemini-2-5-pro | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gemini-3-pro | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| llama-3-1-405b | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| llama-4-maverick | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| grok-3 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| grok-3 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| grok-4 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| grok-4 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| grok-4-1 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| grok-4-1 | terminalBench | 2026-09-22 | not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards |
| grok-4-1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| mistral-large-2 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| mistral-large-2 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| mistral-medium-3 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| mistral-medium-3 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| deepseek-v3 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| deepseek-v3 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| deepseek-r1 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| deepseek-r1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| deepseek-v3-2 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| qwen3-235b | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| qwen3-max | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| qwen3-max | terminalBench | 2026-09-22 | not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards |
| qwen3-max | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| kimi-k2 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| kimi-k2-thinking | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| kimi-k2-thinking | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| kimi-k3 | sweBenchPro | 2026-09-22 | Moonshot's HF model card table (DeepSWE 67.5, Terminal-Bench 2.1 88.3, ProgramBench, Kimi Code Bench, SWE-Marathon, SciCode) has no SWE-bench Pro row; not on Scale's leaderboard |
| mistral-large-3 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| mistral-large-3 | terminalBench | 2026-09-22 | not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards |
| mistral-large-3 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gemini-3-1-pro | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| qwen3-5 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| qwen3-5 | terminalBench | 2026-09-22 | not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards |
| qwen3-5 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| mistral-small-4 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| mistral-small-4 | terminalBench | 2026-09-22 | not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards |
| mistral-small-4 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| muse-spark | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gpt-5-5 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| deepseek-v4 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| grok-4-3 | sweBenchPro | 2026-09-22 | xAI published tau2-Bench/IFBench at launch; not on Scale's leaderboard (Grok 4.5 was the first Grok with a SWE-bench Pro figure) |
| grok-4-3 | terminalBench | 2026-09-22 | not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards — **superseded 2026-11-13: filled (41.95)** |
| grok-4-3 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gemini-3-5-flash | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| qwen3-8-max | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1596 — migrate the key before using it |
| qwen3-7-max | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-opus-4-8 | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1438 (max) — migrate the key before using it |
| gemma-4 | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gemma-4 | terminalBench | 2026-09-22 | not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards |
| gemma-4 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| glm-5-2 | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1358 (max) — migrate the key before using it |
| gpt-5-6-terra | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1432 (max) — migrate the key before using it |
| gpt-5-6-luna | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1443 (max) — migrate the key before using it |
| soofi-s-30b-a3b | sweBenchPro | 2026-09-22 | not evaluated in arXiv:2607.09424 |
| soofi-s-30b-a3b | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gemini-3-5-flash-lite | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| claude-sonnet-5 | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1449 (max) — migrate the key before using it |
| grok-4-5 | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1370 (high) — migrate the key before using it |
| muse-spark-1-1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| laguna-s-2-1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| nemotron-3-super | sweBenchPro | 2026-09-22 | not in NVIDIA's model card table |
| nemotron-3-super | terminalBench | 2026-09-22 | not in NVIDIA's Super model card table as read; not on tbench.ai/Snorkel or BenchLM Terminal-Bench 2.1 boards |
| nemotron-3-super | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| nemotron-3-ultra | sweBenchPro | 2026-09-22 | NVIDIA's BF16 model card table has SWE-Bench Verified and Multilingual but no SWE-bench Pro |
| nemotron-3-ultra | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| hy3 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| longcat-2-0 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| motif-3-beta | sweBenchPro | 2026-09-22 | same table set as the final release; no SWE-bench Pro row |
| motif-3-beta | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| laguna-xs-2-1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| qwen3-7-flash | sweBenchPro | 2026-09-22 | no benchmark table exists for this model (changelog-only launch); not on any SWE-bench Pro board |
| qwen3-7-flash | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| deepseek-v4-flash-0731 | sweBenchPro | 2026-09-22 | DeepSeek's 0731 table reports DeepSWE 54.4, NL2Repo, Cybergym, Toolathlon and ALE, not SWE Pro; llm-stats' "DeepSeek-V4-Flash-Max 52.6" is the April Flash build |
| deepseek-v4-flash-0731 | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1427 (max) — migrate the key before using it |
| claude-sonnet-4-6 | sweBenchPro | 2026-09-22 | system card reports SWE-bench Verified and Multilingual only; not on Scale's public leaderboard |
| claude-sonnet-4-6 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| mach-1-additive-35b | sweBenchPro | 2026-09-22 | Syzygy publishes retention percentages only |
| mach-1-additive-35b | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| ling-2-6-1t | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| ling-2-6-1t | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gpt-oss-120b | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gpt-oss-20b | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| gpt-oss-20b | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| minimax-m2 | sweBenchPro | 2026-09-22 | MiniMax's HF card reports SWE-bench Verified, Multi-SWE-Bench and Multilingual, no SWE-bench Pro |
| minimax-m2 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| minimax-m2-5 | sweBenchPro | 2026-09-22 | MiniMax's HF card omits SWE-bench Pro; llm-stats' 55.4 attributed to MiniMax could not be traced to a primary table |
| minimax-m2-5 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| minimax-m3 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| seed-2-0-pro | sweBenchPro | 2026-09-22 | not in the Seed2.0 model card tables as previously read; not on Scale's leaderboard |
| seed-2-0-pro | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| seed-2-1-pro | sweBenchPro | 2026-09-22 | ByteDance published only qualitative "leading scores on SWE-Pro"; llm-stats' 57.5 is untraceable to a ByteDance table — **superseded 2026-11-13: filled (57.5)** |
| seed-2-1-pro | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| ernie-5-0 | sweBenchPro | 2026-09-22 | same |
| ernie-5-0 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| ernie-5-1 | sweBenchPro | 2026-09-22 | Baidu reported no SWE-bench Pro figure; not on Scale's leaderboard |
| ernie-5-1 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| nova-premier | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| nova-premier | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| nova-2-pro | sweBenchPro | 2026-09-22 | Amazon reported SWE-bench Verified only; not on Scale's leaderboard |
| nova-2-pro | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| command-a | sweBenchPro | 2026-09-22 | not on Scale's public-set leaderboard (25 models, checked 2026-09-22) or the SWE-Bench Pro paper's public-set table; lab never reported SWE-bench Pro |
| command-a | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| command-a-plus | sweBenchPro | 2026-09-22 | Cohere reported no SWE-bench variant |
| command-a-plus | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| muse-spark-1-2 | gpqaDiamond | 2026-09-22 | not published by Meta (launch material is agentic bar charts); AA's model page shows only Intelligence Index 40 and now marks the model deprecated in favour of 1.3 |
| muse-spark-1-2 | sweBenchPro | 2026-09-22 | Meta reported Terminal-Bench 2.1 inside Muse Code for 1.2 and no SWE-bench Pro figure (1.1 was the last with one); not on Scale's leaderboard |
| muse-spark-1-2 | hle | 2026-09-22 | same — AA folds HLE into its index without a per-eval figure; Meta published none |
| muse-spark-1-2 | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1482 (xhigh) — migrate the key before using it |
| muse-glimmer | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| gpt-5-6-cyber | sweBenchPro | 2026-09-22 | OpenAI published only cyber evals for this variant |
| gpt-5-6-cyber | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| nemotron-3-5-lightning | sweBenchPro | 2026-09-22 | NVIDIA's model card reports SWE-bench Verified only |
| nemotron-3-5-lightning | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| grok-4-6 | sweBenchPro | 2026-09-22 | xAI's card reports deepSwe, CursorBench, FrontierCode, SWE-Marathon and Terminal-Bench 3.0 but no SWE-bench Pro; not on Scale's public leaderboard; secondary coverage confirms the omission |
| qwen3-8-2-4t-a95b | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1597 — migrate the key before using it |
| gemini-3-7-flash | sweBenchPro | 2026-09-22 | Google's 3.7 Flash model card has no SWE-Bench Pro row (FrontierCode 1.1, DeepSWE v1.1, Terminal-bench 2.1/3.0, AutomationBench, GDPVal-AA v2 1525, Harvey, GDP.pdf, CharXiv, LVBench, MRCR, OSWorld-2.0, BioMysteryBench, LABBench2); DataCamp's 60.4% remains untraceable |
| gemini-3-7-flash | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1371 (high) — migrate the key before using it |
| qwen3-8-27b | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1409 (xhigh) — migrate the key before using it |
| glm-5-3 | sweBenchPro | 2026-09-22 | Z.ai's HF model card table (Terminal-Bench 2.1/3.0, DeepSWE v1.1, CyberGym, ExploitGym, HLE w/ tools, Toolathlon, AutomationBench, ALE-CLI) has no SWE-bench Pro row; not on Scale's leaderboard |
| glm-5-3 | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1646 (max) — migrate the key before using it |
| ornith-1-5-397b | lmarenaElo | 2026-09-22 | no Ornith listing on arena.ai's text leaderboard (402 models, 2026-09-13 update) |
| ornith-1-5-397b | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| ornith-1-5-397b | arcAgi2 | 2026-09-22 | not in ARC Prize's results index; HF model card has no ARC-AGI row |
| ornith-1-5-397b | maxOutput | 2026-09-22 | HF model card states only a 131,072-token generation limit used in its own evaluation runs, not a documented serving cap; no hosted API exists |
| ornith-1-5-397b | knowledgeCutoff | 2026-09-22 | not stated in the HF model card |
| glm-5-3-flash | gpqaDiamond | 2026-09-22 | not in Z.ai's launch table or HF card; the single-source "91.2" AA claim in earlier notes still could not be corroborated on AA's model page (Intelligence Index 42 only) |
| glm-5-3-flash | sweBench | 2026-09-22 | Z.ai reports DeepSWE v1.1 63.4, not SWE-bench Verified; no third-party Verified run found |
| glm-5-3-flash | sweBenchPro | 2026-09-22 | Z.ai's six-benchmark launch table (DeepSWE v1.1, AutomationBench, GDPval-AA v2, Terminal Bench 2.1, Toolathlon, multimodal) has no SWE-bench Pro row; HF card footnotes name the benchmark but no figure is readable; not on Scale's leaderboard |
| glm-5-3-flash | hle | 2026-09-22 | only "HLE w/ tools 55.3" circulates (Qubrid/eesel relaying Z.ai); no no-tools figure, and the tracked cell records no-tools scores |
| glm-5-3-flash | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1641 — migrate the key before using it |
| glm-5-3-flash | arcAgi2 | 2026-09-22 | no GLM-5.3-Flash entry in ARC Prize's results index (17 systems as of 2026-09-22) — **superseded 2026-11-13: filled (65.8)** |
| glm-5-3-flash | knowledgeCutoff | 2026-09-22 | not stated in the HF model card, Z.ai launch coverage, or AA's model page |
| hy4-preview | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| deepseek-v4-pro-0813 | sweBenchPro | 2026-09-22 | DeepSeek's 0813 table (Terminal-Bench 2.1, DeepSWE, NL2Repo, CyberGym, AutomationBench) omits SWE Pro; the HF V4-Pro card's 55.4 is the April V4-Pro-Max figure, already recorded on deepseek-v4 |
| deepseek-v4-pro-0813 | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1441 (max) — migrate the key before using it |
| motif-3 | sweBenchPro | 2026-09-22 | not in Motif's model-card table (SWE-bench Verified, Terminal-Bench 2.1, GPQA Diamond, τ²-Bench Telecom, AA-Omniscience) |
| motif-3 | gdpvalAA | 2026-09-22 | not on Artificial Analysis' GDPval-AA board (now v2.1) and no v2 rating ever published; older/uncovered model |
| qwen3-8-flash-next | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1612 — migrate the key before using it |
| deepseek-v4-flash-vision-exp | sweBenchPro | 2026-09-22 | DeepSeek's eleven-benchmark launch table has no SWE-bench Pro row |
| deepseek-v4-flash-vision-exp | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1534 (max) — migrate the key before using it |
| qwen3-8-max-0902 | sweBenchPro | 2026-09-22 | Qwen's 0902 table (Terminal-Bench 3.0, DeepSWE 1.1, NL2Repo, ProgramBench, SWE-Marathon, CoWorkBench, JobBench, Toolathlon) has no SWE-bench Pro row; llm-stats' "Qwen3.8 Max 67.7" is the August build |
| qwen3-8-max-0902 | gdpvalAA | 2026-09-22 | Artificial Analysis' board has moved to GDPval-AA v2.1 (rescaled — Fable 5.1 max reads 1735 there against the 1853 v2 figure on record), and no v2 rating for this model is retrievable; not filled to avoid mixing scales. v2.1 rating seen 2026-09-22: 1668 — migrate the key before using it |
| qwen3-8-omni-flash | knowledgeCutoff | 2026-09-20 | not stated in launch coverage; one third-party listing's "Apr 2024" appears to describe the earlier Qwen3-Omni line, not this checkpoint, so rejected as unreliable rather than used |
| qwen3-8-omni-flash | mmluPro | 2026-09-20 | not reported by Alibaba for this checkpoint in any source read this session |
| qwen3-8-omni-flash | sweBench | 2026-09-20 | Alibaba reports SWE-bench Pro (63.3, recorded), not SWE-bench Verified, for this checkpoint |
| qwen3-8-omni-flash | terminalBench | 2026-09-20 | not reported by Alibaba for this checkpoint |
| qwen3-8-omni-flash | aime | 2026-09-20 | not reported by Alibaba for this checkpoint |
| qwen3-8-omni-flash | hle | 2026-09-20 | not reported by Alibaba for this checkpoint |
| qwen3-8-omni-flash | lmarenaElo | 2026-09-20 | no arena.ai text-leaderboard listing found for this checkpoint at launch |
| qwen3-8-omni-flash | gdpvalAA | 2026-09-20 | no Artificial Analysis coverage found for this checkpoint; a 1743 figure found elsewhere is for the separate Qwen3.8-Flash-Next model, not used here |
| qwen3-8-omni-flash | arcAgi2 | 2026-09-20 | not reported by Alibaba and no independent leaderboard listing found |
| qwen3-8-omni-flash | costPerTask | 2026-09-20 | no Artificial Analysis Intelligence Index measurement found for this checkpoint |
| qwen3-8-omni-flash | speed | 2026-09-20 | no Artificial Analysis speed measurement found for this checkpoint |
New-model-release sweep on 2026-09-22 (window widened to 2026-09-11 through 2026-09-22), scoped to `atria-dawn-preview`, `kimi-k2-8-preview`, `step-5-preview` and `grok-4-7`. Sources read directly: x.ai/news/grok-4-7, docs.x.ai (models page and grok-4.7 card), artificialanalysis.ai (models leaderboard, grok-4-7 / grok-4-7-high / step-5 model pages, gdpval-aa, humanitys-last-exam and gpqa-diamond evaluation pages), arena.ai text leaderboard (last updated 2026-09-13), arcprize.org/leaderboard (table did not render), StepFun's X announcement (via fxtwitter), platform.stepfun.ai model and pricing docs, CellCog's transcription of StepFun's table, huggingface.co/internlm/Atria-Dawn-Preview, github.com/atria-asi/Atria-Dawn-Preview, arxiv.org/abs/2609.15818, api.atria-asi.ai, llmgateway.io, kimi.com/code docs (what's-new and models pages), platform.kimi.ai pricing, the-decoder, orcarouter, byteiota, forum.cursor.com. Note for the maintainer: Artificial Analysis has replaced GDPval-AA v2 with v2.1 (Intelligence Index v4.3.2) and the Elo scale moved (Grok 4.6 1753 on v2 vs 1632 on v2.1; Claude Fable 5.1 1853 vs 1735; Kimi K3 1668 vs 1524), so `gdpvalAA` — defined in benchmarks.json as v2 — can no longer be filled for new models from AA's live board; the v2.1 figures below are in each model's notes pending a decision on re-keying.
| atria-dawn-preview | gpqaDiamond / hle / sweBench / lmarenaElo / arcAgi2 / mmluPro / aime | 2026-09-22 | not in the model card's 16-benchmark table (which reports SWE-bench Pro, Terminal-Bench 2.1 and agentic/discovery suites instead); no Artificial Analysis page, no arena.ai listing, no ARC Prize entry surfaced |
| atria-dawn-preview | gdpvalAA | 2026-09-22 | the card's "GDPval" 1583 carries no version and its comparison-model figures (Claude Opus 5 1768, GPT-5.6 Sol 1682, Kimi K3 1611) match neither AA's v2 nor v2.1 boards — treated as the lab's own run, not recorded |
| atria-dawn-preview | pricing / costPerTask / speed | 2026-09-22 | api.atria-asi.ai publishes no price (Google sign-in, key issued in console); LLM Gateway serves it free at launch; no AA measurement |
| atria-dawn-preview | knowledgeCutoff | 2026-09-22 | not on the HF card, GitHub README, or arXiv abstract |
| kimi-k2-8-preview | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 / mmluPro / aime | 2026-09-22 | Moonshot has published no benchmark table or model card — only "performance close to K3"; not on AA, arena.ai or ARC Prize |
| kimi-k2-8-preview | pricing / costPerTask / maxOutput / knowledgeCutoff | 2026-09-22 | subscription-only through the kimi-for-coding alias; platform.kimi.ai pricing lists K3 and K2.7 Code but no K2.8; third-party gateway prices ($0.80-1 / $3.35-4) are unofficial and rejected |
| step-5-preview | hle | 2026-09-22 | StepFun's table lists 46.5% but its footnote says the HLE row is a with-tools row mixing text-only-subset and full-dataset runs; AA's HLE board excerpt did not include the model |
| step-5-preview | gdpvalAA | 2026-09-22 | StepFun's table shows 1571 with an unconfirmed version label (transcribed as "v2"); AA's live board gives 1566 on v2.1, which is not on the v2 scale this key records |
| step-5-preview | sweBench / sweBenchPro / terminalBench / lmarenaElo / arcAgi2 / mmluPro / aime | 2026-09-22 | StepFun reports DeepSWE v1.1 67.7, SWE-Marathon v1.1 72.7 and Terminal-Bench 4.0 33.3 instead of SWE-bench Verified/Pro or TB 2.1; no arena.ai listing; no ARC Prize entry surfaced |
| step-5-preview | knowledgeCutoff | 2026-09-22 | not in the X announcement, platform docs or llms.txt |
| grok-4-7 | gpqaDiamond / hle / sweBench / sweBenchPro / terminalBench / lmarenaElo / arcAgi2 / mmluPro / aime | 2026-09-22 | xAI's card reports only CursorBench 4.0, DeepSWE v1.1, EEBench, AA Briefcase, Terminal-Bench 4.0 (38.0%; AA measures 26%), Harvey Legal Agent and HealthBench Professional — none map to a tracked key and TB 4.0 is not comparable with 2.1; AA publishes only the composite index (46); arena.ai's board predates the release; no ARC Prize entry surfaced |
| grok-4-7 | gdpvalAA | 2026-09-22 | AA rates it 1694 (high) / 1695 (xhigh) on GDPval-AA v2.1 — a different scale from the v2 this key records (see sweep note) |
| grok-4-7 | costPerTask / speed | 2026-09-22 | AA lists both high and xhigh variants with pricing "--" and no speed or cost-per-task figures as of 2026-09-22; re-check |
| grok-4-7 | maxOutput | 2026-09-22 | docs.x.ai documents context, tiered pricing and rate limits but no output cap (same as 4.5 / 4.6) |
| claude-opus-5-5 | gpqaDiamond | 2026-09-23 | not in Anthropic's launch post or system card (GPQA dropped from official reporting); no Opus 5.5 variant on Artificial Analysis' gpqa-diamond leaderboard or Vals AI's model page as of 2026-09-23 |
| claude-opus-5-5 | sweBench | 2026-09-23 | Anthropic's system card reports SWE-bench Pro / Multilingual / Multimodal only; no SWE-bench Verified run on Vals AI or Scale's public board as of 2026-09-23 |
| claude-opus-5-5 | mmluPro | 2026-09-23 | not in the launch post or system card (only Global MMLU 94.3%); absent from Vals AI's page |
| claude-opus-5-5 | aime | 2026-09-23 | not published; Anthropic retired AIME from reporting |
| claude-opus-5-5 | lmarenaElo | 2026-09-23 | arena.ai's text leaderboard (2026-09-13 update) predates the release; no Opus 5.5 listing yet — re-check — **superseded 2026-10-06: Arena announced Claude Opus 5.5 (High) #1 on Text Arena at 1509±12 — filled** |
| claude-opus-5-5 | gdpvalAA | 2026-09-23 | Anthropic's system card reports 1846 on GDPval-AA v2.1 (max effort) — a different scale from the v2 this key records |
| claude-opus-5-5 | speed | 2026-09-23 | Artificial Analysis lists only a max-effort variant and shows "No data available" for output speed and first-answer latency on its model and providers pages as of 2026-09-23; re-check |
| gpt-6-sol | gpqaDiamond | 2026-09-23 | not in OpenAI's launch table (which uses AutomationBench, Agents' Last Exam, FrontierCode, DeepSWE, OSWorld only) and absent from Artificial Analysis' GPQA Diamond board and comparison pages; no system card was published |
| gpt-6-sol | sweBench | 2026-09-23 | OpenAI has not published SWE-bench Verified since February 2026; no launch-table or third-party figure |
| gpt-6-sol | sweBenchPro | 2026-09-23 | not on Scale's SWE-bench Pro public board as of 2026-09-23 (no GPT-6 or GPT-5.6 rows at all); OpenAI reports DeepSWE v1.1 68.8% instead |
| gpt-6-sol | terminalBench | 2026-09-23 | only Terminal-Bench 4.0 runs exist (AA 43–44% at max), not the tracked 2.1 — **superseded 2026-10-08: Vals AI Terminal-Bench 2.1 run, 83.15%; filled as 83.2 with provenance in notes** |
| gpt-6-sol | gdpvalAA | 2026-09-23 | AA rates it 1487 (max) / 1320 (medium) on GDPval-AA v2.1 — a different scale from the v2 this key records; migrate the key before using it |
| gpt-6-sol | arcAgi2 | 2026-09-23 | ARC Prize published a GPT-6 Luna results page on 2026-09-22 but none for Sol (arcprize.org/results index has no Sol entry); re-check — **superseded 2026-10-08: arcprize.org/results/openai-gpt-6-sol gives 89.6% at max; filled** |
| gpt-6-sol | mmluPro / aime | 2026-09-23 | retired benchmarks; not in OpenAI's launch table |
| gpt-6-luna | gpqaDiamond | 2026-09-23 | not in OpenAI's launch table and absent from Artificial Analysis' GPQA Diamond board and comparison pages; no system card was published |
| gpt-6-luna | sweBench | 2026-09-23 | OpenAI has not published SWE-bench Verified since February 2026; no launch-table or third-party figure |
| gpt-6-luna | sweBenchPro | 2026-09-23 | not on Scale's SWE-bench Pro public board as of 2026-09-23; OpenAI reports DeepSWE v1.1 66.6% instead |
| gpt-6-luna | terminalBench | 2026-09-23 | only a Terminal-Bench 4.0 run exists (AA 13% at max), not the tracked 2.1 |
| gpt-6-luna | lmarenaElo | 2026-09-23 | not on the arena.ai text board (last update 2026-09-13) the day after launch; re-check — **superseded 2026-11-13: filled (1441)** |
| gpt-6-luna | gdpvalAA | 2026-09-23 | AA rates it 1367 (max) / 1218 (medium) on GDPval-AA v2.1 — a different scale from the v2 this key records; migrate the key before using it |
| gpt-6-luna | mmluPro / aime | 2026-09-23 | retired benchmarks; not in OpenAI's launch table |
| laya | gpqaDiamond, sweBench, sweBenchPro, terminalBench, hle, lmarenaElo, gdpvalAA, arcAgi2, mmluPro, aime | 2026-09-23 | not applicable, not merely unpublished: Laya is a typed-decision encoder (ModernBERT/mmBERT + decision head) that cannot generate text, so no generative benchmark can be run on it; the model card and independent tests (orcarouter, flowtivity, eesel) report classification accuracy and calibration only |
| laya | maxOutput | 2026-09-23 | no output-token limit exists; output is a fixed set of typed values with probabilities, not a token stream |
| laya | pricing | 2026-09-23 | Convai publishes no API or price list; the only hosted route (impossibl, api.impossibl.com/v1/systemone) is a free third-party endpoint, so no base-tier per-token price can be recorded |
| laya | knowledgeCutoff | 2026-09-23 | not disclosed on the Hugging Face card, GitHub README, laya.convaiinnovations.com or the author's dev.to announcement; the ModernBERT/mmBERT backbones' pretraining dates are not a published cutoff for Laya |
| laya | costPerTask | 2026-09-23 | no Artificial Analysis coverage of Laya or any Convai Innovations model as of launch |
| mimo-v2-6-pro | gpqaDiamond, sweBench, sweBenchPro, arcAgi2, mmluPro, aime | 2026-09-24 | not in the Hugging Face card, tech report Table 3 or mimo.mi.com (the report's SWE-bench rows are for MiMo-V2.6-Distill-Qwen-9B only); not on Scale's SWE-bench Pro board or the ARC Prize leaderboard; AA's index v4.3.2 no longer includes GPQA |
| mimo-v2-6-pro | lmarenaElo | 2026-09-24 | not on the arena.ai text board (last update 2026-09-13, which predates the release); re-check — **superseded 2026-10-08: arena.ai text board now lists mimo-v2.6-pro at 1480 ±9; filled** |
| mimo-v2-6-pro | gdpvalAA | 2026-09-24 | 1673 on GDPval-AA v2.1 (Xiaomi Table 3 and AA's payload agree) — a different scale from the v2 this key records; migrate the key before using it |
| mimo-v2-6-pro | knowledgeCutoff | 2026-09-24 | unpublished on the HF card, tech report and AA (knowledgeCutoffDate null); the "December 2024" line on the mimo.mi.com model page is a sample system prompt, not a spec |
| mimo-v2-6-flash | gpqaDiamond, sweBench, sweBenchPro, hle, arcAgi2, mmluPro, aime | 2026-09-24 | not in the Hugging Face card, tech report Table 3 or mimo.mi.com; Artificial Analysis has no Flash listing so no independent HLE; not on Scale's SWE-bench Pro board or the ARC Prize leaderboard |
| mimo-v2-6-flash | lmarenaElo | 2026-09-24 | not on the arena.ai text board (last update 2026-09-13); re-check — **superseded 2026-11-13: filled (1448)** |
| mimo-v2-6-flash | gdpvalAA | 2026-09-24 | Xiaomi's Table 3 has no GDPval-AA entry for Flash and AA has not run it; the key also records v2 while AA now publishes v2.1 |
| mimo-v2-6-flash | costPerTask | 2026-09-24 | no Artificial Analysis listing for MiMo-V2.6-Flash as of launch week (AA payload carries only mimo-v2-6-pro); re-check |
| mimo-v2-6-flash | knowledgeCutoff | 2026-09-24 | unpublished on the HF card and tech report; the "December 2024" line on the mimo.mi.com model page is a sample system prompt |

Stats-filler sweep on 2026-09-24 (daily sweep, unattended). WebFetch was denied for every URL this session; findings rest on WebSearch excerpts of primary pages (artificialanalysis.ai model pages and the "Benchmarking Grok 4.7" article, arcprize.org results pages, arena.ai leaderboard/changelog and Arena's X posts), cross-checked across independent outlets (mixed-news, beri.net, OfficeChai). Every open cell on models released since 2026-03-24 was already in this ledger; only the re-check rows were revisited. One fill: `grok-4-7` costPerTask $2.73 at high (AA's high-effort page; xhigh $3.74 recorded in notes). The arena.ai Text Arena board is still on its 2026-09-13 update (402 models, 8,146,274 votes) and Arena's own X post says Opus 5.5 is in Battle Mode for Text but not yet ranked, so every lmarenaElo re-check row above (claude-opus-5-5, gpt-6-sol, gpt-6-luna, mimo-v2-6-pro, mimo-v2-6-flash, grok-4-7, step-5-preview, kimi-k2-8-preview, qwen3-8-omni-flash, atria-dawn-preview, fugu-max, fugu-ultra-v2, hy4-preview) stands unchanged — re-check once the board's update date moves past 2026-09-13.

| model-id | field | checked | reason |
|---|---|---|---|
| gemini-3-8-flash | arcAgi2 | 2026-09-24 | re-checked three weeks after launch: arcprize.org/results still lists Gemini 3.7 Flash (84.6%, $0.25/task) as the newest Google Flash entry and no google-gemini-3-8-flash page surfaces in search; not on the ARC Prize leaderboard — re-check — **superseded 2026-10-08: ARC Prize results page now gives 89.2% at high effort; filled** |
| gpt-6-sol | arcAgi2 | 2026-09-24 | re-checked: ARC Prize's results index still carries GPT-6 Astra and GPT-6 Luna pages but no openai-gpt-6-sol page; the only "Sol" ARC results in circulation are GPT-5.6 Sol's (92%, $1.44/task) — re-check — **superseded 2026-10-08: arcprize.org/results/openai-gpt-6-sol gives 89.6% at max; filled** |
| mimo-v2-6-flash | costPerTask | 2026-09-24 | re-checked: Artificial Analysis still has no MiMo-V2.6-Flash model page (only mimo-v2-6-pro and the February MiMo-V2-Flash listing), so no Intelligence Index cost-per-task figure exists — re-check |

New-model release run on 2026-10-01 (Gemini 4 Argon, GPT-6.1 Sol). Sources: Google's launch blog and evaluation PDF, OpenAI's model docs (developers.openai.com; the openai.com announcement returned 403 to fetch), Artificial Analysis model and comparison pages, the arena.ai text board (2026-09-30 update, 410 models) and its changelog, the arcprize.org results index. Also resolved: `gpt-6-sol` lmarenaElo filled at 1456 from the 2026-09-30 board ("gpt-6-sol-max", rank 66), and its 2026-09-23 re-check row removed.

| model-id | field | checked | reason |
|---|---|---|---|
| gemini-4-argon | gpqaDiamond | 2026-10-01 | not in Google's evaluation PDF and not shown on Artificial Analysis' model or comparison pages |
| gemini-4-argon | sweBench / sweBenchPro | 2026-10-01 | Google reports DeepSWE v1.1 77.9% and FrontierSWE v2 55.0% instead; no SWE-bench Verified or Pro figure anywhere primary |
| gemini-4-argon | terminalBench | 2026-10-01 | only Terminal-Bench 4.0 exists (Google 57.4%, AA 57%), not the tracked 2.1 |
| gemini-4-argon | gdpvalAA | 2026-10-01 | AA rates it 1611 (high) on GDPval-AA v2.1 — a different scale from the v2 this key records; migrate the key before using it |
| gemini-4-argon | arcAgi2 | 2026-10-01 | not on arcprize.org/results the day after launch; restricted rollout — re-check — **superseded 2026-10-27: ARC Prize verified result published — filled** |
| gemini-4-argon | contextWindow | 2026-10-01 | Google has not disclosed the input context window; AA's "1M" is not an official figure — re-check once a Gemini API model page exists — **superseded 2026-10-15: Gemini 4 Argon went GA on 2026-10-13; the Gemini API model page gives a unified 1,048,576-token window (filled)** |
| gemini-4-argon | knowledgeCutoff | 2026-10-01 | not stated in Google's announcement; no model card published — re-check — **superseded 2026-10-15: the DeepMind model card now states a March 2026 cutoff (filled as 2026-03)** |
| gemini-4-argon | mmluPro / aime | 2026-10-01 | retired benchmarks; not in Google's table |
| gpt-6-1-sol | gpqaDiamond | 2026-10-01 | not in OpenAI's launch material or on AA's pages; an 88% figure on aggregator sites is untraceable to a primary source |
| gpt-6-1-sol | sweBench / sweBenchPro | 2026-10-01 | OpenAI reports DeepSWE v1.1 instead; not on Scale's SWE-bench Pro board |
| gpt-6-1-sol | terminalBench | 2026-10-01 | only Terminal-Bench 4.0 (AA 56% max) and Terminal-Bench Science 0.1 exist, not the tracked 2.1 |
| gpt-6-1-sol | lmarenaElo | 2026-10-01 | gpt-6.1-sol-max was added to Arena's Agent Arena on 2026-09-30 but has no row on the text board (2026-09-30 update) — re-check — **superseded 2026-11-13: filled (1481)** |
| gpt-6-1-sol | gdpvalAA | 2026-10-01 | AA rates it 1575 (max) on GDPval-AA v2.1 — a different scale from v2; migrate the key before using it |
| gpt-6-1-sol | arcAgi2 | 2026-10-01 | no arcprize.org results page; a 27% figure on aggregator sites is untraceable to ARC Prize — re-check — **superseded 2026-10-08: arcprize.org/results/openai-gpt-6-1-sol gives 94.2% at max; filled** |
| gpt-6-1-sol | mmluPro / aime | 2026-10-01 | retired benchmarks; not in OpenAI's launch material |
| gemini-4-argon | hle | 2026-10-01 | no HLE row in Google's evaluation PDF; AA's comparison page shows 57% (high), but AA runs a 2,158-question text-only subset and its methodology doesn't state the tool setting, so the configuration can't be pinned to a primary source. Left null — fill if Google publishes a no-tools figure |
| gpt-6-1-sol | hle | 2026-10-01 | not in OpenAI's launch material; AA's comparison page shows 53% (max) on the same unstated-tools 2,158-question subset. Left null for the same reason as gemini-4-argon |
| gpt-6-sol | hle | 2026-10-01 | OpenAI published no HLE figure; the former value 48 was AA's max-effort run on its 2,158-question text-only subset with an unstated tool setting, so it was nulled for the same reason as gemini-4-argon |
| ling-3-1-flash | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / arcAgi2 | 2026-10-01 | Ant's launch post reports only GDPval-AA v2.1, FrontierSWE and HealthBench Professional; no tracked benchmark published, no third-party evaluation yet |
| ling-3-1-flash | gdpvalAA | 2026-10-01 | Ant reports GDPval-AA v2.1 Elo 1673, but the key records v2; kept in notes. AA has no Ling-3.1-flash page yet (404) — re-check for a v2 figure |
| ling-3-1-flash | lmarenaElo | 2026-10-01 | not listed on LMArena at launch |
| ling-3-1-flash | pricing | 2026-10-01 | two-week free trial only ($0 on Novita/Vercel/Command Code); no list price — left null, not $0. Re-check when the trial ends (~2026-10-14) |
| ling-3-1-flash | costPerTask | 2026-10-01 | Artificial Analysis has not run the Intelligence Index on it (model page 404) |
| ling-3-1-flash | knowledgeCutoff | 2026-10-01 | not published by Ant or the provider listings |
| ling-3-1-flash | mmluPro / aime | 2026-10-01 | retired benchmarks; not in Ant's launch material |

New-model release protocol, 2026-10-05: Kolibri-1 (Aleph Alpha).

| model-id | field | checked | reason |
|---|---|---|---|
| kolibri-1 | sweBenchPro, gdpvalAA, arcAgi2 | 2026-10-05 | not in the Hugging Face model card or the launch post's benchmark tables; no third-party run found |
| kolibri-1 | lmarenaElo | 2026-10-05 | not on the arena.ai text board two days after release; re-check |
| kolibri-1 | costPerTask | 2026-10-05 | no Artificial Analysis listing as of 2026-10-04 (per launch coverage) and none found; re-check |
| kolibri-1 | pricing | 2026-10-05 | open weights only; no Aleph Alpha API SKU and no OpenRouter listing, so no per-token price exists |
| kolibri-1 | maxOutput | 2026-10-05 | unpublished on the model card and launch post; the card's max_tokens=1024 is a pre-training eval setting, not an output limit |

New-model-release research on 2026-10-04, scoped to `claude-sonnet-5-5`. Sources checked: anthropic.com/claude-sonnet-5-5 (official announcement, fetched directly), platform.claude.com/docs/en/models/sonnet-5-5/overview, /whats-new-sonnet-5-5 and /migration-guide (fetched directly), Artificial Analysis model pages (relayed via WebSearch — direct fetch EGRESS_BLOCKED), vals.ai/models/anthropic_claude-sonnet-5-5 (relayed via WebSearch — direct fetch EGRESS_BLOCKED), arena.ai text leaderboard (relayed via WebSearch), ARC Prize results (relayed via WebSearch). The system card PDF (www-cdn.anthropic.com) and benchlm.ai/llm-stats.com/kingy.ai/codersera.com were all EGRESS_BLOCKED all session; findings on those rest on WebSearch-synthesized excerpts, cross-checked across at least two independent outlets where possible.

| model-id | field | checked | reason |
|---|---|---|---|
| claude-sonnet-5-5 | mmluPro | 2026-10-04 | Anthropic has stopped reporting MMLU-Pro in system cards; vals.ai lists its MMLU-Pro row as "Coming soon" |
| claude-sonnet-5-5 | gpqaDiamond | 2026-10-04 | not reported by Anthropic; vals.ai lists its GPQA Diamond row as "Coming soon" |
| claude-sonnet-5-5 | sweBench | 2026-10-04 | Anthropic's system card reports SWE-bench Pro (81.3%) instead of SWE-bench Verified; no official Verified figure found |
| claude-sonnet-5-5 | terminalBench | 2026-10-04 | Anthropic's own headline figure is Terminal-Bench **4.0** (70.6%), not the tracked 2.1 version; vals.ai's independent-harness page covers Terminal-Bench 4.0 and Terminal-Bench Science for this model but not 2.1 — no comparable figure found — **superseded 2026-10-08: Vals AI Terminal-Bench 2.1 run (83.15%, high effort) accepted as third-party with provenance, same as gpt-6-astra; filled** |
| claude-sonnet-5-5 | aime | 2026-10-04 | not reported; Anthropic has moved off AIME in its 5.x-era system cards |
| claude-sonnet-5-5 | arcAgi2 | 2026-10-04 | not found on ARC Prize's verified-results pages or any tracker checked as of one week post-launch |
| claude-sonnet-5-5 | terminalBench | 2026-10-05 | re-checked: 83.2 circulating for Terminal-Bench 2.1 is Vals AI's third-party run (83.15%, high effort), not a primary source; tbench.ai's 2.1 leaderboard doesn't list Sonnet 5.5 |
| mistral-large-4 | gpqaDiamond | 2026-10-07 | not in Mistral's announcement (mistral.ai/news/mistral-large-4) or docs page; Artificial Analysis lists GPQA as null for this model |
| mistral-large-4 | sweBench | 2026-10-07 | Mistral reported DeepSWE v1.1 and SWE-Atlas-QnA, not SWE-bench Verified (announcement read directly) |
| mistral-large-4 | sweBenchPro | 2026-10-07 | not in the announcement; Mistral says additional benchmarks come with the weights by end of October |
| mistral-large-4 | terminalBench | 2026-10-07 | Mistral's figure is Terminal-Bench 4 (28.3%) and AA's is Terminal-Bench 4.0 (26.8%); AA lists terminalBench21 as null — no 2.1 figure — **superseded 2026-11-13: filled (90.2)** |
| mistral-large-4 | lmarenaElo | 2026-10-07 | not on arena.ai's text leaderboard one day into the preview; re-check — **superseded 2026-11-13: filled (1420)** |
| mistral-large-4 | gdpvalAA | 2026-10-07 | Artificial Analysis lists GDPval-AA v2.1 (1424), not the tracked v2; kept in notes |
| mistral-large-4 | arcAgi2 | 2026-10-07 | no ARC Prize entry found |
| mistral-large-4 | mmluPro | 2026-10-07 | retired key; not reported |
| mistral-large-4 | aime | 2026-10-07 | retired key; not reported |
| mistral-large-4 | maxOutput | 2026-10-07 | docs.mistral.ai/models/mistral-large-4-0 read directly: shows context (1M) but no max-output value; announcement silent |
| mistral-large-4 | knowledgeCutoff | 2026-10-07 | absent from the announcement and docs model page; Artificial Analysis lists knowledgeCutoffDate null |
| mistral-large-4 | hle | 2026-10-07 | not reported by Mistral; AA's 35.0% is its own text-only-subset run with an unstated tool setting, nulled for the same reason as gemini-4-argon |
| muse-wonder | gpqaDiamond | 2026-10-13 | not in Meta's launch table (dev.meta.ai/models/muse-wonder), blog or model card; Artificial Analysis lists gpqa null |
| muse-wonder | sweBench | 2026-10-13 | Meta reports DeepSWE 1.1, SWE-Marathon and ProgramBench instead of SWE-bench Verified |
| muse-wonder | sweBenchPro | 2026-10-13 | not reported by Meta; not on AA's model page |
| muse-wonder | terminalBench | 2026-10-13 | Meta's and AA's figure is Terminal-Bench 4.0 (52.0%); AA lists terminalBench21 null — no 2.1 figure |
| muse-wonder | hle | 2026-10-13 | not reported by Meta; AA's 50.1% is its own text-only-subset run with an unstated tool setting, nulled as for gemini-4-argon |
| muse-wonder | lmarenaElo | 2026-10-13 | no arena.ai text-leaderboard listing found one day after launch (arena.ai returned 403 to fetches; searches found none); re-check |
| muse-wonder | gdpvalAA | 2026-10-13 | AA lists GDPval-AA v2.1 (1770), not the tracked v2; kept in notes |
| muse-wonder | arcAgi2 | 2026-10-13 | no ARC Prize entry found |
| muse-wonder | mmluPro | 2026-10-13 | retired key; not reported |
| muse-wonder | aime | 2026-10-13 | retired key; not reported |
| muse-wonder | maxOutput | 2026-10-13 | dev.meta.ai/docs/models, the model page and model card give context (1,048,576) but no max-output value; OpenRouter's 943,718 is not an official figure |
| muse-wonder | knowledgeCutoff | 2026-10-13 | absent from the blog, model card and docs; AA lists knowledgeCutoffDate null |
| muse-wonder-full | gpqaDiamond | 2026-10-13 | not in Meta's launch table, blog or model card; AA lists gpqa null |
| muse-wonder-full | sweBench | 2026-10-13 | Meta reports DeepSWE 1.1, SWE-Marathon and ProgramBench instead of SWE-bench Verified |
| muse-wonder-full | sweBenchPro | 2026-10-13 | not reported by Meta; not on AA's model page |
| muse-wonder-full | terminalBench | 2026-10-13 | Meta's and AA's figure is Terminal-Bench 4.0 (57.1%); AA lists terminalBench21 null — no 2.1 figure |
| muse-wonder-full | hle | 2026-10-13 | not reported by Meta; AA's 53.6% is its own text-only-subset run with an unstated tool setting, nulled as for gemini-4-argon |
| muse-wonder-full | lmarenaElo | 2026-10-13 | no arena.ai listing found; subscription-only in Muse Code, so an Arena listing may never appear |
| muse-wonder-full | gdpvalAA | 2026-10-13 | AA lists GDPval-AA v2.1 (1857), not the tracked v2; kept in notes |
| muse-wonder-full | arcAgi2 | 2026-10-13 | no ARC Prize entry found |
| muse-wonder-full | mmluPro | 2026-10-13 | retired key; not reported |
| muse-wonder-full | aime | 2026-10-13 | retired key; not reported |
| muse-wonder-full | pricing | 2026-10-13 | no per-token price: dev.meta.ai lists "-" for muse-wonder-full-1.0; access only via Muse Code Power ($50/mo) and Maximum ($200/mo) plans |
| muse-wonder-full | costPerTask | 2026-10-13 | AA's launch article: "not priced per token, so no Cost per Task figure is available" |
| muse-wonder-full | maxOutput | 2026-10-13 | not published anywhere by Meta |
| muse-wonder-full | knowledgeCutoff | 2026-10-13 | absent from the blog, model card and docs; AA lists knowledgeCutoffDate null |

Stats-filler sweep on 2026-10-06 (daily sweep, unattended). WebFetch was denied for every URL; findings rest on WebSearch excerpts of arena.ai and Arena's X posts, arcprize.org and ARC Prize's X posts, vals.ai model/benchmark pages, and launch coverage. Every open cell on models released since 2026-09-01 was already in this ledger; only re-check rows were revisited. Fills: claude-opus-5-5 lmarenaElo 1509 (Arena's own post, "Opus 5.5 (High)"), gpt-6-astra terminalBench 87.3 (Vals AI TB 2.1, max).

| model-id | field | checked | reason |
|---|---|---|---|
| gpt-6-1-sol | arcAgi2 | 2026-10-06 | ARC Prize's own X post (x.com/arcprize/status/2105391846067249649) gives ARC-AGI-2 94.2% at $0.25/task but names no reasoning effort, and no arcprize.org/results/openai-gpt-6-1-sol page surfaced to show the per-effort breakdown; this site records max effort, and ARC's headline is not always the max-effort run (Opus 5.5's headline 93.3% was high; max is 91.7%) — re-check for the results page |
| gpt-6-1-sol | lmarenaElo | 2026-10-06 | Arena has published Agent Arena (#5) and Code Arena: WebDev results for GPT-6.1 Sol (Max) but no text-board figure; Arena's 2026-10-01 post said text scores were "coming soon" — re-check — **superseded 2026-11-13: filled (1481)** |
| gpt-6-sol | terminalBench | 2026-10-06 | conflicting: one search excerpt of vals.ai/models/openai_gpt-6-sol gives Terminal-Bench 2.1 83.15% (#6/73), but the same 83.15% is credited to Claude Sonnet 5.5 on vals.ai/models/anthropic_claude-sonnet-5-5; excerpts can't settle which is right — re-check with direct page access |
| gpt-6-luna | lmarenaElo | 2026-10-06 | re-checked: Arena has published Agent Arena (#23) and Code Arena: WebDev (1593) figures for GPT-6 Luna (Max) but no text-board score — re-check — **superseded 2026-11-13: filled (1441)** |
| mimo-v2-6-pro | lmarenaElo | 2026-10-06 | re-checked: one search summary gave a text-arena score of 1480 but tied it to no source page; Arena's own posts cover only Code Arena: WebDev (1628, AutoEval) and Agent Arena — unverified, re-check |
| kolibri-1 | lmarenaElo | 2026-10-06 | re-checked: no arena.ai listing or Arena post found |
| gemini-4-argon | contextWindow | 2026-10-06 | re-checked: Google still has not published an input context window (coverage stresses only the 1M *output* limit); AA's 1M remains unofficial and no Gemini API model page exists — re-check |
| gemini-4-argon | knowledgeCutoff | 2026-10-06 | re-checked: still no model card; third-party pages state the cutoff is unpublished |
| gemini-4-argon | arcAgi2 | 2026-10-06 | re-checked: no ARC Prize result or post found — **superseded 2026-10-27: ARC Prize verified result published — filled** |
| claude-sonnet-5-5 | arcAgi2 | 2026-10-06 | re-checked: ARC Prize has posted Opus 5.5 (93.3% high) but nothing for Sonnet 5.5 |
| grok-4-7 | arcAgi2 / lmarenaElo / terminalBench | 2026-10-06 | re-checked: ARC Prize pages exist for Grok 4.5 and 4.6 only; no arena text listing; not on Vals' TB 2.1 board (Vals no longer runs 2.1 on new releases) |
| step-5-preview | terminalBench | 2026-10-06 | DataLearner/BenchLM claim "Terminal-Bench v2.1 85.0%", but StepFun's launch table lists Terminal-Bench 4.0 33.3% and no 2.1 row; the tracker figure has no traceable primary or leaderboard source — rejected |
| clef | all benchmarks | 2026-10-06 | not applicable, not merely unpublished: Clef is a typed-decision model that cannot generate text; Cloudflare's 48.0 GPQA Diamond is a decision-format run in its Decision Index suite, not comparable with generative scores |
| clef | pricing.outputPerMTok | 2026-10-06 | Workers AI model page lists only an input rate ($0.24/M, 21,818 neurons); press says output is unbilled but no Cloudflare page seen states it (WebFetch denied; search excerpts only) |
| clef | maxOutput | 2026-10-06 | no output-token limit exists; output is typed probabilities, not a token stream |
| clef | knowledgeCutoff | 2026-10-06 | not disclosed on the blog, changelog, Workers AI page or Hugging Face card |
| clef | costPerTask | 2026-10-06 | no Artificial Analysis coverage as of launch |
| clef-flash | all benchmarks | 2026-10-06 | not applicable, not merely unpublished: typed-decision model that cannot generate text; Cloudflare's 51.0 GPQA Diamond is a decision-format run, not comparable |
| clef-flash | pricing.outputPerMTok | 2026-10-06 | Workers AI lists only an input rate ($0.09/M, 8,182 neurons); no official output rate seen |
| clef-flash | maxOutput | 2026-10-06 | no output-token limit exists; output is typed probabilities, not a token stream |
| clef-flash | knowledgeCutoff | 2026-10-06 | not disclosed on the blog, changelog, Workers AI page or Hugging Face card |
| clef-flash | costPerTask | 2026-10-06 | no Artificial Analysis coverage as of launch |
| strands-decider-2b | all benchmarks | 2026-10-06 | not applicable, not merely unpublished: typed-decision model that cannot generate text; AWS reports JevBench accuracy and calibration only |
| strands-decider-2b | contextWindow | 2026-10-06 | AWS evaluates at 4,096 tokens (results also at 3,072) but publishes no maximum on the blog, Hugging Face card or GitHub README |
| strands-decider-2b | pricing | 2026-10-06 | no hosted API or price from AWS; weights only |
| strands-decider-2b | maxOutput | 2026-10-06 | no output-token limit exists; output is typed probabilities, not a token stream |
| strands-decider-2b | knowledgeCutoff | 2026-10-06 | not disclosed; Qwen3.5-2B-Base pretraining is not a published cutoff for the adapter |
| strands-decider-2b | costPerTask | 2026-10-06 | no Artificial Analysis coverage as of launch |
| claude-sonnet-5-5 | terminalBench | 2026-10-05 | re-checked: 83.2 circulating for Terminal-Bench 2.1 is Vals AI's third-party run (83.15%, high effort), not a primary source; tbench.ai's 2.1 leaderboard doesn't list Sonnet 5.5 — **superseded 2026-10-08: Vals AI Terminal-Bench 2.1 run (83.15%, high effort) accepted as third-party with provenance, same as gpt-6-astra; filled** |

Daily sweep 2026-10-08 (unattended; WebFetch denied except AWS and Claude docs, so the rest rests on WebSearch excerpts of arena.ai, arcprize.org, vals.ai, artificialanalysis.ai and anthropic.com).

| model-id | field | checked | reason |
|---|---|---|---|
| claude-haiku-5-5 | mmluPro, gpqaDiamond, sweBench, aime | 2026-10-08 | not in Anthropic's launch material; Anthropic has stopped reporting these in 5.x-era cards |
| claude-haiku-5-5 | sweBenchPro | 2026-10-08 | the research agent quoted 64.8% from a system-card excerpt, but two anthropic.com-scoped searches surfaced the HLE figure and not this one; left null until the system card PDF can be read — re-check — **superseded 2026-11-13: filled (64.8)** |
| claude-haiku-5-5 | terminalBench | 2026-10-08 | Anthropic's figure is Terminal-Bench 4.0, not the tracked 2.1; no 2.1 run found |
| claude-haiku-5-5 | gdpvalAA | 2026-10-08 | only a GDPval-AA v2.1 figure is reported; the tracked key is v2 |
| claude-haiku-5-5 | lmarenaElo | 2026-10-08 | not on the arena.ai text board one day after launch — re-check — **superseded 2026-11-13: filled (1421)** |
| claude-haiku-5-5 | arcAgi2 | 2026-10-08 | no arcprize.org results page one day after launch — re-check — **superseded 2026-10-27: ARC Prize verified result published — filled** |
| gpt-6-1-sol | lmarenaElo | 2026-10-08 | conflicting: excerpts attribute "gpt-6.1-sol-max 1483 ±11" to both the default and the no-style-control text board, and a mirror shows 1445.6; default-board figure not pinned — re-check — **superseded 2026-11-13: filled (1481)** |
| gpt-6-luna | lmarenaElo | 2026-10-08 | arena.ai's changelog says gpt-6-luna-max joined the Text Arena (2026-09-30), but only a Coding-category score surfaced — re-check — **superseded 2026-11-13: filled (1441)** |
| grok-4-7 | lmarenaElo | 2026-10-08 | arena.ai's changelog says grok-4.7-xhigh joined the Text Arena (2026-09-30), but no score surfaced — re-check — **superseded 2026-11-13: filled (1443)** |
| kolibri-1 | lmarenaElo | 2026-10-08 | still no Kolibri listing on arena.ai five days after release — re-check |
| gemini-4-argon | contextWindow, knowledgeCutoff | 2026-10-08 | re-checked: Google still publishes no model card, context or cutoff (Fairwind-only access) — re-check at broader rollout |
| gemini-4-argon | arcAgi2 | 2026-10-08 | re-checked: no arcprize.org results page for Argon — **superseded 2026-10-27: ARC Prize verified result published — filled** |
| claude-sonnet-5-5 | arcAgi2 | 2026-10-08 | re-checked: ARC Prize has posted Opus 5.5 but no Sonnet 5.5 results page |

New-model release protocol, 2026-10-09 sweep: Beam (Reflection AI), d1-3B and d1-omni-600M (Liquid AI). WebFetch denied all session; sources are WebSearch excerpts.

| model-id | field | checked | reason |
|---|---|---|---|
| beam | pricing | 2026-10-09 | waitlisted API beta; no per-token price on reflection.ai or developers.reflection.ai — **superseded 2026-10-19: OpenRouter listing ($0.25/$1.00) recorded; Reflection's own price still unpublished** |
| beam | costPerTask | 2026-10-09 | no Artificial Analysis listing found — **superseded 2026-10-19: Artificial Analysis now lists $0.57/task** |
| beam | lmarenaElo | 2026-10-09 | not on the arena text board four days after launch; re-check |
| beam | gdpvalAA / arcAgi2 / mmluPro | 2026-10-09 | not in Reflection's launch table; no third-party run found |
| beam | contextWindow / maxOutput | 2026-10-09 | docs give "256K" / "128K" only; recorded as 256000 / 128000 — replace with exact counts if the docs or model card publish them — **superseded 2026-10-19: model card gives 1M context; maxOutput stays 128000 from the API docs** |
| d1-3b | pricing / costPerTask / knowledgeCutoff / maxOutput | 2026-10-09 | weights-only checkpoint with no hosted price; decision model (no output tokens); no cutoff published |
| d1-omni-600m | pricing / costPerTask / knowledgeCutoff / maxOutput | 2026-10-09 | same as d1-3b |
Stats-filler sweep on 2026-10-13 (re-check of "re-check" rows from 2026-09-22 → 10-07). WebFetch was denied for every URL this session; findings rest on WebSearch excerpts of arena.ai/company/leaderboard-changelog, arcprize.org/results, artificialanalysis.ai, vals.ai, epoch.ai, benchlm.ai and secondary coverage. Cells already in open PR #49 were not re-researched.

| model-id | field | checked | reason |
|---|---|---|---|
| claude-opus-5-5 | lmarenaElo | 2026-10-13 | now listed on arena.ai's text board as claude-opus-5.5-high, but the only scores seen are secondary and they disagree. 1509 ±12 comes from cryptobriefing.com and remio.ai, relaying Arena's X post of 2026-09-26. 1507 ±8 is attributed to the 2026-10-08 board update. Arena's changelog dates the Text Arena addition to 2026-10-01, which doesn't fit a 09-26 debut. Left null; a direct read of arena.ai/leaderboard/text would settle it |
| gpt-6-luna | lmarenaElo | 2026-10-13 | arena.ai changelog (excerpt) confirms gpt-6-luna-max was added to the Text Arena (undated entry, late Sept or early Oct), but no score surfaced in any excerpt. Only Agent Arena (#23) and Coding-category figures found. Re-check with a direct read — **superseded 2026-11-13: filled (1441)** |
| grok-4-7 | lmarenaElo | 2026-10-13 | arena.ai changelog (excerpt) confirms grok-4.7-xhigh was added to the Text Arena, but no score surfaced. Only Agent Arena (#16, +3.96%) found. Re-check with a direct read — **superseded 2026-11-13: filled (1443)** |
| gpt-6-1-sol | lmarenaElo | 2026-10-13 | still no Text Arena score in any excerpt. Agent Arena only (#5, 11.23% net improvement, 2026-10-02) — **superseded 2026-11-13: filled (1481)** |
| mistral-large-4 | lmarenaElo | 2026-10-13 | arena.ai changelog (excerpt) says mistral-large-4 was added to the Text Arena on 2026-10-08, but no score surfaced. lmmarketcap.com's "1280" looks auto-generated and was rejected — **superseded 2026-11-13: filled (1420)** |
| gemini-4-argon | contextWindow | 2026-10-13 | still undisclosed by Google. Every 1M figure traces to Artificial Analysis or Arena, and one outlet reports an unconfirmed 2M. Still no Gemini API model page or model card |
| gemini-4-argon | knowledgeCutoff | 2026-10-13 | still unpublished (no model card; postcutoff.com and eesel.ai both say Google has not disclosed it) |
| gemini-4-argon | arcAgi2 | 2026-10-13 | no arcprize.org results entry found; access is still limited to the Fairwind trusted-tester programme — **superseded 2026-10-27: ARC Prize verified result published — filled** |
| claude-sonnet-5-5 | gdpvalAA | 2026-10-13 | Artificial Analysis rates it 1844, per officechai.com and metricnexus.ai (published 2026-09-28), next to Opus 5.5's 1846. The 1846 is the GDPval-AA **v2.1** figure already ledgered for Opus 5.5, so 1844 is v2.1 too, a different scale from the v2 this key records. Belongs in notes, not the key |
| ling-3-1-flash | pricing | 2026-10-13 | sources conflict. Artificial Analysis' providers page (excerpt) gives InclusionAI at $0.30 / $0.90 per MTok; llmbase.ai gives $0.07 / $0.22; OpenCode and Vercel-based listings still show $0 (the trial). No Ant/InclusionAI pricing page surfaced. Re-check after the trial ends (~10-14) |
| kolibri-1 | lmarenaElo | 2026-10-13 | still not listed on arena.ai (no changelog entry seen) |
| kolibri-1 | costPerTask | 2026-10-13 | still no Artificial Analysis model page; coverage only says it is "expected to trail" twenty-plus open-weight models on the Index |
| mistral-large-4 | sweBenchPro | 2026-10-13 | still unpublished. Mistral reports DeepSWE v1.1 61.7%; extra benchmarks are promised with the weights, now dated 2026-10-27 (pasqualepillitteri.it) |
| gpt-6-1-sol | gpqaDiamond | 2026-10-13 | Epoch AI's benchmarks.csv (epoch.ai/data/benchmarks.csv) appears to contain a "GPT-6.1 Sol (max)" GPQA Diamond row, but the excerpt was garbled and no value could be tied to the model. Lead for a direct read. Not on Artificial Analysis or vals.ai excerpts |
| gpt-6-sol | gpqaDiamond | 2026-10-13 | still absent from Artificial Analysis' GPQA Diamond board excerpts, which show Astra at 96.3/96.1 and Gemini 3.8 Flash at 95.3, with no Sol or Luna rows |
| gpt-6-luna | gpqaDiamond | 2026-10-13 | same as gpt-6-sol |
| claude-sonnet-5-5 | gdpvalAA | 2026-10-15 | re-checked: AA publishes only GDPval-AA v2.1 for Sonnet 5.5 — no v2 figure exists, and v2.1 is a different scale. Left null |
| ling-3-1-flash | pricing | 2026-10-15 | re-checked after the trial: Ant's own pricing page (developer.ant-ling.com/en/docs/models/price/, excerpt only) shows a limited-time 75% discount with no end date — ¥0.50/¥1.50 per MTok (list ¥2/¥6); a USD row of $0.075/$0.225 (list $0.30/$0.90) may be Ant's OpenRouter channel rather than its direct API. Left null — candidate list price $0.30/$0.90 pending a direct read |
| deepseek-v4-1-flash-1017 | gpqaDiamond | 2026-10-18 | not reported for this checkpoint specifically in DeepSeek's release coverage (MindStudio, OfficeChai, Kingy AI, MarkTechPost, aiweekly.co); only agentic/coding benchmarks and HLE were given |
| deepseek-v4-1-flash-1017 | sweBench | 2026-10-18 | not reported; coverage gives DeepSWE v1.1, Terminal-Bench 4.0, ProgramBench, ApexBench instead of SWE-bench Verified |
| deepseek-v4-1-flash-1017 | sweBenchPro | 2026-10-18 | not reported anywhere found |
| deepseek-v4-1-flash-1017 | terminalBench | 2026-10-18 | only a Terminal-Bench 4.0 score (42.3) was reported; this field is Terminal-Bench 2.1 only per style guide, so left null and the 4.0 figure recorded in notes instead |
| deepseek-v4-1-flash-1017 | lmarenaElo | 2026-10-18 | not reported; not yet on LMArena's leaderboard as of 2026-10-18 |
| deepseek-v4-1-flash-1017 | gdpvalAA | 2026-10-18 | Artificial Analysis had not measured this specific checkpoint as of 2026-10-18 |
| deepseek-v4-1-flash-1017 | costPerTask | 2026-10-18 | Artificial Analysis had not published an Intelligence Index cost figure for this checkpoint as of 2026-10-18 — **superseded 2026-10-20: AA now lists $0.26 (max), filled** |
| deepseek-v4-1-flash-1017 | speed | 2026-10-18 | Artificial Analysis had not measured this specific checkpoint as of 2026-10-18 — **superseded 2026-10-20: AA now lists 230.4 t/s / 1.08s (max), filled** |
| deepseek-v4-1-flash-1017 | arcAgi2 | 2026-10-18 | not reported anywhere found — **superseded 2026-10-27: ARC Prize verified result published — filled** |
| deepseek-v4-1-flash-1017 | knowledgeCutoff | 2026-10-18 | not published by DeepSeek for this checkpoint; DataLearner also lists "no data" |
| claude-haiku-5-5 | gpqaDiamond / sweBench / sweBenchPro / terminalBench | 2026-10-19 | not in Anthropic's launch table (anthropic.com/news/claude-haiku-5-5), which reports Terminal-Bench 4.0 (39.2%) not 2.1; vals.ai lists only Terminal-Bench 4.0 (36.4%), Terminal-Bench-Science and SWE-bench Multimodal; system card PDF too large to fetch |
| claude-haiku-5-5 | gdpvalAA | 2026-10-19 | Anthropic reports GDPval-AA v2.1 (1620), not the tracked v2; kept in notes |
| claude-haiku-5-5 | lmarenaElo / arcAgi2 | 2026-10-19 | no arena.ai listing or ARC Prize entry found 12 days after launch; re-check — **arcAgi2 half superseded 2026-10-27: ARC Prize verified result published — filled; lmarenaElo still open** |
| nemotron-3-5-super-vl | lmarenaElo / arcAgi2 / aime | 2026-10-19 | not in NVIDIA's model-card table (which reports an 'LMArena v3 proxy' 52.67, not an Arena Elo); no arena.ai listing or ARC Prize entry |
| nemotron-3-5-super-vl | mmluPro | 2026-10-19 | retired key; card reports MMLU-ProX 76.91, not MMLU-Pro |
| nemotron-3-5-super-vl | maxOutput / knowledgeCutoff | 2026-10-19 | HF card states no output cap (examples use 16,384) and gives a 2013–Dec 2025 data-collection period rather than a cutoff |
| nemotron-3-5-bolt-74b-a9b | sweBench / sweBenchPro / lmarenaElo / arcAgi2 | 2026-10-19 | not in NVIDIA's BF16 model-card table; no arena.ai listing or ARC Prize entry |
| nemotron-3-5-bolt-74b-a9b | gdpvalAA | 2026-10-19 | card's 'GDPVal-AA-V2' column (31.13) is not on the Elo scale tracked here; AA has no score |
| nemotron-3-5-bolt-74b-a9b | pricing / costPerTask / speed | 2026-10-19 | Artificial Analysis: "No publicly available API"; cost and speed N/A; no OpenRouter listing |
| nemotron-3-5-bolt-74b-a9b | maxOutput / knowledgeCutoff | 2026-10-19 | card states no output cap; training data through 2026-02-24 and post-training data to May 2026, no single cutoff |
| muse-spark-open | hle | 2026-10-19 | Meta's card reports 'HLE-Diamond' no tools (26.1), a subset, and HLE with tools (61.0); no full-set no-tools figure |
| muse-spark-open | sweBench / sweBenchPro / arcAgi2 / lmarenaElo | 2026-10-19 | not in Meta's HF model card (reports DeepSWE 1.1 and SWE-Atlas-QnA instead); no arena.ai listing or ARC Prize entry |
| muse-spark-open | maxOutput / knowledgeCutoff | 2026-10-19 | not stated on the HF model card; OpenRouter lists no max output |
| beam | gdpvalAA / lmarenaElo / arcAgi2 | 2026-10-19 | not in Reflection's model card or launch blog; AA lists AA-Briefcase but no GDPval-AA v2 figure; no arena.ai listing or ARC Prize entry |
| beam | maxOutput | 2026-10-19 | HF card silent; eesel.ai reports 128K on Reflection's beta API docs (secondary, not confirmed) |
| kimi-k3-1-pro | gpqaDiamond / sweBench / sweBenchPro / arcAgi2 / lmarenaElo | 2026-10-26 | not in Moonshot's launch blog (kimi.ai/blog/kimi-k3-1-pro), which reports Terminal-Bench 4.0, Kimi Code Bench, BenchCAD, OfficeQA Pro, SWE-Marathon, DeepSWE instead; AA page shows no GPQA; no arena.ai listing or ARC Prize entry found 3 days after launch — re-check — **gpqaDiamond superseded 2026-11-06: 94.2 on the HF model card, filled** |
| kimi-k3-1-pro | terminalBench | 2026-10-26 | only Terminal-Bench 4.0 exists (Moonshot 65.7%, AA 67%), not the tracked 2.1; kept in notes |
| kimi-k3-1-pro | gdpvalAA | 2026-10-26 | AA rates it 1846 on GDPval-AA v2.1 (via VentureBeat / Handy AI) — a different scale from the tracked v2; kept in notes |
| kimi-k3-1-pro | maxOutput / knowledgeCutoff | 2026-10-26 | not stated in Moonshot's blog, Kimi Code docs or AA's page; platform.kimi.ai pricing table didn't render on fetch |
| kimi-k3-1-pro | mmluPro / aime | 2026-10-26 | retired benchmarks; not in Moonshot's table |
| gpt-6-1-terra | gpqaDiamond / sweBench / sweBenchPro / hle / gdpvalAA | 2026-10-27 | not in OpenAI's launch charts (Agents' Last Exam, MMMU-Pro, OSWorld 2.1, Terminal-Bench 4.0, Terminal-Bench Science 0.1 instead) or the system-card addendum; AA's page names HLE/GPQA/GDPval but shows no values for this model a day after launch — re-check |
| gpt-6-1-terra | terminalBench | 2026-10-27 | only Terminal-Bench 4.0 exists (OpenAI 50.3% max), not the tracked 2.1; kept in notes |
| gpt-6-1-terra | lmarenaElo / arcAgi2 | 2026-10-27 | no arena.ai listing or ARC Prize results page found a day after launch — re-check |
| gpt-6-1-terra | speed | 2026-10-27 | Artificial Analysis lists output speed as unknown on both the medium and max pages at launch — re-check |
| gpt-6-1-terra | mmluPro / aime | 2026-10-27 | retired benchmarks; not in OpenAI's launch material |
| d1-3b | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-10-20 | not applicable, not merely unpublished: typed-decision model that cannot generate text (same as clef / jev); Liquid reports only its own decision-format dataset means |
| d1-omni-600m | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-10-20 | same as d1-3b |
| helixworld | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-10-20 | not applicable: interactive world model (video + audio generator); Noiz reports only HelixBench / WBench |
| helixworld | contextWindow / maxOutput / pricing / knowledgeCutoff / costPerTask | 2026-10-20 | not applicable: no token interface, no public API or price, no AA Intelligence Index run |
| mistral-large-4 | lmarenaElo | 2026-10-20 | re-checked: Arena's changelog confirms Text, Agent and WebDev listings, and Arena's own post gives WebDev 1534 (#45), but no first-party Text score surfaced; BenchLeader's "Arena Text 1432 (#106)" and Lindy's "#112 on 10-13" are third-party relays. Arena says open-model ranking follows the end-of-October weights; re-check then — **superseded 2026-11-13: filled (1420)** |
| kolibri-1 | lmarenaElo | 2026-10-20 | re-checked: still no Kolibri listing on arena.ai or in the Arena changelog |
| gpt-4-1 | costPerTask | 2026-10-20 | AA model-page excerpts give speed and price but no cost to run the Intelligence Index; AA's index figures for it conflict across versions (13 estimated vs 19/20), so no single cost anchor |
| gemini-2-5-pro | costPerTask | 2026-10-20 | already filled (0.1978) — not touched; AA excerpts now give a $0.23–0.33 per-task range across snapshots, possibly from a newer index version. Flagged only, no correction proposed |
| minimax-m3-1-flash | maxOutput | 2026-10-20 | the Messages API reference gives max 524,288 / recommended 131,072, but names MiniMax-M3.1-Flash-Preview; not confirmed for the GA id |
| minimax-m3-1-flash | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / arcAgi2 / mmluPro / aime | 2026-10-20 | MiniMax reports only OSWorld V2 61.7, ALE 29.6, DeepSWE v1.1 73.7, BankerToolBench 76.2 and CyberGym ~82; HLE claimed relative to DeepSeek V4.1 Flash with no figure; an aiintoai "SWE-bench Verified 73.8%" is for the Preview, untraceable, rejected |
| minimax-m3-1-flash | lmarenaElo | 2026-10-20 | only the Code Arena WebDev listing (1588) exists; no text-arena listing yet |
| minimax-m3-1-flash | knowledgeCutoff | 2026-10-20 | not in the blog, docs or AA excerpts |
| minimax-m3-1-flash | gdpvalAA | 2026-10-20 | AA lists v2.1-era evals only; no v2 figure |
| mercury-3 | gpqaDiamond | 2026-10-21 | Inception's table (medium effort) gives 89.23, but only as copied by MarkTechPost, BenchLM, cellcog.ai and FourWeekMBA. Two domain-restricted searches of inceptionlabs.ai returned the post without the table, and WebFetch was denied. A direct read of the blog would settle it. — **superseded 2026-11-13: filled (89.23)** |
| mercury-3 | sweBench / sweBenchPro / terminalBench / hle / arcAgi2 / mmluPro / aime | 2026-10-21 | Not reported. Inception's 12-test table covers GPQA Diamond, IFBench, SWE-Bench Atlas, MultiChallenge, MRCR v2 and DeepSWE v1, none of them tracked apart from GPQA. |
| mercury-3 | lmarenaElo | 2026-10-21 | No arena.ai text listing found. Only a Design Arena game-dev Elo (1204) appears, which isn't comparable. |
| mercury-3 | gdpvalAA / costPerTask | 2026-10-21 | No Artificial Analysis page yet (AA lists Mercury 2 / 2.5 only, per excerpts the day after launch) |
| mercury-3 | knowledgeCutoff | 2026-10-21 | Not in blog, docs or OpenRouter excerpts |
| clairic | all benchmarks | 2026-10-21 | Not applicable, not merely unpublished: typed-value extraction model that generates no text. Cloudflare reports only its own pipeline and forecasting examples. |
| clairic | maxOutput | 2026-10-21 | No output-token limit exists; output is typed values, not a token stream |
| clairic | knowledgeCutoff | 2026-10-21 | Not disclosed in the blog, changelog or Workers AI model page |
| clairic | costPerTask | 2026-10-21 | No Artificial Analysis coverage at launch |
| flint | pricing / costPerTask | 2026-10-22 | no hosted API or OpenRouter listing found; no Artificial Analysis page found |
| flint | maxOutput | 2026-10-22 | HF card documents only the 262,144 shared context; 32768 is an example max_tokens, not a cap |
| flint | gpqaDiamond / hle / mmluPro / aime | 2026-10-22 | not in the model-card or MarkTechPost excerpts read (WebFetch denied, so the full table was not read); re-check when the card can be fetched |
| flint | sweBenchPro | 2026-10-22 | card reports 'SWE-bench Pro v2' 89.7%, not the public split tracked here; logged in notes |
| flint | lmarenaElo / gdpvalAA / arcAgi2 | 2026-10-22 | no arena.ai listing, GDPval-AA figure or ARC Prize entry found |
| raon-1-mini-preview | pricing / costPerTask | 2026-10-22 | no hosted API (limited-time playground only); no Artificial Analysis page found |
| raon-1-mini-preview | maxOutput / knowledgeCutoff | 2026-10-22 | not stated on the HF card or raon-mini.krafton.ai; 32768 is an example max_tokens |
| raon-1-mini-preview | terminalBench | 2026-10-22 | card reports 'Terminal-Bench Lite' 47.0 only, not 2.1; logged in notes |
| raon-1-mini-preview | hle / sweBenchPro / aime | 2026-10-22 | not in the HF card benchmark table |
| raon-1-mini-preview | lmarenaElo / gdpvalAA / arcAgi2 | 2026-10-22 | no arena.ai listing, GDPval-AA figure or ARC Prize entry found |
| claude-opus-4-5 | costPerTask | 2026-10-22 | AA Claude Opus 4.5 (Reasoning) page lists cost per task as "Unknown" (page deprecated); only the launch-article total (~$1.5k on the old index) exists — not a per-task figure, not derivable |
| gemini-3-pro | costPerTask | 2026-10-22 | AA Gemini 3 Pro Preview (high) page: cost per task "Not publicly available"; model shut down 2026-03-09 |
| grok-4-1 | costPerTask | 2026-10-22 | no AA page for the base Grok 4.1 (only the separate Grok 4.1 Fast; see spec-gaps grok-4-1 · speed · 2026-10-15) |
| kimi-k2-thinking | costPerTask | 2026-10-22 | AA K2 Thinking model and comparison pages show no cost per task; launch article gives only index totals ($356 base endpoint; $380–$1,172 by endpoint) on an older index — not derivable |
| deepseek-v3-2 | costPerTask | 2026-10-22 | AA has V3.2 Exp Reasoning and Non-reasoning pages; no cost-per-task figure surfaced for either |
| qwen3-max | costPerTask | 2026-10-22 | AA Qwen3 Max page shows no cost-per-task figure (page deprecated) |
| kimi-k2 | costPerTask | 2026-10-22 | AA Kimi K2 page: cost to run the Intelligence Index "not publicly available" (page deprecated) |
| grok-4 | costPerTask | 2026-10-22 | AA Grok 4 page lists cost per Intelligence Index task as N/A (page ~469 days old) |
| claude-opus-4-1 | costPerTask | 2026-10-22 | AA Claude 4.1 Opus page: per-task cost not shown; deprecated, only the 10k workload is still benchmarked |
| mistral-medium-3 | costPerTask | 2026-10-22 | no AA cost-per-task figure surfaced (provider and comparison pages only) |


Stats-filler sweep on 2026-10-27 (daily sweep, unattended). WebFetch was denied; findings rest on WebSearch excerpts restricted to arena.ai / news.lmarena.ai / x.com/arena, arcprize.org results pages and x.com/arcprize, labs.scale.com SWE-Bench Pro leaderboards and artificialanalysis.ai. Fills: arcAgi2 on gemini-4-argon (91.3), claude-haiku-5-5 (61.3), deepseek-v4-1-flash-1017 (78.1) and deepseek-v4-1-flash (72.9), all from ARC Prize verified results pages.

| model-id | field | checked | reason |
|---|---|---|---|
| claude-haiku-5-5 | lmarenaElo | 2026-10-27 | Arena's changelog says "Claude Haiku 5.5 (High)" was added to Text Arena on 2026-10-22, but no Text score surfaced in arena.ai / news.lmarena.ai / x.com/arena excerpts; only Code Arena WebDev #30 (1587) and Agent Arena #27, neither of which is the tracked text Elo. Re-check — **superseded 2026-11-13: filled (1421)** |
| claude-sonnet-5-5 | arcAgi2 | 2026-10-27 | still no arcprize.org results page; ARC Prize has posted Opus 5.5, Haiku 5.5, Fable 5.1, Argon, Astra and DeepSeek 1017 but not Sonnet 5.5 |
| muse-wonder | arcAgi2 | 2026-10-27 | no arcprize.org results page found; Arena lists Muse Wonder (Max) in Agent Arena only |
| mistral-large-4 | lmarenaElo | 2026-10-27 | Arena's weekly post gives Agent Arena #43 only; still no first-party Text Arena score. Weights now due 2026-10-31 (HF "Upcoming release" ETA); re-check after — **superseded 2026-11-13: filled (1420)** |
| gemini-4-argon | sweBenchPro | 2026-10-27 | Scale's board now shows Argon only on SWE-Bench Pro **V2** (labs.scale.com/leaderboard/swe_bench_pro_public_v2: 99.22 ±0.45 full 642-task set, 92.16 hard 51-task subset, mini-swe-agent, high). V2 (2026-09-22) drops 89 invalid tasks and disables web tools, so it isn't the public split the key tracks. Not filled pending a benchmark-key decision |

New-model-release sweep on 2026-10-27 (daily sweep, unattended), scoped to `nanbeige4-3-33b` (2026-10-25); its `gpt-6-1-terra` rows were dropped when merging, as main already carries that model and its own ledger rows. WebFetch was denied; findings rest on WebSearch excerpts restricted to openai.com, developers.openai.com, deploymentsafety.openai.com, docs.aws.amazon.com, artificialanalysis.ai, huggingface.co and the labs' X accounts.

| model-id | field | checked | reason |
|---|---|---|---|
| nanbeige4-3-33b | sweBench | 2026-10-27 | model card's coding row is SWE-bench Pro (60.3), no Verified figure |
| nanbeige4-3-33b | hle | 2026-10-27 | no HLE row in the HF card excerpts or coverage |
| nanbeige4-3-33b | gdpvalAA | 2026-10-27 | card reports a "GDPval" of 84.8 from Nanbeige's own run, not Artificial Analysis' Elo; kept in notes |
| nanbeige4-3-33b | lmarenaElo / arcAgi2 | 2026-10-27 | no arena.ai listing or ARC Prize result |
| nanbeige4-3-33b | mmluPro | 2026-10-27 | retired; not in the card |
| nanbeige4-3-33b | pricing / costPerTask / speed | 2026-10-27 | no hosted API or OpenRouter listing at publication; AA hasn't benchmarked it |
| nanbeige4-3-33b | maxOutput / knowledgeCutoff | 2026-10-27 | card gives recommended max-new-tokens settings (65,536 agentic / 262,144 reasoning), not a cap; cutoff unpublished |
| d1-2b | pricing / costPerTask / knowledgeCutoff / maxOutput | 2026-10-28 | weights-only checkpoint with no hosted price; decision model (no output tokens); no cutoff published |
| d1-2b | contextWindow (exact integer) | 2026-10-28 | HF card says "128K"; recorded 128000; config.json not read — 131072 possible |
| d1-omni-2b | pricing / costPerTask / knowledgeCutoff / maxOutput | 2026-10-28 | same as d1-2b |
| d1-omni-2b | contextWindow (exact integer) | 2026-10-28 | same as d1-2b |
| d1-ultra | contextWindow | 2026-10-28 | not stated in Liquid's blog/docs/pricing excerpts; OpenRouter and Vercel list 32,768 (third-party), kept in notes |
| d1-ultra | costPerTask / knowledgeCutoff / maxOutput | 2026-10-28 | decision model with no output tokens; AA Decision Index has no cost-per-Intelligence-Index-task figure; no cutoff published |


| model-id | field | checked | reason |
|---|---|---|---|
| gemini-4-carbon | gpqaDiamond / sweBench / sweBenchPro / hle / arcAgi2 | 2026-10-29 | not in Google's evaluation PDF or blog; AA's model page lists HLE-Diamond as an index component but shows no per-eval score; no arcprize.org result at launch (restricted Fairwind access) — re-check at wider rollout |
| gemini-4-carbon | terminalBench | 2026-10-29 | only Terminal-Bench 4.0 published (Google/AA 65.2%), not the tracked 2.1 |
| gemini-4-carbon | gdpvalAA | 2026-10-29 | AA lists GDPval-AA v2.1 as an evaluation but no score shown; v2.1 is not the v2 scale this key records |
| gemini-4-carbon | mmluPro / aime | 2026-10-29 | retired; not in Google's table |
| gpt-6-cyber | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-11-06 | OpenAI's announcement and system card (deploymentsafety.openai.com/gpt-6-cyber) report only cyber/safety evals (ExploitGym, SEC-Bench Pro, SRE-Bench, CyScenarioBench, FrontierCyber, ExpertSWE) — none map onto tracked keys; Daybreak Red gating means no arena.ai, AA or ARC Prize placement |
| gpt-6-cyber | mmluPro / aime | 2026-11-06 | retired; not published |
| gpt-6-cyber | costPerTask | 2026-11-06 | not indexed by Artificial Analysis; Daybreak Red-gated |
| gpt-6-cyber | knowledgeCutoff | 2026-11-06 | OpenAI's model page (developers.openai.com/api/docs/models/gpt-6-cyber) states no cutoff; not inferred from GPT-6 Astra's |
| kimi-k3-1-pro | sweBench / sweBenchPro / arcAgi2 / lmarenaElo | 2026-11-06 | re-checked on the open-weights HF model card (huggingface.co/moonshotai/Kimi-K3.1-Pro): it reports SWE Marathon v1.1 and DeepSWE v1.1 instead, with no SWE-bench Verified, SWE-bench Pro, ARC-AGI-2 or arena figure |
| kimi-k3-1-pro | terminalBench / gdpvalAA | 2026-11-06 | HF card confirms Terminal-Bench 4.0 65.7 (Claude Code harness) and GDPval-AA v2.1 1846, neither of them the tracked version; BrowseComp 92.1 is untracked |
| kimi-k3-1-pro | maxOutput / knowledgeCutoff | 2026-11-06 | HF model card, platform.kimi.ai introduction and models pages state neither; the card’s max_tokens=4096 is only a code example |
| inkling-2-small | gpqaDiamond / sweBench / arcAgi2 / lmarenaElo / mmluPro / aime | 2026-11-09 | not on the lab's launch page (thinkingmachines.ai/news/inkling-2-small) or Artificial Analysis' model page; no arena listing |
| inkling-2-small | sweBenchPro / hle / terminalBench / gdpvalAA | 2026-11-09 | lab reports only untracked variants: SWE-bench Pro v2 Hard 86.3%, HLE-Diamond 28.7%, Terminal Bench Science v0.1 5.7%, GDPval-AA v2.1 1630 |
| inkling-2-small | maxOutput | 2026-11-09 | not stated on the launch page, Tinker pricing page or AA |
| claude-fable-5-2 | gpqaDiamond / sweBench / aime / mmluPro | 2026-11-10 | not in the Fable 5.2 / Mythos 5.2 system card or launch post; Artificial Analysis' model page shows no figure |
| claude-fable-5-2 | terminalBench | 2026-11-10 | system card reports Terminal-Bench 4.0 (67.6%) and Terminal-Bench-Science 0.1 only, not 2.1; AA's page names 4.0 as its index component with no score |
| claude-fable-5-2 | gdpvalAA | 2026-11-10 | only GDPval-AA v2.1 (1831) reported, a different scale from v2 |
| claude-fable-5-2 | lmarenaElo | 2026-11-10 | not yet on the arena.ai text leaderboard one day after release; re-check |
| claude-mythos-5-2 | all benchmarks / costPerTask / speed | 2026-11-10 | system card reports Mythos 5.2 only on untracked suites (CVE Rediscovery, CyScenarioBench, De Novo Binder Design); access-restricted, so no AA or arena listing |
| muse-ember | gpqaDiamond / sweBench / sweBenchPro / aime / mmluPro / hle / arcAgi2 / lmarenaElo | 2026-11-10 | not in Meta's launch post or model page; AA's model page shows no figure; no arena listing found |
| muse-ember | terminalBench / gdpvalAA | 2026-11-10 | Meta reports Terminal-Bench 4.0 (40.9), not 2.1; AA lists GDPval-AA v2.1 with no score |
| muse-ember | maxOutput / knowledgeCutoff | 2026-11-10 | not stated on dev.meta.ai/models/muse-ember, the launch post or AA |
| gemini-decision-1 | costPerTask / knowledgeCutoff / maxOutput | 2026-11-12 | decision model with no output tokens; no AA Intelligence Index cost; post and docs publish no cutoff |
| ripple-65b-preview | hle / arcAgi2 / lmarenaElo / gdpvalAA | 2026-11-12 | not on the HF model card (huggingface.co/ricursiveAI/Ripple-65B-Preview) or ricursive.com/ripple; no arena listing; card reports SWE-bench Pro v2.0 Hard / DeepSWE 1.1 / MCP Atlas instead |
| ripple-65b-preview | costPerTask / maxOutput / knowledgeCutoff | 2026-11-12 | no Artificial Analysis page (artificialanalysis.ai/models/ripple-65b-preview 404); card and post state no max output or cutoff |
| lfm3-1-7b | sweBenchPro / lmarenaElo / gdpvalAA / arcAgi2 / mmluPro / aime | 2026-11-12 | not on the HF model card (huggingface.co/LiquidAI/LFM3-1.7B) or liquid.ai/blog/lfm3; no arena listing |
| lfm3-1-7b | costPerTask / maxOutput / knowledgeCutoff | 2026-11-12 | no Artificial Analysis page (artificialanalysis.ai/models/lfm3-1-7b 404); card, blog and docs.liquid.ai give a combined 256K input+output window but no separate output cap or cutoff |
| gemini-4-hydrogen | gpqaDiamond / sweBench / sweBenchPro / arcAgi2 / mmluPro / aime | 2026-11-13 | not in Google's blog, model card or evaluation PDF (gemini_4_hydrogen_model_evaluation.pdf); AA's model pages show no figure; no arcprize.org results page (404) |
| gemini-4-hydrogen | terminalBench / hle / gdpvalAA | 2026-11-13 | Google reports Terminal-Bench 4.1 (57.0%) and 4.0, not 2.1, and HLE-Diamond 58.8% (AA subset); AA lists GDPval-AA v2.1 with no score, a different scale from v2 |
| seed-2-1-pro | gpqaDiamond | 2026-11-13 | not found via primary source (checked: Seed2.1 Model Card PDF, which has SuperGPQA 70.8 only and no GPQA Diamond row; seed.bytedance.com/en/seed2_1; launch blog) |
| seed-2-1-pro | hle | 2026-11-13 | not found via primary source. Model Card Table 11 reports 'HLE-Verified (no tool)' 42.9 and 'HLE-textonly (with Search)' 55.7, and neither is the standard full-set no-tools HLE, so both were rejected |
| seed-2-1-pro | gdpvalAA | 2026-11-13 | Model Card's 'GDPval' 87.9 is OpenAI's GDPval win rate, not the Artificial Analysis GDPval-AA v2 Elo; not filled |
| seed-2-1-pro | lmarenaElo | 2026-11-13 | not on arena.ai text leaderboard (Nov 11 2026 snapshot, ranks 1-152 visible; only Dola Seed 2.0 Pro 1456 listed). The 1539 is from Code Arena frontend, a different board |
| seed-2-1-pro | sweBench | 2026-11-13 | not in Seed2.1 Model Card (SWE-bench Pro, SWE-Atlas and DeepSWE only) |
| ling-3-1-flash | hle | 2026-11-13 | official HF card table lists HLE 37.44 but does not say whether it's no-tools or with-tools or name the judge. Comparison columns don't match the site's no-tools values (Opus 5 54.90 vs 56.3, GPT-5.6 Sol 49.50 vs 47.2, Kimi K3 46.90 vs 43.5), so it isn't clearly the same setting; left null |
| ling-3-1-flash | gpqaDiamond / sweBench / arcAgi2 | 2026-11-13 | not in official HF card table (inclusionAI/Ling-3.1-flash) |
| ling-3-1-flash | gdpvalAA | 2026-11-13 | HF card reports GDPval-AA v2.1 1673 only; key records v2 |
| ling-3-1-flash | lmarenaElo | 2026-11-13 | not on arena.ai text leaderboard (Nov 11 2026, ranks 1-152 visible; no Ling entry) |
| qwen3-8-omni-flash | hle | 2026-11-13 | Qwen3.8-Omni tech report (arXiv 2609.25611) Table 2 lists HLE 36.5 but footnote 6 says 'HLE: judged by GPT-4o' (not the official o3-mini judge) and tool use is unspecified; rejected as a non-comparable setting |
| qwen3-8-omni-flash | terminalBench / sweBench / arcAgi2 / gdpvalAA | 2026-11-13 | not in arXiv 2609.25611 Table 2 (DeepSWE 1.1, SWE-bench Pro, SWE-bench Multilingual, NL2Repo, CoWorkBench, IFBench, GPQA, HLE, LCB v6 only) |
| qwen3-8-omni-flash | lmarenaElo | 2026-11-13 | not on arena.ai text leaderboard (Nov 11 2026, ranks 1-152 visible) |
| qwen3-8-max-0902 | gpqaDiamond / sweBench / terminalBench / hle / lmarenaElo / arcAgi2 | 2026-11-13 | still no snapshot-specific figures. Circulating GPQA 92.6, HLE 43.6 and TB 2.1 86.6 are the August Qwen3.8-Max table. arena.ai text board (Nov 11 2026) lists only 'Qwen3.8-Max' (1484), with no 0902 snapshot entry |
| qwen3-7-flash | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / arcAgi2 | 2026-11-13 | still no Alibaba benchmark publication (searched for a model card or HF card, none found). Not on arena.ai text board (Nov 11 2026, ranks 1-152 visible; only Qwen3.7-Max-Preview and Qwen3.7-Plus) |
| mimo-v2-6-flash | gpqaDiamond / sweBench / sweBenchPro / hle / arcAgi2 / gdpvalAA | 2026-11-13 | re-checked XiaomiMiMo/MiMo-V2.6-Flash-RL and -MOPD HF cards: only Terminal Bench 2.1 (87.6, already recorded) and Terminal Bench 4.0 among relevant rows |
| step-5-preview | sweBench / sweBenchPro / terminalBench / hle / arcAgi2 / gdpvalAA | 2026-11-13 | official HF card (stepfun-ai/Step-5-Preview) chart shows DeepSWE v1.1, StepCodeBench, ProgramBench, Terminal-Bench v4 33.3, ALE-CLI, GDPval-AA v2.1 1566 (sourced from AA), FrontierFinance and DRACO only. stepfun.com/step-5-preview didn't render via fetch |
| glm-5-3 | gpqaDiamond / sweBench / sweBenchPro / hle / arcAgi2 | 2026-11-13 | HF model card (huggingface.co/zai-org/GLM-5.3) has no GPQA, SWE-bench Verified/Pro, ARC-AGI or no-tools HLE rows (HLE w/ tools 62.5 only); no arcprize.org/results page (zai-glm-5-3 404, not on leaderboard). Note: arena.ai 2026-11-11 board shows GLM-5.3 (Max) at 1482 vs 1483 on record (live drift, not changed) |
| glm-5-3-flash | gpqaDiamond / sweBench / sweBenchPro / hle | 2026-11-13 | re-checked the HF card README, its bench_53.png chart (Terminal Bench 2.1, DeepSWE, ALE, AutomationBench, HLE w/ tools 55.3, GDPVal-AA v2) and .eval_results YAML: none of these rows; HLE is with-tools only |
| kimi-k2-8-preview | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-11-13 | still no Moonshot model card or benchmark table (no moonshotai HF repo for K2.8); not on arena.ai text board (2026-11-11) or the ARC Prize leaderboard |
| kimi-k3-1-pro | sweBench / sweBenchPro / terminalBench / gdpvalAA / arcAgi2 | 2026-11-13 | no change since 2026-11-06: not on the ARC Prize leaderboard; HF card still gives only Terminal-Bench 4.0 and GDPval-AA v2.1 |
| deepseek-v4-1-flash-1017 | gpqaDiamond / sweBench / sweBenchPro / terminalBench / gdpvalAA | 2026-11-13 | HF model card (deepseek-ai/DeepSeek-V4.1-Flash-1017) table: HLE w/o tools, Terminal-Bench 4.0, DeepSWE, ProgramBench, NL2Repo, AutomationBench, ALE, Apex, Chartography, BabyVision, ZeroBench only |
| deepseek-v4-1-flash-1017 | lmarenaElo | 2026-11-13 | arena.ai text board (2026-11-11) lists only DeepSeek-V4.1-Flash-20260910 (Max) 1475, not the 1017 checkpoint |
| minimax-m3-1-flash | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / arcAgi2 / gdpvalAA | 2026-11-13 | HF model card (MiniMaxAI/MiniMax-M3.1-Flash) gives Terminal Bench 4.0 38.1 (not 2.1), HLE without tools 43.4 but on the text-only subset (2,158 q), not the full set, plus GDP.pdf AA 20.8 (not GDPval-AA); no GPQA/SWE-bench/ARC rows; not on ARC Prize leaderboard |
| minimax-m3-1-flash | lmarenaElo | 2026-11-13 | not on arena.ai text board (2026-11-11 update; visible ranks 1-152) |
| fugu-max | hle | 2026-11-13 | Sakana's chart reports 'HLE (text)' 44.7, the text-only subset, not the full set, so not filled |
| fugu-max | sweBench / sweBenchPro / lmarenaElo / gdpvalAA / arcAgi2 | 2026-11-13 | Sakana chart's ten panels (TB2.1, HLE text, DeepSWE, CharXiv, Chartography, GDP.pdf, GPQA-D, AutomationBench, AA-LCR, SWEFish) have none of these; not on arena.ai (2026-11-11) or ARC Prize |
| fugu-ultra-v2 | hle | 2026-11-13 | Sakana's chart reports 'HLE (text)' 56.3, the text-only subset, not the full set, so not filled |
| fugu-ultra-v2 | terminalBench / sweBench / sweBenchPro / lmarenaElo / gdpvalAA / arcAgi2 | 2026-11-13 | the Fugu Ultra v2 chart's eight panels (HLE text, GDP.pdf, Chartography, SWEFish, DeepSWE, ProgramBench, GPQAD, Toolathon) have none of these; not on arena.ai (2026-11-11) or ARC Prize |
| qwen3-5 | arcAgi2 | 2026-11-13 | re-checked: still not on arcprize.org/leaderboard (only Qwen3.8-27B listed) |
| qwen3-5 | terminalBench | 2026-11-13 | Alibaba's card reports 'Terminal Bench 2' 52.5 (v2.0, not 2.1 — not comparable); not on Vals AI's Terminal-Bench 2.1 board |
| qwen3-5 | sweBenchPro | 2026-11-13 | still not reported on Alibaba's model card |
| grok-4-3 | hle | 2026-11-13 | conflicting third-party figures: BenchLM relays an Artificial Analysis independent run at 37.2% and a separate 'HLE' 35% (LLMBase also 35.0%); AA's own pages now run Index v5 and no longer display the HLE score — unresolvable |
| grok-4-3 | gdpvalAA | 2026-11-13 | AA's 2026-04-30 launch article gives GDPval-AA Elo 1500, but that predates the v2 rescale (Intelligence Index v4.1, 2026-06-16), so it is a v1 figure; no v2 rating on AA or the llmlearner GDPval-AA v2 board |
| grok-4-3 | arcAgi2 | 2026-11-13 | re-checked: not on arcprize.org/leaderboard (Grok 4.20, 4.5, 4.6, 4.7 listed; 4.3 not) |
| mistral-small-4 | hle | 2026-11-13 | conflicting third-party figures: BenchLM relays an Artificial Analysis run at 9.9%, Design for Online 9.5%, Compute Prices 3.8%; AA's current page (Index v5) no longer shows HLE — unresolvable |
| mistral-small-4 | sweBench | 2026-11-13 | re-checked: not on Vals AI's SWE-bench Verified board; Mistral's card cites LiveCodeBench/AA-LCR/AIME25 only |
| mistral-small-4 | terminalBench | 2026-11-13 | re-checked: not on Vals AI's Terminal-Bench 2.1 board |
| mistral-small-4 | arcAgi2 | 2026-11-13 | re-checked: not on arcprize.org/leaderboard |
| nemotron-3-super | gpqaDiamond | 2026-11-13 | re-checked NVIDIA's technical report: post-trained table says only 'GPQA (no tools) 79.23' / 'GPQA (with tools) 82.70' (citing Rein et al.), while the base-model table explicitly says 'GPQA-Diamond' — split not stated for the post-trained figure; BenchLM's AA-GPQA board has no Nemotron 3 Super entry |
| nemotron-3-super | terminalBench | 2026-11-13 | NVIDIA reports Terminal Bench Core 2.0 (31.00) and hard subset (25.78) — v2.0, not 2.1; not on Vals AI's Terminal-Bench 2.1 board |
| nemotron-3-super | lmarenaElo | 2026-11-13 | re-checked: no Nemotron 3 Super entry in arena.ai Text leaderboard's visible rows (only Nemotron 3 Ultra and 3.5 Super VL); a BenchLM '1260' figure could not be traced to arena.ai |
| nemotron-3-super | arcAgi2 | 2026-11-13 | re-checked: not on arcprize.org/leaderboard (only Nemotron 3.5 Super VL) |
| ernie-5-1 | gpqaDiamond / sweBench / hle / terminalBench / arcAgi2 | 2026-11-13 | re-checked: Baidu still publishes no exact figures; Artificial Analysis has no ERNIE 5.1 page (404); not on Vals AI SWE-bench/Terminal-Bench 2.1 boards or arcprize.org; only an unreliable French blog (ayinedjimi-consultants.fr) gives GPQA 88.1 / SWE-bench 79.3, uncorroborated |
| mistral-large-4 | gpqaDiamond / sweBench / sweBenchPro / hle / arcAgi2 | 2026-11-13 | not in Mistral's open-weights post (mistral.ai/news/mistral-large-4-oss), HF card or technical report Tables 1-6. The report gives HLE-Diamond (AA) 17.3%, a different benchmark. SWE-bench Verified appears only in ablation figures for intermediate checkpoints, not the final model. Thinking Machines' Inkling 2 Small card lists a GPQA figure for ML4, but it is a third-party run and not used |
| mistral-large-4 | gdpvalAA | 2026-11-13 | the report and blog list no GDPval-AA. AA's 1424 is v2.1, not the tracked v2 |
| inkling-2-small | hle | 2026-11-13 | the model card (thinkingmachines.ai/model-card/inkling-2-small/) reports HLE-Diamond 28.7% and 'HLE (text only)' 44.1% with no tool setting. Neither is the full HLE, and text-only subsets are nulled site-wide |
| inkling-2-small | sweBench / sweBenchPro / lmarenaElo / gdpvalAA | 2026-11-13 | the model card has no SWE-bench Verified. SWE-bench Pro appears only as v2 Hard 86.3% / v2 Full 97.7%, not the public split. Arena entries are DesignArena and Code Arena (WebDev) 1653, not Text Arena. GDPval-AA is v2.1 (1630). Absent from the visible arena.ai Text board (2026-11-11, top ~151 of 421); the remaining rows were not readable (Cloudflare) |
| mercury-3 | gdpvalAA / sweBench / sweBenchPro / terminalBench / hle / arcAgi2 | 2026-11-13 | the benchmark-table image on Inception's launch post has an unversioned lab-run 'GDPval (Elo)' 1,237.2, plus SWE-Bench Atlas, DeepSWE v1, AA-LCR, MRCR v2, tau3-bench, MultiChallenge, IFBench, BrowseComp+ and DeepSearchQA. None of these is a tracked key |
| mercury-3 | lmarenaElo | 2026-11-13 | absent from the visible arena.ai Text board (updated 2026-11-11, top ~151 of 421 rows); the remaining rows were not readable (Cloudflare) |
| flint | gpqaDiamond / hle / arcAgi2 | 2026-11-13 | HF card README and benchmark chart (assets/flint_benchmarks_nvfp4.png) read directly. They cover only Terminal-Bench 2.1, SWE-bench Pro v2, SWE-bench Verified, LiveCodeBench v6, IFBench and IFEval |
| laguna-xs-2-1 | terminalBench | 2026-11-13 | Recursive's Flint chart gives Laguna XS 2.1 a Terminal-Bench 2.1 score of 24.7%, marked † (measured internally by Recursive). That is a third-party run, not poolside's own, so it is not used. poolside still reports only TB 2.0 |
| raon-1-mini-preview | sweBenchPro / terminalBench / hle / arcAgi2 / lmarenaElo / gdpvalAA | 2026-11-13 | HF card re-read: still only 'Terminal-Bench Lite' 47.0, and a 'GDPVal' 66.0 judge score (not an Elo); none of the other keys are reported |
| atria-dawn-preview | gpqaDiamond / sweBench / hle / arcAgi2 / lmarenaElo / gdpvalAA | 2026-11-13 | HF card re-read: unchanged (only SWE-bench Pro 59.6, TB 2.1 78.3 and an unversioned 'GDPval' 1583). Absent from the visible arena.ai Text board (2026-11-11) |
| command-a-plus / laguna-s-2-1 / laguna-xs-2-1 / soofi-s-30b-a3b / mach-1-additive-35b | lmarenaElo | 2026-11-13 | absent from the visible arena.ai Text board (updated 2026-11-11, top ~151 of 421 rows); the remaining rows were not readable (Cloudflare). Other keys were not re-researched: no new primary publication was found and the existing ledger rows stand |
| gpt-6-1-terra | lmarenaElo | 2026-11-13 | not found via primary source (checked: arena.ai text board dated 2026-11-11, ranks 1-151 visible, no GPT-6.1 Terra row; Arena changelog lists Terra only on Code WebDev (Max, 10-27) and Agent (Medium, 11-12), no Text entry) |
| gpt-6-1-terra | arcAgi2 | 2026-11-13 | not found via primary source (checked: arcprize.org/results index and leaderboard have no entry; arcprize.org/results/openai-gpt-6-1-terra returns 404) |
| gpt-6-1-sol | gpqaDiamond / sweBenchPro / hle | 2026-11-13 | not found via primary source (checked: deploymentsafety.openai.com/gpt-6-1-sol has none of these; not on labs.scale.com SWE-Bench Pro public board; not on lastexam.ai) |
| gpt-6-luna | sweBenchPro | 2026-11-13 | not found via primary source (checked: labs.scale.com SWE-Bench Pro public board has no GPT-6.x rows; Anthropic's Haiku 5.5 card shows '-' for Luna) |
| grok-4-7 | gpqaDiamond / hle / sweBenchPro | 2026-11-13 | not found via primary source (checked: docs.x.ai grok-4.7 page has no benchmarks; not on labs.scale.com SWE-Bench Pro public board; not on lastexam.ai) |
| gemini-4-argon | gpqaDiamond / hle / sweBench | 2026-11-13 | not found via primary source (checked: DeepMind model card reports only Terminal-Bench 4.0, TB Science 0.1, DeepSWE v1.1, FrontierSWE v2; evaluation PDF links no GPQA/HLE/SWE-bench Verified; not on lastexam.ai). Note: Arena text board now reads 1522 vs 1525 on record (normal drift, not changed) |
| muse-spark-1-2 | arcAgi2 / sweBenchPro | 2026-11-13 | not found via primary source (checked: arcprize.org/results index lists only Muse Spark Open for Meta, meta-muse-spark-1-2 returns 404; labs.scale.com SWE-Bench Pro public board lists Muse Spark 1.1 and Muse Spark only). Note: Arena text board now reads 1493 vs 1498 on record (drift, not changed) |
| muse-ember | lmarenaElo / arcAgi2 | 2026-11-13 | not found via primary source (checked: Arena changelog lists Muse Ember only on Code WebDev (11-09) and Agent (11-11), no text-board row; no arcprize.org entry) |
| claude-haiku-5-5 | gpqaDiamond / sweBench / terminalBench | 2026-11-13 | not found via primary source (checked: full system card PDF text, Table 8.1.A - no GPQA or SWE-bench Verified row; Terminal-Bench only 4.0 (39.2%) on anthropic.com/claude-haiku-5-5, not 2.1) |
| gpt-5-6-cyber | lmarenaElo / arcAgi2 | 2026-11-13 | not found via primary source (checked: no row on arena.ai text board ranks 1-151; no arcprize.org results entry; still Daybreak Red-gated) |
| glm-5-3 | gdpvalAA | 2026-11-13 | Z.ai HF card lists "GDPval-AA v2" 1769, but its comparison figures run 14–19 Elo above AA's v2 values recorded here (Kimi K3 1682 vs 1668, GPT-5.6 Sol 1730 vs 1711) — likely a different v2 snapshot; left null for parity |
| glm-5-3-flash | gdpvalAA | 2026-11-13 | Z.ai card chart (bench_53.png) shows "GDPVal-AA v2" 1773; same snapshot-mismatch concern as glm-5-3 (comparison figures 14–19 Elo above AA v2 values recorded here); left null for parity |
| gpt-6-2-astra | gpqaDiamond / sweBench / sweBenchPro / hle / mmluPro / aime | 2026-11-18 | not in OpenAI's launch post (relayed via the developer-forum announcement and coverage; openai.com returned 403) or model docs; deploymentsafety.openai.com/gpt-6-2-astra returns 404; AA's model page shows no GPQA/HLE figure; vals.ai page has none |
| gpt-6-2-astra | terminalBench | 2026-11-18 | only Terminal-Bench 4.0 (Vals AI 63.13%, max) and Terminal-Bench-Science exist; Vals has archived its 2.1 board and no longer runs new models on it |
| gpt-6-2-astra | lmarenaElo | 2026-11-18 | not on arena.ai's leaderboard changelog one day after release; re-check |
| gpt-6-2-sol | gpqaDiamond / sweBench / sweBenchPro / hle / gdpvalAA / mmluPro / aime | 2026-11-18 | not in OpenAI's launch material or model docs; deploymentsafety.openai.com/gpt-6-2-sol returns 404; AA's model page shows no figures for these |
| gpt-6-2-sol | terminalBench | 2026-11-18 | only Terminal-Bench 4.0 rankings reported (Vals AI 7th); no 2.1 run, Vals' 2.1 board archived |
| gpt-6-2-sol | lmarenaElo | 2026-11-18 | not on arena.ai's leaderboard changelog one day after release; re-check |
| mai-code-2 | gpqaDiamond / sweBench / sweBenchPro / hle / lmarenaElo / gdpvalAA / arcAgi2 / mmluPro / aime | 2026-11-18 | MAI Code 2 model card reports only DeepSWE 1.1, Terminal-Bench 2.1 and SWE Atlas; Microsoft's blog and microsoft.ai/models/mai-code-2 give only relative claims; not on AA's leaderboard, arena changelog or arcprize.org |
| mai-code-2 | costPerTask | 2026-11-18 | not on Artificial Analysis' leaderboard at launch; re-check |
| mai-code-2-flash | gpqaDiamond / sweBench / sweBenchPro / hle / lmarenaElo / gdpvalAA / arcAgi2 / mmluPro / aime | 2026-11-18 | same model card as mai-code-2 — only DeepSWE 1.1, Terminal-Bench 2.1 and SWE Atlas reported; not on AA, arena changelog or arcprize.org |
| mai-code-2-flash | costPerTask | 2026-11-18 | not on Artificial Analysis' leaderboard at launch; re-check |
| gemini-4-neon | gpqaDiamond / sweBench / sweBenchPro / hle / arcAgi2 | 2026-11-19 | not in Google's evaluation PDF or blog (only HLE-Diamond 71.3%, AA's subset); AA's model page shows no per-eval scores; no arcprize.org result at launch — re-check |
| gemini-4-neon | terminalBench | 2026-11-19 | only Terminal-Bench 4.1 published (65.2%, AA-sourced), not the tracked 2.1 |
| gemini-4-neon | gdpvalAA | 2026-11-19 | no GDPval-AA v2 figure from Google or on AA's model page |
| gemini-4-neon | mmluPro / aime | 2026-11-19 | retired; not in Google's table |
| microsoft-decision-1 | all benchmarks | 2026-11-19 | not applicable, not merely unpublished: typed-decision model that cannot generate text; Microsoft reports only its own 36-benchmark decision-format comparison |
| microsoft-decision-1 | costPerTask / knowledgeCutoff / maxOutput | 2026-11-19 | decision model with no output tokens; no AA Intelligence Index cost; launch post and Foundry catalog publish no cutoff |
| qwen4-max | gpqaDiamond / sweBench / sweBenchPro / arcAgi2 / mmluPro / aime | 2026-11-19 | not in Alibaba's press release or launch chart (as relayed by VentureBeat/DataCamp); AA model page shows no per-eval scores; no arcprize.org result at launch — re-check |
| qwen4-max | hle | 2026-11-19 | Alibaba's launch chart gives 51.7 (tool use unstated) but the qwen.ai post would not render, so the figure was seen only via VentureBeat/DataCamp; AA's HLE page did not list it. In notes; re-check against the official post |
| qwen4-max | terminalBench | 2026-11-19 | only Terminal-Bench 4.0 published (48.5 Alibaba; 48.48 Vals), not the tracked 2.1 |
| qwen4-max | lmarenaElo | 2026-11-19 | not on arena.ai Text Arena (Nov 18 board); Code Arena 1750 only |
| qwen4-max | gdpvalAA | 2026-11-19 | AA lists GDPval-AA v2.1 1809 only (key tracks v2); in notes |
| mai-cyber-2-flash | all benchmarks | 2026-11-19 | Microsoft reports only CyberGym-E2E and WebExploitBench; no model card for this version; not on AA, arena.ai or arcprize.org |
| mai-cyber-2-flash | maxOutput / knowledgeCutoff / costPerTask | 2026-11-19 | no model card for this version (model page links the MAI-Cyber-1-Flash card); not on Artificial Analysis |
| microsoft-decision-1-1 | all benchmarks | 2026-11-19 | not applicable, not merely unpublished: typed-decision model that cannot generate text; Microsoft reports AA Decision Index v2.1 68 and its own 102-benchmark decision suite only |
| microsoft-decision-1-1 | costPerTask / knowledgeCutoff / maxOutput | 2026-11-19 | decision model with no output tokens; no AA Intelligence Index cost; GA post and Foundry catalog publish no cutoff |
| hy4-flash | mmluPro / gpqaDiamond / sweBench / sweBenchPro / aime / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-11-22 | no primary-source figure maps to this site's tracked keys at launch — Tencent's own chart reports DeepSWE, OSWorld 2.1, Terminal-Bench 4.0 (not 2.1), MMLU and SuperGPQA instead; Artificial Analysis had not listed the model (model page 404 at launch week); no arena.ai text-board or arcprize.org entry found |
| hy4-flash | terminalBench | 2026-11-22 | only Terminal-Bench 4.0 (15.2%, Tencent's chart) published; the 2.1 version this site tracks has no run |
| hy4-flash | costPerTask / knowledgeCutoff | 2026-11-22 | not on Artificial Analysis at launch week; no knowledge cutoff published in any coverage found |
| glm-5-4 | all benchmarks | 2026-12-07 | Z.ai publishes no scores on docs.z.ai/guides/llm/glm-5.4; Artificial Analysis lists HLE-Diamond 36.9 but no tracked key; not on arena.ai's text board (2026-11-22) |
| glm-5-4 | knowledgeCutoff | 2026-11-24 | not stated in Z.ai's docs or launch coverage |
| hy4 | mmluPro / gpqaDiamond / sweBench / sweBenchPro / aime / arcAgi2 | 2026-11-25 | Tencent's Hy4 charts (benchmark.jpg, benchmark-limitations.jpg, benchmark-appendix.jpg on huggingface.co/tencent/Hy4, read directly) have no row for these on the instruct model; the only MMLU-Pro figure (73.9) is the pretrained Hy4 *base* few-shot score — rejected; not on Artificial Analysis or arcprize.org |
| hy4 | terminalBench | 2026-11-25 | only Terminal-Bench 4.0 (44.4) and Terminal-Bench Science 0.1 (19.8) published; no 2.1 run |
| hy4 | hle | 2026-11-25 | Tencent reports HLE-Full with tools 59.1 only; no no-tools figure in the appendix or the HF eval results |
| hy4 | lmarenaElo / gdpvalAA | 2026-11-25 | arena.ai lists hy4 on the Agent Arena only (index 1,170, #19 of 65), not the text leaderboard; Artificial Analysis model page 404 so no GDPval-AA rating |
| hy4 | costPerTask / knowledgeCutoff | 2026-11-25 | artificialanalysis.ai/models/hy4 returns 404; no cutoff on the HF card, Tencent Cloud docs or launch coverage, and the system card PDF (hy.tencent.ai/Hy4_system_card.pdf) serves a JS shell to automated fetches, so it could not be read |
| kolibri-1-1 | hle | 2026-11-25 | the card's only English HLE row is "Humanity's Last Exam Diamond (EN)" 10.5 (DE 22.1), an undefined subset that rescores Kolibri 1 at 6.5 vs 21.5 on its own card — not comparable; in notes |
| kolibri-1-1 | mmluPro | 2026-11-25 | only in the base-model pre-training table; not in the post-training results |
| kolibri-1-1 | sweBenchPro, gdpvalAA, arcAgi2 | 2026-11-25 | not in the Hugging Face model card or the launch post; no third-party run found |
| kolibri-1-1 | lmarenaElo | 2026-11-25 | no hosted endpoint, not on the arena.ai text board two days after release; re-check |
| kolibri-1-1 | costPerTask | 2026-11-25 | no Artificial Analysis model page (404); re-check |
| kolibri-1-1 | pricing | 2026-11-25 | open weights only; no inference provider on Hugging Face, no OpenRouter listing, Aleph Alpha Inference API is contact-sales with no public price |
| kolibri-1-1 | maxOutput | 2026-11-25 | unpublished on the model card and launch post; the card's max_tokens=1024 is a pre-training eval setting, not an output limit |
| mellum2-1-instruct | aime | 2026-11-26 | JetBrains reports only a pooled AIME 2025+2026 score (61.1, avg@8, 60 questions) on the HF card — not a single exam; in notes |
| mellum2-1-instruct | mmluPro / hle / arcAgi2 | 2026-11-26 | not on the HF model card or the launch post (card has MMLU-Redux 82.8, MixEval-Hard 31.7 instead); no third-party run found |
| mellum2-1-instruct | lmarenaElo / gdpvalAA / costPerTask | 2026-11-26 | no hosted endpoint; artificialanalysis.ai/models/mellum2-1-instruct 404, not on arena.ai; re-check |
| mellum2-1-instruct | pricing | 2026-11-26 | open weights only; no HF inference provider, no OpenRouter listing (checked openrouter.ai/api/v1/models), no JetBrains API price |
| mellum2-1-instruct | maxOutput / knowledgeCutoff | 2026-11-26 | neither stated on the HF card or blog; quickstart max_tokens=81920 is an example setting, not a limit |
| ernie-5-5-flash-preview | terminalBench | 2026-11-27 | Baidu's HF card reports Terminal-Bench 4.0 (46.5, own eval) only, not the tracked 2.1; no Vals AI or other TB 2.1 run found; in notes |
| ernie-5-5-flash-preview | hle | 2026-11-27 | Baidu's 46.4 is the text-only HLE subset (marked † on the HF card), not the full set; no third-party full-set run; in notes |
| ernie-5-5-flash-preview | gpqaDiamond / sweBench / sweBenchPro / arcAgi2 / mmluPro / aime | 2026-11-27 | not in Baidu's 20-row HF evaluation table or the launch blog (which carries benchmarks only as images); no third-party run found |
| ernie-5-5-flash-preview | lmarenaElo | 2026-11-27 | not on arena.ai's text leaderboard (checked 2026-11-27); only an unconfirmed third-party claim of a Code Arena WebDev score (1668), which is a different board; re-check |
| ernie-5-5-flash-preview | gdpvalAA / costPerTask | 2026-11-27 | artificialanalysis.ai/models/ernie-5-5-flash-preview returns 404; re-check |
| ernie-5-5-flash-preview | maxOutput / knowledgeCutoff | 2026-11-27 | neither on the HF card, the launch blog or Qianfan's pricing page; OpenRouter's max_completion_tokens 921,600 is a router setting, not a Baidu figure |

| palm | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| palm | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| palm | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| palm | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| palm | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| palm | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| palm | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| palm | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| palm | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| palm | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| palm | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| palm | maxOutput | 2026-11-27 | not published separately at launch |
| palm | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| palm | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| opt-175b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| opt-175b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| opt-175b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| opt-175b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| opt-175b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| opt-175b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| opt-175b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| opt-175b | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| opt-175b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| opt-175b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| opt-175b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| opt-175b | maxOutput | 2026-11-27 | not published separately at launch |
| opt-175b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| opt-175b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| bloom | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| bloom | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| bloom | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| bloom | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| bloom | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| bloom | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| bloom | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| bloom | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| bloom | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| bloom | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| bloom | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| bloom | maxOutput | 2026-11-27 | not published separately at launch |
| bloom | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| bloom | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| glm-130b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| glm-130b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| glm-130b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| glm-130b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| glm-130b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| glm-130b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| glm-130b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| glm-130b | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| glm-130b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| glm-130b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| glm-130b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| glm-130b | maxOutput | 2026-11-27 | not published separately at launch |
| glm-130b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| glm-130b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| galactica | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| galactica | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| galactica | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| galactica | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| galactica | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| galactica | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| galactica | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| galactica | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| galactica | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| galactica | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| galactica | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| galactica | maxOutput | 2026-11-27 | not published separately at launch |
| galactica | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| galactica | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| text-davinci-003 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| text-davinci-003 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| text-davinci-003 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| text-davinci-003 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| text-davinci-003 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| text-davinci-003 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| text-davinci-003 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| text-davinci-003 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| text-davinci-003 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| text-davinci-003 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| text-davinci-003 | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| text-davinci-003 | maxOutput | 2026-11-27 | not published separately at launch |
| text-davinci-003 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| llama | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| llama | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| llama | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| llama | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| llama | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| llama | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| llama | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| llama | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| llama | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| llama | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| llama | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| llama | maxOutput | 2026-11-27 | not published separately at launch |
| llama | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| llama | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| gpt-3-5-turbo | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| gpt-3-5-turbo | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| gpt-3-5-turbo | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| gpt-3-5-turbo | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| gpt-3-5-turbo | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| gpt-3-5-turbo | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| gpt-3-5-turbo | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| gpt-3-5-turbo | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| gpt-3-5-turbo | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| gpt-3-5-turbo | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| gpt-3-5-turbo | maxOutput | 2026-11-27 | not published separately at launch |
| gpt-3-5-turbo | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| jurassic-2 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| jurassic-2 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| jurassic-2 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| jurassic-2 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| jurassic-2 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| jurassic-2 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| jurassic-2 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| jurassic-2 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| jurassic-2 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| jurassic-2 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| jurassic-2 | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| jurassic-2 | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| jurassic-2 | maxOutput | 2026-11-27 | not published separately at launch |
| jurassic-2 | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| jurassic-2 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| claude-1 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| claude-1 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| claude-1 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| claude-1 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| claude-1 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| claude-1 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| claude-1 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| claude-1 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| claude-1 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| claude-1 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| claude-1 | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| claude-1 | maxOutput | 2026-11-27 | not published separately at launch |
| claude-1 | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| claude-1 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| claude-instant | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| claude-instant | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| claude-instant | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| claude-instant | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| claude-instant | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| claude-instant | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| claude-instant | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| claude-instant | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| claude-instant | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| claude-instant | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| claude-instant | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| claude-instant | maxOutput | 2026-11-27 | not published separately at launch |
| claude-instant | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| claude-instant | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| chatglm-6b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| chatglm-6b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| chatglm-6b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| chatglm-6b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| chatglm-6b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| chatglm-6b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| chatglm-6b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| chatglm-6b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| chatglm-6b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| chatglm-6b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| chatglm-6b | maxOutput | 2026-11-27 | not published separately at launch |
| chatglm-6b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| chatglm-6b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| ernie-bot | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| ernie-bot | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| ernie-bot | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| ernie-bot | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| ernie-bot | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| ernie-bot | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| ernie-bot | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| ernie-bot | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| ernie-bot | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| ernie-bot | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| ernie-bot | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| ernie-bot | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| ernie-bot | maxOutput | 2026-11-27 | not published separately at launch |
| ernie-bot | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| ernie-bot | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| palm-2 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| palm-2 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| palm-2 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| palm-2 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| palm-2 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| palm-2 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| palm-2 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| palm-2 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| palm-2 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| palm-2 | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| palm-2 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| falcon-40b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| falcon-40b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| falcon-40b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| falcon-40b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| falcon-40b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| falcon-40b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| falcon-40b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| falcon-40b | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| falcon-40b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| falcon-40b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| falcon-40b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| falcon-40b | maxOutput | 2026-11-27 | not published separately at launch |
| falcon-40b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| falcon-40b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| inflection-1 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| inflection-1 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| inflection-1 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| inflection-1 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| inflection-1 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| inflection-1 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| inflection-1 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| inflection-1 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| inflection-1 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| inflection-1 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| inflection-1 | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| inflection-1 | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| inflection-1 | maxOutput | 2026-11-27 | not published separately at launch |
| inflection-1 | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| inflection-1 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| claude-2 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| claude-2 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| claude-2 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| claude-2 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| claude-2 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| claude-2 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| claude-2 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| claude-2 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| claude-2 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| claude-2 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| claude-2 | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| claude-2 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| llama-2 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| llama-2 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| llama-2 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| llama-2 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| llama-2 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| llama-2 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| llama-2 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| llama-2 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| llama-2 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| llama-2 | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| llama-2 | maxOutput | 2026-11-27 | not published separately at launch |
| llama-2 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| qwen-7b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| qwen-7b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| qwen-7b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| qwen-7b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| qwen-7b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| qwen-7b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| qwen-7b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| qwen-7b | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| qwen-7b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| qwen-7b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| qwen-7b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| qwen-7b | maxOutput | 2026-11-27 | not published separately at launch |
| qwen-7b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| qwen-7b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| code-llama | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| code-llama | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| code-llama | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| code-llama | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| code-llama | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| code-llama | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| code-llama | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| code-llama | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| code-llama | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| code-llama | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| code-llama | maxOutput | 2026-11-27 | not published separately at launch |
| code-llama | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| code-llama | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| falcon-180b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| falcon-180b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| falcon-180b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| falcon-180b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| falcon-180b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| falcon-180b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| falcon-180b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| falcon-180b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| falcon-180b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| falcon-180b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| falcon-180b | maxOutput | 2026-11-27 | not published separately at launch |
| falcon-180b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| falcon-180b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| mistral-7b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| mistral-7b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| mistral-7b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| mistral-7b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| mistral-7b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| mistral-7b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| mistral-7b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| mistral-7b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| mistral-7b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| mistral-7b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| mistral-7b | maxOutput | 2026-11-27 | not published separately at launch |
| mistral-7b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| mistral-7b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| ernie-4-0 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| ernie-4-0 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| ernie-4-0 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| ernie-4-0 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| ernie-4-0 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| ernie-4-0 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| ernie-4-0 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| ernie-4-0 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| ernie-4-0 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| ernie-4-0 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| ernie-4-0 | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| ernie-4-0 | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| ernie-4-0 | maxOutput | 2026-11-27 | not published separately at launch |
| ernie-4-0 | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| ernie-4-0 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| deepseek-coder | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| deepseek-coder | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| deepseek-coder | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| deepseek-coder | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| deepseek-coder | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| deepseek-coder | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| deepseek-coder | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| deepseek-coder | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| deepseek-coder | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| deepseek-coder | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| deepseek-coder | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| deepseek-coder | maxOutput | 2026-11-27 | not published separately at launch |
| deepseek-coder | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| deepseek-coder | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| grok-1 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| grok-1 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| grok-1 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| grok-1 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| grok-1 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| grok-1 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| grok-1 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| grok-1 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| grok-1 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| grok-1 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| grok-1 | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| grok-1 | maxOutput | 2026-11-27 | not published separately at launch |
| grok-1 | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| grok-1 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| yi-34b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| yi-34b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| yi-34b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| yi-34b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| yi-34b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| yi-34b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| yi-34b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| yi-34b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| yi-34b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| yi-34b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| yi-34b | maxOutput | 2026-11-27 | not published separately at launch |
| yi-34b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| claude-2-1 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| claude-2-1 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| claude-2-1 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| claude-2-1 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| claude-2-1 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| claude-2-1 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| claude-2-1 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| claude-2-1 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| claude-2-1 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| claude-2-1 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| claude-2-1 | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| claude-2-1 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| inflection-2 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| inflection-2 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| inflection-2 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| inflection-2 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| inflection-2 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| inflection-2 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| inflection-2 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| inflection-2 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| inflection-2 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| inflection-2 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| inflection-2 | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| inflection-2 | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| inflection-2 | maxOutput | 2026-11-27 | not published separately at launch |
| inflection-2 | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| inflection-2 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| deepseek-llm-67b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| deepseek-llm-67b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| deepseek-llm-67b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| deepseek-llm-67b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| deepseek-llm-67b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| deepseek-llm-67b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| deepseek-llm-67b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| deepseek-llm-67b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| deepseek-llm-67b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| deepseek-llm-67b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| deepseek-llm-67b | maxOutput | 2026-11-27 | not published separately at launch |
| deepseek-llm-67b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| deepseek-llm-67b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| qwen-72b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| qwen-72b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| qwen-72b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| qwen-72b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| qwen-72b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| qwen-72b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| qwen-72b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| qwen-72b | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| qwen-72b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| qwen-72b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| qwen-72b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| qwen-72b | maxOutput | 2026-11-27 | not published separately at launch |
| qwen-72b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| qwen-72b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| gemini-1-0-ultra | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| gemini-1-0-ultra | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| gemini-1-0-ultra | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| gemini-1-0-ultra | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| gemini-1-0-ultra | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| gemini-1-0-ultra | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| gemini-1-0-ultra | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| gemini-1-0-ultra | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| gemini-1-0-ultra | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| gemini-1-0-ultra | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| gemini-1-0-ultra | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| gemini-1-0-ultra | maxOutput | 2026-11-27 | not published separately at launch |
| gemini-1-0-ultra | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| gemini-1-0-ultra | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| gemini-1-0-pro | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| gemini-1-0-pro | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| gemini-1-0-pro | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| gemini-1-0-pro | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| gemini-1-0-pro | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| gemini-1-0-pro | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| gemini-1-0-pro | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| gemini-1-0-pro | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| gemini-1-0-pro | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| gemini-1-0-pro | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| gemini-1-0-pro | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| gemini-1-0-pro | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| gemini-1-0-nano | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| gemini-1-0-nano | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| gemini-1-0-nano | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| gemini-1-0-nano | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| gemini-1-0-nano | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| gemini-1-0-nano | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| gemini-1-0-nano | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| gemini-1-0-nano | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| gemini-1-0-nano | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| gemini-1-0-nano | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| gemini-1-0-nano | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| gemini-1-0-nano | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| gemini-1-0-nano | maxOutput | 2026-11-27 | not published separately at launch |
| gemini-1-0-nano | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| gemini-1-0-nano | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| mixtral-8x7b | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| mixtral-8x7b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| mixtral-8x7b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| mixtral-8x7b | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| mixtral-8x7b | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| mixtral-8x7b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| mixtral-8x7b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| mixtral-8x7b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| mixtral-8x7b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| mixtral-8x7b | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| mixtral-8x7b | maxOutput | 2026-11-27 | not published separately at launch |
| mixtral-8x7b | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| mixtral-8x7b | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| mistral-medium | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| mistral-medium | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| mistral-medium | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| mistral-medium | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| mistral-medium | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| mistral-medium | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| mistral-medium | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| mistral-medium | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| mistral-medium | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| mistral-medium | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| mistral-medium | maxOutput | 2026-11-27 | not published separately at launch |
| mistral-medium | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| mistral-medium | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| phi-2 | mmluPro | 2026-11-27 | MMLU-Pro (May 2024) postdates model; lab never reported it |
| phi-2 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond (benchmark published Nov 2023) |
| phi-2 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| phi-2 | sweBenchPro | 2026-11-27 | predates benchmark; never evaluated by the lab |
| phi-2 | terminalBench | 2026-11-27 | predates Terminal-Bench 2.1; never evaluated |
| phi-2 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| phi-2 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| phi-2 | lmarenaElo | 2026-11-27 | no matching entry in LMArena text leaderboard (HF lmarena-ai/leaderboard-dataset, latest snapshot 2026-11-22) |
| phi-2 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never evaluated |
| phi-2 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); not on ARC-AGI-2 leaderboards |
| phi-2 | pricing | 2026-11-27 | no USD per-token launch price in a primary source (no public API, per-character, EUR or CNY billing) |
| phi-2 | contextWindow | 2026-11-27 | not published in lab announcement, paper or docs found |
| phi-2 | maxOutput | 2026-11-27 | not published separately at launch |
| phi-2 | knowledgeCutoff | 2026-11-27 | no month-precise cutoff published |
| phi-2 | costPerTask | 2026-11-27 | predates Artificial Analysis Intelligence Index coverage |
| glm-4 | pricing | 2026-11-27 | no public API price at launch found in a primary source |
| glm-4 | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| glm-4 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| glm-4 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| glm-4 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| glm-4 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| glm-4 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| glm-4 | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| glm-4 | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| glm-4 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| glm-4 | lmarenaElo | 2026-11-27 | arena.ai lists only GLM-4 (0520), a later checkpoint |
| qwen1-5-72b | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| qwen1-5-72b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| qwen1-5-72b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| qwen1-5-72b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| qwen1-5-72b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| qwen1-5-72b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| qwen1-5-72b | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| qwen1-5-72b | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| qwen1-5-72b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| qwen1-5-72b | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| gemma-7b | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| gemma-7b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| gemma-7b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| gemma-7b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| gemma-7b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| gemma-7b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| gemma-7b | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| gemma-7b | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| gemma-7b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| gemma-7b | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| mistral-large | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| mistral-large | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| mistral-large | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| mistral-large | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| mistral-large | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| mistral-large | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| mistral-large | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| mistral-large | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| mistral-large | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| mistral-large | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| claude-3-sonnet | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| claude-3-sonnet | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| claude-3-sonnet | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| claude-3-sonnet | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| claude-3-sonnet | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| claude-3-sonnet | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| claude-3-sonnet | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| claude-3-sonnet | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| inflection-2-5 | contextWindow | 2026-11-27 | not published in a primary source found |
| inflection-2-5 | pricing | 2026-11-27 | no public API price at launch found in a primary source |
| inflection-2-5 | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| inflection-2-5 | gpqaDiamond | 2026-11-27 | Inflection's GPQA Diamond figure is only in a chart image, not text |
| inflection-2-5 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| inflection-2-5 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| inflection-2-5 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| inflection-2-5 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| inflection-2-5 | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| inflection-2-5 | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| inflection-2-5 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| inflection-2-5 | lmarenaElo | 2026-11-27 | not on arena.ai text leaderboard |
| command-r | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| command-r | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| command-r | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| command-r | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| command-r | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| command-r | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| command-r | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| command-r | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| command-r | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| claude-3-haiku | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| claude-3-haiku | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| claude-3-haiku | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| claude-3-haiku | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| claude-3-haiku | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| claude-3-haiku | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| claude-3-haiku | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| claude-3-haiku | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| claude-3-haiku | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| dbrx | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| dbrx | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| dbrx | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| dbrx | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| dbrx | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| dbrx | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| dbrx | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| dbrx | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| dbrx | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| dbrx | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| dbrx | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| grok-1-5 | pricing | 2026-11-27 | no public API price at launch found in a primary source |
| grok-1-5 | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| grok-1-5 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| grok-1-5 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| grok-1-5 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| grok-1-5 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| grok-1-5 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| grok-1-5 | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| grok-1-5 | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| grok-1-5 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| grok-1-5 | lmarenaElo | 2026-11-27 | not on arena.ai text leaderboard |
| jamba | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| jamba | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| jamba | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| jamba | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| jamba | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| jamba | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| jamba | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| jamba | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| jamba | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| jamba | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| jamba | lmarenaElo | 2026-11-27 | base model; not on arena.ai |
| command-r-plus | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| command-r-plus | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| command-r-plus | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| command-r-plus | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| command-r-plus | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| command-r-plus | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| command-r-plus | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| command-r-plus | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| command-r-plus | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| command-r-plus | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| reka-core | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| reka-core | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| reka-core | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| reka-core | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| reka-core | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| reka-core | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| reka-core | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| reka-core | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| reka-core | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| reka-core | lmarenaElo | 2026-11-27 | arena.ai lists only Reka Core (20240904), a later checkpoint |
| mixtral-8x22b | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| mixtral-8x22b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| mixtral-8x22b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| mixtral-8x22b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| mixtral-8x22b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| mixtral-8x22b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| mixtral-8x22b | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| mixtral-8x22b | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| mixtral-8x22b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| mixtral-8x22b | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| llama-3-8b | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| llama-3-8b | gpqaDiamond | 2026-11-27 | Meta reported GPQA 0-shot without naming the split |
| llama-3-8b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| llama-3-8b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| llama-3-8b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| llama-3-8b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| llama-3-8b | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| llama-3-8b | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| llama-3-8b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| llama-3-8b | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| llama-3-70b | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| llama-3-70b | gpqaDiamond | 2026-11-27 | Meta reported GPQA 0-shot without naming the split |
| llama-3-70b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| llama-3-70b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| llama-3-70b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| llama-3-70b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| llama-3-70b | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| llama-3-70b | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| llama-3-70b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| llama-3-70b | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| phi-3-mini | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| phi-3-mini | gpqaDiamond | 2026-11-27 | Microsoft reported GPQA without naming the split |
| phi-3-mini | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| phi-3-mini | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| phi-3-mini | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| phi-3-mini | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| phi-3-mini | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| phi-3-mini | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| phi-3-mini | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| phi-3-mini | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| snowflake-arctic | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| snowflake-arctic | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| snowflake-arctic | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| snowflake-arctic | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| snowflake-arctic | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| snowflake-arctic | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| snowflake-arctic | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| snowflake-arctic | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| snowflake-arctic | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| snowflake-arctic | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| snowflake-arctic | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| deepseek-v2 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| deepseek-v2 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| deepseek-v2 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| deepseek-v2 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| deepseek-v2 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| deepseek-v2 | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| deepseek-v2 | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| deepseek-v2 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| deepseek-v2 | lmarenaElo | 2026-11-27 | only DeepSeek-V2.5 variants listed |
| yi-large | contextWindow | 2026-11-27 | not published in a primary source found |
| yi-large | pricing | 2026-11-27 | no public API price at launch found in a primary source |
| yi-large | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| yi-large | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| yi-large | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| yi-large | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| yi-large | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| yi-large | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| yi-large | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| yi-large | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| yi-large | lmarenaElo | 2026-11-27 | not on arena.ai text leaderboard |
| gemini-1-5-flash | gpqaDiamond | 2026-11-27 | Google reported GPQA 39.5% 0-shot without naming the split |
| gemini-1-5-flash | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| gemini-1-5-flash | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| gemini-1-5-flash | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| gemini-1-5-flash | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| gemini-1-5-flash | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| gemini-1-5-flash | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| gemini-1-5-flash | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| gemini-1-5-flash | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| phi-3-medium | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| phi-3-medium | gpqaDiamond | 2026-11-27 | Microsoft reported GPQA without naming the split |
| phi-3-medium | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| phi-3-medium | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| phi-3-medium | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| phi-3-medium | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| phi-3-medium | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| phi-3-medium | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| phi-3-medium | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| phi-3-medium | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| codestral | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| codestral | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| codestral | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| codestral | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| codestral | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| codestral | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| codestral | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| codestral | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| codestral | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| codestral | lmarenaElo | 2026-11-27 | not on arena.ai text leaderboard |
| qwen2-72b | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| qwen2-72b | gpqaDiamond | 2026-11-27 | Qwen reported GPQA 42.4 without naming the split |
| qwen2-72b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| qwen2-72b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| qwen2-72b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| qwen2-72b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| qwen2-72b | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| qwen2-72b | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| qwen2-72b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| qwen2-72b | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| nemotron-4-340b | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| nemotron-4-340b | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| nemotron-4-340b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| nemotron-4-340b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| nemotron-4-340b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| nemotron-4-340b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| nemotron-4-340b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| nemotron-4-340b | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| nemotron-4-340b | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| nemotron-4-340b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| nemotron-4-340b | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| deepseek-coder-v2 | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| deepseek-coder-v2 | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| deepseek-coder-v2 | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| deepseek-coder-v2 | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| deepseek-coder-v2 | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| deepseek-coder-v2 | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| deepseek-coder-v2 | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| deepseek-coder-v2 | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| deepseek-coder-v2 | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| deepseek-coder-v2 | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| gemma-2-27b | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| gemma-2-27b | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| gemma-2-27b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| gemma-2-27b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| gemma-2-27b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| gemma-2-27b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| gemma-2-27b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| gemma-2-27b | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| gemma-2-27b | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| gemma-2-27b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| gemma-2-27b | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| gemma-2-9b | pricing | 2026-11-27 | no first-party API price at launch found (open weights; hosted prices vary) |
| gemma-2-9b | mmluPro | 2026-11-27 | not in TIGER-Lab MMLU-Pro paper table; lab did not report |
| gemma-2-9b | gpqaDiamond | 2026-11-27 | lab did not report GPQA Diamond |
| gemma-2-9b | sweBench | 2026-11-27 | predates SWE-bench Verified (Aug 2024); no comparable lab figure |
| gemma-2-9b | aime | 2026-11-27 | never publicly evaluated on AIME by the lab |
| gemma-2-9b | hle | 2026-11-27 | predates benchmark (HLE Jan 2025); never evaluated |
| gemma-2-9b | arcAgi2 | 2026-11-27 | predates benchmark (Mar 2025); never evaluated |
| gemma-2-9b | sweBenchPro | 2026-11-27 | predates benchmark; lab never reported SWE-bench Pro |
| gemma-2-9b | terminalBench | 2026-11-27 | predates Terminal-Bench (all versions); never evaluated |
| gemma-2-9b | gdpvalAA | 2026-11-27 | predates GDPval-AA; never rated |
| gemma-2-9b | lmarenaElo | 2026-11-27 | arena.ai lists the model by rank only; score not shown in the public page on 2026-11-27 |
| gpt-4o-mini | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists GPT-4o mini (2024-07-18) only as rank 277 in its "not plotted" list; no score visible to fetch (Cloudflare blocks raw page) |
| gpt-4o-mini | mmluPro / sweBench / aime / hle | 2026-11-27 | OpenAI's launch post and simple-evals report MMLU/GPQA/MATH/HumanEval only; no first-party figure for these keys |
| mistral-nemo | mmluPro / gpqaDiamond / lmarenaElo | 2026-11-27 | Mistral's launch post carries benchmarks only as images; not on arena.ai text leaderboard |
| mistral-nemo | maxOutput / knowledgeCutoff | 2026-11-27 | not stated in the launch post or Mistral docs overview |
| llama-3-1-70b | sweBench / aime / hle | 2026-11-27 | Meta's 3.1 and 3.3 model cards report HumanEval/MBPP/MATH, not these keys |
| llama-3-1-70b | maxOutput / pricing | 2026-11-27 | Meta publishes no max-output figure and ran no first-party API |
| llama-3-1-70b | lmarenaElo | 2026-11-27 | arena.ai lists Llama 3.1 70B Instruct at rank 300 with no visible score |
| llama-3-1-8b | maxOutput / pricing / lmarenaElo | 2026-11-27 | no Meta figure or API; arena.ai rank 354, score not visible |
| grok-2 | gpqaDiamond | 2026-11-27 | xAI's launch table says "GPQA 56.0%" without naming the split |
| grok-2 | contextWindow / maxOutput / pricing / knowledgeCutoff | 2026-11-27 | not in the 2024-08-13 launch post; launch API was an enterprise preview with no public price (grok-2-1212 later $2/$10) |
| grok-2 | lmarenaElo | 2026-11-27 | arena.ai lists Grok 2 (2024-08-13) at rank 250, score not visible |
| grok-2-mini | gpqaDiamond / contextWindow / pricing / lmarenaElo | 2026-11-27 | xAI's "GPQA 51.0%" split unnamed; no public price or context at launch; arena.ai rank 287, score not visible |
| jamba-1-5-large | gpqaDiamond | 2026-11-27 | AI21's card reports "GPQA 36.9" without naming the split |
| jamba-1-5-large | pricing / maxOutput / lmarenaElo | 2026-11-27 | AI21 launch post and HF card give no price or max output; arena.ai rank 303, score not visible |
| deepseek-v2-5 | mmluPro | 2026-11-27 | HF card's 65.83 sits in auto-generated evaluation metadata, not DeepSeek's own table; not recorded |
| deepseek-v2-5 | gpqaDiamond / aime | 2026-11-27 | DeepSeek's card and release note report neither |
| deepseek-v2-5 | contextWindow / pricing / lmarenaElo | 2026-11-27 | release note and card state no context or price (served via rolling deepseek-chat alias); arena.ai rank 288, score not visible |
| o1-preview | mmluPro / sweBench / hle / lmarenaElo | 2026-11-27 | OpenAI's o1-preview posts report AIME/GPQA/MMLU/MATH/Codeforces only; arena.ai rank 188, score not visible |
| o1-mini | mmluPro / sweBench / hle / lmarenaElo | 2026-11-27 | not in OpenAI's o1-mini post; arena.ai rank 248, score not visible |
| pixtral-12b | mmluPro / gpqaDiamond / maxOutput | 2026-11-27 | Mistral's post reports multimodal benchmarks only |
| mistral-small-24-09 | benchmarks (all) / maxOutput | 2026-11-27 | Mistral's 2024-09-17 post gives no benchmark figures in text |
| qwen2-5-72b | gpqaDiamond | 2026-11-27 | Qwen's blog reports "GPQA 49.0" without naming the split |
| qwen2-5-72b | pricing / knowledgeCutoff / lmarenaElo | 2026-11-27 | open model not sold under its own name on Alibaba's API at launch; arena.ai rank 296, score not visible |
| gemini-1-5-pro-002 | mmluPro / aime / lmarenaElo | 2026-11-27 | Google's 2024-09-24 post gives only relative gains (~7% MMLU-Pro); exact table is an image; Gemini 2.5 report uses AIME 2025, not a launch figure; arena.ai rank 228, score not visible |
| llama-3-2-90b-vision | gpqaDiamond / mmluPro | 2026-11-27 | Meta's card reports GPQA main set (46.7) and no MMLU-Pro |
| llama-3-2-90b-vision | maxOutput / pricing | 2026-11-27 | no Meta figure or first-party API |
| llama-3-2-3b | gpqaDiamond / mmluPro / lmarenaElo | 2026-11-27 | Meta's card reports GPQA main set (32.8) only; arena.ai rank 380, score not visible |
| gemini-1-5-flash-8b | contextWindow / maxOutput / knowledgeCutoff | 2026-11-27 | GA post states only the 128K pricing tier; model spec page no longer published; forum posts are not official |
| gemini-1-5-flash-8b | benchmarks (all) | 2026-11-27 | Google published Flash-8B benchmarks only as a chart image |
| llama-3-1-nemotron-70b-instruct | mmluPro | 2026-11-27 | HF card's 62.78 is auto-generated evaluation metadata, not NVIDIA's own table; not recorded |
| llama-3-1-nemotron-70b-instruct | lmarenaElo | 2026-11-27 | card quotes Elo 1267 as of 2024-10-24 (a snapshot, not the current board); arena.ai rank 298, score not visible |
| ministral-8b | benchmarks (all) / maxOutput | 2026-11-27 | Mistral's post carries Ministral benchmarks only as images; arena.ai rank 337, score not visible |
| claude-3-5-haiku | hle / lmarenaElo | 2026-11-27 | not in Anthropic's addendum; arena.ai rank 263, score not visible |
| hunyuan-large | mmluPro | 2026-11-27 | HF card's 60.2 is the pretrained model, not the instruct model |
| hunyuan-large | pricing / maxOutput / knowledgeCutoff | 2026-11-27 | GitHub README and HF card list none |
| qwen2-5-coder-32b | sweBench / gpqaDiamond / mmluPro / pricing | 2026-11-27 | Qwen's blog gives only Aider/McEval/MdEval figures in text |
| pixtral-large | pricing | 2026-11-27 | Mistral's own price page not found; only aggregators ($2/$6) |
| pixtral-large | mmluPro / gpqaDiamond / maxOutput | 2026-11-27 | Mistral reports multimodal benchmarks only |
| qwq-32b-preview | gpqaDiamond | 2026-11-27 | Qwen's blog says "GPQA 65.2%" without naming the split |
| qwq-32b-preview | pricing / maxOutput / lmarenaElo | 2026-11-27 | no API price published; arena.ai rank 384, score not visible |
| nova-pro | gpqaDiamond | 2026-11-27 | Amazon's Nova technical report uses the GPQA main set (46.9) |
| nova-pro | knowledgeCutoff / lmarenaElo | 2026-11-27 | not in the report or Bedrock docs; arena.ai rank 301, score not visible |
| nova-lite | gpqaDiamond / knowledgeCutoff | 2026-11-27 | report uses GPQA main set (42.0); no cutoff published |
| nova-micro | gpqaDiamond / knowledgeCutoff | 2026-11-27 | report uses GPQA main set (40.0); no cutoff published |
| llama-3-3-70b | maxOutput / pricing / lmarenaElo | 2026-11-27 | no Meta figure or first-party API; arena.ai rank 274, score not visible |
| phi-4 | pricing / maxOutput / lmarenaElo | 2026-11-27 | Azure Foundry price not found in a primary source; arena.ai rank 331, score not visible |
| command-r7b | benchmarks (all) / maxOutput | 2026-11-27 | Cohere publishes only normalised Open LLM Leaderboard scores; not comparable |
| model-id | field | checked | reason |
|---|---|---|---|
| minimax-text-01 | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| minimax-text-01 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| minimax-text-01 | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| minimax-text-01 | hle | 2026-11-27 | not reported by lab (HLE published 2025-01-23, after/around launch) |
| kimi-k1-5 | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| kimi-k1-5 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| kimi-k1-5 | gpqaDiamond | 2026-11-27 | not in Moonshot technical report tables |
| kimi-k1-5 | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| kimi-k1-5 | hle | 2026-11-27 | not reported by lab (HLE published 2025-01-23, after/around launch) |
| kimi-k1-5 | pricing | 2026-11-27 | no public USD API price found at launch |
| doubao-1-5-pro | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| doubao-1-5-pro | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| doubao-1-5-pro | gpqaDiamond | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| doubao-1-5-pro | sweBench | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| doubao-1-5-pro | hle | 2026-11-27 | not reported by lab (HLE published 2025-01-23, after/around launch) |
| doubao-1-5-pro | pricing | 2026-11-27 | launch API pricing published in RMB only (no USD list price) |
| qwen2-5-max | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| qwen2-5-max | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| qwen2-5-max | gpqaDiamond | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| qwen2-5-max | sweBench | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| qwen2-5-max | hle | 2026-11-27 | not reported by lab (HLE published 2025-01-23, after/around launch) |
| qwen2-5-max | pricing | 2026-11-27 | no public USD API price found at launch |
| mistral-small-3 | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| mistral-small-3 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| mistral-small-3 | gpqaDiamond | 2026-11-27 | model card reports GPQA Main (5-shot CoT), not Diamond |
| mistral-small-3 | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| mistral-small-3 | hle | 2026-11-27 | not reported by lab (HLE published 2025-01-23, after/around launch) |
| mistral-small-3 | pricing | 2026-11-27 | mistral-small-2501 launch price not found (archived pricing pages from Feb 2025 render without prices) |
| o3-mini | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| gemini-2-0-flash-lite | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| gemini-2-0-flash-lite | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| gemini-2-0-flash-lite | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| gemini-2-0-flash-lite | hle | 2026-11-27 | not reported in lab announcement/model card |
| gemini-2-0-pro | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| gemini-2-0-pro | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| gemini-2-0-pro | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| gemini-2-0-pro | hle | 2026-11-27 | not reported in lab announcement/model card |
| gemini-2-0-pro | pricing | 2026-11-27 | experimental only; never priced |
| grok-3-mini | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| grok-3-mini | gpqaDiamond | 2026-11-27 | xAI reported GPQA only for non-reasoning mini beta (66.2%); Think figure only in chart |
| grok-3-mini | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| grok-3-mini | hle | 2026-11-27 | not reported in lab announcement/model card |
| mercury-coder | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| mercury-coder | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| mercury-coder | gpqaDiamond | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| mercury-coder | sweBench | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| mercury-coder | hle | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| mercury-coder | pricing | 2026-11-27 | no public USD API price found at launch |
| gpt-4-5 | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| qwq-32b | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| qwq-32b | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| qwq-32b | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| qwq-32b | hle | 2026-11-27 | not reported in lab announcement/model card |
| qwq-32b | pricing | 2026-11-27 | open-weights release; no first-party USD API price found at launch |
| gemma-3 | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| gemma-3 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| gemma-3 | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| gemma-3 | hle | 2026-11-27 | not reported in lab announcement/model card |
| gemma-3 | pricing | 2026-11-27 | open-weights release; no first-party USD API price found at launch |
| ernie-4-5 | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| ernie-4-5 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| ernie-4-5 | gpqaDiamond | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| ernie-4-5 | sweBench | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| ernie-4-5 | hle | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| ernie-4-5 | pricing | 2026-11-27 | launch API pricing published in RMB only (no USD list price) |
| ernie-x1 | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| ernie-x1 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| ernie-x1 | gpqaDiamond | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| ernie-x1 | sweBench | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| ernie-x1 | hle | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| ernie-x1 | pricing | 2026-11-27 | launch API pricing published in RMB only (no USD list price) |
| mistral-small-3-1 | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| mistral-small-3-1 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| mistral-small-3-1 | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| mistral-small-3-1 | hle | 2026-11-27 | not reported in lab announcement/model card |
| hunyuan-t1 | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| hunyuan-t1 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| hunyuan-t1 | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| hunyuan-t1 | hle | 2026-11-27 | not reported in lab announcement/model card |
| hunyuan-t1 | pricing | 2026-11-27 | launch API pricing published in RMB only (no USD list price) |
| deepseek-v3-0324 | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| deepseek-v3-0324 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| deepseek-v3-0324 | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| deepseek-v3-0324 | hle | 2026-11-27 | not reported in lab announcement/model card |
| llama-4-scout | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| llama-4-scout | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| llama-4-scout | hle | 2026-11-27 | not reported in lab announcement/model card |
| llama-4-scout | pricing | 2026-11-27 | open-weights release; no first-party USD API price found at launch |
| llama-3-1-nemotron-ultra-253b | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| llama-3-1-nemotron-ultra-253b | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| llama-3-1-nemotron-ultra-253b | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| llama-3-1-nemotron-ultra-253b | hle | 2026-11-27 | not reported in lab announcement/model card |
| llama-3-1-nemotron-ultra-253b | pricing | 2026-11-27 | open-weights release; no first-party USD API price found at launch |
| seed-thinking-v1-5 | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| seed-thinking-v1-5 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| seed-thinking-v1-5 | hle | 2026-11-27 | not reported in lab announcement/model card |
| seed-thinking-v1-5 | pricing | 2026-11-27 | launch API pricing published in RMB only (no USD list price) |
| glm-4-32b-0414 | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| glm-4-32b-0414 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| glm-4-32b-0414 | gpqaDiamond | 2026-11-27 | not reported in lab announcement/model card |
| glm-4-32b-0414 | hle | 2026-11-27 | not reported in lab announcement/model card |
| glm-4-32b-0414 | pricing | 2026-11-27 | open-weights release; no first-party USD API price found at launch |
| gpt-4-1-mini | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| gpt-4-1-mini | hle | 2026-11-27 | not reported in lab announcement/model card |
| gpt-4-1-nano | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| gpt-4-1-nano | sweBench | 2026-11-27 | OpenAI reported no SWE-bench Verified figure for nano |
| gpt-4-1-nano | hle | 2026-11-27 | not reported in lab announcement/model card |
| o4-mini | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| gemini-2-5-flash | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| gemini-2-5-flash | sweBench | 2026-11-27 | not in 04-17 launch table; GA table column mapping ambiguous in archived text |
| qwen3-30b-a3b | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| qwen3-30b-a3b | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| qwen3-30b-a3b | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| qwen3-30b-a3b | hle | 2026-11-27 | not reported in lab announcement/model card |
| qwen3-30b-a3b | pricing | 2026-11-27 | open-weights release; no first-party USD API price found at launch |
| mimo-7b | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| mimo-7b | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| mimo-7b | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| mimo-7b | hle | 2026-11-27 | not reported in lab announcement/model card |
| mimo-7b | pricing | 2026-11-27 | open-weights release; no first-party USD API price found at launch |
| phi-4-reasoning | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| phi-4-reasoning | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| phi-4-reasoning | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| phi-4-reasoning | hle | 2026-11-27 | not reported in lab announcement/model card |
| phi-4-reasoning | pricing | 2026-11-27 | open-weights release; no first-party USD API price found at launch |
| devstral | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| devstral | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| devstral | gpqaDiamond | 2026-11-27 | not reported in lab announcement/model card |
| devstral | hle | 2026-11-27 | not reported in lab announcement/model card |
| deepseek-r1-0528 | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| magistral-medium | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| magistral-medium | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| magistral-medium | hle | 2026-11-27 | not reported in lab announcement/model card |
| magistral-small | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| magistral-small | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| magistral-small | hle | 2026-11-27 | not reported in lab announcement/model card |
| o3-pro | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| o3-pro | gpqaDiamond | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| o3-pro | sweBench | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| o3-pro | hle | 2026-11-27 | lab published scores only as chart images; no text/table figure found |
| minimax-m1 | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| minimax-m1 | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| gemini-2-5-flash-lite | lmarenaElo | 2026-11-27 | arena.ai text leaderboard lists it among unplotted/deprecated models by rank only, no score shown |
| gemini-2-5-flash-lite | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| hunyuan-a13b | lmarenaElo | 2026-11-27 | not found on arena.ai text leaderboard; no lab-published launch Elo |
| hunyuan-a13b | arcAgi2 | 2026-11-27 | not in ARC Prize evaluations data (arcprize.org/media/data/evaluations.json) |
| hunyuan-a13b | sweBench | 2026-11-27 | not reported in lab announcement/model card |
| hunyuan-a13b | hle | 2026-11-27 | not reported in lab announcement/model card |
| hunyuan-a13b | pricing | 2026-11-27 | open-weights release; no first-party USD API price found at launch |
| devstral-medium | contextWindow | 2026-11-27 | not stated in Mistral's devstral-2507 announcement |
| qwen3-coder-480b | pricing | 2026-11-27 | hosted qwen3-coder-plus is tier-priced on Model Studio; launch blog gives no price |
| step-3 | gpqaDiamond | 2026-11-27 | StepFun's benchmark table is published only as an image on the HF card |
| step-3 | mmluPro | 2026-11-27 | StepFun's benchmark table is published only as an image on the HF card |
| step-3 | aime | 2026-11-27 | StepFun's benchmark table is published only as an image on the HF card |
| step-3 | pricing | 2026-11-27 | HF card points to platform.stepfun.com; no price found |
| glm-4-5 | aime | 2026-11-27 | technical report gives AIME 2024 only (91.0) |
| glm-4-5-air | aime | 2026-11-27 | technical report gives AIME 2024 only (89.4) |
| deepseek-v3-1 | pricing | 2026-11-27 | official price table is an image; secondary sources conflict ($1.68 vs $1.12 output) |
| deepseek-v3-1 | maxOutput | 2026-11-27 | not stated in DeepSeek's V3.1 news post or HF card |
| command-a-reasoning | pricing | 2026-11-27 | Cohere blog lists no API price |
| command-a-reasoning | gpqaDiamond | 2026-11-27 | only an unattributed 66.67 in the HF card's eval widget; no Cohere-stated figure |
| grok-code-fast-1 | contextWindow | 2026-11-27 | not in xAI's announcement; docs page gone (404); aggregators say 256K |
| mai-1-preview | lmarenaElo | 2026-11-27 | debuted on LMArena but no archived score found from a primary source |
| longcat-flash-chat | pricing | 2026-11-27 | no first-party API price found |
| longcat-flash-chat | hle | 2026-11-27 | not in the HF card's evaluation table |
| ernie-x1-1 | gpqaDiamond | 2026-11-27 | Baidu published only relative improvements, no benchmark scores |
| ernie-x1-1 | pricing | 2026-11-27 | pricing unclear at launch per reviewers; not on Baidu's announcement |
| qwen3-next-80b-a3b | hle | 2026-11-27 | not on the Thinking model card |
| qwen3-next-80b-a3b | pricing | 2026-11-27 | Model Studio price not verified |
| gpt-5-codex | gpqaDiamond | 2026-11-27 | OpenAI published coding results only |
| glm-4-6 | gpqaDiamond | 2026-11-27 | Z.ai's GLM-4.6 figures are image-only; trackers disagree (e.g. AIME 93.9 vs 98.6) |
| glm-4-6 | aime | 2026-11-27 | Z.ai's GLM-4.6 figures are image-only; trackers disagree |
| glm-4-6 | hle | 2026-11-27 | Z.ai's GLM-4.6 figures are image-only; 30.4 with tools only via a secondary source |
| ling-1t | pricing | 2026-11-27 | only third-party OpenRouter rate found ($0.57/$2.28) |
| ling-1t | gpqaDiamond | 2026-11-27 | HF card benchmarks are chart images; press release gives AIME only |
| composer-1 | pricing | 2026-11-27 | Cursor's announcement gives no price; current Cursor docs list only Composer 2.5 |
| swe-1-5 | sweBenchPro | 2026-11-27 | Cognition says "near-frontier" with no number |
| swe-1-5 | pricing | 2026-11-27 | not listed in Cognition's announcement |
| grok-4-1-fast | gpqaDiamond | 2026-11-27 | xAI's announcement gives tool-use evals only |
| deepseek-v3-2-speciale | sweBench | 2026-11-27 | technical report gives no SWE-bench figure for Speciale (no tool use) |
| nova-2-lite | pricing | 2026-11-27 | Bedrock model card defers to AWS pricing page; aggregators say $0.30/$2.50 |
| nova-2-lite | gpqaDiamond | 2026-11-27 | Nova 2 technical report PDF could not be retrieved; Amazon blog gives win counts only |
| hy-2-0 | gpqaDiamond | 2026-11-27 | Tencent published no numeric scores at launch |
| hy-2-0 | pricing | 2026-11-27 | Tencent Cloud price not found |
| devstral-2 | terminalBench | 2026-11-27 | Mistral reports Terminal Bench 2 (32.6), not 2.1 |
| minimax-m2-1 | pricing | 2026-11-27 | official MiniMax pay-as-you-go page 404; aggregators say $0.30/$1.20 |
| minimax-m2-1 | contextWindow | 2026-11-27 | not stated on the M2.1 model card or announcement |
| seed-1-8 | pricing | 2026-11-27 | not in ByteDance's announcement or model card |
| seed-1-8 | contextWindow | 2026-11-27 | not in ByteDance's announcement or model card |
| gpt-5-2-codex | sweBenchPro | 2026-11-27 | OpenAI claims SOTA without a number in the announcement text |
| gemini-3-flash | knowledgeCutoff | 2026-11-27 | model card defers to Gemini 3 Pro's; not stated directly |
| glm-4-7-flash | contextWindow | 2026-11-27 | HF model card states only a 131,072 max-new-token setting, no context length; docs.z.ai not checked for this model |
| qwen3-max-thinking | hle | 2026-11-27 | Alibaba published only HLE 49.8 with web search; no lab no-tools figure (Artificial Analysis' 26% is its own run) |
| qwen3-max-thinking | maxOutput | 2026-11-27 | no official max-output figure found; qwen.ai blog unreadable, Model Studio page doesn't list it |
| trinity-large-preview | pricing | 2026-11-27 | no first-party price; only served via OpenRouter at launch |
| trinity-large-preview | contextWindow | 2026-11-27 | card says pretrained 8,192 and extended to 512K; no served limit stated |
| claude-opus-4-6 | terminalBench | 2026-11-27 | only Terminal-Bench 2.0 (65.4) published at launch |
| claude-opus-4-6 | gdpvalAA | 2026-11-27 | launch GDPval-AA 1606 predates GDPval-AA v2 |
| gpt-5-3-codex | gpqaDiamond | 2026-11-27 | launch post reports no GPQA, HLE or SWE-bench Verified |
| gpt-5-3-codex-spark | pricing | 2026-11-27 | no API price published; design-partner API only; developers.openai.com model page 404 |
| gpt-5-3-codex-spark | sweBenchPro | 2026-11-27 | launch post names SWE-Bench Pro and Terminal-Bench 2.0 but gives no numbers |
| grok-4-20 | gpqaDiamond | 2026-11-27 | xAI published no benchmark table; only third-party (Artificial Analysis/OpenRouter) figures exist |
| grok-4-20 | maxOutput | 2026-11-27 | xAI model page lists no max output |
| gpt-5-3-instant | gpqaDiamond | 2026-11-27 | OpenAI published no standard benchmarks, only internal hallucination evals |
| gemini-3-1-flash-lite | knowledgeCutoff | 2026-11-27 | not listed on Google's model pages (preview or stable) |
| gemini-3-1-flash-lite | hle | 2026-11-27 | launch table is an image; only GPQA, MMMU-Pro and Arena Elo appear in text |
| sarvam-105b | pricing | 2026-11-27 | blog and docs read give no per-token price |
| minimax-m2-7 | maxOutput | 2026-11-27 | aggregators disagree (131,072 on Pi); MiniMax's current pricing/docs no longer list M2.7 |
| mimo-v2-pro | gpqaDiamond | 2026-11-27 | Xiaomi published only PinchBench and ClawEval at launch |
| qwen3-6-plus | pricing | 2026-11-27 | no first-party USD price found (Model Studio models page doesn't list it); OpenRouter $0.325/$1.95, Bailian ¥2/¥12 |
| qwen3-6-plus | terminalBench | 2026-11-27 | Alibaba reported Terminal-Bench 2.0 61.6 only; AA's 2.1 figure is third-party |
| claude-mythos-preview | contextWindow | 2026-11-27 | not published for the Preview; not listed on Anthropic's models overview |
| claude-opus-4-7 | terminalBench | 2026-11-27 | only Terminal-Bench 2.0 (69.4) published |
| claude-opus-4-7 | arcAgi2 | 2026-11-27 | not in Anthropic's launch table as reproduced; ARC Prize page not checked |
| mimo-v2-5-pro | gpqaDiamond | 2026-11-27 | model card gives only base-model few-shot GPQA (66.7) |
| laguna-m-1 | pricing | 2026-11-27 | free for a limited time on poolside API/OpenRouter at launch; no list price |
| mistral-medium-3-5 | maxOutput | 2026-11-27 | Mistral docs page doesn't state it |
| step-3-7-flash | gpqaDiamond | 2026-11-27 | model card reports only HLE (with tools), SWE-bench Pro and Terminal-Bench 2.1 |
| mai-thinking-1 | pricing | 2026-11-27 | Microsoft published no per-token price (private then public preview on Foundry) |
| mai-thinking-1 | sweBenchPro | 2026-11-27 | Microsoft says 'toe-to-toe with Claude Opus 4.6' without a number; tables not in page text |
| mai-code-1-flash | contextWindow | 2026-11-27 | announcement gives no context, parameters or price; Copilot-only |
| kimi-k2-7-code | sweBenchPro | 2026-11-27 | Moonshot's card reports only in-house and MCP benchmarks |
| fugu-ultra | knowledgeCutoff | 2026-11-27 | orchestrator over an undisclosed model pool; no cutoff published |
| ornith-1-0-397b | gpqaDiamond | 2026-11-27 | model card reports no GPQA or HLE |
| xing4-1-preview | sweBenchPro | 2026-12-01 | card reports only 'SWE-Bench Pro V2 (Hard51)' 74.5, a 51-task hard subset of v2, not the public split tracked |
| xing4-1-preview | hle | 2026-12-01 | card reports only 'HLE-diamond (w/ tools, text-only)' 52.3 |
| xing4-1-preview | pricing | 2026-12-01 | TeleAI Open Platform price not published in any source read; no OpenRouter listing |
| xing4-1-preview | maxOutput | 2026-12-01 | not stated on the GitHub README or Hugging Face card |
| ergo-1-0 | gpqaDiamond | 2026-12-01 | Amazon's announcement and model card report no GPQA, HLE, SWE-bench Verified/Pro or Terminal-Bench 2.1; GDPval-AA is v1.0 weighted score, not v2 Elo |
| step-5 | gpqaDiamond | 2026-12-01 | launch figures are Terminal-Bench 4.1 and Terminal-Bench-Science only; GPQA 93.5 in coverage belongs to Step 5 Preview |
| step-5 | lmarenaElo | 2026-12-01 | an Elo of 1479 is reported in coverage without a named source; not found on LMArena at launch |
| inkling-2-mini | sweBenchPro | 2026-12-01 | lab reports only SWE-bench Pro v2 (Hard) 77.9% |
| inkling-2-mini | hle | 2026-12-01 | lab reports only HLE-Diamond 15.2% |
| inkling-2-mini | gpqaDiamond | 2026-12-01 | launch post discusses GPQA token efficiency but gives no score |
| ling-3-2-flash | gpqaDiamond | 2026-12-01 | no tracked benchmark published; launch claims are OmniDocBench and other in-house multimodal evals |
| ling-3-2-air | contextWindow | 2026-12-01 | card states no maximum; Artificial Analysis says 1M, card's SGLang recipe and Featherless use 262,144 |
| ling-3-2-air | gpqaDiamond | 2026-12-01 | card reports only AA-style evals (Terminal-Bench 4.0, AutomationBench-AA, GDP.pdf, Briefcase, Harvey LAB) |
| minimax-m4 | all tracked benchmarks | 2026-12-07 | technical report Table 2 has no tracked key (Terminal-Bench is 4.1); Artificial Analysis lists HLE-Diamond 43.7 and Terminal-Bench 4.1 only; not on arena.ai's text board (2026-11-22) |
| minimax-m4 | knowledgeCutoff | 2026-12-06 | blog says pre/mid-training finished "50 days" before launch but gives no calendar date |
| qwen4-35b-a3b | sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-07 | card chart has GPQA but Terminal-Bench 4.1 only; Artificial Analysis lists HLE-Diamond 11.1; not on arena.ai's text board (2026-11-22) |
| qwen4-35b-a3b | knowledgeCutoff | 2026-12-07 | not on the HF card, Qwen Cloud page or Artificial Analysis |
| flint-1-1 | gpqaDiamond / sweBenchPro / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-07 | card covers Terminal-Bench 2.1, SWE-bench Pro v2 (not the tracked split), SWE-bench Verified, MCP-Atlas, WideSearch and IFEval only |
| flint-1-1 | pricing / costPerTask / maxOutput | 2026-12-07 | no per-token price (OpenRouter free route only); no Artificial Analysis page; only the shared 262,144 context is documented |
| minicpm5-15b-a2-5b | sweBenchPro / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-07 | card has SWE-Bench Pro Verified, HLE-Diamond and GDPval-AA v2.1, none of them the tracked versions; not on arena.ai's text board (2026-11-22) |
| minicpm5-15b-a2-5b | pricing / costPerTask / maxOutput / knowledgeCutoff | 2026-12-07 | Artificial Analysis lists OpenBMB's API as free, so cost per task is $0; no max output or cutoff on the card |
| raon-1-mini | sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-07 | HF card chart has Terminal-Bench Lite and a GDPVal judge score, not the tracked versions; none of the others |
| raon-1-mini | pricing / costPerTask / maxOutput / knowledgeCutoff | 2026-12-07 | free limited-time API only; no Artificial Analysis page; not stated on the HF card |
| nanbeige4-3-3b | hle / lmarenaElo / gdpvalAA / arcAgi2 / sweBench | 2026-12-11 | card has HLE with search only and a GDPval score that is not the AA Elo; arena.ai text board could not be opened |
| nanbeige4-3-3b | pricing / costPerTask / maxOutput / knowledgeCutoff | 2026-12-11 | no hosted API; card gives recommended max new tokens, not a cap |
| muse-ember-1-1 | all benchmarks | 2026-12-11 | Meta's post reports none of the tracked versions (Terminal-Bench is 4.1-AA); arena.ai text board could not be opened |
| muse-ember-1-1 | maxOutput / knowledgeCutoff | 2026-12-11 | not stated by Meta; 524,288 completion limit appears only on OpenRouter |
| subq-savant-1-4 | sweBenchPro / terminalBench / aime / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-11 | launch post gives GPQA Diamond only among the tracked keys |
| subq-savant-1-4 | costPerTask / maxOutput / knowledgeCutoff | 2026-12-11 | no Artificial Analysis page (404 or empty); docs state no output cap or cutoff |
| gpt-6-3-astra | gpqaDiamond / sweBench / sweBenchPro / hle / mmluPro / aime | 2026-12-16 | re-checked: not in OpenAI's launch post (openai.com/index/introducing-gpt-6-3-astra, now fetchable), model docs or latest-model guide; AA lists HLE-Diamond 74.6% (a subset, not the tracked HLE) and no GPQA; not on Scale's SWE-bench Pro public board |
| gpt-6-3-astra | terminalBench | 2026-12-14 | OpenAI reports Terminal-Bench 4.1 only (67.3%), not the tracked 2.1 |
| gpt-6-3-astra | lmarenaElo | 2026-12-16 | not on arena.ai's text leaderboard (board dated 2026-11-22); it is listed only on Code Arena WebDev (1951) and the Agent Arena, which are different boards; re-check |
| gpt-6-3-astra | gdpvalAA | 2026-12-16 | not on AA's GDPval-AA leaderboard, which now shows v2.1 (a different scale from the tracked v2) |
| gpt-6-3-astra | arcAgi2 | 2026-12-16 | not on arcprize.org's leaderboard; arcprize.org/results/openai-gpt-6-3-astra returns 404; re-check |
| deepseek-v4-1-flash-1214 | all tracked benchmarks | 2026-12-16 | HF card has Terminal-Bench 4.1, Terminal-Bench Science, OSWorld V2.1, SWE-sweep and THU-ResearchMath only; AA lists HLE-Diamond 33.1 and Terminal-Bench 4.1 only; no arcprize.org results page (404); not on arena.ai's text board (2026-11-22) |
| deepseek-v4-1-flash-1214 | knowledgeCutoff | 2026-12-16 | not on the HF card, DeepSeek's news post or pricing page |
| clef-2 | maxOutput / costPerTask / knowledgeCutoff | 2026-12-16 | decision model with no text output; no Artificial Analysis page; cutoff not on the HF card or Workers AI page |
| claude-opus-5-6 | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| claude-sonnet-5-6 | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| gpt-ada | sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| gpt-ada | contextWindow / maxOutput / knowledgeCutoff / pricing / costPerTask | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| gpt-6-2-cyber | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| gpt-6-2-cyber | knowledgeCutoff / costPerTask | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| gemini-helium | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / gdpvalAA / arcAgi2 / lmarenaElo | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| gemini-titanium | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| gemini-titanium | contextWindow / maxOutput / knowledgeCutoff / costPerTask | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| gemini-decision-2 | maxOutput / knowledgeCutoff / costPerTask | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| nemotron-3-5-decision-8b | maxOutput / knowledgeCutoff / pricing / costPerTask | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| mistral-5-flash | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| mistral-5-flash | maxOutput / knowledgeCutoff | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| mistral-5-nano | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| mistral-5-nano | maxOutput / knowledgeCutoff | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| intellect-4 | gpqaDiamond / sweBench / sweBenchPro / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| intellect-4 | maxOutput / knowledgeCutoff / costPerTask | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| muse-glimmer-1-5 | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| muse-glimmer-1-5 | maxOutput | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| subq-savant-1-5 | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| subq-savant-1-5 | maxOutput / knowledgeCutoff | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| kimi-k3-2-flash | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| kimi-k3-2-flash | maxOutput / knowledgeCutoff | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| sensenova-6-9-flash | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| sensenova-6-9-flash | maxOutput / knowledgeCutoff / costPerTask | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| hydra-1-flash | gpqaDiamond / sweBench / sweBenchPro / terminalBench / hle / lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| hydra-1-flash | knowledgeCutoff / costPerTask | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| nemotron-labs-cascade-3 | lmarenaElo / gdpvalAA / arcAgi2 | 2026-12-24 | not in the lab's launch post or model card (other versions or subsets, where reported, are in notes); arena.ai blocked direct reads |
| nemotron-labs-cascade-3 | maxOutput / knowledgeCutoff / pricing / costPerTask | 2026-12-24 | not found in the lab's published material or on Artificial Analysis |
| seed-2-2-turbo (not added) | whole entry | 2026-12-24 | ByteDance's Doubao Seed 2.2 Turbo: secondary coverage only, sources split between 2026-12-15 and 2026-12-16; add once an official page is confirmed |
| gemini-helium | lmarenaElo | 2026-12-24 | a search summary gave 1497 for "Gemini Helium xHigh"; arena.ai blocked direct reads, so not recorded; re-check |
| qwen3-8-max, gpt-5-6-terra, gpt-5-6-luna, gemini-3-5-flash-lite, claude-opus-5, inkling, inkling-small, minimax-m3, nemotron-3-5-lightning, grok-4-6, qwen3-8-27b, claude-fable-5-1, qwen3-8-flash-next, gemini-3-8-flash, gpt-6-astra, muse-spark-1-3, muse-spark-open, gpt-6-sol, nanbeige4-3-33b, lfm3-1-7b, gpt-6-2-astra, minicpm5-15b-a2-5b, nanbeige4-3-3b | aaIndex on v5.1 | 2026-12-24 | Artificial Analysis moved to v5.1 and shows no v5.1 score for these; last v5.0.2 value kept and labelled as such |
| nemotron-labs-dory-2-0-4b | sweBenchPro / lmarenaElo / arcAgi2 | 2026-12-28 | not in NVIDIA's research-page/model-card benchmark set as reproduced by multiple third-party aggregators; no arena.ai or ARC Prize listing found; primary HF model card unreachable from this sandbox |
| nemotron-labs-dory-2-0-4b | hle | 2026-12-28 | sources disagree/don't corroborate a K=4 figure — one aggregator gives 13.7 at K=2 with no K=4 value shown, another gives 15.8 at K=4 with no second source agreeing; left null rather than guess |
| nemotron-labs-dory-2-0-4b | gdpvalAA | 2026-12-28 | one aggregator shows a "GDPval" Elo table (651/878/941/943 across K=1-4), but it is not confirmed as Artificial Analysis' GDPval-AA v2 measurement (this site's gdpvalAA key) rather than a NVIDIA-reported metric on a different scale, and AA shows no coverage of this model; left null |
| nemotron-labs-dory-2-0-4b | mmluPro | 2026-12-28 | retired key; not reported in NVIDIA's benchmark set for this release |
| nemotron-labs-dory-2-0-4b | maxOutput / knowledgeCutoff / pricing / costPerTask / speed | 2026-12-28 | no max output cap, knowledge cutoff, hosted pricing (no OpenRouter/DeepInfra/Together listing found) or Artificial Analysis coverage found for this brand-new release |
