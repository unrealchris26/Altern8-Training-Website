import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { MembershipHold } from "@/components/membership-hold";

// Members-only admin page: kept out of search results and off the main
// menu. The footer's MEMBERS column links here.
export const metadata: Metadata = {
  title: "Pause your membership | Altern8 Training",
  robots: { index: false },
};

export default function MembershipHoldPage() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <MembershipHold />
    </main>
  );
}
