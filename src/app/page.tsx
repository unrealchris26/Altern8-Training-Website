import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { ServicesMarquee } from "@/components/services-marquee";

export default function Home() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <Hero />
      <ServicesMarquee />
    </main>
  );
}
