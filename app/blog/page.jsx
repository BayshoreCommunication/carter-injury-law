import React from "react";

import GetAllPostData from "@/lib/GetAllPostData";

import BlogHeroSection from "@/components/blog/BlogHeroSection";
import BlogMainSection from "@/components/blog/BlogMainSection";
import CallToAction from "@/components/shared/CallToAction";

// metadata
export const metadata = {
  title: "Read Florida Injury Law Tips to Help Protect Your Claim",
  description:
    "Get practical Florida injury law advice: what to do after a crash, how claims work and how to protect your rights. Read the latest from Carter Injury Law.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};

const page = () => {
  return (
    <>
      <BlogHeroSection />
      <BlogMainSection />
      <CallToAction />
    </>
  );
};

export default page;
