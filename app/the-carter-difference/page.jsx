import CarterDifference from "@/components/about-us/CarterDifference";
import TeamSection from "@/components/about-us/TeamSection";
import HeroSection from "@/components/home/HeroSection";
import AchievementSection from "@/components/shared/AchievementSection";
import CallToAction from "@/components/shared/CallToAction";
import PracticeAreasSection from "@/components/shared/PracticeAreasSection";

export const metadata = {
  title: "Why Tampa Injury Clients Choose Us and Stay With Us Today",
  description:
    "Tired of being a case number? See why Tampa clients choose Carter Injury Law for responsive, personal service and aggressive advocacy. Call (813) 922-0228.",
  alternates: {
    canonical: "/the-carter-difference",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <CarterDifference />
      <PracticeAreasSection />
      <AchievementSection />
      <TeamSection />
      <CallToAction />
    </>
  );
};

export default page;
