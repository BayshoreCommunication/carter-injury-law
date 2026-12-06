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
  contractorStatusItems,
  faqs,
  floridaLawsItems,
  insuranceCoverageItems,
  investigatingItems,
  legalServicesItems,
  liabilityItems,
  pageMetadata,
  uberLyftAccidentImages,
  uberLyftAccidentsJsonLd,
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/uber-lyft-ridesharing-accidents/uberLyftAccidentsData";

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
        url: uberLyftAccidentImages.hero.src,
        width: uberLyftAccidentImages.hero.width,
        height: uberLyftAccidentImages.hero.height,
        alt: uberLyftAccidentImages.hero.alt,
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
  image: (typeof uberLyftAccidentImages)[keyof typeof uberLyftAccidentImages];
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

export default function UberLyftRidesharingAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(uberLyftAccidentsJsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <PracticeAreaDetailsHeader title="Uber/Lyft/Ridesharing Accidents" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-8 lg:gap-12">
          <article className="lg:col-span-2 flex flex-col gap-10">
            {/* Hero / Intro */}
            <header className="flex flex-col gap-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B2639] leading-tight">
                Uber and Lyft Accident Claims
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                You choose your destination, confirm your ride and step into the
                car. Once the doors close, you have zero control over the
                driver&apos;s choices, the vehicle&apos;s condition or traffic
                around you. When an uber or lyft trip ends in a crash, sorting
                out financial responsibility often involves overlapping
                insurance policies and strict statutory rules. After an uber
                &amp; lyft accident, we examine the trip data, identify every
                liable party and pursue full compensation. Backed by over a
                decade of personal injury experience, our firm provides direct
                attorney access and contingency fee representation.
              </p>
              <SectionImage image={uberLyftAccidentImages.hero} priority />
            </header>

            {/* Section 1: Legal Services for Uber and Lyft Accident Victims */}
            <section>
              <SectionHeading>
                Legal Services for Uber and Lyft Accident Victims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Rideshare crashes involve corporate layers and electronic data
                that never appear in ordinary car wrecks. Representation from a
                uber &amp; lyft accident lawyer protects your claim from
                coverage disputes and missing digital records.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 2: Types of Rideshare Accidents We Handle */}
            <section>
              <SectionHeading>
                Types of Rideshare Accidents We Handle
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Rideshare collisions affect far more people than the paying
                passenger in the backseat. Our legal team investigates crashes
                across every{" "}
                <Link
                  href="/tampa-uber-lyft-accident-lawyer"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  roadway scenario involving Uber and Lyft vehicles
                </Link>{" "}
                in Hillsborough County.
              </p>
              <SubsectionList items={accidentTypesItems} columns={2} />
            </section>

            {/* Section 3: Common Causes of Uber and Lyft Accidents */}
            <section>
              <SectionHeading>
                Common Causes of Uber and Lyft Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                App based driving creates unique pressures that push operators
                toward risky split second decisions. Clear evidence of the root
                cause helps establish legal fault against the responsible party.
              </p>
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common Rideshare Accident Injuries */}
            <section>
              <SectionHeading>Common Rideshare Accident Injuries</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Rideshare crashes injure both unbraced backseat passengers and
                front seat occupants or people in other vehicles. Even moderate
                speed collisions can cause severe trauma that requires months of
                medical care.
              </p>
              <SubsectionList items={commonInjuriesItems} />
            </section>

            {/* Section 5: What to Do After an Uber or Lyft Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After an Uber or Lyft Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Early preservation of app details keeps vital trip records from
                vanishing before an insurance company reviews your case. The
                steps below protect both your health and your legal rights in
                the minutes and days after a crash.
              </p>
              <SectionImage image={uberLyftAccidentImages.passenger} />
              <SubsectionList items={whatToDoItems} />
            </section>

            {/* Section 6: Uber and Lyft Insurance Coverage for Accident Claims */}
            <section>
              <SectionHeading>
                Uber and Lyft Insurance Coverage for Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Florida law divides rideshare insurance into distinct phases
                based on the driver&apos;s exact app activity at impact. Your
                recovery depends on which coverage layer applies at that precise
                moment.
              </p>
              <SubsectionList items={insuranceCoverageItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Liability in Uber and Lyft Accident Claims */}
            <section>
              <SectionHeading>
                Liability in Uber and Lyft Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Fault in a rideshare collision rarely stops at a single name on
                a crash report. Our firm examines every person and business
                connected to the vehicle, the platform and the roadway to expose
                all liable parties.
              </p>
              <SubsectionList items={liabilityItems} />
            </section>

            {/* Section 8: Employee and Independent Contractor Status of Rideshare Drivers */}
            <section>
              <SectionHeading>
                Employee and Independent Contractor Status of Rideshare Drivers
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Rideshare platforms routinely point to worker classification to
                distance themselves from negligent drivers. Florida law
                addresses both employment status and insurance obligations
                directly so victims are not left unprotected.
              </p>
              <SubsectionList items={contractorStatusItems} />
            </section>

            {/* Section 9: Compensation Available After an Uber or Lyft Accident */}
            <section>
              <SectionHeading>
                Compensation Available After an Uber or Lyft Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A serious rideshare wreck disrupts your finances, your health
                and your daily independence all at once. Full legal recovery
                addresses both the bills arriving today and the lasting changes
                your injuries cause tomorrow.
              </p>
              <SubsectionList items={compensationItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Florida Laws Affecting Rideshare Accident Claims */}
            <section>
              <SectionHeading>
                Florida Laws Affecting Rideshare Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                State statutes control every deadline, insurance threshold and
                fault rule in a Florida rideshare lawsuit. Any missed statutory
                requirement can shrink your recovery or close the courthouse
                doors altogether.
              </p>
              <SubsectionList items={floridaLawsItems} />
            </section>

            {/* Section 11: Investigating Uber and Lyft Accident Claims */}
            <section>
              <SectionHeading>
                Investigating Uber and Lyft Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Strong rideshare claims are won through fast evidence
                preservation and detailed policy analysis. Our team follows a
                structured investigative process so insurance companies cannot
                dodge accountability.
              </p>
              <SectionImage image={uberLyftAccidentImages.investigation} />
              <SubsectionList items={investigatingItems} />
            </section>

            {/* Section 12: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Your choice of an uber &amp; lyft accident lawyer affects both
                your mental peace and your final financial outcome. Trusted by
                over 10,000 clients across Florida, our firm pairs focused
                rideshare investigation with direct, responsive communication.
              </p>
              <SectionImage image={uberLyftAccidentImages.whyChoose} />
              <SubsectionList items={whyChooseItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 13: Frequently Asked Questions */}
            <section>
              <SectionHeading>Frequently Asked Questions</SectionHeading>
              <SubsectionList items={faqs} />
            </section>

            {/* Section 14: Carter Injury Law Tampa Office */}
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

            {/* Section 15: Get Your Free Case Evaluation */}
            <section className="rounded-xl border-2 border-[#CE2523]/20 bg-[#1B2639]/5 p-6 md:p-8 space-y-4">
              <SectionHeading>Get Your Free Case Evaluation</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Your ride ended abruptly, yet the financial burden of someone
                else&apos;s negligence should never become your responsibility.{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Contact our Tampa team
                </Link>{" "}
                for a free case evaluation with no upfront fees and no attorney
                fees or litigation costs unless we recover compensation for you.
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
