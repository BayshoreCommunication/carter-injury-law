// import HeroSection from "@/components/home/HeroSection";
import HeroSection from "@/components/home/HeroSection";
import CallToAction from "@/components/shared/CallToAction";
import TermsOfService from "@/components/terms-of-service/TermsOfService";
import React from "react";

export const metadata = {
  title: "Review the Terms for Using Our Tampa Injury Law Website",
  description:
    "Review the terms and conditions for using the Carter Injury Law website, including content use and disclaimers. Contact our Tampa office with any questions.",
  alternates: {
    canonical: "/terms-of-service",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <TermsOfService />
      <CallToAction />
    </>
  );
};

export default page;
