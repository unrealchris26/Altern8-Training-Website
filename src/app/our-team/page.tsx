import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { OurTeam } from "@/components/our-team";

export const metadata: Metadata = {
  title: "Our Team | Altern8 Training St Ives",
  description:
    "Meet Altern8's qualified coaches in St Ives — Kieren Payne, Karin Amler, Hayden and Charlie.",
};

export default function OurTeamPage() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <OurTeam />
    </main>
  );
}
