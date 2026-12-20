import AboutOurFirm from "@/components/about-us/AboutOurFirm";
import MissionStatement from "@/components/about-us/MissionStatement";
import TeamSection from "@/components/about-us/TeamSection";
import HeroSection from "@/components/home/HeroSection";
import AchievementSection from "@/components/shared/AchievementSection";
import CallToAction from "@/components/shared/CallToAction";
import PracticeAreasSection from "@/components/shared/PracticeAreasSection";

export const metadata = {
  title: "Our Mission Is Justice and Compassion for Tampa Clients",
  description:
    "Our mission at Carter Injury Law: deliver justice with compassion and clear communication, treating every client like family. Learn what drives our Tampa team.",
  alternates: {
    canonical: "/mission-statement",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <MissionStatement />
      <PracticeAreasSection />
      <AchievementSection />
      <TeamSection />
      <CallToAction />
    </>
  );
};

export default page;
