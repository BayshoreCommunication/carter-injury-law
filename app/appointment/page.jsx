import AppointmentFrom from "@/components/appointment/AppointmentFrom";
import AppointmentSection from "@/components/appointment/AppointmentSection";
import HeroSection from "@/components/appointment/HeroSection";

// metadata
export const metadata = {
  title: "Book Your Free Injury Case Evaluation With a Tampa Lawyer",
  description:
    "Hurt in an accident? Book a free, confidential case evaluation with Carter Injury Law in Tampa. Call (813) 922-0228 or schedule online. No fee unless we win.",
  alternates: {
    canonical: "/appointment",
  },
  openGraph: {
    title: "Book Your Free Injury Case Evaluation With a Tampa Lawyer",
    description:
      "Hurt in an accident? Book a free, confidential case evaluation with Carter Injury Law in Tampa. Call (813) 922-0228 or schedule online. No fee unless we win.",
    images: "/opengraph-image.jpg",
  },
};

const page = () => {
  return (
    <>
      <HeroSection />
      <AppointmentSection />
      <AppointmentFrom />
    </>
  );
};

export default page;
