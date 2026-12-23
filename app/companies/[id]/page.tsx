import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompanyLogo } from "@/components/CompanyLogo";
import { ModelCard } from "@/components/ModelCard";
import { CompanyNews } from "@/components/company/CompanyNews";
import { ShowMore } from "@/components/company/ShowMore";
import { countOf } from "@/components/directory/counts";
import { EntryCard } from "@/components/directory/EntryCard";
import { KINDS } from "@/components/directory/kinds";
import { companyIndex, entryById, formatDate, modelById, newsForCompany } from "@/lib/data";
import { companyProfile } from "@/lib/company-profiles";
import type { CompanyGroup } from "@/lib/directory";

const FIRST = 6;

const listingFor = (id: string) => companyIndex.find((l) => l.company.id === id);

export const generateStaticParams = () => companyIndex.map((l) => ({ id: l.company.id }));

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = listingFor((await params).id);
  if (!listing) return {};
  const { company, groups } = listing;
  const makes = groups.map((g) => countOf(g.key, g.entries.length)).join(", ");
  const description = [companyProfile(company.id)?.about, `Tracked here: ${makes}.`].filter(Boolean).join(" ");
  return {
    title: company.name,
    description,
    openGraph: {
      title: `${company.name} · Wait Which Model?`,
      description,
      url: `/companies/${company.id}`,
      type: "article",
    },
  };
}

function Cards({ group: { key }, ids }: { group: CompanyGroup; ids: string[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {ids.map((id) => {
        if (key === "models") {
          const model = modelById.get(id);
          return model && <ModelCard key={id} model={model} />;
        }
        if (key === "companies") return null;
        const entry = entryById(key, id);
        return entry && <EntryCard key={id} entry={entry} config={KINDS[key]} />;
      })}
    </div>
  );
}

export default async function CompanyPage({ params }: Props) {
  const listing = listingFor((await params).id);
  if (!listing) notFound();
  const { company, groups, latest } = listing;
  const profile = companyProfile(company.id);
  const stories = newsForCompany(company);
  const models = (groups.find((g) => g.key === "models")?.entries ?? []).flatMap((e) => modelById.get(e.id) ?? []);
  const frontier = models.filter((m) => m.status === "frontier").length;

  // Only what is known: a missing fact is left out rather than shown as a dash.
  const facts: [string, string][] = [
    [profile?.headquarters ? "Headquarters" : "Location", profile?.headquarters ?? company.country],
    ["Founded", company.founded?.toString()],
    [profile?.founders.length === 1 ? "Founder" : "Founders", profile?.founders.join(", ")],
    ["Ownership", profile?.ownership],
    ["Latest release", latest ? formatDate(latest) : null],
    ["Models at the frontier", frontier > 0 ? `${frontier} of ${models.length}` : null],
    ["Open-weight models", models.length > 0 ? `${models.filter((m) => m.openWeights).length} of ${models.length}` : null],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <div className="pb-8 pt-10">
      <Link
        href="/companies"
        className="mono text-xs uppercase tracking-[0.2em] text-ink-3 transition-colors hover:text-ink"
      >
        ← Back to companies
      </Link>

      <header className="mt-6">
        <div className="flex items-center gap-3">
          <span className="flex shrink-0">
            <CompanyLogo companyId={company.id} size={32} />
          </span>
          <h1 className="text-3xl font-semibold sm:text-4xl">{company.name}</h1>
        </div>
        {profile?.about && <p className="mt-3 max-w-2xl text-sm text-ink-2">{profile.about}</p>}
        <a
          href={company.website}
          target="_blank"
          rel="noopener noreferrer"
          className="mono mt-3 inline-block text-xs text-accent hover:underline"
        >
          {new URL(company.website).hostname.replace(/^www\./, "")} ↗
        </a>
      </header>

      <dl className="mono mt-8 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3 lg:grid-cols-4">
        {facts.map(([k, v]) => (
          <div key={k} className="rounded border border-line p-2">
            <dt className="text-[10px] uppercase tracking-wider text-ink-3">{k}</dt>
            <dd className="mt-0.5 text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      {profile && profile.sources.length > 0 && (
        <p className="mono mt-3 text-[11px] text-ink-3">
          Background from{" "}
          {profile.sources.map((s, i) => (
            <span key={s}>
              {i > 0 && ", "}
              <a href={s} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">
                {new URL(s).hostname.replace(/^www\./, "")}
              </a>
            </span>
          ))}
        </p>
      )}

      {groups.map((g) => {
        const ids = g.entries.map((e) => e.id);
        const hidden = ids.length - FIRST;
        return (
          <section key={g.key} className="mt-10">
            <h2 className="mb-4 flex items-baseline justify-between border-b border-line pb-2 text-lg font-semibold">
              {g.key === "models" ? "Models" : g.key !== "companies" && KINDS[g.key].title}
              <span className="mono text-xs font-normal text-ink-3">{ids.length}</span>
            </h2>
            <ShowMore
              first={<Cards group={g} ids={ids.slice(0, FIRST)} />}
              rest={hidden > 0 ? <Cards group={g} ids={ids.slice(FIRST)} /> : null}
              label={`${hidden} earlier ${countOf(g.key, hidden).replace(/^\d+ /, "")}`}
            />
          </section>
        );
      })}

      <section className="mt-10 max-w-3xl">
        <h2 className="mb-4 flex items-baseline justify-between border-b border-line pb-2 text-lg font-semibold">
          News
          <span className="mono text-xs font-normal text-ink-3">{stories.length}</span>
        </h2>
        {stories.length > 0 ? (
          <CompanyNews items={stories} />
        ) : (
          <p className="text-sm text-ink-3">No stories about {company.name} in the news log yet.</p>
        )}
      </section>
    </div>
  );
}
