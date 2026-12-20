import AboutOurFirm from "@/components/about-us/AboutOurFirm";
import CoreValues from "@/components/about-us/CoreValues";
import HowWeHandleCases from "@/components/about-us/HowWeHandleCases";
import SatisfactionGuarantee from "@/components/about-us/SatisfactionGuarantee";
import TeamSection from "@/components/about-us/TeamSection";
import HeroSection from "@/components/home/HeroSection";
import AchievementSection from "@/components/shared/AchievementSection";
import CallToAction from "@/components/shared/CallToAction";
import PracticeAreasSection from "@/components/shared/PracticeAreasSection";

// metadata
export const metadata = {
  title: "Try Our Tampa Firm Risk-Free With a 30-Day No-Fee Promise",
  description:
    "Not happy in your first 30 days? You owe us no fee. Learn how Carter Injury Law's satisfaction guarantee protects Tampa injury clients. Call (813) 922-0228.",
  alternates: {
    canonical: "/30-day-no-fee-satisfaction-guarantee",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};

const page = () => {
  return (
    <>
      <HeroSection />
      <SatisfactionGuarantee />
      <PracticeAreasSection />
      <AchievementSection />
      <TeamSection />
      <CallToAction />
    </>
  );
};

export default page;
