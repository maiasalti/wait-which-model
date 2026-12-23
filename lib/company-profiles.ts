// Background facts for company pages. Kept out of lib/data.ts on purpose: that
// module ships to the browser, and only the (server-rendered) profile needs these.
import profilesJson from "@/data/company-profiles.json";
import type { CompanyProfile } from "./types";

const profiles = new Map((profilesJson as CompanyProfile[]).map((p) => [p.id, p]));

export const companyProfile = (id: string): CompanyProfile | undefined => profiles.get(id);
