import { permanentRedirect } from "next/navigation";
import { site } from "@/lib/site";

// The live site redirects /faq/ to /faqs/; keep that.
export default function Faq() {
  permanentRedirect(site.resources.faqHref);
}
