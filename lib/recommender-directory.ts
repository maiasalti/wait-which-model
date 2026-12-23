import type { Model } from "./types";

/** Size cap on the model list sent with every Which Model question. The primary
 *  provider's free tier allows 250,000 input tokens a minute across all
 *  visitors, and the list once grew to ~180,000 per request. At this cap a
 *  question is under 50,000 tokens, however many models are added. */
export const PROMPT_CHAR_BUDGET = 160_000;

type Candidate = Pick<
  Model,
  | "id" | "name" | "company" | "releaseDate" | "status" | "tier" | "modality" | "contextWindow" | "maxOutput"
  | "pricing" | "costPerTask" | "openWeights" | "availability" | "knowledgeCutoff" | "strengths" | "weaknesses"
> & { benchmarks: Partial<Record<string, number | null>> };

/** How to read a line; goes into the prompt above the list. */
export const DIRECTORY_FORMAT = `One model per line, fields separated by " | ", in this order: id, name (left out when it is just the id), company, release month, status, tier, then labelled fields. Anything missing from a line is unknown, except these defaults: availability is "general" unless stated, input is text-only unless "multimodal" appears, and weights are closed unless "openWeights" appears. "pricing" is USD per million input/output tokens. "costPerTask" is USD. K and M mean thousand and million tokens. "good" lists strengths and "bad" lists weaknesses; for some older models only the first of each is given.`;

// Digits are billed one token each, so 1048576 costs seven times what 1M does.
function short(n: number): string {
  if (n >= 1_000_000) return `${+(n / 1_000_000).toFixed(1)}M`;
  return n >= 1000 ? `${Math.round(n / 1000)}K` : String(n);
}

// The rule rides on the line itself: stated only in the general instructions,
// small models sometimes pick a restricted model anyway.
const AVAILABILITY_RULE: Partial<Record<Model["availability"], string>> = {
  restricted: "availability=restricted (do NOT recommend unless asked for by name)",
  "self-host": "availability=self-host (ONLY for people running models on their own hardware)",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const clean = (s: string) => s.replace(/\s*[|\n]\s*/g, " / ");

function facts(m: Candidate, retired: Set<string>): string {
  const field = (label: string, v: string | number | null) => (v == null ? null : `${label}=${v}`);
  const { inputPerMTok: input, outputPerMTok: output } = m.pricing;
  return [
    m.id,
    slug(m.name) === m.id ? null : clean(m.name),
    m.company,
    m.releaseDate.slice(0, 7),
    m.status,
    m.tier,
    m.modality === "text" ? null : m.modality,
    AVAILABILITY_RULE[m.availability] ?? null,
    m.openWeights ? "openWeights" : null,
    field("context", m.contextWindow && short(m.contextWindow)),
    field("maxOutput", m.maxOutput && short(m.maxOutput)),
    input == null && output == null ? null : `pricing=${input ?? "?"}/${output ?? "?"}`,
    field("costPerTask", m.costPerTask.usd),
    field("knowledgeCutoff", m.knowledgeCutoff),
    ...Object.entries(m.benchmarks).map(([k, v]) => (retired.has(k) ? null : field(k, v ?? null))),
  ]
    .filter((f) => f != null)
    .join(" | ");
}

function prose(m: Candidate, max: number): string {
  const list = (label: string, items: string[]) =>
    max > 0 && items.length ? ` | ${label}: ${items.slice(0, max).map(clean).join("; ")}` : "";
  return list("good", m.strengths) + list("bad", m.weaknesses);
}

/** Every model the recommender may pick, in as much detail as fits the budget.
 *  Everyone gets their facts first, then a first strength and weakness, then
 *  the rest, with frontier and newer models served first in each round. Only if
 *  bare facts alone overflow are the oldest models dropped. `included` is what
 *  a pick may resolve to, so it always matches what the recommender was shown. */
export function recommenderDirectory<M extends Candidate>(
  models: M[],
  retiredBenchmarks: string[],
  budget = PROMPT_CHAR_BUDGET
): { included: M[]; text: string } {
  const retired = new Set(retiredBenchmarks);
  const rank = (m: M) => (m.status === "frontier" ? 0 : 1);
  const ordered = [...models].sort((a, b) => rank(a) - rank(b) || b.releaseDate.localeCompare(a.releaseDate));

  let left = budget;
  const rows: { model: M; facts: string; prose: string }[] = [];
  for (const model of ordered) {
    const row = { model, facts: facts(model, retired), prose: "" };
    if (row.facts.length + 1 > left) break;
    left -= row.facts.length + 1;
    rows.push(row);
  }
  for (const max of [1, Infinity]) {
    for (const row of rows) {
      const next = prose(row.model, max);
      const cost = next.length - row.prose.length;
      if (cost > left) break;
      left -= cost;
      row.prose = next;
    }
  }
  return { included: rows.map((r) => r.model), text: rows.map((r) => r.facts + r.prose).join("\n") };
}
