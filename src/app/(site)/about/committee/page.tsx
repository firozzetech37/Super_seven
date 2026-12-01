import type { Metadata } from "next";
import { CommitteePage } from "@/components/about/committee-page";

export const metadata: Metadata = {
  title: "Executive Committee",
  description: "Name, role and contact of every SSCFI executive committee member.",
};

export default function Page() {
  return <CommitteePage id="committee" title="Executive Committee" description="Name, role and contact of every executive committee member." />;
}
