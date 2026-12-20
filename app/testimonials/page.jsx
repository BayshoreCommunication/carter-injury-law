import CallToAction from "@/components/shared/CallToAction";
import TestimonialCardsSection from "@/components/shared/TestimonialCardsSection";
import TestimonialsHeader from "@/components/testimonials/TestimonialsHeader";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import React from "react";

export const metadata = {
  title: "Read 5-Star Reviews From Real Tampa Injury Clients Today",
  description:
    "Read 5-star reviews from Tampa clients who trusted Carter Injury Law after car crashes and injuries. Hear their stories and see how we can help you too.",

  alternates: {
    canonical: "/testimonials",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      <TestimonialsHeader />
      <TestimonialCardsSection />
      <CallToAction />
      <TestimonialsSection />
      
    </>
  );
};

export default page;
