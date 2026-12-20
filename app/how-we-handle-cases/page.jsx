import AboutOurFirm from "@/components/about-us/AboutOurFirm";
import CoreValues from "@/components/about-us/CoreValues";
import HowWeHandleCases from "@/components/about-us/HowWeHandleCases";
import TeamSection from "@/components/about-us/TeamSection";
import HeroSection from "@/components/home/HeroSection";
import AchievementSection from "@/components/shared/AchievementSection";
import CallToAction from "@/components/shared/CallToAction";
import PracticeAreasSection from "@/components/shared/PracticeAreasSection";

export const metadata = {
  title: "See How We Handle Your Tampa Injury Case From Start to End",
  description:
    "From free consultation to settlement or trial, see how Carter Injury Law handles your Tampa injury case step by step. Clear updates and no fee unless we win.",
  alternates: {
    canonical: "/how-we-handle-cases",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <HowWeHandleCases />
      <PracticeAreasSection />
      <AchievementSection />
      <TeamSection />
      <CallToAction />
    </>
  );
};

export default page;
