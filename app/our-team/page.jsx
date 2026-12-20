import HeroSection from "@/components/home/HeroSection";
import ProfileSection from "@/components/profile/ProfileSection";
import CallToAction from "@/components/shared/CallToAction";
import FAQ from "@/components/shared/FAQ";

export const metadata = {
  title: "Meet the Experienced and Caring Tampa Injury Lawyers Here",
  description:
    "Meet the Tampa attorneys and staff at Carter Injury Law. We treat clients like family and fight for every case. See who stands beside you. Call (813) 922-0228.",
  alternates: {
    canonical: "/our-team",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <ProfileSection />
      <FAQ toH1={false} />
      <CallToAction />
    </>
  );
};

export default page;
