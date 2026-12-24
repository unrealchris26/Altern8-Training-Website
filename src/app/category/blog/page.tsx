import type { Metadata } from "next";
import { Blog } from "@/components/blog";
import { SiteHeader } from "@/components/site-header";

// Same URL as on the live site (Resources → Blog).
export const metadata: Metadata = {
  title: "Blog | Altern8 Training",
  description:
    "Practical advice on training, consistency and everyday fitness from the Altern8 Training team in St Ives.",
};

export default function BlogPage() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader section="Resources" />
      <Blog page={1} />
    </main>
  );
}
