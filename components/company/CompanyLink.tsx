import Link from "next/link";
import { companyName } from "@/lib/data";
import { CompanyLogo } from "../CompanyLogo";

/** The developer line above a product's name, linking to the company's page. */
export function CompanyLink({ companyId, size }: { companyId: string; size: number }) {
  return (
    <Link
      href={`/companies/${companyId}`}
      className="group/company inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-ink"
    >
      <CompanyLogo companyId={companyId} size={size} />
      <span className="mono text-xs uppercase tracking-wider underline decoration-line-strong underline-offset-4 group-hover/company:decoration-ink">
        {companyName(companyId)}
      </span>
    </Link>
  );
}
