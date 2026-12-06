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
  hitAndRunItems,
  insuranceCoverageItems,
  investigatingItems,
  legalServicesItems,
  liabilityItems,
  pageMetadata,
  pedestrianAccidentImages,
  pedestrianAccidentsJsonLd,
  rightOfWayLawsItems,
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/pedestrian-accidents/pedestrianAccidentsData";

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
        url: pedestrianAccidentImages.hero.src,
        width: pedestrianAccidentImages.hero.width,
        height: pedestrianAccidentImages.hero.height,
        alt: pedestrianAccidentImages.hero.alt,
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
  image: (typeof pedestrianAccidentImages)[keyof typeof pedestrianAccidentImages];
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

export default function PedestrianAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pedestrianAccidentsJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <PracticeAreaDetailsHeader title="Pedestrian Accidents" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-8 lg:gap-12">
          <article className="lg:col-span-2 flex flex-col gap-10">
            {/* Hero / Intro */}
            <header className="flex flex-col gap-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B2639] leading-tight">
                Pedestrian Accident Claims
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A steel frame and airbags protect the person behind the wheel,
                while a person on foot absorbs every ounce of a crash. After a
                pedestrian accident, a highly qualified attorney from Carter
                Injury Law can protect your rights while you focus on healing.
                Severe pedestrian injuries bring steep medical bills and missed
                paychecks. We offer over a decade of personal injury experience,
                direct attorney access and contingency fee representation with
                no upfront costs. Schedule your free case evaluation to pursue
                fair compensation.
              </p>
              <SectionImage image={pedestrianAccidentImages.hero} priority />
            </header>

            {/* Section 1: Legal Services for Injured Pedestrians */}
            <section>
              <SectionHeading>
                Legal Services for Injured Pedestrians
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Fair financial recovery after a vehicle strike takes more than
                filing a basic claim. An experienced legal advocate protects
                your rights from the start and builds a strong case tailored to
                local laws.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 2: Common Types of Pedestrian Accidents */}
            <section>
              <SectionHeading>Common Types of Pedestrian Accidents</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Not every pedestrian accident develops the same way. Road
                design, traffic speed and nearby foot traffic all shape how a
                collision happens. Pinpointing the exact crash scenario shows
                how the impact occurred and which traffic laws govern your
                claim.
              </p>
              <SubsectionList items={accidentTypesItems} columns={2} />
            </section>

            {/* Section 3: Common Causes of Pedestrian Accidents */}
            <section>
              <SectionHeading>
                Common Causes of Pedestrian Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Most collisions involving people on foot stem from preventable
                driver errors and hazardous street conditions. Clear proof of
                how the crash happened is the first step toward holding the
                responsible party accountable.
              </p>
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common Injuries in Pedestrian Accidents */}
            <section>
              <SectionHeading>
                Common Injuries in Pedestrian Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Direct impact with a moving vehicle and hard pavement often
                causes life altering trauma for someone walking. Many collision
                survivors require emergency surgery, extended hospital stays and
                months of physical rehabilitation.
              </p>
              <SectionImage image={pedestrianAccidentImages.injuries} />
              <SubsectionList items={commonInjuriesItems} />
            </section>

            {/* Section 5: What to Do After Being Hit by a Car in Florida */}
            <section>
              <SectionHeading>
                What to Do After Being Hit by a Car in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The steps you take in the hours and days following a crash can
                protect both your health and your legal claim. Early action to
                preserve evidence helps prevent an insurance company from
                disputing what happened.
              </p>
              <SubsectionList items={whatToDoItems} />
            </section>

            {/* Section 6: Florida Pedestrian Right of Way Laws */}
            <section>
              <SectionHeading>
                Florida Pedestrian Right of Way Laws
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                State traffic statutes establish specific duties for both
                drivers and people on foot. A solid grasp of how these rules
                apply to your crossing location helps determine who bears legal
                responsibility for the collision.
              </p>
              <SubsectionList items={rightOfWayLawsItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Liability in Pedestrian Accident Claims */}
            <section>
              <SectionHeading>
                Liability in Pedestrian Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Financial responsibility for a pedestrian collision does not
                always stop with the person behind the wheel. Multiple parties
                and insurance policies may share liability based on the specific
                facts of your crash.
              </p>
              <SubsectionList items={liabilityItems} />
            </section>

            {/* Section 8: Insurance Coverage for Injured Pedestrians */}
            <section>
              <SectionHeading>
                Insurance Coverage for Injured Pedestrians
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Florida&apos;s auto insurance system can feel confusing when you
                are struck while walking. Clear knowledge of how no fault
                benefits and liability policies interact ensures you do not
                leave vital recovery funds on the table.
              </p>
              <SubsectionList items={insuranceCoverageItems} />
            </section>

            {/* Section 9: Hit and Run Pedestrian Accidents */}
            <section>
              <SectionHeading>Hit and Run Pedestrian Accidents</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                When a driver flees the scene, injured pedestrians often worry
                they have no path to financial recovery. Florida law and your
                own insurance policies still provide important options to help
                cover your losses.
              </p>
              <SectionImage image={pedestrianAccidentImages.hitAndRun} />
              <SubsectionList items={hitAndRunItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Compensation Available After a Pedestrian Accident */}
            <section>
              <SectionHeading>
                Compensation Available After a Pedestrian Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A serious collision impacts your finances, your physical health
                and your daily quality of life. Florida law allows injured
                pedestrians to pursue full payment for both immediate bills and
                future hardships.
              </p>
              <SubsectionList items={compensationItems} />
            </section>

            {/* Section 11: Florida Laws Affecting Pedestrian Accident Claims */}
            <section>
              <SectionHeading>
                Florida Laws Affecting Pedestrian Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Strict state deadlines and fault rules directly govern how much
                compensation you can collect. Any missed statutory requirement
                or misunderstanding of comparative fault can permanently
                jeopardize your case.
              </p>
              <SubsectionList items={floridaLawsItems} />
            </section>

            {/* Section 12: Investigating Pedestrian Accident Claims */}
            <section>
              <SectionHeading>
                Investigating Pedestrian Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Insurance companies rarely offer fair settlements without solid
                proof of fault and damages. Our legal team takes a methodical
                approach to gathering evidence and preparing every claim for
                trial.
              </p>
              <SubsectionList items={investigatingItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 13: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The right legal representation makes a real difference in both
                your peace of mind and your final outcome. Carter Injury Law
                combines proven litigation experience with personal, responsive
                client service.
              </p>
              <SectionImage image={pedestrianAccidentImages.whyChoose} />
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
                The road ahead may look different after a pedestrian accident.
                Who will help you account for everything the collision has cost
                you?
              </p>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                <Link
                  href="/contact"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Reach out to Carter Injury Law
                </Link>{" "}
                about your injuries, financial losses and potential legal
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
