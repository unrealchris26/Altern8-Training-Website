import type { Metadata } from "next";
import { FaqPage } from "@/components/faq-page";
import { SiteHeader } from "@/components/site-header";

// Same URL as on the live site (Resources → FAQ).
export const metadata: Metadata = {
  title: "FAQ | Altern8 Training",
  description:
    "Answers to common questions about starting at Altern8 Training in St Ives: fitness levels, injuries, sessions, programs, nutrition support and membership terms.",
};

export default function Faqs() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader section="Resources" />
      <FaqPage />
    </main>
  );
}
