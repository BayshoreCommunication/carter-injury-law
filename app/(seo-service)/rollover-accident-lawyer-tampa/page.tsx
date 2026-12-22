import React from "react";
import HeroHeader from "@/components/seo-service/rollover-accident-lawyer-tampa/HeroHeader";
import CommonCausesSection from "@/components/seo-service/rollover-accident-lawyer-tampa/CommonCausesSection";
import WhyRightLawyerSection from "@/components/seo-service/rollover-accident-lawyer-tampa/WhyRightLawyerSection";
import LiabilityLawsSection from "@/components/seo-service/rollover-accident-lawyer-tampa/LiabilityLawsSection";
import AccountableOutcomesSection from "@/components/seo-service/rollover-accident-lawyer-tampa/AccountableOutcomesSection";
import MistakesSection from "@/components/seo-service/rollover-accident-lawyer-tampa/MistakesSection";
import DedicatedCounselSection from "@/components/seo-service/rollover-accident-lawyer-tampa/DedicatedCounselSection";
import EstablishedLegalProcessSection from "@/components/seo-service/rollover-accident-lawyer-tampa/EstablishedLegalProcessSection";
import CaseResultsSection from "@/components/seo-service/rollover-accident-lawyer-tampa/CaseResultsSection";
import WhyChooseUsSection from "@/components/seo-service/rollover-accident-lawyer-tampa/WhyChooseUsSection";
import CompensationTypesSection from "@/components/seo-service/rollover-accident-lawyer-tampa/CompensationTypesSection";
import CasesWeHandleSection from "@/components/seo-service/rollover-accident-lawyer-tampa/CasesWeHandleSection";
import TampaOfficeSection from "@/components/seo-service/rollover-accident-lawyer-tampa/TampaOfficeSection";
import TestimonialsSection from "@/components/seo-service/rollover-accident-lawyer-tampa/TestimonialsSection";
import StatuteOfLimitationsSection from "@/components/seo-service/rollover-accident-lawyer-tampa/StatuteOfLimitationsSection";
import FinalCTASection from "@/components/seo-service/rollover-accident-lawyer-tampa/FinalCTASection";
import FAQSection from "@/components/seo-service/rollover-accident-lawyer-tampa/FAQSection";
import CallToAction from "@/components/shared/CallToAction";

const canonicalUrl =
  "https://www.carterinjurylaw.com/rollover-accident-lawyer-tampa";
const metaTitle = "Rollover Accident Lawyer Tampa | Carter Injury Law";
const metaDescription =
  "Carter Injury Law helps Tampa rollover accident victims investigate liability and pursue compensation for serious injuries, medical costs and lost income.";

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
        url: "https://www.carterinjurylaw.com/assets/seo-service/rollover-accident-lawyer-tampa/tampa-rollover-accident-lawyer-downtown-skyline-fl.webp",
        alt: "Downtown Tampa Florida skyline banner representing Carter Injury Law advocacy for victims of serious rollover crashes",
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
        url: "https://www.carterinjurylaw.com/assets/seo-service/rollover-accident-lawyer-tampa/tampa-rollover-accident-lawyer-downtown-skyline-fl.webp",
        name: "Tampa Rollover Accident Lawyer Downtown Skyline Banner",
        description:
          "Carter Injury Law represents injured Tampa drivers and passengers after serious rollover collisions, investigating crash physics, vehicle defects, and negligent drivers.",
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
          name: "Rollover Accident Lawyer Tampa",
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
        { "@type": "City", name: "Largo, FL" },
      ],
      review: [
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Kira Butler" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "David Carter was amazing for my personal injury needs. He came highly recommended from a friend that worked for another lawyer. He took care of all of my needs and made the process so easy. You definitely want to hire him.Thank you so much.",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Ben Hagan" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "David Carter is the man. He's a great attorney who truly cares about his clients. He's the rare BI attorney who's in it for the right reasons. He gave the insurance company hell for us and he'll do it for you too.",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Jewelie Mester" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "I had a great experience with this injury law firm after my car accident. Everything went smoothly and I'm very happy with how everything was handled. The team was professional, helpful and made the process less stressful. I truly appreciate their hard work, communication and support throughout the entire process. I would definitely recommend them to anyone who needs a personal injury attorney. This is also the second time I've used this Law Firm.",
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
          name: "Can Passengers File a Claim After a Single-Vehicle Rollover Accident?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, injured passengers can file injury claims against the negligent driver's auto policy after a single-vehicle rollover. Passengers may also pursue product liability claims if a tire blowout or vehicle defect triggered the crash. Florida law protects innocent passengers even when the driver of their own vehicle caused the overturn.",
          },
        },
        {
          "@type": "Question",
          name: "Can a Vehicle Manufacturer Be Held Responsible if a Safety Defect Makes Rollover Injuries Worse?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Florida crashworthiness law holds automakers liable when defective roofs, airbags or seatbelts worsen occupant injuries. Even if another driver caused the initial crash, the manufacturer answers for preventable secondary trauma. Automotive engineers examine roof crush depth and restraint performance to prove these defect claims.",
          },
        },
        {
          "@type": "Question",
          name: "Who Pays for My Injuries When a Commercial Truck Rolls Over Because Its Cargo Shifts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The trucking company, third-party cargo loaders and commercial insurance companies share financial responsibility for unbalanced freight. Our attorneys inspect bills of lading, weight tickets and maintenance logs to identify every negligent business. Multiple commercial policies often apply when improper loading causes a tractor-trailer rollover.",
          },
        },
      ],
    },
  ],
};

export default function RolloverAccidentLawyerTampaPage() {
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
      <CaseResultsSection />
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
