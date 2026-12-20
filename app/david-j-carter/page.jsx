import HeroSection from "@/components/home/HeroSection";
import DavidJCarter from "@/components/profile/DavidJCarter";
import ProfileSection from "@/components/profile/ProfileSection";
import CallToAction from "@/components/shared/CallToAction";
import FAQ from "@/components/shared/FAQ";

export const metadata = {
  title: "Meet David J. Carter, Your Tampa Personal Injury Attorney",
  description:
    "Meet David J. Carter, founder of Carter Injury Law. Clients praise his communication and tough negotiating in Tampa injury cases. Call for a free consultation.",
  alternates: {
    canonical: "/david-j-carter",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <DavidJCarter />
      <CallToAction />
    </>
  );
};

export default page;
