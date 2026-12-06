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
  deliveryTruckAccidentImages,
  deliveryTruckAccidentsJsonLd,
  employeeContractorItems,
  evidenceItems,
  faqs,
  floridaLawsItems,
  investigatingItems,
  legalServicesItems,
  liabilityItems,
  pageMetadata,
  regulationsItems,
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/delivery-truck-accidents/deliveryTruckAccidentsData";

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
        url: deliveryTruckAccidentImages.hero.src,
        width: deliveryTruckAccidentImages.hero.width,
        height: deliveryTruckAccidentImages.hero.height,
        alt: deliveryTruckAccidentImages.hero.alt,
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
    if (link.external) {
      nodes.push(
        <a
          key={`${link.href}-${idx}`}
          href={link.href}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
        >
          {link.text}
        </a>
      );
    } else {
      nodes.push(
        <Link
          key={`${link.href}-${idx}`}
          href={link.href}
          className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
        >
          {link.text}
        </Link>
      );
    }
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
  image: (typeof deliveryTruckAccidentImages)[keyof typeof deliveryTruckAccidentImages];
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

export default function DeliveryTruckAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(deliveryTruckAccidentsJsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <PracticeAreaDetailsHeader title="Delivery Truck Accidents" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-8 lg:gap-12">
          <article className="lg:col-span-2 flex flex-col gap-10">
            {/* Hero / Intro */}
            <header className="flex flex-col gap-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B2639] leading-tight">
                Delivery Truck Accident Claims
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Delivery trucks make dozens of stops across Tampa neighborhoods,
                busy intersections and commercial loading zones every shift.
                Each stop creates another opportunity for a preventable
                collision on local roads. When a driver rushes through traffic
                or overlooks a pedestrian, the resulting collisions can cause
                severe injuries. Carter Injury Law investigates your crash and
                pursues full financial compensation to the clients.
              </p>
              <SectionImage image={deliveryTruckAccidentImages.hero} priority />
            </header>

            {/* Section 1: Legal Services for Delivery Truck Accident Claims */}
            <section>
              <SectionHeading>
                Legal Services for Delivery Truck Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Commercial delivery truck accident claims involve complex
                corporate structures and aggressive insurance companies.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 2: Types of Delivery Truck Accidents We Handle */}
            <section>
              <SectionHeading>
                Types of Delivery Truck Accidents We Handle
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Different commercial delivery vehicles create distinct hazards
                across Tampa streets and highways.
              </p>
              <SubsectionList items={accidentTypesItems} columns={2} />
            </section>

            {/* Section 3: Common Causes of Delivery Truck Accidents */}
            <section>
              <SectionHeading>
                Common Causes of Delivery Truck Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Tight corporate schedules and heavy traffic volumes drive most
                delivery collisions in Hillsborough County.
              </p>
              <SectionImage image={deliveryTruckAccidentImages.hazards} />
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common Injuries of Delivery Truck Accident */}
            <section>
              <SectionHeading>
                Common Injuries of Delivery Truck Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Heavy commercial vans and box trucks generate immense kinetic
                force during a collision.
              </p>
              <SubsectionList items={commonInjuriesItems} />
            </section>

            {/* Section 5: What to Do After a Delivery Truck Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After a Delivery Truck Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Your actions right after a crash protect both your health and
                your legal claim.
              </p>
              <SubsectionList items={whatToDoItems} />
            </section>

            {/* Section 6: Who Can Be Held Liable */}
            <section>
              <SectionHeading>Who Can Be Held Liable</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Multiple parties often share legal responsibility for a
                commercial delivery crash in Florida.
              </p>
              <SubsectionList items={liabilityItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Employee vs. Independent Contractor Drivers */}
            <section>
              <SectionHeading>
                Employee vs. Independent Contractor Drivers
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Delivery corporations often label drivers as independent
                contractors to dodge financial responsibility.
              </p>
              <SubsectionList items={employeeContractorItems} />
            </section>

            {/* Section 8: Federal and Florida Commercial Vehicle Regulations */}
            <section>
              <SectionHeading>
                Federal and Florida Commercial Vehicle Regulations
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Commercial safety regulations vary depending on vehicle weight,
                cargo type and travel routes.
              </p>
              <SubsectionList items={regulationsItems} />
            </section>

            {/* Section 9: Critical Evidence in Delivery Truck Cases */}
            <section>
              <SectionHeading>
                Critical Evidence in Delivery Truck Cases
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Preserving technical and corporate records early builds the
                foundation of a strong injury claim.
              </p>
              <SubsectionList items={evidenceItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Compensation You Can Recover */}
            <section>
              <SectionHeading>Compensation You Can Recover</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Florida law permits crash victims to pursue financial recovery
                for both economic and personal losses.
              </p>
              <SubsectionList items={compensationItems} />
            </section>

            {/* Section 11: Florida Laws That Affect Your Claim */}
            <section>
              <SectionHeading>
                Florida Laws That Affect Your Claim
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Strict statutory rules govern filing deadlines and fault
                allocation in Florida injury lawsuits.
              </p>
              <SubsectionList items={floridaLawsItems} />
            </section>

            {/* Section 12: How We Investigate Delivery Truck Accident Claims */}
            <section>
              <SectionHeading>
                How We Investigate Delivery Truck Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A highly professional delivery truck accident lawyer follows a
                disciplined legal process to maximize your recovery.
              </p>
              <SectionImage image={deliveryTruckAccidentImages.investigation} />
              <SubsectionList items={investigatingItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 13: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Carter Injury Law delivers dedicated personal representation for
                injured residents across the Tampa Bay region.
              </p>
              <SectionImage image={deliveryTruckAccidentImages.whyChoose} />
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
                A rushed delivery deadline should never become your
                family&apos;s financial burden after a preventable crash. We
                welcome you to{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  contact us
                </Link>{" "}
                for a free, confidential conversation. Our Tampa delivery truck
                accident lawyer will gladly listen and explain your legal
                options.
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
