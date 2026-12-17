import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { BookAChat } from "@/components/book-a-chat";

export const metadata: Metadata = {
  title: "Book a chat | Altern8 Training",
  description:
    "Book a free 10–15 minute phone call with an Altern8 coach to talk about your goals, your schedule and whether we're the right fit.",
};

export default function BookAChatPage() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <BookAChat />
    </main>
  );
}
