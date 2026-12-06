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
  accidentTypesItems,
  bicycleAccidentImages,
  bicycleAccidentsJsonLd,
  bicycleLawsItems,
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
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/bicycle-accidents/bicycleAccidentsData";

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
        url: bicycleAccidentImages.hero.src,
        width: bicycleAccidentImages.hero.width,
        height: bicycleAccidentImages.hero.height,
        alt: bicycleAccidentImages.hero.alt,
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
  image: (typeof bicycleAccidentImages)[keyof typeof bicycleAccidentImages];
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

export default function BicycleAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bicycleAccidentsJsonLd),
        }}
      />
      <PracticeAreaDetailsHeader title="Bicycle Accident Claims" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid gap-8 xl:gap-14 grid-cols-1 lg:grid-cols-3">
          <article className="lg:col-span-2 space-y-12">
            {/* Section 1: H1 & Intro */}
            <section>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1B2639] leading-tight mb-5">
                Bicycle Accident Claims
              </h1>
              <SectionImage image={bicycleAccidentImages.hero} priority />
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Six inches of white striping along Bayshore Boulevard or a
                shared travel lane on West Kennedy Boulevard is often the only
                boundary between a cyclist and two tons of distracted traffic.
                When a driver crosses that space, insurance companies move
                quickly to shift blame onto the rider. Carter Injury Law
                protects your bicycle accident claim from the beginning. We
                fight for full financial recovery across Hillsborough and
                Pinellas counties with no upfront attorney fees.
              </p>
            </section>

            {/* Section 2: Legal Services for Injured Cyclists */}
            <section>
              <SectionHeading>
                Legal Services for Injured Cyclists
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Bicycle crash claims involve unique physical dynamics and
                insurance biases that standard{" "}
                <Link
                  href="/tampa-wrongful-death-car-accident-lawyer"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  car accident cases
                </Link>{" "}
                rarely present. Legal counsel helps protect your claim when
                fault disputes, infrastructure hazards or severe injuries
                threaten your financial stability.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 3: Types of Bicycle Accidents We Handle */}
            <section>
              <SectionHeading>
                Types of Bicycle Accidents We Handle
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Every cycling crash happens under different road speeds,
                lighting and traffic conditions. Carter Injury Law helps injured
                riders across Hillsborough and Pinellas counties recover after
                complex collisions.
              </p>
              <SubsectionList items={accidentTypesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common Causes of Bicycle Accidents */}
            <section>
              <SectionHeading>
                Common Causes of Bicycle Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                <Link
                  href="/bicycle-accident-lawyer-tampa-fl"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Most cycling crashes across Tampa Bay
                </Link>{" "}
                stem from preventable driver errors and poorly maintained
                roadways. Clear knowledge of how these collisions happen helps
                pinpoint exactly where a motorist or property manager breached
                their duty of care.
              </p>
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            {/* Section 5: Common Injuries in Bicycle Accidents */}
            <section>
              <SectionHeading>
                Common Injuries in Bicycle Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Without an enclosed cabin or restraint system, a rider absorbs
                the full kinetic force of a vehicle impact and the pavement
                below. These crashes frequently cause complex trauma that
                demands specialized medical care and extended recovery time.
              </p>
              <SectionImage image={bicycleAccidentImages.injuries} />
              <SubsectionList items={commonInjuriesItems} columns={2} />
            </section>

            {/* Section 6: What to Do After a Bicycle Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After a Bicycle Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Physical evidence at a crash scene disappears fast once traffic
                resumes and street crews clear debris. A few deliberate steps
                right after a collision protect both your health and the
                strength of your legal claim.
              </p>
              <SectionImage image={bicycleAccidentImages.investigation} />
              <SubsectionList items={whatToDoItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Florida Bicycle Laws and Cyclist Rights */}
            <section>
              <SectionHeading>
                Florida Bicycle Laws and Cyclist Rights
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Florida traffic statutes grant cyclists clear legal protections
                on public streets, yet many drivers and adjusters misunderstand
                those rules. Clear awareness of your statutory rights helps
                counter unfair blame after a collision.
              </p>
              <SubsectionList items={bicycleLawsItems} columns={2} />
            </section>

            {/* Section 8: Liability in Bicycle Accident Claims */}
            <section>
              <SectionHeading>
                Liability in Bicycle Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Financial responsibility for a cycling crash does not always
                stop with the person behind the wheel. Multiple individuals,
                businesses or public agencies may share legal accountability
                based on how the collision unfolded.
              </p>
              <SubsectionList items={liabilityItems} columns={2} />
            </section>

            {/* Section 9: Insurance Coverage for Injured Cyclists */}
            <section>
              <SectionHeading>
                Insurance Coverage for Injured Cyclists
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Insurance recovery after a bike crash often involves overlapping
                auto, health and commercial policies. Early review of every
                available coverage layer helps prevent medical bills from
                draining your personal savings while your claim progresses.
              </p>
              <SubsectionList items={insuranceCoverageItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Compensation Available After a Bicycle Accident */}
            <section>
              <SectionHeading>
                Compensation Available After a Bicycle Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A fair settlement should reflect the full physical, financial
                and personal toll of your injuries rather than just initial
                emergency bills. Florida law allows injured riders to pursue
                recovery for both immediate expenses and long term life
                disruptions.
              </p>
              <SubsectionList items={compensationItems} columns={2} />
            </section>

            {/* Section 11: Florida Laws Affecting Bicycle Accident Claims */}
            <section>
              <SectionHeading>
                Florida Laws Affecting Bicycle Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Strict filing deadlines, comparative fault rules and special
                notice statutes govern every cycling injury claim in Florida.
                Early awareness of these legal boundaries keeps procedural traps
                from undermining your case.
              </p>
              <SubsectionList items={floridaLawsItems} columns={2} />
            </section>

            {/* Section 12: Investigating Bicycle Accident Claims */}
            <section>
              <SectionHeading>
                Investigating Bicycle Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Success in contested cycling claims requires hard physical data
                rather than competing verbal accounts. Our team investigates
                every angle of the crash scene, bicycle damage and digital
                records to establish clear liability.
              </p>
              <SubsectionList items={investigatingItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 13: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Your choice of legal representation shapes how seriously
                insurance companies treat your injury claim. Carter Injury Law
                combines local courtroom familiarity with direct attorney
                attention from your first call through final resolution.
              </p>
              <SectionImage image={bicycleAccidentImages.whyChoose} />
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
                Serious bicycle injuries demand fast action before crucial video
                disappears and insurance companies lock in an unfair version of
                events.{" "}
                <Link
                  href="/"
                  className="font-bold text-[#F59E0B] underline hover:text-white transition-colors"
                >
                  Speak directly with Carter Injury Law
                </Link>{" "}
                to protect your rights.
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
