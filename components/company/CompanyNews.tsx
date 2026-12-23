import type { NewsItem } from "@/lib/types";
import { formatDate } from "@/lib/data";
import { ShowMore } from "./ShowMore";

const FIRST = 10;

function Stories({ items }: { items: NewsItem[] }) {
  return (
    <ol className="space-y-5">
      {items.map((n) => (
        <li key={n.id} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
          <span className="mono w-24 shrink-0 pt-0.5 text-xs text-ink-3">{formatDate(n.date)}</span>
          <div className="min-w-0">
            <span className="mono rounded bg-wash/5 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-ink-2">
              {n.category}
            </span>
            <h3 className="mt-1 font-semibold leading-snug">{n.title}</h3>
            <p className="mt-1 text-sm text-ink-2">{n.summary}</p>
            <a
              href={n.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mono mt-1 inline-block text-xs text-accent hover:underline"
            >
              {n.sourceName} ↗
            </a>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Every story about the company; the older ones sit behind a disclosure. */
export function CompanyNews({ items }: { items: NewsItem[] }) {
  return (
    <ShowMore
      first={<Stories items={items.slice(0, FIRST)} />}
      rest={items.length > FIRST ? <Stories items={items.slice(FIRST)} /> : null}
      label={`${items.length - FIRST} older ${items.length - FIRST === 1 ? "story" : "stories"}`}
    />
  );
}
