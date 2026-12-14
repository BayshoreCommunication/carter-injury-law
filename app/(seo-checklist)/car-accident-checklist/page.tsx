import React from "react";
import type { Metadata } from "next";
import CallToAction from "@/components/shared/CallToAction";
import ChecklistHeroBanner from "@/components/seo-checklists/car-accident-checklist/ChecklistHeroBanner";
import ChecklistCoverageSection from "@/components/seo-checklists/car-accident-checklist/ChecklistCoverageSection";
import ClaimMistakesSection from "@/components/seo-checklists/car-accident-checklist/ClaimMistakesSection";
import FloridaRulesSection from "@/components/seo-checklists/car-accident-checklist/FloridaRulesSection";
import ChecklistFaqSection from "@/components/seo-checklists/car-accident-checklist/ChecklistFaqSection";
import ChecklistCtaSection from "@/components/seo-checklists/car-accident-checklist/ChecklistCtaSection";
import {
  canonicalUrl,
  carAccidentChecklistJsonLd,
  pageMetadata,
} from "@/components/seo-checklists/car-accident-checklist/carAccidentChecklistData";

export const metadata: Metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description,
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
    title: pageMetadata.title,
    description: pageMetadata.description,
    url: canonicalUrl,
    type: "website",
    siteName: "Carter Injury Law",
    locale: "en_US",
  },
};

export default function CarAccidentChecklistPage() {
  return (
    <main className="min-h-screen bg-white text-[#1E2538] antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(carAccidentChecklistJsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <ChecklistHeroBanner />
      <ChecklistCoverageSection />
      <ClaimMistakesSection />
      <FloridaRulesSection />
      <ChecklistFaqSection />
      <ChecklistCtaSection />
      <CallToAction />
    </main>
  );
}
