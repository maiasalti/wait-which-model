import type { Metadata } from "next";
import { CompanyIndex } from "@/components/directory/CompanyIndex";

export const metadata: Metadata = {
  title: "Companies",
  description: "Every AI developer in the directory, with the models, agents, harnesses and features each one makes.",
};

export default function Page() {
  return <CompanyIndex />;
}
