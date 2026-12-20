import HeroSection from "@/components/home/HeroSection";
import CallToAction from "@/components/shared/CallToAction";
import FAQ from "@/components/shared/FAQ";
import React from "react";

export const metadata = {
  title: "Get Answers to Your Tampa Personal Injury Questions Here",
  description:
    "Get answers to common questions about injury claims in Florida: costs, timelines, settlements and what to do next. Questions? Call Carter Injury Law for help.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <HeroSection />
      <FAQ toH1={true} />
      <CallToAction />
    </>
  );
};

export default page;
