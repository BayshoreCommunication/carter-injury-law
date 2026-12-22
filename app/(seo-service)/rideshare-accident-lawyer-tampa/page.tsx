import React from "react";
import HeroHeader from "@/components/seo-service/rideshare-accident-lawyer-tampa/HeroHeader";
import CommonCausesSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/CommonCausesSection";
import WhyRightLawyerSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/WhyRightLawyerSection";
import LiabilityLawsSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/LiabilityLawsSection";
import AccountableOutcomesSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/AccountableOutcomesSection";
import MistakesSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/MistakesSection";
import DedicatedCounselSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/DedicatedCounselSection";
import EstablishedLegalProcessSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/EstablishedLegalProcessSection";
import CaseResultsSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/CaseResultsSection";
import WhyChooseUsSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/WhyChooseUsSection";
import CompensationTypesSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/CompensationTypesSection";
import CasesWeHandleSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/CasesWeHandleSection";
import TampaOfficeSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/TampaOfficeSection";
import TestimonialsSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/TestimonialsSection";
import StatuteOfLimitationsSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/StatuteOfLimitationsSection";
import FinalCTASection from "@/components/seo-service/rideshare-accident-lawyer-tampa/FinalCTASection";
import FAQSection from "@/components/seo-service/rideshare-accident-lawyer-tampa/FAQSection";
import CallToAction from "@/components/shared/CallToAction";

const canonicalUrl =
  "https://www.carterinjurylaw.com/rideshare-accident-lawyer-tampa";
const metaTitle = "Rideshare Accident Lawyer Tampa | Carter Injury Law";
const metaDescription =
  "Carter Injury Law represents Tampa Uber and Lyft accident victims in complex insurance disputes and injury claims. Schedule a free consultation.";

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
        url: "https://www.carterinjurylaw.com/assets/seo-service/rideshare-accident-lawyer-tampa/tampa-rideshare-accident-lawyer-downtown-skyline-fl.webp",
        alt: "Downtown Tampa Florida skyline banner representing Carter Injury Law representation for Uber and Lyft crash victims",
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
        url: "https://www.carterinjurylaw.com/assets/seo-service/rideshare-accident-lawyer-tampa/tampa-rideshare-accident-lawyer-downtown-skyline-fl.webp",
        name: "Tampa Rideshare Accident Lawyer Downtown Skyline View",
        description:
          "Carter Injury Law represents injured Tampa passengers, motorists, and pedestrians in Uber and Lyft rideshare crashes, securing digital trip data and pursuing full compensation.",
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
          name: "Rideshare Accident Lawyer Tampa",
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
          author: { "@type": "Person", name: "Margo Crofoot-Brown" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "David simplified the entire legal process for my husband and me. He explained every option thoroughly. His responsive, knowledgeable team answered our questions and supported us throughout our claim.",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Kristin Rink Ketler" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "Carter Injury Law genuinely treats clients like family. The team showed deep legal knowledge, patience and constant availability whenever I needed help.",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Breanna Bye" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "David is an attentive, reliable attorney who goes above and beyond for his clients. I strongly recommend his firm after receiving his attentive support firsthand.",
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
          name: "Does Uber or Lyft Insurance Cover an Accident When the Driver Has Accepted a Ride but Has Not Picked Up the Passenger?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Under Florida Statutes § 627.748, commercial coverage activates the moment a driver accepts a trip request. From trip acceptance until the passenger exits the vehicle, at least $1 million in primary liability coverage applies. This commercial policy covers injured passengers, other motorists and pedestrians harmed during the en-route pickup phase.",
          },
        },
        {
          "@type": "Question",
          name: "Can I Pursue a Claim Against Two Different Drivers After a Multi-Vehicle Rideshare Collision?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. When both your rideshare driver and another motorist share fault, you can pursue claims against both parties. Florida's comparative fault rules allocate financial responsibility based on each driver's exact share of fault. Claims against all liable motorists help maximize available insurance coverage when serious injuries create high medical bills.",
          },
        },
        {
          "@type": "Question",
          name: "What Evidence Should I Keep if I Was Injured During an Uber or Lyft Trip?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Save screenshots of your Uber or Lyft trip receipt, driver profile and active route map immediately. Also keep the police crash report number, scene photos, witness contact details and all medical billing records. Immediate preservation of these records prevents an insurance company from disputing your trip status or injury timeline.",
          },
        },
      ],
    },
  ],
};

export default function RideshareAccidentLawyerTampaPage() {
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
