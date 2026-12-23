import Link from "next/link";
import type { Company } from "@/lib/types";
import { formatDate } from "@/lib/data";
import type { CompanyListing } from "@/lib/directory";
import { CompanyLogo } from "../CompanyLogo";
import { countOf } from "./counts";

/** Links to the company's page, like every other directory card. */
export function CompanyCard({ listing }: { listing: CompanyListing<Company> }) {
  const { company, groups, latest } = listing;

  return (
    <Link
      href={`/companies/${company.id}`}
      className="group flex flex-col gap-3 rounded-lg border border-line bg-surface p-4 text-left transition-colors hover:border-line-strong hover:bg-surface-2"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex shrink-0">
          <CompanyLogo companyId={company.id} size={20} />
        </span>
        <h2 className="text-base font-semibold leading-tight">{company.name}</h2>
      </div>

      <dl className="mono grid grid-cols-3 gap-x-2 gap-y-1 text-xs">
        <div className="min-w-0">
          <dt className="text-[10px] uppercase tracking-wider text-ink-3">Location</dt>
          <dd className="truncate text-ink-2" title={company.country ?? undefined}>
            {company.country ?? "—"}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-wider text-ink-3">Founded</dt>
          <dd className="text-ink-2">{company.founded ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-wider text-ink-3">Latest</dt>
          <dd className="text-ink-2">{latest ? formatDate(latest) : "—"}</dd>
        </div>
      </dl>

      <div className="mono flex flex-wrap gap-1.5 text-[11px]">
        {groups.map((g) => (
          <span key={g.key} className="rounded border border-line px-1.5 py-0.5 text-ink-2">
            {countOf(g.key, g.entries.length)}
          </span>
        ))}
      </div>
    </Link>
  );
}
