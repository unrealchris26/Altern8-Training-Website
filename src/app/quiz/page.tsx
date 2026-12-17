import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { Quiz } from "@/components/quiz";

export const metadata: Metadata = {
  title: "Where to start quiz | Altern8 Training",
  description:
    "Answer 5 quick questions and get a free starting plan built around your goals, your week and where you're at right now.",
};

export default function QuizPage() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <Quiz />
    </main>
  );
}
