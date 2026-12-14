import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { IntroProgram } from "@/components/intro-program";

// Same URL as the Intro to Training Program page on the live site.
export const metadata: Metadata = {
  title: "Intro to Training Program | Altern8 Training St Ives",
  description:
    "A 4-week intro to small-group training in St Ives: free consultation, unlimited sessions, 8 nutrition lessons and a progress review — $199.",
};

export default function IntroProgramPage() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <IntroProgram />
    </main>
  );
}
