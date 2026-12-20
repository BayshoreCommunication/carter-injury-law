import HeroSection from "@/components/home/HeroSection";
import RobertJohnson from "@/components/profile/RobertJohnson";
import CallToAction from "@/components/shared/CallToAction";

export const metadata = {
  title: "Meet Robert Johnson, a Trusted Tampa Injury Lawyer in FL",
  description:
    "Meet Robert Johnson, a Tampa personal injury lawyer known for integrity, compassion and ethical advocacy. Learn how he fights for clients. Call (813) 922-0228.",
  alternates: {
    canonical: "/robert-johnson",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <RobertJohnson />
      <CallToAction />
    </>
  );
};

export default page;
