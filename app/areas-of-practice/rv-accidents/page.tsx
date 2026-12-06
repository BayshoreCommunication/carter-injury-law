import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionLayout from "@/components/shared/SectionLayout";
import CallToAction from "@/components/shared/CallToAction";
import PracticeAreaInlineCTA from "@/components/practice-area/PracticeAreaInlineCTA";
import PracticeAreaDetailsHeader from "@/components/practice-area/PracticeAreaDetailsHeader";
import PracticeAreaSidebarCard from "@/components/practice-area/PracticeAreaSidebarCard";
import { allServiceData } from "@/config/serviceData";
import {
  accidentTypesItems,
  canonicalUrl,
  commonCausesItems,
  commonInjuriesItems,
  compensationItems,
  faqs,
  floridaLawsItems,
  insuranceCoverageItems,
  investigatingItems,
  legalServicesItems,
  liabilityItems,
  pageMetadata,
  productLiabilityItems,
  rentalCommercialItems,
  rvAccidentImages,
  rvAccidentsJsonLd,
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/rv-accidents/rvAccidentsData";

export const metadata: Metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: pageMetadata.title,
    description: pageMetadata.description,
    url: canonicalUrl,
    images: [
      {
        url: rvAccidentImages.hero.src,
        width: rvAccidentImages.hero.width,
        height: rvAccidentImages.hero.height,
        alt: rvAccidentImages.hero.alt,
      },
    ],
    siteName: "Carter Injury Law",
    type: "article",
    locale: "en_US",
  },
};

function renderBodyWithLinks(item: SectionItem): React.ReactNode {
  if (!item.links || item.links.length === 0) return item.body;

  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const link of item.links) {
    const idx = item.body.indexOf(link.text, cursor);
    if (idx === -1) continue;
    if (idx > cursor) {
      nodes.push(item.body.slice(cursor, idx));
    }
    nodes.push(
      <Link
        key={`${link.href}-${idx}`}
        href={link.href}
        className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
      >
        {link.text}
      </Link>
    );
    cursor = idx + link.text.length;
  }

  if (cursor < item.body.length) {
    nodes.push(item.body.slice(cursor));
  }

  return nodes.length > 0 ? <>{nodes}</> : item.body;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] border-b-2 border-[#CE2523] pb-2 mb-4">
      {children}
    </h2>
  );
}

function SubsectionList({
  items,
  columns = 1,
}: {
  items: readonly SectionItem[];
  columns?: 1 | 2;
}) {
  return (
    <div
      className={
        columns === 2
          ? "grid grid-cols-1 md:grid-cols-2 gap-5 mt-5"
          : "flex flex-col gap-5 mt-5"
      }
    >
      {items.map((item) => (
        <div
          key={item.heading}
          className="rounded-xl border border-gray-200 bg-gray-50/70 p-5 md:p-6 shadow-sm"
        >
          <h3 className="text-lg md:text-xl font-bold text-[#1B2639] mb-2">
            {item.heading}
          </h3>
          <p className="text-base leading-relaxed text-gray-700">
            {renderBodyWithLinks(item)}
          </p>
        </div>
      ))}
    </div>
  );
}

function SectionImage({
  image,
  priority = false,
}: {
  image: (typeof rvAccidentImages)[keyof typeof rvAccidentImages];
  priority?: boolean;
}) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-sm">
      <Image
        src={image.src}
        alt={image.alt}
        title={image.title}
        width={image.width}
        height={image.height}
        priority={priority}
        className="w-full h-auto object-cover"
        sizes="(max-width: 1024px) 100vw, 66vw"
      />
    </figure>
  );
}

export default function RvAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(rvAccidentsJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <PracticeAreaDetailsHeader title="RV Accidents" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-8 lg:gap-12">
          <article className="lg:col-span-2 flex flex-col gap-10">
            {/* Hero / Intro */}
            <header className="flex flex-col gap-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B2639] leading-tight">
                RV Accident Claims in Tampa
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Could an RV accident leave you facing losses far beyond vehicle
                repairs? Recreational vehicles carry massive weight and complex
                systems that turn a collision into a costly ordeal. Motorhome
                rollovers, detached trailers and campground crashes raise tough
                questions about towing limits, mechanical defects and insurance
                coverage. Carter Injury Law investigates your crash, identifies
                every responsible party and pursues compensation for injured
                clients.
              </p>
              <SectionImage image={rvAccidentImages.hero} priority />
            </header>

            {/* Section 1: Legal Services for RV Accident Victims */}
            <section>
              <SectionHeading>
                Legal Services for RV Accident Victims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Insurance companies dispatch field adjusters rapidly to protect
                commercial fleets, rental companies and policy limits while
                injured travelers are still in the hospital. Representation from
                a seasoned lawyer levels the playing field before important
                proof disappears.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 2: Types of RV Accidents We Handle */}
            <section>
              <SectionHeading>Types of RV Accidents We Handle</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Recreational vehicles vary sharply in chassis design, braking
                power and steering response. Each rig behaves differently on
                crowded Tampa corridors like Interstate 4, Interstate 75 and
                Interstate 275.
              </p>
              <SubsectionList items={accidentTypesItems} columns={2} />
            </section>

            {/* Section 3: Common Causes of RV Accidents */}
            <section>
              <SectionHeading>Common Causes of RV Accidents</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Proof of why a crash occurred separates a lowball settlement
                offer from a strong liability claim. Most Tampa Bay RV
                collisions trace back to preventable mechanical neglect or
                driver error.
              </p>
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common RV Accident Injuries */}
            <section>
              <SectionHeading>Common RV Accident Injuries</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Motorhomes and travel trailers do not face the same federal
                crashworthiness rules that govern passenger cars. Lightweight
                wood, aluminum and fiberglass coach walls offer limited
                protection when a multi ton impact occurs.
              </p>
              <SectionImage image={rvAccidentImages.injuries} />
              <SubsectionList items={commonInjuriesItems} />
            </section>

            {/* Section 5: What to Do After an RV Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After an RV Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Choices made in the first hours after a crash directly affect
                both medical recovery and legal proof. Take these practical
                steps whenever your physical condition allows.
              </p>
              <SubsectionList items={whatToDoItems} />
            </section>

            {/* Section 6: Liability in RV Accident Claims */}
            <section>
              <SectionHeading>Liability in RV Accident Claims</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Responsibility in an RV wreck rarely stops with one careless
                turn of the steering wheel. Florida law allows injured victims
                to pursue every person or business whose negligence contributed
                to the crash.
              </p>
              <SubsectionList items={liabilityItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Rental and Commercial RV Accident Claims */}
            <section>
              <SectionHeading>
                Rental and Commercial RV Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Collisions involving leased coaches, peer to peer rentals or
                business operated rigs bring distinct statutory defenses and
                layered contracts into play.
              </p>
              <SubsectionList items={rentalCommercialItems} />
            </section>

            {/* Section 8: RV Defects and Product Liability Claims */}
            <section>
              <SectionHeading>
                RV Defects and Product Liability Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Sometimes the driver did everything right and the machine still
                failed. Florida law allows injured victims to hold
                manufacturers, distributors and sellers accountable for
                defective vehicles and components.
              </p>
              <SubsectionList items={productLiabilityItems} />
            </section>

            {/* Section 9: RV Insurance Coverage for Accident Claims */}
            <section>
              <SectionHeading>
                RV Insurance Coverage for Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Sorting through RV policies requires careful attention because
                Florida treats motorized coaches very differently from towable
                trailers.
              </p>
              <SubsectionList items={insuranceCoverageItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Compensation Available After an RV Accident */}
            <section>
              <SectionHeading>
                Compensation Available After an RV Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Fair compensation accounts for both immediate bills and the
                lasting disruption an injury creates across your daily life.
              </p>
              <SubsectionList items={compensationItems} />
            </section>

            {/* Section 11: Florida Laws Affecting RV Accident Claims */}
            <section>
              <SectionHeading>
                Florida Laws Affecting RV Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                State statutes and federal safety rules set strict boundaries on
                fault, deadlines and equipment standards. Overlooking a single
                statutory requirement can reduce or eliminate an otherwise valid
                claim.
              </p>
              <SubsectionList items={floridaLawsItems} />
            </section>

            {/* Section 12: Investigating RV Accident Claims */}
            <section>
              <SectionHeading>Investigating RV Accident Claims</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Strong results come from thorough preparation rather than
                guesswork. Every RV accident lawyer on our team follows a
                disciplined investigation designed specifically for recreational
                vehicle crashes.
              </p>
              <SectionImage image={rvAccidentImages.investigation} />
              <SubsectionList items={investigatingItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 13: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Selecting legal counsel after a major wreck shapes how smoothly
                your claim moves forward and how seriously insurance companies
                take your demand.
              </p>
              <SectionImage image={rvAccidentImages.whyChoose} />
              <SubsectionList items={whyChooseItems} />
            </section>

            {/* Section 14: Frequently Asked Questions */}
            <section>
              <SectionHeading>Frequently Asked Questions</SectionHeading>
              <SubsectionList items={faqs} />
            </section>

            {/* Section 15: Carter Injury Law Tampa Office */}
            <section>
              <SectionHeading>Carter Injury Law Tampa Office</SectionHeading>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm space-y-2 text-base md:text-lg text-gray-700">
                <p className="font-bold text-[#1B2639]">Carter Injury Law, PA</p>
                <p>3114 N. Boulevard, Tampa, FL 33603,</p>
                <p>
                  Phone:{" "}
                  <a
                    href="tel:+18139220228"
                    className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                  >
                    (813) 922-0228
                  </a>
                </p>
                <p>
                  Largo Satellite Office (By Appointment): 801 W. Bay Drive,
                  Suite 229, Largo, FL 33770, Phone:{" "}
                  <a
                    href="tel:+17279551922"
                    className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                  >
                    (727) 955-1922
                  </a>
                </p>
                <p>Availability: 24/7</p>
                <p>Initial Consultation: Free</p>
              </div>
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 16: Get Your Free Case Evaluation */}
            <section className="rounded-xl border-2 border-[#CE2523]/20 bg-[#1B2639]/5 p-6 md:p-8 space-y-4">
              <SectionHeading>Get Your Free Case Evaluation</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Could a vehicle defect, unsafe towing practice or another
                driver&apos;s negligence have caused your RV accident?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Contact Carter Injury Law
                </Link>{" "}
                to review your crash, understand Florida&apos;s filing deadlines
                and learn your legal options.
              </p>
            </section>
          </article>

          <aside className="hidden lg:block lg:sticky lg:top-28">
            <PracticeAreaSidebarCard allServiceData={allServiceData} />
          </aside>
        </div>
      </SectionLayout>

      <CallToAction />
    </main>
  );
}
