import React from "react";
import HeroHeader from "@/components/seo-service/dog-bite-lawyer-tampa/HeroHeader";
import CommonCausesSection from "@/components/seo-service/dog-bite-lawyer-tampa/CommonCausesSection";
import WhyRightLawyerSection from "@/components/seo-service/dog-bite-lawyer-tampa/WhyRightLawyerSection";
import LiabilityLawsSection from "@/components/seo-service/dog-bite-lawyer-tampa/LiabilityLawsSection";
import AccountableOutcomesSection from "@/components/seo-service/dog-bite-lawyer-tampa/AccountableOutcomesSection";
import MistakesSection from "@/components/seo-service/dog-bite-lawyer-tampa/MistakesSection";
import DedicatedCounselSection from "@/components/seo-service/dog-bite-lawyer-tampa/DedicatedCounselSection";
import EstablishedLegalProcessSection from "@/components/seo-service/dog-bite-lawyer-tampa/EstablishedLegalProcessSection";
import JusticeSecuredSection from "@/components/seo-service/dog-bite-lawyer-tampa/JusticeSecuredSection";
import WhyChooseUsSection from "@/components/seo-service/dog-bite-lawyer-tampa/WhyChooseUsSection";
import CompensationTypesSection from "@/components/seo-service/dog-bite-lawyer-tampa/CompensationTypesSection";
import CasesWeHandleSection from "@/components/seo-service/dog-bite-lawyer-tampa/CasesWeHandleSection";
import TampaOfficeSection from "@/components/seo-service/dog-bite-lawyer-tampa/TampaOfficeSection";
import TestimonialsSection from "@/components/seo-service/dog-bite-lawyer-tampa/TestimonialsSection";
import StatuteOfLimitationsSection from "@/components/seo-service/dog-bite-lawyer-tampa/StatuteOfLimitationsSection";
import FinalCTASection from "@/components/seo-service/dog-bite-lawyer-tampa/FinalCTASection";
import FAQSection from "@/components/seo-service/dog-bite-lawyer-tampa/FAQSection";
import CallToAction from "@/components/shared/CallToAction";

const canonicalUrl = "https://www.carterinjurylaw.com/dog-bite-lawyer-tampa";
const metaTitle = "Dog Bite Lawyer Tampa | Carter Injury Law";
const metaDescription =
  "Tampa dog bite victims trust Carter Injury Law to pursue money for medical bills, scarring and lost wages. Call for a free review.";

export const metadata = {
  title: metaTitle,
  description: metaDescription,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: metaTitle,
    description: metaDescription,
    url: canonicalUrl,
    type: "website",
    siteName: "Carter Injury Law",
    images: [
      {
        url: "https://www.carterinjurylaw.com/assets/seo-service/dog-bite-lawyer-tampa/tampa-florida-dog-bite-lawyer-downtown-skyline-view.webp",
        alt: "Downtown Tampa Florida skyline banner representing Carter Injury Law legal support for dog bite victims in Hillsborough",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: metaTitle,
      description: metaDescription,
      inLanguage: "en-US",
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://www.carterinjurylaw.com/#website",
        name: "Carter Injury Law",
        url: "https://www.carterinjurylaw.com/",
      },
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
      about: { "@id": `${canonicalUrl}#service` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.carterinjurylaw.com/assets/seo-service/dog-bite-lawyer-tampa/tampa-florida-dog-bite-lawyer-downtown-skyline-view.webp",
        name: "Tampa Dog Bite Lawyer Downtown Skyline Legal Banner FL",
        description:
          "Carter Injury Law represents dog attack victims across Tampa, Florida and Hillsborough County, pursuing full financial compensation for serious bite wounds, scarring, and lost wages.",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.carterinjurylaw.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Dog Bite Lawyer Tampa",
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": ["LegalService", "Attorney"],
      "@id": `${canonicalUrl}#service`,
      name: "Carter Injury Law, PA",
      url: "https://www.carterinjurylaw.com/",
      mainEntityOfPage: canonicalUrl,
      description: metaDescription,
      telephone: "+1-813-922-0228",
      priceRange: "Contingency Fee",
      founder: {
        "@type": "Person",
        name: "David Carter",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "3114 N. Boulevard",
        addressLocality: "Tampa",
        addressRegion: "FL",
        postalCode: "33603",
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "City", name: "Tampa, FL" },
        { "@type": "AdministrativeArea", name: "Hillsborough County, FL" },
        { "@type": "AdministrativeArea", name: "Pinellas County, FL" },
      ],
      review: [
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Breanna Bye" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "David is an extremely attentive and reliable attorney and does the most for his clients. I'd highly recommend it.",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Maritere Carreras" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "Carter Injury Law's attention to detail and commitment to achieving the best possible outcome is exceptional. You can tell they genuinely fight for their clients and take pride in delivering results. Looking for a Tampa law firm that treats you like family and works tirelessly on your behalf? Carter Injury Law is the one. I highly recommend them to anyone needing a dedicated and trustworthy injury attorney.",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Kathie Ann Wild" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "David and his team work hard to get the best result for their clients. They are not afraid to go to court to fight for their clients versus just settling. Highly recommend Carter Injury Law.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      url: canonicalUrl,
      mainEntity: [
        {
          "@type": "Question",
          name: "Can I File a Claim if a Dog Attacks Me on My Friend's Property?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Florida Statute 767.04 protects invited social guests on private property just like strangers in public. Your friend's homeowners or renters insurance policy typically pays the claim rather than their personal savings. Filing an insurance claim lets you cover steep medical bills without straining a personal friendship.",
          },
        },
        {
          "@type": "Question",
          name: "Who Pays My Medical Bills if the Dog Owner Has No Homeowners Insurance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Your lawyer checks for renters coverage, umbrella policies or a landlord's commercial insurance on the property. Personal health insurance or medical payments coverage can also fund early treatment right after the bite. Your attorney explores every available insurance source and personal asset to cover your unpaid losses.",
          },
        },
        {
          "@type": "Question",
          name: "Can I Recover Compensation for Facial Scarring That Develops After the Initial Treatment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, permanent disfigurement and future plastic surgery costs form major parts of a Florida injury claim. Scar tissue often tightens or changes color months after emergency doctors close the initial wound. Reconstructive surgeons document long-term scar revision costs before you accept any final settlement.",
          },
        },
      ],
    },
  ],
};

export default function DogBiteLawyerTampaPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HeroHeader />
      <CommonCausesSection />
      <WhyRightLawyerSection />
      <CallToAction />
      <LiabilityLawsSection />
      <AccountableOutcomesSection />
      <MistakesSection />
      <CallToAction />
      <DedicatedCounselSection />
      <EstablishedLegalProcessSection />
      <JusticeSecuredSection />
      <CallToAction />
      <WhyChooseUsSection />
      <CompensationTypesSection />
      <CasesWeHandleSection />
      <CallToAction />
      <TampaOfficeSection />
      <TestimonialsSection />
      <StatuteOfLimitationsSection />
      <CallToAction />
      <FinalCTASection />
      <FAQSection />
    </main>
  );
}
