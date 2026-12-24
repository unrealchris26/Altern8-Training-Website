import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { Contact } from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact | Altern8 Training",
  description:
    "Get in touch with Altern8 Training in St Ives Chase. Ask about one-on-one coaching, small group training, nutrition support, and indoor and outdoor sessions.",
};

export default function ContactPage() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <Contact />
    </main>
  );
}
