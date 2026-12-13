import { site } from "@/lib/site";
import { Marquee } from "./marquee";

// Yellow strip under the hero.
export function ServicesMarquee() {
  return (
    <Marquee items={site.services.map((s) => ({ key: s, content: s }))}>
      <p className="sr-only">
        Programs: {site.services.join(", ")}.
      </p>
    </Marquee>
  );
}
