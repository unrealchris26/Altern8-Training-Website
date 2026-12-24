import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { StorePage } from "@/components/store-page";

export const metadata: Metadata = {
  title: "Store | Altern8 Training",
  description:
    "Memberships, passes, nutrition coaching and Altern8 gear. Find the right fit and buy online.",
};

export default function Store() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <StorePage />
    </main>
  );
}
