import HeroSection from "@/components/home/HeroSection";
import PrivacyPolicy from "@/components/privacy-policy/PrivacyPolicy";
import CallToAction from "@/components/shared/CallToAction";

export const metadata = {
  title: "Read How Our Tampa Law Firm Protects Your Data and Privacy",
  description:
    "Read how Carter Injury Law collects, uses and protects your personal information, plus our website disclaimer. Questions? Contact our Tampa office anytime.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <PrivacyPolicy />
      <CallToAction />
    </>
  );
};

export default page;
