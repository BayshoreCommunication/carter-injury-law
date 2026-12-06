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
  busAccidentImages,
  busAccidentsJsonLd,
  canonicalUrl,
  commonCausesItems,
  commonInjuriesItems,
  compensationItems,
  faqs,
  floridaLawsItems,
  governmentImmunityItems,
  investigatingItems,
  legalServicesItems,
  liabilityItems,
  noticeDeadlinesItems,
  pageMetadata,
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/bus-accidents/busAccidentsData";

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
        url: busAccidentImages.hero.src,
        width: busAccidentImages.hero.width,
        height: busAccidentImages.hero.height,
        alt: busAccidentImages.hero.alt,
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
  image: (typeof busAccidentImages)[keyof typeof busAccidentImages];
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

export default function BusAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(busAccidentsJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <PracticeAreaDetailsHeader title="Bus Accidents" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-8 lg:gap-12">
          <article className="lg:col-span-2 flex flex-col gap-10">
            {/* Hero / Intro */}
            <header className="flex flex-col gap-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B2639] leading-tight">
                Bus Accident Claims
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Shouldn&apos;t a routine bus ride carry you safely to your
                destination instead of leaving you with painful injuries and
                unexpected medical bills? When a transit agency, private charter
                operator or careless motorist puts passengers at risk, Carter
                Injury Law steps in to disclose what happened and pursue fair
                financial recovery. Backed by over a decade of personal injury
                experience, our firm provides direct attorney access for any
                kind of bus accident cases.
              </p>
              <SectionImage image={busAccidentImages.hero} priority />
            </header>

            {/* Section 1: Legal Services for Bus Accident Victims */}
            <section>
              <SectionHeading>
                Legal Services for Bus Accident Victims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                <Link
                  href="/bus-accidents-lawyers-tampa"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Bus collision claims
                </Link>{" "}
                involve complex commercial regulations, government immunity
                rules and aggressive defense teams that rarely apply to ordinary
                cases. Working with legal counsel early helps protect vital
                evidence and prevents insurance companies from undervaluing your
                losses.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 2: Types of Bus Accidents We Handle */}
            <section>
              <SectionHeading>Types of Bus Accidents We Handle</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Different types of buses operate under distinct safety mandates,
                insurance minimums and procedural rules across Florida. Our firm
                adjusts its legal strategy to the specific carrier involved in
                your crash.
              </p>
              <SubsectionList items={accidentTypesItems} columns={2} />
            </section>

            {/* Section 3: Common Causes of Bus Accidents */}
            <section>
              <SectionHeading>Common Causes of Bus Accidents</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Most commercial and municipal bus crashes stem from preventable
                operational failures rather than unavoidable road hazards. Our
                attorneys identify the root cause to establish clear liability
                against the responsible company or agency.
              </p>
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common Bus Accident Injuries */}
            <section>
              <SectionHeading>Common Bus Accident Injuries</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The sheer mass of a bus combined with the absence of passenger
                restraints on most commercial and transit coaches leaves riders
                vulnerable to severe trauma. Even low speed impacts can produce
                long term physical and emotional harm.
              </p>
              <SubsectionList items={commonInjuriesItems} />
            </section>

            {/* Section 5: What to Do After a Bus Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After a Bus Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The steps you take immediately after a bus crash protect both
                your physical health and your ability to prove how the collision
                happened. Prompt medical care and basic documentation at the
                scene preserve important details that vanish quickly.
              </p>
              <SectionImage image={busAccidentImages.boarding} />
              <SubsectionList items={whatToDoItems} />
            </section>

            {/* Section 6: Liability in Bus Accident Claims */}
            <section>
              <SectionHeading>Liability in Bus Accident Claims</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Responsibility for a bus crash rarely rests on a single person
                alone. Thorough investigation often exposes multiple commercial,
                private or public entities whose decisions contributed to the
                collision.
              </p>
              <SubsectionList items={liabilityItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Claims Against Government Entities and Sovereign Immunity */}
            <section>
              <SectionHeading>
                Claims Against Government Entities and Sovereign Immunity
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Pursuing compensation after a public transit or public school
                bus crash involves strict statutory rules that do not apply to
                private charter companies. You need to understand how Florida
                sovereign immunity works before filing a claim against a
                government operator.
              </p>
              <SubsectionList items={governmentImmunityItems} />
            </section>

            {/* Section 8: Notice Requirements and Deadlines for Bus Accident Claims */}
            <section>
              <SectionHeading>
                Notice Requirements and Deadlines for Bus Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                If you miss a statutory notice deadline or filing window, you
                can permanently lose your right to compensation after a bus
                crash. Different timelines apply depending on whether a public
                agency, private bus company or minor child is involved.
              </p>
              <SubsectionList items={noticeDeadlinesItems} />
            </section>

            {/* Section 9: Compensation Available After a Bus Accident */}
            <section>
              <SectionHeading>
                Compensation Available After a Bus Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A serious bus injury disrupts your physical health, household
                income and daily independence all at once. Florida law allows
                injured victims to pursue financial recovery for both immediate
                out of pocket expenses and long term personal losses.
              </p>
              <SubsectionList items={compensationItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Florida Laws Affecting Bus Accident Claims */}
            <section>
              <SectionHeading>
                Florida Laws Affecting Bus Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Several state statutes and federal carrier rules shape how
                fault, insurance coverage and passenger safety are evaluated
                after a bus collision. Because public transit, private charter
                and school buses fall under different legal frameworks, knowing
                which rules apply to your case is critical.
              </p>
              <SubsectionList items={floridaLawsItems} />
            </section>

            {/* Section 11: Investigating Bus Accident Claims */}
            <section>
              <SectionHeading>Investigating Bus Accident Claims</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Winning fair compensation from a transit authority or commercial
                bus insurance company requires thorough technical and medical
                preparation. Our legal team builds every case around objective
                physical proof and documented financial impact.
              </p>
              <SectionImage image={busAccidentImages.investigation} />
              <SubsectionList items={investigatingItems} />
            </section>

            {/* Section 12: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Your choice of legal representation after a serious bus accident
                affects both the clarity of your experience and the strength of
                your claim. Carter Injury Law combines deep local knowledge with
                personal attorney dedication.
              </p>
              <SectionImage image={busAccidentImages.whyChoose} />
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
                Could the bus operator&apos;s decisions or another party&apos;s
                negligence have contributed to your injuries? Discuss your
                situation with{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Carter Injury Law
                </Link>{" "}
                and learn about your potential claim.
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
