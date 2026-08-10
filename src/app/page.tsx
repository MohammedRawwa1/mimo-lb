import { Hero } from "@/components/hero/hero";
import {
  FAQSection,
  FinalCTA,
  Marquee,
  MethodSection,
  OfferGrid,
  ProblemSection,
  StorySection,
} from "@/components/home-sections";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <ProblemSection />
      <MethodSection />
      <OfferGrid />
      <StorySection />
      <FAQSection />
      <FinalCTA />
    </main>
  );
}
