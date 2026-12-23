import type { NewsItem, NewsRefType } from "./types";

/** Every story about a company. news.companies holds ids or plain names, and
 *  some stories name only a product, so a story counts when it is tagged with
 *  the company either way, or links one of its models or directory entries. */
export function newsAboutCompany<N extends Pick<NewsItem, "companies" | "modelIds" | "refs">>(
  news: N[],
  company: { id: string; name: string },
  owns: { modelIds: Set<string>; refs: Set<`${NewsRefType}:${string}`> }
): N[] {
  const name = company.name.toLowerCase();
  return news.filter(
    (n) =>
      n.companies.some((c) => c === company.id || c.toLowerCase() === name) ||
      n.modelIds.some((id) => owns.modelIds.has(id)) ||
      (n.refs ?? []).some((r) => owns.refs.has(`${r.type}:${r.id}`))
  );
}
