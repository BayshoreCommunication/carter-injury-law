import React from "react";
import Image from "next/image";
import Link from "next/link";
import SectionLayout from "@/components/shared/SectionLayout";
import CallToAction from "@/components/shared/CallToAction";
import PracticeAreaInlineCTA from "@/components/practice-area/PracticeAreaInlineCTA";
import PracticeAreaDetailsHeader from "@/components/practice-area/PracticeAreaDetailsHeader";
import PracticeAreaSidebarCard from "@/components/practice-area/PracticeAreaSidebarCard";
import { allServiceData } from "@/config/serviceData";
import {
  canonicalUrl,
  commonCausesItems,
  commonInjuriesItems,
  compensationItems,
  evidenceItems,
  faqs,
  floridaLawsItems,
  fmcsaItems,
  investigatingItems,
  legalServicesItems,
  liabilityItems,
  pageMetadata,
  semiTruckAccidentImages,
  semiTruckAccidentsJsonLd,
  truckTypesItems,
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/semi-truck-and-trucking-accidents/semiTruckAccidentsData";

export const metadata = {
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
        url: semiTruckAccidentImages.hero.src,
        width: semiTruckAccidentImages.hero.width,
        height: semiTruckAccidentImages.hero.height,
        alt: semiTruckAccidentImages.hero.alt,
      },
    ],
    siteName: "Carter Injury Law",
    type: "article",
    locale: "en_US",
  },
};

function renderBodyWithLink(item: SectionItem) {
  if (!item.link) return item.body;
  const idx = item.body.indexOf(item.link.text);
  if (idx === -1) return item.body;
  const before = item.body.slice(0, idx);
  const after = item.body.slice(idx + item.link.text.length);
  return (
    <>
      {before}
      <Link
        href={item.link.href}
        className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
      >
        {item.link.text}
      </Link>
      {after}
    </>
  );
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
            {renderBodyWithLink(item)}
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
  image: (typeof semiTruckAccidentImages)[keyof typeof semiTruckAccidentImages];
  priority?: boolean;
}) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-gray-200 shadow-sm">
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

export default function SemiTruckAndTruckingAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(semiTruckAccidentsJsonLd),
        }}
      />
      <PracticeAreaDetailsHeader title="Semi-Truck and Trucking Accident Claims" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid gap-8 xl:gap-14 grid-cols-1 lg:grid-cols-3">
          <article className="lg:col-span-2 space-y-12">
            {/* Section 1: H1 & Intro */}
            <section>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1B2639] leading-tight mb-5">
                Semi-Truck and Trucking Accident Claims
              </h1>
              <SectionImage image={semiTruckAccidentImages.hero} priority />
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A fully loaded commercial rig weighs up to 80,000 pounds. When a
                semi truck accident happens on I-4, I-75 or near Port Tampa Bay,
                the driver of a passenger car absorbs the entire force of that
                impact. You are suddenly facing surgeries, mounting hospital
                bills and a trucking company that already has investigators on
                the scene. Our experienced lawyer steps in immediately to put an
                advocate in your corner. We protect important evidence, handle
                aggressive commercial insurance companies and fight for the full
                compensation you need to rebuild your life.
              </p>
            </section>

            {/* Section 2: Legal Services for Semi-Truck Accident Victims */}
            <section>
              <SectionHeading>
                Legal Services for Semi-Truck Accident Victims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Commercial vehicle collisions operate under a different set of
                legal and financial rules than standard car crashes. If you
                attempt to handle a claim against a freight carrier on your own,
                you start at an immediate disadvantage.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 3: Types of Commercial Truck Accidents We Handle */}
            <section>
              <SectionHeading>
                Types of Commercial Truck Accidents We Handle
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Heavy commercial traffic moves constantly through Hillsborough
                and Pinellas counties, which creates distinct hazards across
                highways, ports and neighborhood streets.
              </p>
              <SectionImage image={semiTruckAccidentImages.truckTypes} />
              <SubsectionList items={truckTypesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common Causes of Semi-Truck Accidents */}
            <section>
              <SectionHeading>
                Common Causes of Semi-Truck Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                While every collision has unique facts, most commercial crashes
                trace back to preventable human errors, corporate shortcuts or
                mechanical neglect.
              </p>
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            {/* Section 5: Common Injuries in Semi-Truck Accidents */}
            <section>
              <SectionHeading>
                Common Injuries in Semi-Truck Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The sheer mass of a commercial vehicle leaves passenger car
                occupants vulnerable to life altering physical and emotional
                harm.
              </p>
              <SubsectionList items={commonInjuriesItems} columns={2} />
            </section>

            {/* Section 6: What to Do After a Truck Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After a Truck Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The steps you take in the hours and days after a crash can
                protect both your health and your legal right to recover
                damages.
              </p>
              <SubsectionList items={whatToDoItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Liability in Semi-Truck and Trucking Accidents? */}
            <section>
              <SectionHeading>
                Liability in Semi-Truck and Trucking Accidents?
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Unlike a typical two car wreck, commercial trucking claims often
                involve a web of corporate entities that share responsibility
                for putting a dangerous vehicle on the road.
              </p>
              <SubsectionList items={liabilityItems} columns={2} />
            </section>

            {/* Section 8: Federal and Florida Trucking Regulations (FMCSA) */}
            <section>
              <SectionHeading>
                Federal and Florida Trucking Regulations (FMCSA)
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Commercial trucking is heavily regulated by the Federal Motor
                Carrier Safety Administration (FMCSA) and the Florida Department
                of Transportation (FDOT). Evidence that a carrier broke these
                safety rules builds a strong foundation for negligence.
              </p>
              <SubsectionList items={fmcsaItems} columns={2} />
            </section>

            {/* Section 9: Evidence Used in Semi-Truck Accident Claims */}
            <section>
              <SectionHeading>
                Evidence Used in Semi-Truck Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A strong commercial claim depends on objective data secured
                before it is lost or altered.
              </p>
              <SectionImage image={semiTruckAccidentImages.evidence} />
              <SubsectionList items={evidenceItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Compensation Available After a Truck Accident */}
            <section>
              <SectionHeading>
                Compensation Available After a Truck Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A serious commercial crash affects every part of your life.
                Florida law allows injured victims to pursue both economic and
                non economic damages from the responsible parties.
              </p>
              <SubsectionList items={compensationItems} columns={2} />
            </section>

            {/* Section 11: Florida Laws Affecting Truck Accident Claims */}
            <section>
              <SectionHeading>
                Florida Laws Affecting Truck Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Clear knowledge of how state statutes interact with federal
                trucking rules helps you avoid costly missteps during your case.
              </p>
              <SubsectionList items={floridaLawsItems} columns={2} />
            </section>

            {/* Section 12: Investigating Semi-Truck Accident Claims */}
            <section>
              <SectionHeading>
                Investigating Semi-Truck Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Carter Injury Law approaches every commercial collision with
                methodical preparation and we treat each claim as if it will be
                presented to a Hillsborough County jury.
              </p>
              <SubsectionList items={investigatingItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 13: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Your choice of legal advocate after a devastating crash directly
                impacts your peace of mind and your financial future.
              </p>
              <SectionImage image={semiTruckAccidentImages.whyChoose} />
              <SubsectionList items={whyChooseItems} />
            </section>

            {/* Section 14: Frequently Asked Questions */}
            <section>
              <SectionHeading>Frequently Asked Questions</SectionHeading>
              <SubsectionList items={faqs} />
            </section>

            {/* Section 15: Carter Injury Law Tampa Office */}
            <section className="rounded-xl border border-gray-200 bg-[#F8F9FB] p-6 md:p-8 shadow-sm">
              <SectionHeading>Carter Injury Law Tampa Office</SectionHeading>
              <div className="space-y-2 text-base md:text-lg text-gray-700">
                <p className="font-bold text-[#1B2639]">
                  Carter Injury Law, PA
                </p>
                <p>3114 N. Boulevard, Tampa, FL 33603,</p>
                <p>
                  Phone:{" "}
                  <a
                    href="tel:+18139220228"
                    className="font-semibold text-[#CE2523] hover:underline"
                  >
                    (813) 922-0228
                  </a>
                </p>
                <p>
                  Largo Satellite Office (By Appointment): 801 W. Bay Drive,
                  Suite 229, Largo, FL 33770, Phone:{" "}
                  <a
                    href="tel:+17279551922"
                    className="font-semibold text-[#CE2523] hover:underline"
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
            <section className="rounded-xl bg-[#1B2639] p-6 md:p-8 text-white shadow-md">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Get Your Free Case Evaluation
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-gray-200">
                Been Injured in a Tampa Truck Accident?{" "}
                <Link
                  href="/contact"
                  className="font-bold text-[#F59E0B] underline hover:text-white transition-colors"
                >
                  Contact Carter Injury Law
                </Link>{" "}
                to learn how we can help you pursue compensation for your
                injuries and losses.
              </p>
            </section>
          </article>

          <aside className="hidden lg:block">
            <PracticeAreaSidebarCard allServiceData={allServiceData} />
          </aside>
        </div>
      </SectionLayout>

      <CallToAction />
    </main>
  );
}
