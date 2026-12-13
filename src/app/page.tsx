import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { ServicesMarquee } from "@/components/services-marquee";
import { HowItWorks } from "@/components/how-it-works";
import { IntroOffer } from "@/components/intro-offer";
import { Gallery } from "@/components/gallery";
import { ReviewsMarquee } from "@/components/reviews-marquee";
import { MemberStories } from "@/components/member-stories";
import { QuizBanner } from "@/components/quiz-banner";

export default function Home() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader />
      <Hero />
      <ServicesMarquee />
      <HowItWorks />
      <IntroOffer />
      <Gallery />
      <ReviewsMarquee />
      <MemberStories />
      <QuizBanner />
    </main>
  );
}
