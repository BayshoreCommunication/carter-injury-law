import DisclaimersTermsOfUse from "@/components/disclaimers-and-terms-of-use/privacy-policy/DisclaimersTermsOfUse";
// import HeroSection from "@/components/disclaimers-and-terms-of-use/privacy-policy/HeroSection";

export const metadata = {
  title: "Read the Legal Disclaimer and Terms of Use for Our Website",
  description:
    "Review the legal disclaimers and terms of use for the Carter Injury Law website, including call recording, content limits and no attorney-client relationship.",
  alternates: {
    canonical: "/disclaimers-and-terms-of-use",
  },
  openGraph: {
    title: "Read the Legal Disclaimer and Terms of Use for Our Website",
    description:
      "Review the legal disclaimers and terms of use for the Carter Injury Law website, including call recording, content limits and no attorney-client relationship.",
    images: "/opengraph-image.jpg",
  },
};
const page = () => {
  return (
    <>
      {/* <HeroSection /> */}
      <DisclaimersTermsOfUse />
    </>
  );
};

export default page;
