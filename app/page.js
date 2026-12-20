import AboutSection from "@/components/home/AboutSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import HeroSection from "@/components/home/HeroSection";
import AchievementSection from "@/components/shared/AchievementSection";
import CallToAction from "@/components/shared/CallToAction";
import PracticeAreasSection from "@/components/shared/PracticeAreasSection";
import TestimonialSlideSection from "@/components/shared/TestimonialSlideSection";
import TestimonialCardsSection from "@/components/home/TestimonialCardsSection";

export const metadata = {
  title: "Hurt in an Accident in Tampa? Get a Free Case Review Today",
  description:
    "Hurt because of someone's negligence? Carter Injury Law fights for the payout you deserve. No fees unless we win. Call (813) 922-0228 for a free case review.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <AboutSection />
      <AchievementSection />
      <PracticeAreasSection />
      <TestimonialSlideSection />
      <FeaturedSection />
      <CallToAction />
      <TestimonialCardsSection />
    </main>
  );
}
