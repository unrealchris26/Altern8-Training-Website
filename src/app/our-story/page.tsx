import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { OurStory } from "@/components/our-story";

export const metadata: Metadata = {
  title: "Our Story | Altern8 Training",
  description:
    "How Altern8 Training started in a St Ives park in 2021, and where we're heading: coached small group, one-on-one, nutrition support, and indoor and outdoor sessions.",
};

export default function OurStoryPage() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <OurStory />
    </main>
  );
}
