"use client";

import { useMemo, useState } from "react";
import { companyIndex, directoryCounts } from "@/lib/data";
import { countriesOf } from "@/lib/format";
import {
  sortListings,
  visibleDirectoryTabs,
  type CompanySort,
  type DirectoryKey,
} from "@/lib/directory";
import { CompanyCard } from "./CompanyCard";
import { DirectoryTabs } from "./DirectoryTabs";

const PRODUCT_TABS = visibleDirectoryTabs(directoryCounts).filter((t) => t.key !== "companies");
const LOCATIONS = Array.from(
  new Set(companyIndex.flatMap((l) => countriesOf(l.company.country))),
).sort();

export function CompanyIndex() {
  const [search, setSearch] = useState("");
  const [makes, setMakes] = useState<DirectoryKey | "all">("all");
  const [location, setLocation] = useState("all");
  const [sort, setSort] = useState<CompanySort>("name");

  const shown = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return sortListings(
      companyIndex.filter(
        ({ company, groups }) =>
          (!needle || company.name.toLowerCase().includes(needle)) &&
          (makes === "all" || groups.some((g) => g.key === makes)) &&
          (location === "all" || countriesOf(company.country).includes(location)),
      ),
      sort,
    );
  }, [search, makes, location, sort]);

  return (
    <div>
      <DirectoryTabs />
      <section className="pt-10 pb-8">
        <p className="mono text-xs uppercase tracking-[0.25em] text-ink-3">Directory</p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Companies</h1>
        <p className="mt-3 max-w-2xl text-sm text-ink-2">
          The {companyIndex.length} developers behind everything in the directory. Open one for its
          products, background and news.
        </p>
      </section>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input
          type="search"
          placeholder="Search companies…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-48 rounded border border-line bg-surface px-3 py-1.5 text-sm placeholder:text-ink-3"
          aria-label="Search companies"
        />
        <select
          value={makes}
          onChange={(e) => setMakes(e.target.value as DirectoryKey | "all")}
          className="rounded border border-line bg-surface px-2 py-1.5 text-sm"
          aria-label="Filter by what the company makes"
        >
          <option value="all">Makes anything</option>
          {PRODUCT_TABS.map((t) => (
            <option key={t.key} value={t.key}>
              {t.label}
            </option>
          ))}
        </select>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="rounded border border-line bg-surface px-2 py-1.5 text-sm"
          aria-label="Filter by location"
        >
          <option value="all">Any location</option>
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as CompanySort)}
          className="ml-auto rounded border border-line bg-surface px-2 py-1.5 text-sm"
          aria-label="Sort companies"
        >
          <option value="name">Name A–Z</option>
          <option value="most">Most listed</option>
          <option value="latest">Latest release</option>
        </select>
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-center text-sm text-ink-3">
          No companies match these filters. Clear one to widen the view.
        </p>
      ) : (
        // items-start: an opened card grows on its own, not its whole row.
        <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((l) => (
            <CompanyCard key={l.company.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
