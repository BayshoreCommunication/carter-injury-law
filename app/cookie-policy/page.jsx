import CookiePolicy from "@/components/cookie-policy/CookiePolicy";
import HeroSection from "@/components/home/HeroSection";
import CallToAction from "@/components/shared/CallToAction";
import React from "react";

export const metadata = {
  title: "See How Our Tampa Law Firm Website Uses Cookies and Data",
  description:
    "Learn how the Carter Injury Law website uses cookies to improve your experience and how to manage your preferences. Contact our Tampa team with any questions.",
  alternates: {
    canonical: "/cookie-policy",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <CookiePolicy />
      <CallToAction />
    </>
  );
};

export default page;
