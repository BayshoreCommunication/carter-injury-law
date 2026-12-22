import React from "react";
import HeroHeader from "@/components/seo-service/dog-bite-lawyer-largo/HeroHeader";
import CommonCausesSection from "@/components/seo-service/dog-bite-lawyer-largo/CommonCausesSection";
import WhyRightLawyerSection from "@/components/seo-service/dog-bite-lawyer-largo/WhyRightLawyerSection";
import LiabilityLawsSection from "@/components/seo-service/dog-bite-lawyer-largo/LiabilityLawsSection";
import AccountableOutcomesSection from "@/components/seo-service/dog-bite-lawyer-largo/AccountableOutcomesSection";
import MistakesSection from "@/components/seo-service/dog-bite-lawyer-largo/MistakesSection";
import DedicatedCounselSection from "@/components/seo-service/dog-bite-lawyer-largo/DedicatedCounselSection";
import EstablishedLegalProcessSection from "@/components/seo-service/dog-bite-lawyer-largo/EstablishedLegalProcessSection";
import JusticeSecuredSection from "@/components/seo-service/dog-bite-lawyer-largo/JusticeSecuredSection";
import WhyChooseUsSection from "@/components/seo-service/dog-bite-lawyer-largo/WhyChooseUsSection";
import CompensationTypesSection from "@/components/seo-service/dog-bite-lawyer-largo/CompensationTypesSection";
import CasesWeHandleSection from "@/components/seo-service/dog-bite-lawyer-largo/CasesWeHandleSection";
import LargoOfficeSection from "@/components/seo-service/dog-bite-lawyer-largo/LargoOfficeSection";
import TestimonialsSection from "@/components/seo-service/dog-bite-lawyer-largo/TestimonialsSection";
import StatuteOfLimitationsSection from "@/components/seo-service/dog-bite-lawyer-largo/StatuteOfLimitationsSection";
import FinalCTASection from "@/components/seo-service/dog-bite-lawyer-largo/FinalCTASection";
import FAQSection from "@/components/seo-service/dog-bite-lawyer-largo/FAQSection";
import CallToAction from "@/components/shared/CallToAction";

const canonicalUrl = "https://www.carterinjurylaw.com/dog-bite-lawyer-largo";
const metaTitle = "Dog Bite Lawyer Largo | Carter Injury Law";
const metaDescription =
  "Largo dog bite lawyer representing victims in complex animal attack cases involving severe wounds, scarring and disputed liability under Florida law.";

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
        url: "https://www.carterinjurylaw.com/assets/seo-service/dog-bite-lawyer-largo/largo-florida-dog-bite-lawyer-downtown-skyline-view.webp",
        alt: "Largo Florida skyline banner representing Carter Injury Law legal advocacy for dog bite and animal attack injury victims",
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
        url: "https://www.carterinjurylaw.com/assets/seo-service/dog-bite-lawyer-largo/largo-florida-dog-bite-lawyer-downtown-skyline-view.webp",
        name: "Largo Florida Dog Bite Lawyer Legal Advocacy Skyline",
        description:
          "Carter Injury Law guides Largo and Pinellas County families through complex dog bite and dangerous animal attack claims under Florida law to pursue fair financial compensation.",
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
          name: "Dog Bite Lawyer Largo",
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
      telephone: "+1-727-955-1922",
      priceRange: "Contingency Fee",
      founder: {
        "@type": "Person",
        name: "David Carter",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "801 W. Bay Drive, Suite 229",
        addressLocality: "Largo",
        addressRegion: "FL",
        postalCode: "33770",
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "City", name: "Largo, FL" },
        { "@type": "AdministrativeArea", name: "Pinellas County, FL" },
        { "@type": "City", name: "Tampa, FL" },
      ],
      review: [
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Ransu Cheetah" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "I never got an attorney for anything until I was in a car accident. A friend recommended Carter Injury Law to me. The settlement process took some time, but they were great to work with and everything turned out well.",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Joseph Haubrich" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody:
            "David Carter Personal Injury Law is professional, responsive, and genuinely cares about their clients. They make the process easy to understand, communicate clearly, and take the time to make sure you feel supported throughout the entire experience. If you're looking for a personal injury attorney who is knowledgeable, dependable, and puts his clients first, I highly recommend David Carter.",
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
            "I had a great experience with this injury law firm after my car accident. Everything went smoothly, and I'm very happy with how everything was handled. The team was professional, helpful, and made the process less stressful. I truly appreciate their hard work, communication, and support throughout the entire process. I would definitely recommend them to anyone who needs a personal injury attorney! This is also the second time I've used this Law Firm.",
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
          name: "Can I File a Claim if a Dog Bites Me While I Am Caring for Someone Else's Pet?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Florida courts examine whether you accepted temporary custody and control of the animal as a paid pet caregiver. While statutory strict liability rules sometimes treat temporary keepers differently, you may still pursue valid negligence-based injury claims. If an owner concealed known biting behavior or provided defective restraint gear, our dog bite lawyer Largo evaluates recovery.",
          },
        },
        {
          "@type": "Question",
          name: "Does Florida Dog Bite Law Apply to Injuries Caused by a Dog That Has Never Attacked Anyone Before?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Florida Statutes § 767.04 holds dog owners strictly liable even when their pet has zero history of prior aggression. Florida rejects the outdated one-bite rule that protects negligent owners after an animal's first attack on a visitor. As long as you occupied public property or visited private premises lawfully, the owner answers for bite damages.",
          },
        },
        {
          "@type": "Question",
          name: "Can I Recover Compensation if a Dog Attack Causes Injuries Without Breaking the Skin?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Large, unrestrained dogs frequently knock pedestrians to concrete sidewalks, causing broken wrists, concussions and painful back injuries. Even without puncture wounds, Florida negligence laws allow injured victims to seek compensation when an owner fails to control. Witness accounts and emergency medical records prove that the charging animal directly caused your fall and physical trauma.",
          },
        },
      ],
    },
  ],
};

export default function DogBiteLawyerLargoPage() {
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
      <CallToAction
        phoneDisplay="(727) 955-1922"
        phoneHref="tel:+17279551922"
      />
      <LiabilityLawsSection />
      <AccountableOutcomesSection />
      <MistakesSection />
      <CallToAction
        phoneDisplay="(727) 955-1922"
        phoneHref="tel:+17279551922"
      />
      <DedicatedCounselSection />
      <EstablishedLegalProcessSection />
      <JusticeSecuredSection />
      <CallToAction
        phoneDisplay="(727) 955-1922"
        phoneHref="tel:+17279551922"
      />
      <WhyChooseUsSection />
      <CompensationTypesSection />
      <CasesWeHandleSection />
      <CallToAction
        phoneDisplay="(727) 955-1922"
        phoneHref="tel:+17279551922"
      />
      <LargoOfficeSection />
      <TestimonialsSection />
      <StatuteOfLimitationsSection />
      <CallToAction
        phoneDisplay="(727) 955-1922"
        phoneHref="tel:+17279551922"
      />
      <FinalCTASection />
      <FAQSection />
    </main>
  );
}
