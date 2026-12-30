---
type: Data Gap Report
title: Model spec gaps
description: Cells researched under protocols/MODEL_SPECS_PROTOCOL.md and found unverifiable from primary sources. Re-runs
  skip everything listed here.
tags:
- data
generated:
  by: human:maia
  at: '2026-08-16T00:27:36Z'
---

# Model spec gaps

Cells researched under `protocols/MODEL_SPECS_PROTOCOL.md` and found unverifiable
from primary sources. Re-runs skip everything listed here.

Format: `model-id · field · YYYY-MM-DD · what was searched`

<!-- entries appended by the spec-filler protocol -->

claude-fable-5 · predecessorId · 2026-08-05 · Anthropic's own announcement (anthropic.com/news/claude-fable-5-mythos-5) and models overview page position Fable 5 as a new capability tier ("Mythos-class model we've made safe for general use"), not a stated replacement of a specific earlier model. No lineage claim found.
gpt-5-6-sol · predecessorId · 2026-08-05 · OpenAI's own model docs page (developers.openai.com/api/docs/models/gpt-5.6-sol) states no specific predecessor is identified. The primary announcement (openai.com/index/gpt-5-6/) returned HTTP 403 and could not be fetched directly; secondary sources describe Sol as the flagship successor to GPT-5.5 but no primary-source sentence was verified.
gemini-3-6-flash · predecessorId · 2026-08-05 · Google's own launch post (blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/) says 3.6 Flash is "building on Gemini 3.5 Flash" but explicitly frames the models as complementary, not one replacing the other. No supersession claim.
deepseek-v4-flash-0731 · predecessorId · 2026-08-05 · DeepSeek's own HF model card (huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731) states "superseding the preview version" of DeepSeek-V4-Flash, but doesn't name a specific dated preview model id. The closest tracked candidate, `deepseek-v4` (2026-04-24), bundles both V4-Pro and V4-Flash-preview pricing/notes together and doesn't unambiguously correspond to "the preview version" of V4-Flash specifically — left null rather than guess which variant it refers to.
muse-spark-1-1 · predecessorId · 2026-08-05 · Re-checked per review flag. Meta's own launch post (ai.meta.com/blog/introducing-muse-spark-meta-model-api/) says "Today, we're excited to introduce Muse Spark 1.1, the latest model from Meta Superintelligence Labs and a significant upgrade from Muse Spark" — states lineage/improvement, not an explicit replacement or supersession claim, and no deprecation notice for `muse-spark` was found anywhere. Same bar as `gemini-3-6-flash` ("building on X" ≠ replacing X). Previously set to `muse-spark`; corrected to null.
qwen3-8-max · predecessorId · 2026-08-06 · Alibaba Cloud's official launch blog (alibabacloud.com/blog/qwen3-8-max-a-new-bar-for-coding-and-cowork_603421, alibabacloud.com/blog/alibaba-unveils-qwen3-8-max-its-largest-and-most-capable-flagship-model-to-date_603420) and the Model Studio model-info page (alibabacloud.com/help/en/model-studio/qwen3-8-max) describe generational improvement over Qwen3.7-Max but do not state Qwen3.8-Max replaces or supersedes it (Qwen3.7-Max remains listed with no deprecation notice). Naming/version-number progression is not evidence per protocol. Left null.
qwen3-8-max · retirementDate · 2026-08-06 · No deprecation/lifecycle notice for this model on Alibaba Cloud Model Studio's docs; model is a recent (2026-08-03 GA) flagship, so a retirement date is not expected — not chased further.
qwen3-8-max · license · 2026-08-06 · Not applicable — `openWeights: false` as of this update (Alibaba's Aug 3 announcement says open weights are promised "next week" but had not appeared on Hugging Face's Qwen org as of 2026-08-06); per protocol, license stays null for closed-weight models. Re-check once weights actually publish.
gpt-oss-120b · predecessorId · 2026-08-07 · OpenAI's first open-weight release since GPT-2; no predecessor model in this dataset. Left null, not chased further.
gpt-oss-20b · predecessorId · 2026-08-07 · Same as gpt-oss-120b — no predecessor in this dataset.
minimax-m2 · predecessorId · 2026-08-07 · MiniMax's prior text model (MiniMax-Text-01, Jan 2025) is not tracked in this dataset and no explicit replacement statement was found regardless. Left null.
minimax-m2-5 · predecessorId · 2026-08-07 · MiniMax's own M2.5 announcement (minimax.io/news/minimax-m25) frames it as the next point release after M2/M2.1 but does not explicitly state it replaces either. `minimax-m2-1` isn't tracked in this dataset (deliberately skipped as a thin point release — see model-release report), so even if a claim existed the target wouldn't resolve to a tracked id. Left null.
minimax-m3 · predecessorId · 2026-08-07 · Third-party coverage calls M3 a "successor to M2.7" (not tracked here), but MiniMax's own material keeps M2.5 available as a cheaper alternative rather than deprecating it — no primary-source supersession statement found for any tracked model. Left null.
seed-2-0-pro · predecessorId · 2026-08-07 · ByteDance's own model card compares Seed2.0 against "its predecessor, Seed1.8" throughout (e.g. "Instruction-following capability sees clear gains over Seed1.8"), which is comparison/lineage language, not an explicit replacement statement, and Seed1.8 isn't tracked in this dataset regardless. Left null.
seed-2-1-pro · predecessorId · 2026-08-07 · ByteDance's own Seed2.1 announcement (seed.bytedance.com/en/blog/seed2-1-officially-released-advancing-ai-productivity) explicitly states no replacement/supersession wording toward Seed2.0 was found ("Since the launch of Seed2.0, we have tracked ongoing user feedback" — improvement framing only). Left null.
seed-2-0-pro / seed-2-1-pro · ByteDance was added as a new company (order 21, colour #3C8CFF — the brand's own hex, passes palette-check unmodified) with the siBytedance logo from simple-icons.
ernie-5-0 · predecessorId · 2026-08-07 · First tracked Baidu model — no predecessor in this dataset.
ernie-5-1 · predecessorId · 2026-08-07 · Third-party coverage calls 5.1 a "successor" to 5.0, but Baidu's own release post frames it as extracting the strongest sub-network from ERNIE 5.0's elastic sub-model matrix, and separately positions ERNIE 5.0 as the continuing omni-modal flagship (5.1 is text-only, a specialist not a replacement) — no explicit primary-source replacement statement found. Left null.
ernie-5-0 / ernie-5-1 · Baidu added as a new company (order 22, colour #7849E2 — shifted from the brand's official #2932E1, which fails the lightness band (L=0.458 < 0.48) and contrast floor (2.42:1 < 3:1) against the dark surface; #7849E2 keeps the blue-violet hue family but lightens/desaturates just enough to clear both floors and the adjacent-pair CVD/normal-vision separation against bytedance) with the siBaidu logo from simple-icons (official mark, unmodified).
nova-premier · predecessorId · 2026-08-07 · First tracked Amazon model — no predecessor in this dataset.
nova-2-pro · predecessorId · 2026-08-07 · Amazon's own Nova 2 technical report calls Nova Premier "our former flagship" but that sentence is comparing Nova 2 Lite (not Pro) against Premier — doesn't rise to an explicit statement that Nova 2 Pro specifically replaces Nova Premier. Naming/tier-position similarity (both are the top-of-line "most capable/intelligent" model) is not evidence per protocol. Left null.
nova-premier · releaseDate · 2026-08-07 · AWS's original launch blog and TechCrunch both give 2025-04-30 as the GA date; the official Bedrock model-card page (docs.aws.amazon.com/bedrock/.../model-card-amazon-nova-premier.html) instead lists "Model launch date: Oct 31, 2025" and "Reasoning: Supported" (at odds with April-2026-era reviews describing launch-day Premier as non-reasoning) — likely reflects a later model-card revision under the same amazon.nova-premier-v1:0 id rather than a second launch. Used the earlier, better-corroborated date; conflict noted in the model's `notes`.
nova-2-pro / nova-premier · Amazon added as a new company (order 23, colour #C86A00 — darkened from AWS's own orange #FF9900/#FF6201, both of which sit far outside the dark-surface lightness band (L=0.77/0.69 vs the 0.48–0.67 ceiling); #C86A00 keeps the orange hue family and clears the band, chroma floor and adjacent-pair CVD/normal-vision separation against baidu). No official single-colour Amazon/AWS vector mark exists (checked simple-icons under both `amazon` and `aws` — absent; AWS's own trademark-guidelines page names no downloadable SVG; the only Amazon-authored icon found, used as the Nova model-card badge on docs.aws.amazon.com, is a two-tone raster combining a dark "a" letterform with an orange smile-arrow). Logo is therefore a custom reduction (flagged `custom: true` in lib/logos.ts): only the smile-arrow swoosh-and-chevron motif is kept, traced by eye and simplified to a single stroked curve, with the letterform dropped entirely — an original geometric reduction, not an official asset, and not implied to be one.
nova-2-pro · contextWindow · 2026-08-07 · Conflicting sources: AWS's own Nova 2 user guide states all Nova 2 models "support up to 1 million tokens of context" (used as the tracked value); Artificial Analysis' tracked preview build instead lists 256K. Recorded the conflict in `notes` rather than picking silently.
nova-2-pro · apiIds · 2026-08-07 · No official Bedrock model-card page exists for Nova 2 Pro yet (docs.aws.amazon.com/bedrock/.../model-card-amazon-nova-2-pro.html 404s, unlike Lite and Premier's live pages), and it's absent from the official Nova 2 model list — no official per-provider model-id string to record. Left [].
command-a · predecessorId · 2026-08-07 · Cohere's own docs (docs.cohere.com/docs/command-a) explicitly call Command R+ 08-2024 "its predecessor" — real primary-source evidence — but Command R+ isn't a tracked model in this dataset, so the field stays null regardless. Re-check if Command R+ is ever added.
command-a-plus · Cohere added as a new company (order 24, colour #DB4F8A — leans into the pink/lavender accent from Cohere's own icon rather than its coral, since a coral shade clashes with amazon's adjacent orange on the CVD/normal-vision floors; #DB4F8A clears the lightness band, chroma floor and both adjacent-pair separations against amazon). Logo is Cohere's own icon-only mark (cohere.com/logo_mobile.svg, the SVG their own site serves for nav/mobile-size branding): three official subpaths (dark green blob, lavender ribbon, coral circle) merged into one flat-filled shape with coordinates unaltered — not custom, same treatment as the tencent entry (official geometry, colour flattened).
gpt-5-6-cyber · predecessorId · 2026-08-12 · GPT-5.6-Cyber is built on GPT-5.6 Sol and improves on GPT-5.5-Cyber (June 2026) on OpenAI's own cyber evals, but no primary source states it replaces either, and press coverage explicitly frames it as an improved successor rather than a supersession. GPT-5.5-Cyber isn't tracked in this dataset regardless. Left null.
gpt-5-6-cyber · speed / costPerTask · 2026-08-12 · Artificial Analysis has not indexed GPT-5.6-Cyber (only the Sol/Terra/Luna variants appear), and access is gated behind OpenAI's vetted Daybreak Red programme, so an independent AA measurement is unlikely to appear. Left null.
nemotron-3-5-lightning · predecessorId · 2026-08-14 · OpenRouter's listing describes it as "distilled from Nemotron 3 Ultra", and NVIDIA's own card positions it as a new efficiency-tier release rather than a replacement — distillation is lineage, not supersession, and no primary source states it replaces Nemotron 3 Nano/Super/Ultra, all of which remain listed. Left null.
grok-4-6 · predecessorId · 2026-08-14 · xAI/SpaceXAI's own material frames Grok 4.6 as "a significant improvement over Grok 4.5 at the same price" and reuses Grok 4.5's base model, but states no replacement or deprecation; Grok 4.5 remains available. Improvement framing is not supersession per protocol. Left null.
grok-4-6 · maxOutput · 2026-08-14 · xAI publishes no maximum output-token figure for Grok 4.6 on its model page, pricing page or reasoning docs — same gap as grok-4-5. Left null.
qwen3-8-2-4t-a95b · predecessorId · 2026-08-14 · Qwen's card describes this as the post-trained base underlying Qwen3.8-Max, i.e. a component of a newer sibling rather than a replacement of an older model. No supersession claim toward qwen3-5 or any other tracked Qwen. Left null.
qwen3-8-2-4t-a95b · speed / costPerTask · 2026-08-14 · Artificial Analysis references the model qualitatively as a leading open-source release but had published no separate Intelligence Index entry, cost-per-task or speed measurement for the 2.4T-A95B open build as of this check (its figures cover the closed Qwen3.8 Max). Left null.
qwen3-8-27b · predecessorId · 2026-08-16 · Qwen's own X announcement (@Alibaba_Qwen, 2026-08-14) says the model "outperforms Qwen3.7-Plus overall" — comparison language, not a replacement/supersession statement — and no explicit predecessor claim was found toward any tracked Qwen model. It is a separate dense checkpoint from qwen3-8-max and qwen3-8-2-4t-a95b, not a reduced version of either. Left null.
qwen3-8-27b · apiIds · 2026-08-16 · No official Alibaba Cloud Model Studio/DashScope model-id string found for this open-weight checkpoint (unlike qwen3-8-max, which has one); only OpenRouter's third-party listing ($0.45/$3.20 per 1M tokens) was found. Left [].
qwen3-8-27b · speed / costPerTask · 2026-08-16 · Artificial Analysis coverage could not be directly verified this session (artificialanalysis.ai returned EGRESS_BLOCKED on every WebFetch attempt); no cost-per-task or speed figure surfaced via WebSearch either. Left null.
glm-5-3 · predecessorId · 2026-08-16 · Z.ai's own launch material states only "scaling post-training is all we did for GLM-5.3" and that it uses the same base model as GLM-5.2 — lineage/build-upon language, not an explicit replacement statement (same bar as gemini-3-6-flash and muse-spark-1-1 above). Several secondary outlets (siliconrepublic.com, elsolitario.org) call GLM-5.2 its "predecessor," but this is journalist framing, not a primary-source claim traced to Z.ai's own copy. Left null.
glm-5-3 · apiIds · 2026-08-16 · WebSearch results attribute a model id of "glm-5.3" to Z.ai's own developer docs (docs.z.ai/guides/llm/glm-5.3), but the page itself returned EGRESS_BLOCKED on every direct WebFetch attempt this session and could not be independently confirmed. Left [] rather than record an unverified string; re-check once the docs page is reachable.
glm-5-3 · license · 2026-08-16 · Not applicable — `openWeights: false` as of this release; Z.ai says open weights follow "in about two weeks" after a safety review. Per protocol, license stays null for closed-weight models. Re-check once weights actually publish.
glm-5-3 · speed / costPerTask · 2026-08-16 · No Artificial Analysis coverage found — the model has no public per-token API pricing and no public weights yet, so AA has nothing to measure. Left null.
motif-3 · predecessorId · 2026-08-18 · Motif's own Hugging Face card for the final release (huggingface.co/Motif-Technologies/Motif-3, read via mirrored excerpts — WebFetch unavailable) and its 2026-08-13 announcement describe the release as the final MIT-licensed weights of the same 314B/13.2B MoE, but no sentence stating it replaces or supersedes Motif-3-Beta surfaced; the beta card's own "intermediate checkpoint with the final still to come" wording is the beta anticipating a successor, not the final release claiming supersession. Left null pending a direct read of the card.
motif-3 · apiIds · 2026-08-18 · No first-party API and no hosted provider (OpenRouter/DeepInfra/Fireworks all absent per multiple outlets); only a free chat at chat.motiftech.io. Left [].
hy4-preview · predecessorId · 2026-08-31 · Tencent's own announcement (tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/) calls it "next-generation"; the HF card / GitHub README say only "As with Hy3 preview, we would rather ship early and hear what breaks — that's what made Hy3 substantially better, and it's how we will get Hy4 right." Lineage, not supersession, and Tencent Cloud's Hy API guide (tencentcloud.com/document/product/1300/80695) still lists hy3 as the production model with no deprecation. Left null.
hy4-preview · speed / costPerTask · 2026-08-31 · Artificial Analysis has no page for the model (artificialanalysis.ai/models/hy4-preview and /models/hy4 both 404; site-scoped search returns only Hy3). OpenRouter's own throughput figure (~40 tok/s, 3.07 s P50 latency) is not an AA measurement, so both left null.

glm-5-3 · costPerTask · 2026-09-02 · Artificial Analysis now covers GLM-5.3 (max-effort variant; speed 72 tok/s, 1.63 s to first answer token, Intelligence Index 60), but only the whole-index run total ($1,238.50) surfaced via search snippets — the per-task figure this site records (intelligenceIndexCostPerTask.cost.total) was not readable and must not be derived. Left null; re-check when artificialanalysis.ai/models/glm-5-3 is fetchable.
hy4-preview · predecessorId · 2026-09-02 · Tencent's press release, HF card and X posts call Hy4 preview a "new-generation" / "next-generation" flagship and say model size, context and data were "expanded significantly", but state no replacement of Hy3 — the same announcement extends free Hy3 access on WorkBuddy/CodeBuddy to 2026-09-30, i.e. Hy3 stays on sale. Lineage language only; left null.
hy4-preview · speed · 2026-09-02 · No Artificial Analysis page exists for the model yet (only Hy3 and Hy3-preview are listed); no output-speed or first-answer-token measurement found. Left null.
hy4-preview · retirementDate · 2026-09-02 · No shutdown date announced; Tencent describes it as an early preview with headroom left, but names no end-of-life. Left null.
claude-fable-5-1 · retirementDate · 2026-09-02 · Anthropic's deprecations page lists claude-fable-5-1 as Active, "Not sooner than September 1, 2027" — a floor, not a retirement announcement. Left null.
qwen3-8-flash-next · predecessorId · 2026-09-02 · Qwen's blog frames it as an experimental Qwen4-architecture preview that "plays the same role that Qwen3-Next played for Qwen3.5" and benchmarks it against Qwen3.7-Plus and Qwen3.8-27B — lineage/comparison language, no replacement statement toward qwen3-7-flash or any tracked model. Left null.
qwen3-8-flash-next · apiIds · 2026-09-02 · No first-party id for the open checkpoint: alibabacloud.com Model Studio docs list qwen3.8-flash, qwen3.7-flash, qwen3.6-flash etc. but no "qwen3.8-flash-next"; OpenRouter has qwen/qwen3.8-flash only; ollama.com/library/qwen3.8-flash-next exists for local pulls with no cloud tag confirmed. The qwen3.8-flash string (qwencloud.com/models/qwen3.8-flash) belongs to the production version, so it is not recorded here. Left [].
qwen3-8-flash-next · license.commercialUse · 2026-09-02 · HF tags the repo qwen-community-1.0 and the LICENSE file exists at huggingface.co/Qwen/Qwen3.8-Flash-Next/blob/main/LICENSE, but WebFetch was unavailable all session and WebSearch excerpts only surfaced clauses from the older Tongyi Qianwen agreement (100M-MAU trigger, attribution notice) and the separate Qwen3.8-Max License — could not confirm they are this licence's terms. kind set to restricted (bespoke community licence); commercialUse left null pending a read of the file.

gemini-3-8-flash · predecessorId · 2026-09-03 · The DeepMind model card says "Gemini 3.8 Flash is based on Gemini 3.7 Flash" / "building on Gemini 3.7 Flash"; Google's launch post says "significant improvements from 3.7 Flash" and tells efficiency-first workloads to keep using 3.7 Flash; ai.google.dev/gemini-api/docs/latest-model says "Gemini 3.7 Flash remains fully supported"; the deprecations page lists gemini-3.7-flash with "No shutdown date announced"; the API changelog and 9to5Google's app coverage carry no replacement or model-picker swap (the evidence used for 3.7 → 3.6). Lineage language only, no supersession claim. Left null.
gemini-3-8-flash · apiIds (google-vertex) · 2026-09-03 · Gemini API id gemini-3.8-flash confirmed on ai.google.dev (models page, pricing, changelog). The Gemini Enterprise Agent Platform / Vertex pages (docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/3-8-flash and /models/guides/gemini-3-8-flash) exist but returned only navigation scaffolding to WebFetch, so the Vertex id string could not be read — not recorded rather than assumed identical.
gemini-3-8-flash · retirementDate · 2026-09-03 · Not on ai.google.dev's deprecations page; no shutdown date announced. Left null.
gemini-3-8-flash-cyber · predecessorId · 2026-09-03 · Google's launch post says Cyber "surpasses 3.5 Flash Cyber" on CyberGym (a comparison) and 9to5Google calls it a replacement, but Google states no supersession and Gemini 3.5 Flash Cyber is not a tracked model. Left null.
gemini-3-8-flash-cyber · apiIds · 2026-09-03 · No public id anywhere: not on ai.google.dev models/pricing/changelog, not in the GEAP model list, no search hit for "gemini-3.8-flash-cyber". The Fairwind page says it is a managed model on Gemini Enterprise Agent Platform for approved partners only. Left [].
gemini-3-8-flash-cyber · speed / costPerTask · 2026-09-03 · Not on Artificial Analysis; gated access. Left null.
gemini-3-8-flash-cyber · retirementDate · 2026-09-03 · No shutdown date announced. Left null.

gemini-3-8-flash · predecessorId · 2026-09-03 · Google's launch post, the DeepMind model card and the Gemini API "What's new" page say 3.8 Flash is "building on Gemini 3.7 Flash" / "based on Gemini 3.7 Flash" and the model card states it has no meaningful new capabilities vs 3.7 Flash under the Frontier Safety Framework; Google's docs say 3.7 Flash "remains fully supported" and no deprecation is listed. Unlike 3.7 Flash (where 9to5Google reported the Gemini app picker swapping 3.6 for 3.7 on launch day), no report of 3.8 replacing 3.7 in the app picker was found. Lineage language only; left null.
gemini-3-8-flash · apiIds (google-vertex) · 2026-09-03 · docs.cloud.google.com has a Gemini Enterprise Agent Platform page for the model (gemini-enterprise-agent-platform/models/gemini/3-8-flash) whose excerpt says "the model ID to use in API calls is gemini-3.8-flash", but whether that page is the Vertex/Agent Platform surface or mirrors the Gemini API string could not be confirmed without reading it; only the first-party google id is recorded. Not on Bedrock.
gemini-3-8-flash · retirementDate · 2026-09-03 · No shutdown date on ai.google.dev/gemini-api/docs/deprecations per any excerpt; too new. Left null.
deepseek-v4-flash-vision-exp · predecessorId · 2026-09-03 · DeepSeek's API release note, X post and HF card describe it as "the first experimental multimodal model in the DeepSeek-V4 family", built on V4-Flash with continued training, and say it "matches DeepSeek-V4-Flash on text capabilities" — an experimental sibling served alongside deepseek-v4-flash-0731, not a stated replacement. Left null.
deepseek-v4-flash-vision-exp · license.url · 2026-09-03 · Recorded the HF repo root (huggingface.co/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp), whose card states "This repository is licensed under the MIT License"; the direct LICENSE blob path was not confirmed (the sibling 0731 entry uses /blob/main/LICENSE). Re-point to the LICENSE file when fetchable.
qwen3-8-max-0902 · predecessorId · 2026-09-03 · Qwen's X post ("Qwen3.8-Max just got upgraded. Meet Qwen3.8-Max-0902!") and Model Studio's "upgraded snapshot of qwen3.8-max" framing are upgrade/lineage language; no statement that it replaces or deprecates the July build, and the earlier snapshot remains served under its own id (AIHubMix lists qwen3.8-max-preview alongside qwen3.8-max-2026-09-02). Left null. If Alibaba's docs confirm the bare qwen3.8-max alias now resolves to 0902, that is an explicit replacement claim — re-check when alibabacloud.com/help/en/model-studio/qwen3-8-max is fetchable.
qwen3-8-max-0902 · speed / costPerTask · 2026-09-03 · Artificial Analysis lists one undifferentiated "Qwen3.8 Max" (Index 58, no effort tier disclosed) with no separate 0902 snapshot page found; cannot attribute its measurements to this build. Left null.
qwen3-8-max-0902 · apiIds · 2026-09-03 · Recorded Model Studio's qwen3.8-max-0902 (alias qwen3.8-max-2026-09-02 per docs excerpts). Third-party strings — qwen/qwen3.8-max-0902 on ZenMux and Vercel AI Gateway, qwen3.8-max-2026-09-02 on AIHubMix, and whatever QwenCloud's own endpoint uses (qwencloud.com/models/qwen3.8-max-0902 exists but its model string was not readable) — are not recorded.
<!-- spec-filler daily sweep 2026-09-03: WebFetch was allowed only for platform.claude.com (Anthropic ids/dates read directly); every other domain was denied and the shared WebSearch budget ran out mid-run, so non-Anthropic fills rest on search excerpts of the official page in which the exact string appeared. Cells that were simply not reached this session are NOT logged here — see the sweep PR body for the re-check list. -->
claude-opus-4-8 · predecessorId · 2026-09-03 · Anthropic's model-deprecations page names claude-opus-4-8 as the recommended replacement for the retired claude-opus-4-1-20250805 (and for claude-opus-4-20250514, Claude 3 Opus and Claude 2.x), but that column is a rolling migration pointer to the current recommended target, not a lineage statement (Claude Sonnet 3.5, retired 2025-10-28, now points at claude-sonnet-4-6; claude-2.0 points at Opus 4.8), so it is not evidence under the protocol, which requires the release announcement itself to name what is replaced. A draft fill of claude-opus-4-1 from this column was rejected at review. anthropic.com/news/claude-opus-4-8 could not be fetched this session — re-check the announcement for an explicit statement.
claude-opus-4-8 · retirementDate · 2026-09-03 · Anthropic's deprecations page and Opus 4.8 model page list it as Active (legacy), 'Not sooner than May 28, 2027' — a floor, not an announced retirement. Left null.
gpt-5-6-terra · predecessorId · 2026-09-03 · OpenAI's own model page says Terra 'roughly corresponds to the mini model tier used in earlier GPT-5 families' — tier-mapping language, not a replacement claim toward any tracked model. Left null.
gpt-5-6-luna · predecessorId · 2026-09-03 · OpenAI's own model page positions Luna as the efficient, high-volume tier; no statement that it replaces a specific earlier model. Left null.
gemini-3-5-flash · predecessorId · 2026-09-03 · Google's Gemini API model pages describe 3.5 Flash as 'our most intelligent Flash model' with no sentence naming what it replaces. Left null.
gemini-3-5-flash-lite · predecessorId · 2026-09-03 · Google's model page describes it as a low-latency, cost-effective model for subagent tasks; no replacement statement toward any tracked model. Left null.
qwen3-7-max · predecessorId · 2026-09-03 · Alibaba's Qwen3.7 blog ('The Agent Frontier') frames it as a next-generation flagship; no sentence stating it replaces Qwen3-Max or another tracked model. Left null.
hy3 · predecessorId · 2026-09-03 · Tencent's material calls it the successor to Hy3 Preview, which is not a tracked model; no replacement claim toward a tracked id. Left null.
longcat-2-0 · predecessorId · 2026-09-03 · First tracked Meituan model; no predecessor in this dataset. Left null.
nemotron-3-super · predecessorId · 2026-09-03 · Nemotron 3 launched as a new family; no replacement statement toward a tracked model. Left null.
nemotron-3-ultra · predecessorId · 2026-09-03 · Largest of a family launched as a new line; no replacement statement toward a tracked model. Left null.
gemma-4 · predecessorId · 2026-09-03 · No Gemma 3 model is tracked in this dataset, so no in-dataset target exists. Left null.
mistral-small-4 · predecessorId · 2026-09-03 · No Mistral Small 3.x model is tracked in this dataset, so no in-dataset target exists. Left null.
muse-glimmer · predecessorId · 2026-09-03 · Meta's model card describes it as distilled from Muse Spark, which stays available; distillation is lineage, not replacement. Left null.
inkling · predecessorId · 2026-09-03 · Thinking Machines Lab's first production model; no predecessor in this dataset. Left null.
inkling-small · predecessorId · 2026-09-03 · Smaller sibling released alongside Inkling, which remains available; no replacement statement. Left null.
laguna-xs-2-1 · predecessorId · 2026-09-03 · poolside's material says it replaced Laguna XS.2, sunset a week after launch — an explicit replacement, but Laguna XS.2 is not a tracked model, so the field stays null. Re-check only if XS.2 is ever added.
motif-3-beta · predecessorId · 2026-09-03 · First tracked Motif model; no predecessor in this dataset. Left null.
soofi-s-30b-a3b · predecessorId · 2026-09-03 · First tracked SOOFI model; no predecessor in this dataset. Left null.
mach-1-additive-35b · predecessorId · 2026-09-03 · Syzygy's first model; no predecessor in this dataset. Left null.
deepseek-v4 · speed · 2026-09-03 · Artificial Analysis' DeepSeek V4 Pro page now tracks 'DeepSeek V4 Pro 0813 (max)' — the 2026-08-13 refresh (80.5 tok/s), not the 2026-04-24 preview build this record covers, and no separate April-build page exists. Left null per the exact-variant rule; the 0813 build is itself an untracked release worth a model-release pass.
claude-haiku-4-5 · retirementDate · 2026-09-03 · platform.claude.com deprecations page and models overview: Active, 'Not sooner than October 15, 2026' — a floor. Left null.
claude-3-opus · predecessorId · 2026-09-03 · Anthropic's first tracked model in this dataset; no in-dataset target exists. Left null.
deepseek-v3-2 · apiIds · 2026-09-03 · DeepSeek's API exposes only rolling aliases: api-docs.deepseek.com/news/news251201 says deepseek-chat / deepseek-reasoner 'have been upgraded to DeepSeek-V3.2', but those aliases now route to V4 Flash and retire after 2026-07-24 per the change log. No version-pinned V3.2 id exists, so recording the aliases would point at a different model today. Left [].
deepseek-v3-2 · retirementDate · 2026-09-03 · No explicit retirement notice for V3.2; the aliases were re-pointed to V4 Flash on 2026-04-24 and retire 2026-07-24 — neither is an explicit V3.2 retirement statement. Left null.
deepseek-r1 · apiIds · 2026-09-03 · Same alias situation as deepseek-v3-2: deepseek-reasoner pointed at R1 until the 2025-08-21 V3.1 upgrade and now routes to V4 Flash; no pinned R1 id. Left []. — **superseded 2026-10-06: Bedrock model card read directly — aws-bedrock id recorded**
deepseek-r1 · retirementDate · 2026-09-03 · No explicit retirement notice; only the alias upgrade to V3.1 (api-docs.deepseek.com/news/news250821). Left null.
deepseek-v3 · apiIds · 2026-09-03 · Same alias situation (deepseek-chat pointed at V3, then V3-0324, V3.1, V3.2, now V4 Flash); no pinned V3 id. Left [].
deepseek-v3 · retirementDate · 2026-09-03 · No explicit retirement notice; only successive alias upgrades. Left null.
mistral-large-3 · retirementDate · 2026-09-03 · docs.mistral.ai models overview carries no deprecation or retirement date for mistral-large-2512. Left null.
mistral-medium-3 · retirementDate · 2026-09-03 · docs.mistral.ai models overview carries no deprecation or retirement date for mistral-medium-2505. Left null.
grok-4-1 · apiIds · 2026-09-03 · docs.x.ai lists only grok-4-1-fast-reasoning and grok-4-1-fast-non-reasoning (both retired 2026-05-15); Grok 4.1 Fast was a separate release from the 2025-11-17 Grok 4.1 this record tracks, so those ids were not recorded. No plain grok-4-1 slug found. Left [].
grok-4-1 · retirementDate · 2026-09-03 · Only the Fast variants' 2026-05-15 retirement surfaced; nothing on the base Grok 4.1. Left null.
kimi-k2 · retirementDate · 2026-09-03 · No lifecycle notice on platform.moonshot.ai. Left null.
kimi-k2-thinking · retirementDate · 2026-09-03 · No lifecycle notice on platform.moonshot.ai. Left null.
gpt-6-astra · speed · 2026-09-04 · Artificial Analysis lists output speed and TTFT as N/A across all four effort variants at launch. Left null.
gpt-6-astra · apiIds · 2026-09-04 · Only OpenAI's own `gpt-6-astra` slug is documented; AWS Bedrock and Azure hosting are announced but no provider model strings are published yet. — **superseded 2026-10-06: Bedrock model card read directly — aws-bedrock id recorded**
gpt-6-astra · retirementDate · 2026-09-04 · No entry on OpenAI's deprecations page. Left null.
gpt-6-astra · predecessorId · 2026-09-04 · Neither developers.openai.com/api/docs/models/gpt-6-astra nor deploymentsafety.openai.com/gpt-6-astra names a model Astra replaces — the safety hub says only "significantly more robust than its predecessors" (generic, plural) and otherwise uses GPT-5.6 Sol purely as the comparison baseline. Comparison is not supersession. Left null.
muse-spark-1-3 · predecessorId · 2026-09-04 · Meta's launch post (research.meta.ai/blog/introducing-muse-spark-1-3) says only that 1.3 "drew on what we learned from months of broad adoption of Muse Code and Meta Model API" and benchmarks against 1.2 — improvement/lineage language, no replacement or supersession claim, and no deprecation notice for muse-spark-1-2 on developer.meta.com. Same bar as muse-spark-1-1 above. Left null.
muse-spark-1-3 · retirementDate · 2026-09-04 · no lifecycle or deprecation page for the Meta Model API lists a shutdown date for any Muse Spark build. Left null.
fugu-max · predecessorId · 2026-09-13 · Sakana frames Fugu Max as a new cost-first tier alongside Fugu Ultra v2.0, not a replacement of the original 2026-06-22 "Fugu" — no explicit supersession statement found, and the original Fugu isn't tracked in this dataset regardless. Left null.
fugu-ultra-v2 · predecessorId · 2026-09-13 · Versioned "v2.0" as the successor to Fugu Ultra (launched 2026-06-22, later v1.1 on 2026-07-24) and framed by coverage as "a smaller pool, a higher score" than the prior build — but neither Fugu Ultra v1.0 nor v1.1 is a tracked model in this dataset, so the field stays null. Re-check only if an earlier Fugu Ultra build is ever added.
fugu-max · retirementDate · 2026-09-13 · No lifecycle/deprecation page found for any Sakana Fugu model at launch. Left null.
fugu-ultra-v2 · retirementDate · 2026-09-13 · Same — no lifecycle page found. Left null.
qwen3-8-omni-flash · predecessorId · 2026-09-20 · Launch coverage repeatedly calls Qwen3.5-Omni-Plus this model's "predecessor" by name (e.g. cost comparisons), but Qwen3.5-Omni-Plus is not itself a tracked model in this dataset, so the field stays null. Re-check only if Qwen3.5-Omni-Plus is ever added.
qwen3-8-omni-flash · retirementDate · 2026-09-20 · No lifecycle/deprecation page found for this checkpoint at launch. Left null.
qwen3-8-omni-flash · speed · 2026-09-20 · No Artificial Analysis measurement found for this checkpoint at launch.
jev · speed · 2026-09-21 · No Artificial Analysis measurement; TypeSafe's 70-500 ms figure and priorbench's ~430 ms floor are end-to-end latencies for typed answers, not tokens/sec, so the field does not apply. Left null.
jev · retirementDate · 2026-09-21 · No lifecycle or deprecation page on docs.typesafe.ai at launch. Left null.
atria-dawn-preview · predecessorId · 2026-09-22 · Shanghai AI Lab's first Atria model; the card and report describe it as post-trained on GLM-5.2 (lineage, not supersession) and name no InternLM model it replaces. Left null.
atria-dawn-preview · retirementDate · 2026-09-22 · No lifecycle page on atria-asi.ai or api.atria-asi.ai. Left null.
atria-dawn-preview · speed · 2026-09-22 · No Artificial Analysis measurement (AA has no page for the model). Left null.
kimi-k2-8-preview · predecessorId · 2026-09-22 · Moonshot's what's-new says kimi-for-coding was "upgraded in place" from K2.7 Code — an explicit replacement, but K2.7 Code is not a tracked model in this dataset. Set it if K2.7 Code is ever added.
kimi-k2-8-preview · retirementDate · 2026-09-22 · No lifecycle notice on kimi.com/code docs or platform.kimi.ai. Left null.
kimi-k2-8-preview · speed · 2026-09-22 · Not on Artificial Analysis (subscription-only, no metered API). Left null.
kimi-k2-8-preview · apiIds · 2026-09-22 · Only the shared kimi-for-coding alias in Kimi Code; no dedicated model string on platform.kimi.ai.
step-5-preview · predecessorId · 2026-09-22 · StepFun's announcement calls it "our new flagship model for agentic work" and names no Step 3.x model it replaces; platform docs carry no deprecation notice. Left null.
step-5-preview · retirementDate · 2026-09-22 · No lifecycle page on platform.stepfun.ai at launch. Left null.
step-5-preview · license · 2026-09-22 · Not applicable yet: weights are promised for 2026-10-15 and no licence is named; the HF repo stepfun-ai/Step-5-Preview-BF16 holds only .gitattributes. Revisit when weights ship (flip openWeights, add license). — **superseded 2026-10-20: official weights and LICENSE.txt published, filled**
step-5-preview · speed effort · 2026-09-22 · AA lists one unlabelled reasoning variant; effort recorded as null rather than guessed (StepFun's own table ran high).
grok-4-7 · predecessorId · 2026-09-22 · x.ai/news/grok-4-7 says only "served at the same price and speed as Grok 4.6" and docs.x.ai still lists grok-4.6 — comparison, not supersession. Left null.
grok-4-7 · retirementDate · 2026-09-22 · No deprecation entry on docs.x.ai for Grok 4.7 or 4.6. Left null.
grok-4-7 · speed · 2026-09-22 · AA shows "N/A" for output speed and no first-answer latency on both the high and xhigh pages as of 2026-09-22. Re-check.
grok-4-7 · apiIds · 2026-09-22 · Only xAI's own grok-4.7 slug is documented; the fast variant's model string and any Bedrock/Vertex/Azure listing were not published on the card. — **superseded 2026-10-06: Bedrock model card read directly — aws-bedrock id recorded**
claude-opus-5-5 · predecessorId · 2026-09-23 · Anthropic's announcement (anthropic.com/news/claude-opus-5-5) calls it "a major step up from Opus 5" and "the new leading model", the system card "a broad capability upgrade over Claude Opus 5", and the platform docs route migration from Opus 5 and list Opus 5 under "Legacy models (still available)" — lineage and positioning, not an explicit replaces/predecessor statement; the deprecations page still lists claude-opus-5 as Active with no recommended replacement. Left null.
claude-opus-5-5 · retirementDate · 2026-09-23 · Deprecations page lists claude-opus-5-5 as Active, "Not sooner than September 22, 2027" — a floor, not a retirement announcement. Left null.
claude-opus-5-5 · speed · 2026-09-23 · Artificial Analysis lists only a max-effort variant with "No data available" for output speed and first-answer latency on launch day. Re-check.
gpt-6-sol · apiIds · 2026-09-23 · Only OpenAI's own `gpt-6-sol` slug is documented; AWS announced Bedrock GA on 2026-09-22 but the Bedrock model-card page did not render and the blog names no model ID string, so no Bedrock/Vertex/Azure ids recorded. — **superseded 2026-10-06: Bedrock model card read directly — aws-bedrock id recorded**
gpt-6-sol · retirementDate · 2026-09-23 · No entry on OpenAI's deprecations page for any GPT-6 model. Left null.
gpt-6-luna · apiIds · 2026-09-23 · Only OpenAI's own `gpt-6-luna` slug is documented; Bedrock model-card page did not render and the AWS blog names no model ID string. — **superseded 2026-10-06: Bedrock model card read directly — aws-bedrock id recorded**
gpt-6-luna · retirementDate · 2026-09-23 · No entry on OpenAI's deprecations page for any GPT-6 model. Left null.
gpt-6-luna · predecessorId · 2026-09-23 · OpenAI's announcement (openai.com/index/introducing-gpt-6-sol-and-luna, read via proxy) says only "GPT-6 Luna also improves substantially" and "their GPT-5.6 counterparts" — lineage wording, not a replacement claim — and the model docs page names no predecessor; GPT-5.6 Luna remains on sale. Sol, by contrast, gets "its predecessor" verbatim. Left null.
laya · speed · 2026-09-23 · No Artificial Analysis measurement; Convai's 32.8-39.5 ms T4 figures and 193-464 ms CPU figures are per-question latencies for typed answers, not tokens/sec, so the field does not apply. Left null.
laya · retirementDate · 2026-09-23 · No lifecycle or deprecation notice on the Hugging Face card, GitHub repo or PyPI. Left null.
laya · predecessorId · 2026-09-23 · The Hugging Face card, GitHub README and the author's dev.to post name no replaced model; the March 2025 SalesRLAgent work (arXiv 2503.23303) is cited as prior research, not as a model Laya supersedes, and is not on this site. Left null.
mimo-v2-6-pro · predecessorId · 2026-09-24 · The tech report says only that "the MiMo-V2.6 series delivers substantial improvements over MiMo-V2.5" and the mimo.mi.com news and model pages keep "the full MiMo V2.5 model suite" on sale — lineage wording, no replacement claim; MiMo-V2.5-Pro is also not on this site. Left null.
mimo-v2-6-pro · retirementDate · 2026-09-24 · No lifecycle or deprecation notice on mimo.mi.com, the Hugging Face card or the tech report. Left null.
mimo-v2-6-pro · apiIds · 2026-09-24 · Xiaomi Open Platform `mimo-v2.6-pro` (mimo.mi.com model page) and OpenRouter `xiaomi/mimo-v2.6-pro` recorded; no Bedrock or Vertex listing found. The `mimo-v2.6-pro-ultraspeed` endpoint is a priced variant, not recorded as an id of this entry.
mimo-v2-6-flash · predecessorId · 2026-09-24 · The Hugging Face card calls it "the efficiency-balanced checkpoint of the MiMo-V2.6 series" and compares it to MiMo-V2.5-Pro, never to a model it replaces; V2.5 remains on sale and neither MiMo-V2.5 nor MiMo-V2-Flash is on this site. Left null.
mimo-v2-6-flash · retirementDate · 2026-09-24 · No lifecycle or deprecation notice on mimo.mi.com, the Hugging Face card or the tech report. Left null.
mimo-v2-6-flash · speed.timeToFirstTokenSec · 2026-10-08 · AA (artificialanalysis.ai/models/mimo-v2-6-flash) now lists Flash; outputTokensPerSec 62.4 filled. Excerpts give both 3.10s time to first token and 35.15s time to first answer token on Xiaomi's API; the site field is first answer token, but sibling mimo-v2-6-pro records 2.83s, which looks like the plain TTFT. Left null pending a decision on which AA figure the field takes.
mimo-v2-6-flash · apiIds · 2026-09-24 · Xiaomi Open Platform `mimo-v2.6-flash` and OpenRouter `xiaomi/mimo-v2.6-flash` recorded; no Bedrock or Vertex listing found.

<!-- spec-filler daily sweep 2026-09-24: WebFetch and curl were both denied for the whole session, so every fill this pass rests on WebSearch excerpts that quote the official page (AA model page, HF LICENSE/README, provider docs) with the exact string or figure. Cells below were checked and could not be verified to that bar. -->
fugu-max · speed · 2026-09-24 · No Artificial Analysis page: a site-scoped search for Fugu / Sakana returns only AA's own about/methodology pages; Sakana's console and blog are the only hits. Left null.
fugu-ultra-v2 · speed · 2026-09-24 · Same as fugu-max — AA has not indexed any Sakana Fugu model. Left null.
qwen3-8-omni-flash · speed · 2026-09-24 · Re-checked: still no AA listing (site-scoped search returns only Qwen's blog and third-party coverage). Left null.
qwen3-8-max · speed · 2026-09-24 · AA's artificialanalysis.ai/models/qwen3-8-max page is now titled "Qwen3.8 Max (0902)" — the slug was repointed to the September snapshot (recorded on qwen3-8-max-0902) and no page for the July build survives. Left null per the exact-variant rule.
motif-3 · speed · 2026-09-24 · AA page exists (artificialanalysis.ai/models/motif-3) but lists output speed as Unknown, $0.00/$0.00 pricing and no API providers — nothing hosted to measure. Left null.
motif-3-beta · speed · 2026-09-24 · AA page (artificialanalysis.ai/models/motif-0714) says no API providers are available and no provider benchmarks exist. Left null.
motif-3-beta · apiIds · 2026-09-24 · No first-party API and no hosted provider (same situation as motif-3; only chat.motiftech.io). Left [].
motif-3-beta · license · 2026-09-24 · HF card terms read only via search excerpt ("personal, educational, and non-commercial research purposes only", commercial use prohibited without prior written permission) — likely restricted with commercialUse null (permission route, not a flat ban), but the licence's official title was not readable and a record needs a real name, so nothing was recorded. Left null; fill from the card's own heading when huggingface.co/Motif-Technologies/Motif-3-Beta is fetchable.
ornith-1-5-397b · speed · 2026-09-24 · No AA page found for any Ornith-1.5 size (search returns HF repos, GitHub, NVIDIA forums and third-party trackers only). Left null.
ornith-1-5-397b · apiIds · 2026-09-24 · No first-party API and no official per-provider id; weights on HF (deepreinforce-ai/Ornith-1.5-397B) only. Left [].
glm-5-2 · apiIds · 2026-09-24 · docs.z.ai/guides/llm/glm-5.2 exists but no excerpt of the official page quoted the model-code string; the `glm-5.2` string surfaced only via third-party docs (Cloudflare `@cf/zai-org/glm-5.2`, Together `zai-org/GLM-5.2`, apidog). Left [] — same bar applied to glm-5.3 on 2026-08-16; re-check when docs.z.ai is fetchable.
gemini-3-5-flash-lite · apiIds (google-vertex) · 2026-09-24 · Gemini API id `gemini-3.5-flash-lite` confirmed from ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite; no Vertex / Gemini Enterprise Agent Platform id string readable. Only the first-party google id recorded.
muse-glimmer · apiIds · 2026-09-24 · Confirmed unavailable: dev.meta.ai/docs/muse-glimmer states the model "is self-hosted and isn't served on any Meta Model API endpoint". Left [] — Together/Fireworks/OpenRouter strings are third-party.
qwen3-7-flash · speed · 2026-09-24 · AA has no Qwen3.7 Flash page (only Qwen3.7 Max and Qwen3.7 Plus); OpenRouter's 59 tok/s / 1.20 s P50 figures are not an AA measurement. Left null.
laguna-s-2-1 · speed · 2026-09-24 · No AA page (site-scoped search returns only poolside.ai and HF). Left null.
laguna-s-2-1 · apiIds · 2026-09-24 · No first-party poolside API id found (docs.poolside.ai release notes surfaced but no model string); Vercel AI Gateway `poolside/laguna-s-2.1` and OpenRouter are third-party. Left [].
laguna-xs-2-1 · speed · 2026-09-24 · No AA page. Left null.
laguna-xs-2-1 · apiIds · 2026-09-24 · Same as laguna-s-2-1 — no first-party model string found. Left [].
deepseek-v4 · apiIds · 2026-09-24 · api-docs.deepseek.com/news/news260424 says to set the model name to `deepseek-v4-pro` / `deepseek-v4-flash`, but those are rolling aliases now serving the 0813 and 0731 builds (already recorded on deepseek-v4-pro-0813 and deepseek-v4-flash-0731); no version-pinned id for the April preview exists. Left [] — same reasoning as deepseek-v3-2.
gemma-4 · apiIds · 2026-09-24 · Google's own "Run Gemma with the Gemini API" page (ai.google.dev/gemma/docs/core/gemma_on_gemini_api) hosts Gemma 4, and `gemma-4-31b-it` appears in third-party write-ups of it, but no excerpt of the official page quoted the string; the only docs.cloud.google.com MaaS page found is for the 26B-A4B variant, not the 31B this record tracks. Left [] — and note the record's `notes` claim "Gemma 4 is not on Vertex AI" now looks stale. — **superseded 2026-10-06: Bedrock model card read directly — aws-bedrock id recorded**
gemma-4 · license (follow-up) · 2026-09-24 · HF README metadata for google/gemma-4-31B-it reads `license: apache-2.0` with `license_link` pointing at ai.google.dev/gemma/docs/gemma_4_license — recorded as Apache-2.0 on that basis; the linked page was not readable, so confirm it is the Apache text rather than additional Gemma terms.
nemotron-3-super · license.kind · 2026-09-24 · HF card says use is governed by the NVIDIA Nemotron Open Model License; nvidia.com licence excerpts confirm commercial use and derivative works are permitted, with rights terminating on patent/copyright litigation or on circumventing built-in safety guardrails without comparable alternatives. Classified restricted on the guardrail clause (a use condition beyond Apache/MIT), commercialUse true. Reviewer may reasonably prefer permissive.
seed-2-1-pro · speed · 2026-09-24 · No AA page for Seed 2.1 Pro (site-scoped search returns Seedance video pages and Doubao Seed Code only). Left null.
soofi-s-30b-a3b · license · 2026-09-24 · HF checkpoints are gated closed-beta research previews; the card says a permissive licence will follow with the ungated release, none published yet. Left null.
soofi-s-30b-a3b · speed · 2026-09-24 · Gated preview; no AA measurement. Left null.
soofi-s-30b-a3b · apiIds · 2026-09-24 · Gated preview; no API. Left [].
mach-1-additive-35b · speed · 2026-09-24 · No AA page; Syzygy's "up to 120 tokens per second" is a local-laptop figure, not an AA measurement. Left null.
mach-1-additive-35b · apiIds · 2026-09-24 · No hosted API — runs in-browser or locally via mach-serve; weights at SyzygyResearch/Mach-1-Additive-35B only. Left [].
gemini-4-argon · predecessorId · 2026-10-01 · Google's launch blog and evaluation PDF name no model Argon replaces (it is the first Gemini 4 model; Gemini 3.x Flash models stay on sale). Left null.
gemini-4-argon · apiIds · 2026-10-01 · Restricted Fairwind rollout; the Gemini API docs have no Argon model page (ai.google.dev/gemini-api/docs/models/gemini-4-argon returns 404) and no official model string was published. Left [] — re-check at broad release. — **superseded 2026-10-15: Gemini 4 Argon went GA on 2026-10-13; gemini-4-argon filled for google and google-vertex.**
gpt-6-1-sol · predecessorId · 2026-10-01 · OpenAI's model docs and ChatGPT models page describe it as near-Astra at lower cost and recommend it, but neither says it replaces GPT-6 Sol; "replacement for GPT-6 Sol" appears only in third-party guides, and GPT-6 Sol remains available. Left null.
ling-3-1-flash · predecessorId · 2026-10-01 · Ant's launch post (x.com/AntLingAGI/status/2105335205741596911) and TechNode's coverage (EN and CN) name no model it replaces; "succeeds Ling-3.0-flash" appears only in third-party blogs (orcarouter.ai), and Ling-3.0-flash is not in models.json anyway. Left null.
ling-3-1-flash · speed.timeToFirstTokenSec · 2026-10-08 · AA page (artificialanalysis.ai/models/ling-3-1-flash) now exists; outputTokensPerSec 210.7 filled from it. Its 1.78s figure is labelled time to first token, and the site field is time to first answer token; search excerpts did not show the answer-token figure (WebFetch denied). Left null — re-check with page access.

### spec-gaps.md rows

ling-3-1-flash · retirementDate · 2026-10-01 · No lifecycle notice; brand-new release. Not chased further.
kolibri-1 · predecessorId · 2026-10-05 · The launch post describes Kolibri Origin (30B-A3B, pre-training finished 11 June 2026) as the model that validated the training pipeline and says Kolibri is "much better", but never says Kolibri replaces it; the Hugging Face card only uses Origin as a comparison baseline. Origin is not on this site. Left null.
kolibri-1 · speed · 2026-10-05 · No Artificial Analysis listing as of release week. Left null.
kolibri-1 · apiIds · 2026-10-05 · No hosted API: no Aleph Alpha API SKU, no OpenRouter listing, no Bedrock or Vertex listing found; weights only at Aleph-Alpha/Kolibri-1 (and -BF16) on Hugging Face. Left [].
kolibri-1 · retirementDate · 2026-10-05 · No lifecycle notice on the model card or launch post. Left null.
claude-sonnet-5-5 · retirementDate · 2026-10-04 · Official model page (platform.claude.com/docs/en/models/sonnet-5-5/overview) lists status "Active (latest)", retirement "Not sooner than September 28, 2027" — a floor, not an announced retirement. Left null.
mistral-large-4 · predecessorId · 2026-10-07 · Announcement (mistral.ai/news/mistral-large-4) and docs model page read directly: neither mentions Mistral Large 3, a predecessor or a replacement — only 'our largest and most capable model to date'. The models overview still lists Large 3 as active. Left null.
mistral-large-4 · retirementDate · 2026-10-07 · Brand-new preview; no lifecycle notice. Left null.
muse-wonder · predecessorId · 2026-10-13 · Meta's announcement (research.meta.ai/blog/muse-wonder) says the release "builds on" Muse Spark and calls it "the next step on our scaling ladder", but names no model it replaces; the model card is silent and dev.meta.ai/docs/models presents Wonder and Spark side by side ("Choose Muse Wonder or Muse Spark"). SiliconANGLE's "takes over the top of the Muse lineup from Muse Spark 1.3" is coverage, not Meta. Left null.
muse-wonder · retirementDate · 2026-10-13 · Brand-new preview; no lifecycle notice. Left null.
muse-wonder-full · predecessorId · 2026-10-13 · Same sources as muse-wonder: no explicit replacement statement from Meta. Left null.
muse-wonder-full · apiIds · 2026-10-13 · Not served on the Meta Model API (dev.meta.ai/docs/models: Muse Code Power/Maximum plans only); Meta's pricing table shows the string muse-wonder-full-1.0 for Muse Code only, no OpenRouter/Bedrock/Vertex listing. Left [].
muse-wonder-full · speed · 2026-10-13 · AA model page has no performance data (hostModelCount 0 — no hosted endpoint to measure). Left null.
muse-wonder-full · retirementDate · 2026-10-13 · Brand-new release; no lifecycle notice. Left null.
helixworld · predecessorId · 2026-10-14 · Noiz AI's first world model; the GitHub README, Hugging Face card, arXiv 2609.38123 and QbitAI launch coverage name no model it replaces. Left null.
helixworld · apiIds · 2026-10-14 · No public API (QbitAI 2026-08-17: API in internal testing); Hugging Face card lists no inference provider; no OpenRouter listing found. Weights only at NoizAI/HelixWorld-preview. Left [].
helixworld · speed · 2026-10-14 · Not applicable — a world model, not covered by Artificial Analysis' LLM speed measurements. Left null.
helixworld · retirementDate · 2026-10-14 · Preview checkpoint; no lifecycle notice. Left null.
gpt-5-6-terra · apiIds (aws-bedrock) · 2026-10-06 · Bedrock's models-at-a-glance index (docs.aws.amazon.com/bedrock/latest/userguide/model-cards.html) links model-card-openai-gpt-56-terra and search excerpts quote `openai.gpt-5.6-terra`, but the card itself was not read this session. Not recorded — read the card to confirm, then fill.
gpt-5-6-luna · apiIds (aws-bedrock) · 2026-10-06 · Same as gpt-5-6-terra: `openai.gpt-5.6-luna` seen only in search excerpts of the index; card not read. Not recorded.
gpt-5-6-cyber · apiIds (aws-bedrock) · 2026-10-06 · Same as gpt-5-6-terra: `openai.gpt-5.6-cyber` ("Daybreak Red: GPT-5.6 Cyber", eligible customers only) seen only in search excerpts of the index; card not read. Not recorded.
deepseek-v3 · speed · 2026-10-06 · AA's DeepSeek V3 (Dec) page (artificialanalysis.ai/models/deepseek-v3) lists output speed as N/A; only per-provider figures (Novita 90.3 t/s, DeepInfra 22.5 t/s) exist, which are not the headline measurement. Left null.
deepseek-v3-2 · apiIds (aws-bedrock) · 2026-10-06 · Bedrock card (docs.aws.amazon.com/bedrock/latest/userguide/model-card-deepseek-deepseek-v3-2.html) lists deepseek.v3.2, but it is the Dec 01 2025 final V3.2 (links news251201); this record is the 2025-09-29 V3.2-Exp release. Different variant, so not recorded. Left [].
deepseek-r1 · retirementDate · 2026-10-06 · Bedrock card for deepseek.r1-v1:0 shows lifecycle Legacy, "Model EOL date: March 30, 2027". AWS says these dates are Bedrock-specific, and DeepSeek itself has announced no retirement, so not recorded as the model's retirementDate. Reviewer may decide otherwise.
mimo-v2-6-flash · speed · 2026-10-06 · AA now has a page (artificialanalysis.ai/models/mimo-v2-6-flash), but search excerpts disagree (62.4 vs 55.5 vs 48.2 t/s for Xiaomi; TTFT 3.56 s vs 5.15 s) and the page could not be fetched to settle it. Left null; re-check when AA is fetchable.
ling-3-1-flash · speed · 2026-10-06 · Re-checked: AA site-scoped search still returns only Ling-3.0-flash pages. Left null.
gemini-4-argon · apiIds · 2026-10-06 · Re-checked: no official model string (trackers report gemini-4-argon / -preview / gemini-4.0-argon all 404); still a Fairwind-only managed model on Gemini Enterprise. Left [].
soofi-s-30b-a3b · license · 2026-10-06 · Re-checked: HF repo still gated with license "other"; the permissive ungated release has not shipped. Left null.
clef · speed · 2026-10-06 · No Artificial Analysis measurement; Cloudflare's 209.3 ms median is a per-request decision latency, not tokens/sec, so the field does not apply. Left null.
clef · retirementDate · 2026-10-06 · No lifecycle notice on the Workers AI model page, changelog or Hugging Face card. Left null.
clef · predecessorId · 2026-10-06 · Cloudflare's first in-house trained model; no replaced model named. Left null.
clef-flash · speed · 2026-10-06 · No Artificial Analysis measurement; the 38.8 ms median is a decision latency, not tokens/sec. Left null.
clef-flash · retirementDate · 2026-10-06 · No lifecycle notice on the Workers AI model page, changelog or Hugging Face card. Left null.
clef-flash · predecessorId · 2026-10-06 · First release; no replaced model named. Left null.
strands-decider-2b · speed · 2026-10-06 · No Artificial Analysis measurement; AWS's 115 ms (RTX 3090) and 234 ms (M3 Pro) medians are per-question decision latencies, not tokens/sec. Left null.
strands-decider-2b · apiIds · 2026-10-06 · No hosted endpoint from AWS (not on Bedrock as far as found); weights only at StrandsAgents/strands-decider-2B-hobson-v19 (v21 since 2026-10-05). Left [].
strands-decider-2b · retirementDate · 2026-10-06 · No lifecycle notice on the Hugging Face card, GitHub repo or Strands blog. Left null.
strands-decider-2b · predecessorId · 2026-10-06 · First release; v21 is a later checkpoint of the same model, not a replaced model. Left null.
gemini-4-argon · apiIds · 2026-10-08 · Re-checked: still no Argon model page or model-code string on ai.google.dev; aggregator id strings are unconfirmed. Left [] — re-check at paid-API rollout.
soofi-s-30b-a3b · license · 2026-10-08 · Re-checked: HF preview checkpoints are still gated closed-beta artifacts with a custom licence whose text is unpublished; a permissive licence is promised for the ungated release. Left null.
kolibri-1 · speed · 2026-10-08 · Re-checked: no Artificial Analysis page for Kolibri; self-host only. Left null.
gpt-5-6-cyber · retirementDate · 2026-10-08 · Bedrock card (docs.aws.amazon.com/bedrock/latest/userguide/model-card-openai-gpt-56-cyber.html, read directly) gives "EOL no sooner than: August 12, 2027" and "Model EOL date: N/A" — a floor, not an announced retirement. Left null.
claude-haiku-5-5 · retirementDate · 2026-10-08 · Anthropic's overview (platform.claude.com/docs/en/models/haiku-5-5/overview, read directly) gives retirement "Not sooner than October 7, 2027" and the Bedrock card "EOL no sooner than: October 7, 2027" — a floor, not an announced retirement. Left null.
claude-haiku-5-5 · speed.timeToFirstTokenSec · 2026-10-08 · Artificial Analysis excerpts conflict for the medium variant: 12.63s on the model page vs 13.40s for Anthropic on the providers page (WebFetch denied). outputTokensPerSec 136.8 filled; this half left null — re-check.
beam · apiIds · 2026-10-09 · Search excerpts of developers.reflection.ai name the model "Beam-501B-A23B", but the docs page could not be read and the exact case-sensitive API string is unconfirmed. Left [] — re-check with page access.
beam · license · 2026-10-09 · Not applicable yet — openWeights false; Reflection promises Apache 2.0 weights "later this month". Set license and openWeights when the Hugging Face repo publishes. — **superseded 2026-10-19: Apache-2.0 weights published on Hugging Face 2026-10-16; license set**
beam · speed · 2026-10-09 · No Artificial Analysis listing. Left null. — **superseded 2026-10-19: Artificial Analysis now lists it; speed set**
beam · predecessorId · 2026-10-09 · Reflection's first public model; nothing to replace. Left null.
beam · retirementDate · 2026-10-09 · Brand-new beta; no lifecycle notice. Left null.
d1-3b · apiIds · 2026-10-09 · Weights only at LiquidAI/d1-3B; Liquid's hosted API serves "d1", which the sources do not equate with this checkpoint. Left [].
d1-3b · speed · 2026-10-09 · Decision model; no Artificial Analysis listing. Left null.
d1-3b · predecessorId · 2026-10-09 · Liquid compares against other decision models but names nothing d1-3B replaces. Left null.
d1-omni-600m · apiIds · 2026-10-09 · Weights only at LiquidAI/d1-omni-600M; no hosted endpoint. Left [].
d1-omni-600m · speed · 2026-10-09 · Liquid publishes no speed figures for it; no AA listing. Left null.
d1-omni-600m · predecessorId · 2026-10-09 · No replacement claim. Left null.

<!-- spec-filler daily sweep 2026-10-13: WebFetch allowed only for platform.claude.com; developers.openai.com and ai.google.dev were denied, so OpenAI/Google cells rest on domain-restricted WebSearch excerpts of the official page. Filled this run: retirementDate on claude-sonnet-4-5, gpt-4, o1, gpt-5, gemini-2-0-flash, gemini-3-pro; apiIds on o1. -->
gemini-1-5-pro · retirementDate · 2026-10-13 · Two Google primary sources give different platform dates: the Vertex retired-models table lists gemini-1.5-pro-002 retired 2025-09-24, and the Gemini API release notes record the Gemini 1.5 models shut down on 2025-09-29. The record names no provider id to tie it to one platform. Left null as a conflict.
gemini-1-5-pro · apiIds · 2026-10-13 · Model retired on both Gemini API and Vertex in September 2025; not recording ids that no longer resolve. Left [].
gpt-4-turbo · apiIds · 2026-10-13 · gpt-4-1106-preview is the DevDay string in OpenAI's deprecation tables, but the record's notes say its scores probably measure gpt-4-turbo-2024-04-09, so which id the record represents is a judgement call. Left [].
o3 · apiIds · 2026-10-13 · Only the snapshot o3-2025-04-16 was quoted (in the deprecation row); the bare alias was not seen. Left [] with the retirementDate question above.
o3 · predecessorId (lineage note) · 2026-10-13 · Search excerpt says the o3 model page states "o3 is succeeded by GPT-5"; that would bear on gpt-5's predecessorId, not o3's. Not traced to a read of the page or to GPT-5's own announcement. Nothing set.
gpt-5-1 · retirementDate · 2026-10-13 · A single excerpt of developers.openai.com/api/docs/deprecations gives a 2026-10-01 section listing gpt-5.1 shutting down 2027-04-01 (replacement gpt-6-sol); not corroborated by a second excerpt or direct read. Left null. — **superseded 2026-10-20: second excerpt and the API reference agree on 2027-04-01, filled**
gpt-5-1 · apiIds · 2026-10-13 · developers.openai.com/api/docs/models/gpt-5.1 exists (excerpt) and names gpt-5.1 and gpt-5.1-2025-11-13, but held with the retirementDate above for one direct read. Left []. — **superseded 2026-10-20: re-confirmed on the model page, filled**
step-5-preview · license · 2026-10-13 · Re-checked ahead of the promised 2026-10-15 weight drop: the official stepfun-ai/Step-5-Preview-BF16 repo still holds only .gitattributes per coverage. Third-party copies (TypeSafeAI/, SHSLab/ on HF) label a "StepFun Community License", but they are not StepFun's own repo and their provenance is disputed (reported leak of a withdrawn test build). Not a source. openWeights stays false, license null; re-check on or after 10-15. — **superseded 2026-10-20: official weights and LICENSE.txt published, filled**
ling-3-1-flash · speed · 2026-10-13 · AA now covers the model (artificialanalysis.ai/models/ling-3-1-flash exists, so the 10-01 404 row is stale), but only localized and comparison-page snapshots were readable, and they disagree: 210.4 / 210.8 / ~216 tok/s, and time to first answer token 11.25 s vs 11.30 s. Left null; re-check when the page is fetchable. Separately, AA's localized page groups it with open-weights models while the record has openWeights false and no inclusionAI HF repo was found.
gemini-4-argon · apiIds · 2026-10-13 · Re-checked: still a restricted Fairwind rollout; ai.google.dev models page does not list Argon and no official model string has been published. Left [].
kolibri-1 · speed · 2026-10-13 · Re-checked: still no Artificial Analysis listing; Aleph Alpha's ~47-50k bytes/s per-GPU figure is a vendor throughput number in bytes, not an AA tokens/s measurement. Left null.
claude-haiku-4-5 · retirementDate · 2026-10-13 · Read platform.claude.com/docs/en/about-claude/model-deprecations directly: claude-haiku-4-5-20251001 still Active, "Not sooner than October 15, 2026", with no deprecation notice. Left null; re-check next sweep.

<!-- spec-filler daily sweep 2026-10-15: WebFetch allowed only for platform.claude.com and docs.aws.amazon.com; other cells rest on domain-restricted WebSearch excerpts of the official page. -->
claude-haiku-4-5 · retirementDate · 2026-10-15 · Re-checked on the floor date: platform.claude.com/docs/en/about-claude/model-deprecations (read directly) still lists claude-haiku-4-5-20251001 as Active, tentative retirement "Not sooner than October 15, 2026", with no deprecation notice. A floor, not a scheduled retirement. Left null.
claude-haiku-4-5 · speed · 2026-10-15 · AA has non-reasoning and reasoning variants; comparison-page snapshots disagree (81–96 t/s) and the record's costPerTask (effort null) doesn't say which variant it belongs to. Left null — read the model page directly once the variant is pinned.
claude-opus-4-5 · speed · 2026-10-15 · AA has Reasoning (flagged deprecated, no longer updated) and Non-reasoning pages; snapshots disagree and costPerTask is null, so there's no variant anchor. Left null.
grok-4-1 · speed · 2026-10-15 · No AA page for the base Grok 4.1 (site-scoped searches return only the separate Grok 4.1 Fast release and Grok 4). Left null.
kimi-k2-thinking · speed · 2026-10-15 · AA model page gives a plain TTFT, not first-answer-token; first-answer figures appear only on comparison/provider pages and disagree. Left null.
mistral-large-3 · speed · 2026-10-15 · AA model-page excerpt gives output speed but no TTFT; comparison/provider snapshots disagree. No single measurement with both halves. Left null.
muse-spark · speed · 2026-10-15 · Confirmed unavailable: AA has no page for the April 2026 Muse Spark (only 1.1/1.2/1.3); it was private-preview only. Left null.
muse-spark · apiIds · 2026-10-15 · Confirmed unavailable: Meta's launch post offered it only "in private preview via API to select partners"; the public Meta Model API launched with Muse Spark 1.1. Left [].
gpt-5-1 · speed · 2026-10-15 · AA GPT-5.1 (high) page excerpts give 119.5 t/s / 44.22 s, but providers and comparison snapshots disagree (99.9–118.6 t/s, 34.9–48.0 s). Left null — candidate {119.5, 44.22, "high"} pending a direct read.
gemini-3-pro · speed · 2026-10-15 · Confirmed unavailable: AA lists Gemini 3 Pro Preview as deprecated with no speed data (shut down 2026-03-09). Left null.
gemini-3-1-pro · apiIds (google-vertex) · 2026-10-15 · The Vertex model page excerpt lists gemini-3.1-pro-preview, but held to the gemini-3-8-flash bar (excerpt only, not read). Only the Gemini API id was filled.
grok-4-3 · apiIds (google-vertex) · 2026-10-15 · Google's partner-model page excerpt gives grok-4.3 (Preview); held pending a direct read. xai and aws-bedrock ids were filled.
ling-2-6-1t · apiIds (aws-bedrock / google-vertex) · 2026-10-15 · Not on Bedrock's models list (read directly); no Vertex listing found.
qwen3-5 · apiIds (aws-bedrock / google-vertex) · 2026-10-15 · Bedrock's Qwen list (read directly) has no Qwen3.5; no Vertex listing found.
qwen3-8-2-4t-a95b · apiIds (aws-bedrock / google-vertex) · 2026-10-15 · Not on Bedrock's Qwen list (read directly); no Vertex listing found.
gpt-5-5 · apiIds (google-vertex) · 2026-10-15 · No Vertex listing for OpenAI models.
gemini-4-argon · predecessorId · 2026-10-15 · Re-checked after GA: Google Cloud's guide tells developers moving from Gemini 3.1 Pro to change the model id to gemini-4-argon. That's a migration pointer, not an explicit replacement claim. Left null for Maia's call.
step-5-preview · license · 2026-10-15 · On the promised weight-drop date, no official stepfun-ai/Step-5-Preview* repo surfaced (only mirrors); a CNMO/ifeng report says the weights opened today but names no location or licence. openWeights stays false. Re-check. — **superseded 2026-10-20: official weights and LICENSE.txt published, filled**
deepseek-v4-1-flash-1017 · retirementDate · 2026-10-18 · Brand-new checkpoint (released 2026-10-17); no lifecycle notice. Left null.
claude-haiku-5-5 · retirementDate · 2026-10-19 · platform.claude.com/docs/en/models/haiku-5-5/overview lists "Active (latest)", retirement "Not sooner than October 7, 2027" — a floor, not an announced retirement. Left null.
nemotron-3-5-super-vl · predecessorId · 2026-10-19 · NVIDIA's blog, technical blog and HF card say it is distilled from Nemotron 3 Ultra and compare it against Nemotron 3 Super, but name no model it replaces; distillation is lineage. Left null.
nemotron-3-5-super-vl · retirementDate · 2026-10-19 · Brand-new release; no lifecycle notice. Left null.
nemotron-3-5-bolt-74b-a9b · predecessorId · 2026-10-19 · HF card says it is compressed from Super VL (Star Elastic); no replacement claim. Left null.
nemotron-3-5-bolt-74b-a9b · apiIds · 2026-10-19 · Artificial Analysis states no publicly available API; no OpenRouter or NIM listing found. Weights only at nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16 and -24GB. Left [].
nemotron-3-5-bolt-74b-a9b · speed · 2026-10-19 · AA lists N/A (no hosted endpoint). Left null.
muse-spark-open · predecessorId · 2026-10-19 · HF model card says only that the open-weights version received "additional safety post-training" over Muse Spark; no replacement claim, and Meta's closed Muse Spark line continues. Left null.
muse-spark-open · retirementDate · 2026-10-19 · Open-weights release; no lifecycle notice. Left null.
beam · predecessorId · 2026-10-19 · Reflection AI's first model; nothing to replace. Left null.
beam · apiIds · 2026-10-19 · Only OpenRouter's reflection/beam-1.0-501b-a23b verified; Reflection's own API id (Beam-501B-A23B per eesel.ai) not confirmed from Reflection docs, which sit behind a waitlist login. Fireworks and Baseten listings not checked.
beam · retirementDate · 2026-10-19 · Brand-new release; no lifecycle notice. Left null.
kimi-k3-1-pro · predecessorId · 2026-10-26 · Moonshot's blog calls it "a post-trained version of Kimi K3" and compares against K3 throughout, but never says it replaces K3; that's lineage. Left null.
kimi-k3-1-pro · license · 2026-10-26 · Weights promised "by Nov 4"; no Hugging Face repo or licence yet. openWeights stays false. Re-check after 2026-11-04. — **superseded 2026-11-06: weights public at huggingface.co/moonshotai/Kimi-K3.1-Pro with a LICENSE file (Kimi K3.1-Pro License); openWeights and license filled**
kimi-k3-1-pro · speed (timeToFirstTokenSec, effort) · 2026-10-26 · AA's page gives 52.2 tok/s on the reasoning variant but no effort label, and its 2.97s TTFT sits in the FAQ without saying whether it's time to first answer token. Left null.
kimi-k3-1-pro · apiIds (aws-bedrock / google-vertex) · 2026-10-26 · Not checked; launch is Kimi API only. The moonshot id kimi-k3.1-pro comes from Moonshot's blog.
kimi-k3-1-pro · retirementDate · 2026-10-26 · Brand-new release; no lifecycle notice. Left null.
gemini-2-5-pro · speed · 2026-10-20 · AA model-page excerpt gives only rounded figures ("about 116 t/s", "about 25.7s"); comparison snapshots show 119–154 t/s and 18–22s. No exact model-page pair confirmed by a second search. Left null.
o3 · speed · 2026-10-20 · AA model-page excerpt gives only rounded figures ("about 136 t/s", "about 8.6s"); snapshots 151–152 t/s and ~5.9s. No exact pair confirmed. Left null.
soofi-s-30b-a3b · license · 2026-10-20 · Re-checked: the Soofi-S-Base HF card still calls it a closed-beta preview to be "released under a permissive license"; the preview GGUF/quant repos are "Other" with the licence text marked TODO; only the Pretraining-Tech-Report Space metadata names Apache-2.0, which is a Space, not the model repo. Left null.
motif-3-beta · license · 2026-10-20 · Re-checked: the HF model card excerpt still shows non-commercial-research terms ("Commercial use is prohibited without prior written permission"), but commit c3b189e on the same repo shows the card's licence rewritten to apache-2.0; it isn't clear which is live. A direct read of the repo's LICENSE and README front-matter would settle it. Left null.
minimax-m3-1-flash · speed · 2026-10-20 · AA page excerpt showed 120.1 tok/s output (MiniMax API) once; a confirming search did not reproduce it and no time to first answer token surfaced. Left null; re-check AA directly.
minimax-m3-1-flash · license · 2026-10-20 · Closed until weights ship (2026-10-23 per MiniMax's X post; the blog says "later"). Re-check then; don't assume M3's MiniMax Community License.
minimax-m3-1-flash · predecessorId · 2026-10-20 · MiniMax names no model it replaces; M3.1-Flash-Preview (the Code/Token Plan build) is not tracked on main. Left null.
minimax-m3-1-flash · retirementDate · 2026-10-20 · Brand-new release; no lifecycle notice. Left null.
minimax-m3-1-flash · apiIds · 2026-10-20 · Pricing and models-overview pages use MiniMax-M3.1-Flash; API-reference examples still show MiniMax-M3.1-Flash-Preview. Recorded MiniMax-M3.1-Flash; no OpenRouter or other-provider id recorded.
mercury-3 · speed · 2026-10-21 · No Artificial Analysis measurement yet; Inception's 1,068 tok/s is its own figure and OpenRouter's 221/351 tok/s are not AA. Left null.
mercury-3 · license · 2026-10-21 · Closed weights (API only); one OpenRouter excerpt mentioned planned open weights but nothing has shipped. Left null.
mercury-3 · retirementDate · 2026-10-21 · Brand-new release; no lifecycle notice. Left null.
mercury-3 · predecessorId · 2026-10-21 · Mercury 2 / 2.5 are untracked; Inception closes them to new users (existing customers until 2026-11-15) but makes no explicit replacement claim in the excerpts seen. Left null.
clairic · speed · 2026-10-21 · No Artificial Analysis measurement; Cloudflare gives only "typically under a second" per request, not tokens/sec. Left null.
clairic · license · 2026-10-21 · Preview with open weights "soon" per the Workers AI changelog; no HF repo or licence yet. Re-check for the weights release.
clairic · retirementDate · 2026-10-21 · No lifecycle notice on the model page or changelog. Left null.
clairic · predecessorId · 2026-10-21 · First extraction model; nothing replaced. Left null.
flint · speed · 2026-10-22 · artificialanalysis.ai domain search found no Flint page; Recursive's own tok/s claims are not AA measurements. Left null.
flint · apiIds · 2026-10-22 · No hosted provider found (searched OpenRouter and API pricing); weights only at RecursiveSI/flint. Left [].
flint · predecessorId · 2026-10-22 · Recursive's first model; nothing to replace. Left null.
flint · retirementDate · 2026-10-22 · Brand-new open-weights release; no lifecycle notice. Left null.
raon-1-mini-preview · speed · 2026-10-22 · artificialanalysis.ai domain search found no Raon page. Left null.
raon-1-mini-preview · apiIds · 2026-10-22 · No hosted provider found; gated weights at KRAFTON/Raon-1-mini-preview and a limited-time playground only. Left [].
raon-1-mini-preview · predecessorId · 2026-10-22 · Krafton's first general LLM (earlier Raon models are speech/TTS); no replacement claim. Left null.
raon-1-mini-preview · retirementDate · 2026-10-22 · Preview open-weights release; no lifecycle notice. Left null.
grok-4 · speed · 2026-10-22 · AA model page excerpt gives 73.6 t/s (confirmed ×2) and TTFT 13.22s (median across providers), but 13.22s did not reappear in two confirming searches (comparison page shows 10.21s; Azure provider 9.82s first-answer). No confirmed pair; left null. If you accept a half-fill, outputTokensPerSec 73.6 is the confirmed half.
claude-sonnet-4-5 · speed · 2026-10-22 · AA has Non-reasoning (40.9 t/s, 0.93s) and Reasoning (48.8 t/s, 13.18s) pages; the record's costPerTask (0.4129, effort null) matches neither variant (AA Reasoning shows $0.56/task, Non-reasoning has no cost), so there's no variant anchor. Left null pending your variant decision.
deepseek-r1 · speed · 2026-10-22 · AA DeepSeek R1 (Jan '25) model page (deepseek-r1-0120) shows output speed N/A; only comparison pages (142.4 / 174.6 t/s) and provider pages (Amazon 138.3 t/s) carry figures. The /models/deepseek-r1 page is the 0528 checkpoint. Left null.
deepseek-v3-2 · speed · 2026-10-22 · AA V3.2 Exp has Reasoning and Non-reasoning pages with no costPerTask anchor; only provider-page figures surfaced (DeepSeek 39.6 t/s, Novita 0.81s TTFT), not a model-page pair. Left null.
claude-opus-4-1 · speed · 2026-10-22 · AA Claude 4.1 Opus page shows speed "Unknown"; the provider page has no data for the reasoning variant. Left null.
mistral-medium-3 · speed · 2026-10-22 · Only AA provider-page (Mistral 56.8 t/s, 1.20s) and comparison-page (103.4 t/s, 2.17s) figures surfaced; no model-page measurement. Left null.
llama-3-1-405b · retirementDate · 2026-10-22 · Bedrock card shows EOL 2026-07-07, but that is Bedrock-specific (same rule as deepseek-r1 · 2026-10-06); Meta has announced no retirement. Left null.
llama-4-maverick · retirementDate · 2026-10-22 · Bedrock card shows Legacy, EOL 2027-03-30 (Bedrock-specific); the Llama API sunset on 2026-07-06 is a service shutdown, not a model retirement. Left null.
kimi-k2-thinking · retirementDate · 2026-10-22 · platform.kimi.ai says the "kimi-k2 series" was discontinued 2026-05-25, but doesn't say whether that includes kimi-k2-thinking (Bedrock still serves it, Legacy, EOL 2027-03-30). Left null; re-check if Moonshot lists kimi-k2-thinking explicitly.
kimi-k2 · retirementDate · 2026-10-22 · Re-checked: platform.kimi.ai model list says "the kimi-k2 series models were officially discontinued on May 25, 2026 and are no longer maintained or supported" (recommends kimi-k3). Held for review: "discontinued / no longer supported" is not an explicit shutdown, unlike Moonshot's later kimi-k2.5 notice that says calls return 404. If accepted, set 2026-05-25. Left null.

### stats-gaps.md rows

ling-3-1-flash · license · 2026-10-27 · Re-checked: huggingface.co/inclusionAI/Ling-3.1-flash's own LICENSE / license tag still not visible in any excerpt (WebFetch denied); only community quants (bertholomus, AtomicChat, turboderp) say MIT, and the inclusionAI org says "MIT or Apache". Candidate MIT still pending a direct read.
motif-3-beta · license · 2026-10-27 · Re-checked: unchanged from 10-20. The older card text is non-commercial ("Commercial use is prohibited without prior written permission"); commit c3b189e rewrites it to apache-2.0, and a maintainer says the official release will be unrestricted. Which one is live can't be told from excerpts. Needs a direct read of the repo.
soofi-s-30b-a3b · license · 2026-10-27 · Re-checked: Soofi-S-Base card still reads "Closed Beta Release Disclaimer … It is not an open release" and licence "Will be released under a permissive license"; preview GGUFs are "Other" with placeholder text. No release date announced.
claude-haiku-5-5 · speed.timeToFirstTokenSec · 2026-10-27 · Re-checked: AA medium-effort TTFT still conflicts across pages (13.67s on the model page vs ~11.2s on a comparison page; earlier 12.63s / 13.40s). Left null. AA's medium output speed now reads ~175 t/s vs the recorded 136.8; filled values aren't refreshed by this protocol, so no change.
gemini-3-7-flash · retirementDate · 2026-10-27 · Gemini API deprecated it 2026-10-08 (no longer in AI Studio; API requests auto-routed to gemini-3.8-flash; deprecations page shutdown "N/A", "not shutting down"). Google Cloud's Agent Platform lists retirement 2027-01-28, but says the date covers Agent Platform support only and the model may stay on the Gemini API. Platform-specific, same as the Bedrock-EOL rule. Left null for Maia's call.
gemini-3-8-flash · predecessorId · 2026-10-27 · Re-opened by the 2026-10-08 Gemini API deprecation of 3.7 Flash, which routes 3.7 traffic to 3.8 and names it the replacement on both ai.google.dev and Google Cloud. That claim is in a later deprecation notice, not the 3.8 release announcement. Left null for Maia's call (compare the deepseek-v4-1-flash precedent).
nanbeige4-3-33b · predecessorId · 2026-10-27 · No earlier Nanbeige model is tracked (Nanbeige4.1-3B / 4.2-3B are small models); no replacement claim. Left null.
nanbeige4-3-33b · apiIds · 2026-10-27 · Weights only; no lab API, OpenRouter or HF inference provider at publication. Left [].
nanbeige4-3-33b · retirementDate · 2026-10-27 · Open-weights release, no lifecycle notice. Left null.
nanbeige4-3-33b · license.url · 2026-10-27 · Apache-2.0 confirmed via search excerpts of the card and multiple quant cards; LICENSE file path not read directly (WebFetch denied), so url points at the repo.
d1-2b · apiIds · 2026-10-28 · Weights only at LiquidAI/d1-2B (GGUF/MLX/ONNX variants); Liquid's hosted decision API serves d1-ultra and d1.1, not this checkpoint. Left [].
d1-2b · speed · 2026-10-28 · Decision model; no Artificial Analysis listing (card gives 5.7 ms/decision on H100, not a tok/s figure). Left null.
d1-2b · retirementDate · 2026-10-28 · Brand-new open-weights release; no lifecycle notice. Left null.
d1-omni-2b · apiIds · 2026-10-28 · Weights only at LiquidAI/d1-Omni-2B; no hosted endpoint. Left [].
d1-omni-2b · speed · 2026-10-28 · Decision model; no AA listing. Left null.
d1-omni-2b · predecessorId · 2026-10-28 · LFM3 post's replacement claim names only d1-3B; d1-omni-600M is still listed in Liquid's docs. Left null.
d1-ultra · predecessorId · 2026-10-28 · Liquid compares it against d1 and Jev 1.14 but makes no replacement claim, and hosted d1 is not on the site. Left null.
d1-ultra · apiIds (liquid) · 2026-10-28 · OpenRouter liquid/d1-ultra verified; Liquid API model string not seen in docs excerpts. Vercel AI Gateway id not checked.
d1-ultra · speed · 2026-10-28 · Decision model; AA covers it only in the Decision Index, no tok/s figure. Left null.
d1-ultra · retirementDate · 2026-10-28 · No lifecycle notice. Left null.
gemini-4-carbon · predecessorId · 2026-10-29 · Google's launch blog says Carbon "builds on" Gemini 4 Argon (lineage); the blog and evaluation PDF name no model it replaces, and Argon stays on sale. Left null.
gemini-4-carbon · retirementDate · 2026-10-29 · No lifecycle notice. Left null.
gpt-6-cyber · predecessorId · 2026-11-06 · OpenAI's announcement calls it "a major step up from GPT-5.6 Cyber" and the system card describes it as a cyber-specialised variant of GPT-6 Astra; neither states a replacement, and GPT-5.6 Cyber is being widened to all Daybreak Red customers. Left null.
gpt-6-cyber · speed · 2026-11-06 · Not measured by Artificial Analysis; Daybreak Red-gated. Left null.
gpt-6-cyber · apiIds (aws-bedrock) · 2026-11-06 · No Bedrock model card or AWS announcement found for GPT-6 Cyber (only GPT-5.6 Cyber and GPT-6 Astra are on Bedrock). Only the OpenAI id recorded.
gpt-6-cyber · retirementDate · 2026-11-06 · No lifecycle notice. Left null.
kimi-k3-1-pro · predecessorId · 2026-11-06 · Re-checked after the weights release: the HF model card and kimi.ai blog still call it a post-trained K3 and never say it replaces K3. Left null.
inkling-2-small · predecessorId · 2026-11-09 · Launch post calls it the lab's 'second model generation' and 'more capable across the board than our first generation' but names no model it replaces. Left null.
inkling-2-small · retirementDate · 2026-11-09 · No lifecycle notice. Left null.
claude-fable-5-2 · predecessorId · 2026-11-10 · Launch post, model page and migration guide describe migrating from Fable 5.1 but never say 5.2 replaces it; Fable 5.1 is listed as a legacy model still available. Left null.
claude-fable-5-2 · retirementDate · 2026-11-10 · Model page: "Not sooner than November 9, 2027", a floor. Left null.
claude-mythos-5-2 · predecessorId · 2026-11-10 · Migration path from Mythos 5.1 only; no replacement statement, and Mythos 5.1 isn't tracked. Left null.
claude-mythos-5-2 · retirementDate · 2026-11-10 · Model page: "Not sooner than November 9, 2027", a floor. Left null.
muse-ember · predecessorId · 2026-11-10 · Launch post introduces it as Meta's smallest model and names no model it replaces. Left null.
muse-ember · apiIds (google-vertex) · 2026-11-10 · Coverage says it's on Google Cloud and Oracle Cloud, but no model id found on either. Only Meta and OpenRouter ids recorded.
muse-ember · retirementDate · 2026-11-10 · No lifecycle notice. Left null.
gemini-decision-1 · predecessorId · 2026-11-12 · Launch post and Decisions API docs name no model it replaces. Left null.
gemini-decision-1 · apiIds (openrouter, google-vertex) · 2026-11-12 · Post says OpenRouter/Vercel integrations are rolling out and Google Cloud is "coming soon"; no ids seen. Only gemini-decision-1 on the Gemini API verified.
gemini-decision-1 · speed · 2026-11-12 · Decision model with no output tokens; not on AA's Decision Index at launch. Google's own 150-250 ms latency kept in strengths. Left null.
gemini-decision-1 · retirementDate · 2026-11-12 · No lifecycle notice. Left null.
ripple-65b-preview · predecessorId · 2026-11-12 · Ricursive's first public model; HF card and ricursive.com/ripple name no model it replaces. Left null.
ripple-65b-preview · apiIds (together, fireworks, gmi-cloud) · 2026-11-12 · Announcement lists Together AI, GMI Cloud, Fireworks and OpenRouter as hosts but gives no model strings; only OpenRouter's ricursiveai/ripple-65b-preview verified.
ripple-65b-preview · speed · 2026-11-12 · Not measured by Artificial Analysis (no model page). The card's 250 tok/s on 2xB200 at batch 8 is a lab serving figure, not AA. Left null.
ripple-65b-preview · retirementDate · 2026-11-12 · No lifecycle notice. Left null.
lfm3-1-7b · predecessorId · 2026-11-12 · LFM3 post compares it with LFM2.5-2.6B (not tracked here) but states no replacement. Left null.
lfm3-1-7b · apiIds (liquid) · 2026-11-12 · Liquid's pricing page and docs.liquid.ai/lfm/models/lfm3-1.7b give no API model string; only OpenRouter's liquid/lfm-3-1.7b verified.
lfm3-1-7b · speed · 2026-11-12 · Not measured by Artificial Analysis (no model page). Left null.
lfm3-1-7b · retirementDate · 2026-11-12 · No lifecycle notice. Left null.
gemini-4-hydrogen · predecessorId · 2026-11-13 · Launch blog calls it "a major standalone upgrade for teams migrating from Gemini 3.8 Flash" and AI Studio's what's-new page a "recommended upgrade from Gemini 3.8 Flash and earlier Gemini 3 and 2.5 models"; neither says it replaces 3.8 Flash, which stays on sale with no shutdown date. Model card says "adapted from Gemini 4 Carbon" (lineage). Left null for Maia's call.
gemini-4-hydrogen · retirementDate · 2026-11-13 · Vertex AI page calls it a "short-term" GA release under a 45-day minimum retirement notice but schedules no date. Left null.
gpt-6-2-astra · predecessorId · 2026-11-18 · OpenAI (via its developer-forum post and The Decoder/Tech Monitor coverage; openai.com blog returned 403) calls the price 20% below "its predecessor" GPT-6 Astra but never says 6.2 replaces it; model docs name no predecessor and GPT-6 Astra has no deprecation notice. Left null — re-read the openai.com post if it becomes fetchable.
gpt-6-2-astra · apiIds (aws-bedrock) · 2026-11-18 · No Bedrock model card for GPT-6.2 Astra found yet; only OpenAI's gpt-6.2-astra recorded.
gpt-6-2-astra · retirementDate · 2026-11-18 · No lifecycle notice. Left null.
gpt-6-2-sol · predecessorId · 2026-11-18 · Coverage says Sol keeps GPT-6.1 Sol's price; neither the forum announcement nor the model docs say it replaces 6.1 Sol. Left null.
gpt-6-2-sol · apiIds (aws-bedrock) · 2026-11-18 · No Bedrock model card for GPT-6.2 Sol found yet; only OpenAI's gpt-6.2-sol recorded.
gpt-6-2-sol · retirementDate · 2026-11-18 · No lifecycle notice. Left null.
mai-code-2 · speed · 2026-11-18 · Not measured by Artificial Analysis at launch. Left null.
mai-code-2 · apiIds · 2026-11-18 · Copilot-only at launch; no Foundry deployment or API model string published (GitHub's supported-models page lists a display name only). Left [].
mai-code-2 · predecessorId · 2026-11-18 · Model card compares the family with MAI-Code-1.1-Flash (not tracked here) but states no replacement; GitHub changelog doesn't deprecate 1.1-Flash. Left null.
mai-code-2 · retirementDate · 2026-11-18 · No lifecycle notice. Left null.
mai-code-2-flash · speed · 2026-11-18 · Not measured by Artificial Analysis at launch. Left null.
mai-code-2-flash · apiIds · 2026-11-18 · Foundry limited-access preview publishes no model string; Copilot lists display name only. Left [].
mai-code-2-flash · predecessorId · 2026-11-18 · Model card compares with MAI-Code-1.1-Flash (not tracked here) without a replacement claim. Left null.
mai-code-2-flash · retirementDate · 2026-11-18 · No lifecycle notice. Left null.
gemini-4-neon · predecessorId · 2026-11-19 · Launch blog, model card ('adapted from Gemini 4 Carbon', lineage) and AI Studio model page name no model it replaces; 9to5Google reports it taking Argon's Gemini app picker slot, a secondary consumer-UI report, not a replacement claim. Argon stays on sale. Left null.
gemini-4-neon · retirementDate · 2026-11-19 · No lifecycle notice on the AI Studio or Vertex model pages. Left null.
microsoft-decision-1 · predecessorId · 2026-11-19 · Microsoft's launch post calls it its first decision model; nothing earlier to replace. Left null.
microsoft-decision-1 · speed · 2026-11-19 · Decision model with no output tokens; no Artificial Analysis speed entry. Microsoft's relative latency claim kept in strengths. Left null.
microsoft-decision-1 · retirementDate · 2026-11-19 · No lifecycle notice in the Foundry catalog (still listed as Preview). Left null.
qwen4-max · predecessorId · 2026-11-19 · Alibaba's press release (alibabacloud.com/press-room/alibaba-unveils-qwen4-max) and Model Studio qwen4-max page compare it with Qwen3.8-Max but never say it replaces it. Left null.
qwen4-max · retirementDate · 2026-11-19 · No lifecycle notice on Model Studio. Left null.
mai-cyber-2-flash · predecessorId · 2026-11-19 · Launch post says it will replace "the existing model in the MAI profile" in MDASH and compares it with MAI Cyber 1.1 Flash, but neither MAI Cyber 1 Flash nor 1.1 Flash is tracked here. Left null.
mai-cyber-2-flash · apiIds · 2026-11-19 · Ships only inside Microsoft security products (MDASH); no Foundry or API model string published. Left [].
mai-cyber-2-flash · speed · 2026-11-19 · Not on Artificial Analysis. Left null.
mai-cyber-2-flash · retirementDate · 2026-11-19 · No lifecycle notice. Left null.
microsoft-decision-1-1 · predecessorId · 2026-11-19 · GA post (commandline.microsoft.com/microsoft-decision-model-ga) compares it with "our first model" (faster, six Decision Index points higher, same cost) but has no replace/successor/supersede wording, and Microsoft-Decision-1 is still in the Foundry catalog. Left null.
microsoft-decision-1-1 · speed · 2026-11-19 · Decision model with no output tokens; no Artificial Analysis speed entry. Left null.
microsoft-decision-1-1 · retirementDate · 2026-11-19 · No lifecycle notice. Left null.
glm-5-4 · predecessorId · 2026-11-24 · docs.z.ai/guides/llm/glm-5.4 calls it Z.ai's "latest flagship" and sets its Coding Plan quota relative to GLM-5.3, but has no replace/successor wording; GLM-5.3 stays available (coverage recommends A/B testing the two). Left null.
glm-5-4 · retirementDate · 2026-11-24 · No lifecycle notice. Left null.
hy4 · predecessorId · 2026-11-25 · Tencent Cloud's Hy API guide (tencentcloud.com/document/product/1300/80695) calls it "The official release of Hy4" with "comprehensive and substantial improvements over Hy4 Preview" and marks hy4-preview "(to be discontinued soon)"; the HF card says only "Compared with Hy4 preview, Hy4 substantially scales up…". No explicit replace/successor wording, so left null.
hy4 · speed · 2026-11-25 · Not on Artificial Analysis (artificialanalysis.ai/models/hy4 404). Left null.
hy4 · retirementDate · 2026-11-25 · No lifecycle notice for hy4. Left null.
hy4-preview · retirementDate · 2026-11-25 · Tencent Cloud pricing (1300/78937) and API guide (1300/80695) mark it "To Be Discontinued" / "(to be discontinued soon)" with no date. Still null.
kolibri-1-1 · speed · 2026-11-25 · No Artificial Analysis page (artificialanalysis.ai/models/kolibri-1-1 returns 404); self-host only. Aleph Alpha's own throughput multiples versus Kolibri 1 are vendor figures, not AA measurements. Left null.
kolibri-1-1 · apiIds · 2026-11-25 · No hosted API: the Hugging Face card says no inference provider deploys it, no OpenRouter listing, no Bedrock or Vertex listing found; Aleph Alpha's Inference API is contact-sales with no published model string. Weights only at Aleph-Alpha/Kolibri-1.1 (and -GGUF). Left [].
kolibri-1-1 · retirementDate · 2026-11-25 · No lifecycle notice on the model card or launch post. Left null.
mellum2-1-instruct · predecessorId · 2026-11-26 · HF card (huggingface.co/JetBrains/Mellum2.1-12B-A2.5B-Instruct) states "Mellum2.1 Instruct is the next version of Mellum2 Instruct" — explicit, but Mellum2 Instruct is not in models.json. Set it if Mellum2 Instruct is ever backfilled. Left null.
mellum2-1-instruct · speed · 2026-11-26 · Not on Artificial Analysis (404); self-host only. JetBrains' own MTP speed-up claims (up to 1.8x) are vendor figures. Left null.
mellum2-1-instruct · apiIds · 2026-11-26 · No hosted API: HF lists no inference provider, no OpenRouter, Bedrock or Vertex listing found. Weights at JetBrains/Mellum2.1-12B-A2.5B-Instruct (plus -MTP, -GGUF). Left [].
mellum2-1-instruct · retirementDate · 2026-11-26 · No lifecycle notice. Left null.
ernie-5-5-flash-preview · predecessorId · 2026-11-27 · Baidu's blog and HF card call it "the first post-trained model built on ERNIE 5.5 Flash Base" (lineage, and Base is not tracked here); no statement that it replaces ERNIE 5.0, 5.1 or any other model. Left null.
ernie-5-5-flash-preview · speed · 2026-11-27 · Not on Artificial Analysis (404). Baidu's "over 200 tokens per second" is a vendor figure. Left null.
ernie-5-5-flash-preview · apiIds · 2026-11-27 · Qianfan's pricing page (cloud.baidu.com/doc/qianfan/s/wmh4sv6ya) shows only the display/version name "ERNIE-5.5-Flash-Preview", not the API model string, so no baidu-qianfan id recorded. OpenRouter id recorded as baidu/ernie-5.5-flash-preview:free (the route Baidu's blog links; the paid baidu/ernie-5.5-flash-preview slug lists no endpoints).
ernie-5-5-flash-preview · retirementDate · 2026-11-27 · No lifecycle notice; Baidu says an official release will follow but gives no date or shutdown plan for the Preview. Left null.
xing4-1-preview · predecessorId · 2026-12-01 · GitHub README and HF card call it the latest Xing (formerly TeleChat) model and "a different architecture from Xing4.0"; no replacement statement. Left null.
xing4-1-preview · speed · 2026-12-01 · No Artificial Analysis page (404). Left null.
ergo-1-0 · predecessorId · 2026-12-01 · aboutamazon.com/amazon-ergo, HF card and Bedrock model card do not mention Nova or any replaced model. Left null.
ergo-1-0 · speed · 2026-12-01 · No Artificial Analysis page on launch day; Amazon's 400+ tok/s on Bedrock is a vendor figure. Left null.
step-5 · predecessorId · 2026-12-01 · Coverage calls it an upgrade over Step 5 Preview; no StepFun statement that it replaces the Preview was found. Left null.
inkling-2-mini · predecessorId · 2026-12-01 · Launch post and HF card position it alongside Inkling 2 Small; no replacement statement. Left null.
ling-3-2-flash · predecessorId · 2026-12-01 · No primary source read says it replaces Ling-3.1-flash. Left null.
ling-3-2-flash · speed · 2026-12-01 · No Artificial Analysis page (404). Left null.
ling-3-2-air · predecessorId · 2026-12-01 · HF card compares it with Ling-3.0-flash-VL (shared architecture) but makes no replacement statement. Left null.
ling-3-2-air · speed · 2026-12-01 · Artificial Analysis page lists no speed (no public API). Left null.
minimax-m4 · retirementDate · 2026-12-06 · No lifecycle notice on the blog post; model just launched. Left null.
minimax-m4 · predecessorId · 2026-12-07 · MiniMax's blog, model docs and release notes checked: M3 is filed under "Legacy Models" but nothing says M4 replaces it. Left null.
minimax-m4 · license · 2026-12-07 · Not applicable: weights unreleased (GitHub README: "We will release the weights soon"; nothing public under MiniMaxAI on Hugging Face). Re-check once published.
qwen4-35b-a3b · predecessorId · 2026-12-07 · HF card compares it with Qwen3.8-Flash-Next and Qwen3.8-27B, no replacement wording. Left null.
qwen4-35b-a3b · retirementDate · 2026-12-07 · New release; no lifecycle notice seen. Left null.
flint-1-1 · predecessorId · 2026-12-07 · HF card calls it "an updated release" on Flint's base and docs.recursive.com calls it "the latest release"; neither says it replaces Flint. Left null.
flint-1-1 · speed · 2026-12-07 · No Artificial Analysis page (flint-1-1 and flint-v1-1 both 404). Left null.
flint-1-1 · retirementDate · 2026-12-07 · New open-weights release; no lifecycle notice seen. Left null.
minicpm5-15b-a2-5b · predecessorId · 2026-12-07 · HF card lists sibling MiniCPM5 sizes, no replacement wording. Left null.
minicpm5-15b-a2-5b · retirementDate · 2026-12-07 · New open-weights release; no lifecycle notice seen. Left null.
raon-1-mini · speed · 2026-12-07 · No Artificial Analysis page (404). Left null.
raon-1-mini · apiIds · 2026-12-07 · Krafton console offers a free sign-up API, but no hosted model string was seen; "Raon-1-mini" on the card is a local served-model name. Left [].
raon-1-mini · predecessorId · 2026-12-07 · Card does not say it replaces the preview. Left null.
raon-1-mini · retirementDate · 2026-12-07 · New open-weights release; no lifecycle notice seen. Left null.
nanbeige4-3-3b · speed, apiIds · 2026-12-11 · Artificial Analysis lists no API provider; not on OpenRouter. Left null / [].
nanbeige4-3-3b · predecessorId · 2026-12-11 · Card compares with Nanbeige4.2-3B, which is not tracked here. Left null.
muse-ember-1-1 · predecessorId · 2026-12-11 · Meta's post says it builds on its predecessor, not that it replaces it; Artificial Analysis says it replaces Muse Ember, but that is not a primary source. Left null.
subq-snap-1-3 · speed, predecessorId · 2026-12-11 · 136 ms per task is a decision latency, not tokens/s. Release notes retire Snap 1.2, which is not tracked here. Left null.
subq-savant-1-4 · speed · 2026-12-11 · No Artificial Analysis entry; launch post gives first-token times by prompt length (10.28 s at 1M, 45 s at 4M), not comparable. Left null.
gpt-6-3-astra · predecessorId · 2026-12-16 · Re-checked: the launch post (openai.com, now fetchable) and model docs compare it with GPT-6.2 Astra but never say it replaces 6.2; the latest-model guide gives migration steps from gpt-6.2-astra (change the model ID; no Pro or Ultrafast mode) without calling it a replacement; the deprecations page has no 6.2 Astra notice. Left null — Maia's call whether a migration guide counts.
gpt-6-3-astra · apiIds (aws-bedrock) · 2026-12-14 · OpenAI's model docs list only Google Cloud as a cloud provider. Left out.
gpt-6-3-astra · retirementDate · 2026-12-14 · No lifecycle notice. Left null.
deepseek-v4-1-flash-1214 · retirementDate · 2026-12-16 · New checkpoint; no lifecycle notice. Left null.
clef-2 · predecessorId · 2026-12-16 · Workers AI changelog calls it the second generation of Clef with a model-ID swap to migrate, but does not say it replaces or deprecates Clef; HF card presents it as a separate model. Left null.
clef-2 · speed · 2026-12-16 · Decision model with no token output; Cloudflare gives ~100 ms typical latency, not tokens/s, and AA has no page. Left null.
clef-2 · retirementDate · 2026-12-16 · New release; no lifecycle notice. Left null.
gpt-ada · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
gpt-ada · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
gpt-ada · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
gpt-6-2-cyber · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
gpt-6-2-cyber · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
gemini-helium · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
gemini-titanium · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
gemini-titanium · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
gemini-titanium · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
gemini-decision-2 · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
gemini-decision-2 · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
nemotron-3-5-decision-8b · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
nemotron-3-5-decision-8b · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
nemotron-3-5-decision-8b · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
mistral-5-flash · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
mistral-5-flash · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
mistral-5-nano · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
mistral-5-nano · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
intellect-4 · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
intellect-4 · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
muse-glimmer-1-5 · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
muse-glimmer-1-5 · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
subq-savant-1-5 · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
kimi-k3-2-flash · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
kimi-k3-2-flash · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
kimi-k3-2-flash · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
sensenova-6-9-flash · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
sensenova-6-9-flash · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
sensenova-6-9-flash · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
hydra-1-flash · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
hydra-1-flash · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
hydra-1-flash · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
nemotron-labs-cascade-3 · predecessorId · 2026-12-24 · No explicit replacement statement in the lab's launch material. Left null.
nemotron-labs-cascade-3 · speed · 2026-12-24 · No Artificial Analysis speed figure found. Left null.
nemotron-labs-cascade-3 · apiIds · 2026-12-24 · No official model string confirmed. Left empty.
hy4-1-flash · predecessorId · 2026-12-30 · Secondary reporting says Tencent Cloud swapped it in for Hy4 flash in its hosted API, but that traces to a customer notice, not a primary Tencent statement calling it a replacement. Left null.
hy4-1-flash · apiIds · 2026-12-30 · No official Tencent Cloud model-string confirmed from a primary source (huggingface.co and the Hunyuan GitHub repo were both unreachable from this sandbox's network). Left empty.
hy4-1-flash · license (spdx/version) · 2026-12-30 · Could not fetch the license file directly (huggingface.co unreachable); name recorded as "Tencent Hy License" without a version number, carried forward from the Hy4 flash entry's classification.
