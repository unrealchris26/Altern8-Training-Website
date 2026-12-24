import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { ReviewsPage } from "@/components/reviews-page";

export const metadata: Metadata = {
  title: "Reviews | Altern8 Training",
  description:
    "5.0 from 143 Google reviews. Hear from Altern8 members in St Ives about coached small group, one-on-one and indoor and outdoor training.",
};

export default function Reviews() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <ReviewsPage />
    </main>
  );
}
