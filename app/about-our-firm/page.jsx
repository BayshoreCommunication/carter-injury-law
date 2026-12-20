import AboutOurFirm from "@/components/about-us/AboutOurFirm";
import TeamSection from "@/components/about-us/TeamSection";
import HeroSection from "@/components/home/HeroSection";
import AchievementSection from "@/components/shared/AchievementSection";
import CallToAction from "@/components/shared/CallToAction";
import PracticeAreasSection from "@/components/shared/PracticeAreasSection";

// metadata
export const metadata = {
  title: "Meet the Tampa Injury Law Firm Where Clients Are Family",
  description:
    "Carter Injury Law was built on one belief: every client matters. Learn our story and how our Tampa team treats you like family. Call (813) 922-0228 to talk.",
  alternates: {
    canonical: "/about-our-firm",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};

const page = () => {
  return (
    <>
      <HeroSection />
      <AboutOurFirm />
      <PracticeAreasSection />
      <AchievementSection />
      <TeamSection />
      <CallToAction />
    </>
  );
};

export default page;
