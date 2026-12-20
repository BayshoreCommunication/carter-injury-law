import ContactHeroSection from "@/components/contact-us/ContactHeroSection";
import GoogleMapSection from "@/components/contact-us/GoogleMapSection";
import AchievementSection from "@/components/shared/AchievementSection";
import CallToAction from "@/components/shared/CallToAction";
import TestimonialSlideSection from "@/components/shared/TestimonialSlideSection";

export const metadata = {
  title: "Contact a Tampa Injury Lawyer 24/7 for a Free Evaluation",
  description:
    "Hurt in an accident? Contact Carter Injury Law 24/7 for a free, confidential case evaluation. Call (813) 922-0228 or message us. No fee unless we win.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    images: "/opengraph-image.jpg",
  },
};

const page = () => {
  return (
    <>
      <ContactHeroSection />
      <GoogleMapSection />
      <AchievementSection />
      <TestimonialSlideSection className={"my-0 md:my-0 shadow-none"} />
      <CallToAction />
    </>
  );
};

export default page;
