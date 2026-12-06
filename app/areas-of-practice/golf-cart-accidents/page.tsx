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
  childrenTeensItems,
  commonCausesItems,
  commonInjuriesItems,
  compensationItems,
  faqs,
  floridaLawsItems,
  golfCartAccidentImages,
  golfCartAccidentsJsonLd,
  golfCartLawsItems,
  insuranceCoverageItems,
  investigatingItems,
  legalServicesItems,
  liabilityItems,
  locationsItems,
  pageMetadata,
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/golf-cart-accidents/golfCartAccidentsData";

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
        url: golfCartAccidentImages.hero.src,
        width: golfCartAccidentImages.hero.width,
        height: golfCartAccidentImages.hero.height,
        alt: golfCartAccidentImages.hero.alt,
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
  image: (typeof golfCartAccidentImages)[keyof typeof golfCartAccidentImages];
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

export default function GolfCartAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(golfCartAccidentsJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <PracticeAreaDetailsHeader title="Golf Cart Accidents" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-8 lg:gap-12">
          <article className="lg:col-span-2 flex flex-col gap-10">
            {/* Hero / Intro */}
            <header className="flex flex-col gap-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B2639] leading-tight">
                Golf Cart Accident Claims
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Should the casual look of a golf cart make a serious crash feel
                any less dangerous? Across Tampa, these open vehicles share
                narrow paths and neighborhood streets with cars, cyclists,
                pedestrians and resort guests. Many of those routes were never
                built for mixed traffic. Carter Injury Law examines how the golf
                cart accident took place, identifies every responsible party and
                pursues recovery for medical expenses, missed wages and long
                term physical limitations.
              </p>
              <SectionImage image={golfCartAccidentImages.hero} priority />
            </header>

            {/* Section 1: Legal Services for Golf Cart Accident Victims */}
            <section>
              <SectionHeading>
                Legal Services for Golf Cart Accident Victims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                <Link
                  href="/golf-cart-accident-lawyer-tampa"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Collisions involving golf carts
                </Link>{" "}
                rarely follow the same legal path as standard motor vehicle
                claims. Insurance adjusters often exploit gray areas in property
                law, vehicle definitions and policy wording to deny valid claims
                or push quick lowball offers.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 2: Types of Golf Cart Accidents */}
            <section>
              <SectionHeading>Types of Golf Cart Accidents</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Golf cart crashes happen in many ways across Tampa Bay. The type
                of golf cart accident often determines which Florida laws and
                insurance policies will be applicable.
              </p>
              <SubsectionList items={accidentTypesItems} columns={2} />
            </section>

            {/* Section 3: Common Causes of Golf Cart Accidents */}
            <section>
              <SectionHeading>
                Common Causes of Golf Cart Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Golf carts have a narrow wheelbase, minimal structural
                protection and high sensitivity to sudden shifts in weight or
                terrain. Small errors by drivers, mechanics or property managers
                can quickly turn a short ride into a violent ejection or
                rollover.
              </p>
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common Injuries in Golf Cart Accidents */}
            <section>
              <SectionHeading>
                Common Injuries in Golf Cart Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Without a steel cabin, crumple zones or standard restraint
                systems, the human body absorbs the full force of a cart crash.
                Emergency departments across Hillsborough and Pinellas counties
                routinely treat trauma that rivals motorcycle and{" "}
                <Link
                  href="/areas-of-practice/pedestrian-accidents"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  pedestrian collisions
                </Link>
                .
              </p>
              <SubsectionList items={commonInjuriesItems} />
            </section>

            {/* Section 5: Locations Where Golf Cart Accidents Occur */}
            <section>
              <SectionHeading>
                Locations Where Golf Cart Accidents Occur
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Each location in Tampa Bay presents distinct physical hazards
                and legal duties. Clarity on where the crash happened helps
                determine which statutes, ordinances and insurance policies
                control the claim.
              </p>
              <SectionImage image={golfCartAccidentImages.crossing} />
              <SubsectionList items={locationsItems} />
            </section>

            {/* Section 6: What to Do After a Golf Cart Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After a Golf Cart Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Clear documentation in the hours after a crash strengthens your
                medical recovery and protects your legal position. Measured
                action early prevents crucial details from vanishing.
              </p>
              <SubsectionList items={whatToDoItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Florida Golf Cart Laws and Regulations */}
            <section>
              <SectionHeading>
                Florida Golf Cart Laws and Regulations
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Florida sets specific statutory boundaries for where golf carts
                can travel, who may drive them and what hardware they must
                carry. Violations of these regulations often serve as strong
                evidence of negligence in an injury case.
              </p>
              <SubsectionList items={golfCartLawsItems} />
            </section>

            {/* Section 8: Liability in Golf Cart Accident Claims */}
            <section>
              <SectionHeading>
                Liability in Golf Cart Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Fault analysis requires tracing every decision that contributed
                to an unsafe ride or hazardous path. More than one individual or
                business can share financial responsibility for a single crash.
              </p>
              <SubsectionList items={liabilityItems} />
            </section>

            {/* Section 9: Insurance Coverage for Golf Cart Accidents */}
            <section>
              <SectionHeading>
                Insurance Coverage for Golf Cart Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Available insurance money is often the biggest hurdle in a golf
                cart injury case. Coverage depends heavily on where the crash
                occurred, how the cart was classified and who owned the vehicle.
              </p>
              <SubsectionList items={insuranceCoverageItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Golf Cart Accidents Involving Children and Teens */}
            <section>
              <SectionHeading>
                Golf Cart Accidents Involving Children and Teens
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Young riders face disproportionate harm in cart crashes because
                their smaller frames shift easily on wide bench seats and
                inexperienced teen drivers often misjudge braking distances and
                sharp turns.
              </p>
              <SubsectionList items={childrenTeensItems} />
            </section>

            {/* Section 11: Compensation Available After a Golf Cart Accident */}
            <section>
              <SectionHeading>
                Compensation Available After a Golf Cart Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Florida law allows injured victims to seek financial recovery
                that reflects both measurable bills and the personal toll of a
                sudden crash. Accurate valuation ensures a settlement does not
                run dry while treatment continues.
              </p>
              <SubsectionList items={compensationItems} />
            </section>

            {/* Section 12: Florida Laws Affecting Golf Cart Accident Claims */}
            <section>
              <SectionHeading>
                Florida Laws Affecting Golf Cart Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Strict statutory rules govern how long you have to act and how
                fault shapes your final recovery. Knowledge of these standards
                early prevents costly procedural mistakes.
              </p>
              <SubsectionList items={floridaLawsItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 13: Investigating Golf Cart Accident Claims */}
            <section>
              <SectionHeading>
                Investigating Golf Cart Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Solid proof in a golf cart accident claim takes targeted field
                work rather than generic form letters. Carter Injury Law builds
                every claim as though a jury will inspect every detail.
              </p>
              <SectionImage image={golfCartAccidentImages.inspection} />
              <SubsectionList items={investigatingItems} />
            </section>

            {/* Section 14: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Legal representation should feel personal, responsive and
                grounded in verifiable credentials. We structure our practice
                around direct communication rather than passing injured clients
                through layers of support staff.
              </p>
              <SectionImage image={golfCartAccidentImages.whyChoose} />
              <SubsectionList items={whyChooseItems} />
            </section>

            {/* Section 15: Frequently Asked Questions */}
            <section>
              <SectionHeading>Frequently Asked Questions</SectionHeading>
              <SubsectionList items={faqs} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 16: Carter Injury Law Tampa Office */}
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

            {/* Section 17: Get Your Free Case Evaluation */}
            <section className="rounded-xl border-2 border-[#CE2523]/20 bg-[#1B2639]/5 p-6 md:p-8 space-y-4">
              <SectionHeading>Get Your Free Case Evaluation</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Should a short golf cart ride leave you carrying months of
                medical bills and unanswered questions?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Contact Carter Injury Law
                </Link>{" "}
                so that we can investigate how your crash happened, identify
                every viable insurance source and pursue compensation based on
                your actual losses.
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
