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
  rentalWaiversItems,
  scooterAccidentImages,
  scooterAccidentsJsonLd,
  scooterLawsItems,
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/scooter-accidents/scooterAccidentsData";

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
        url: scooterAccidentImages.hero.src,
        width: scooterAccidentImages.hero.width,
        height: scooterAccidentImages.hero.height,
        alt: scooterAccidentImages.hero.alt,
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
  image: (typeof scooterAccidentImages)[keyof typeof scooterAccidentImages];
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

export default function ScooterAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(scooterAccidentsJsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <PracticeAreaDetailsHeader title="Scooter Accidents" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-8 lg:gap-12">
          <article className="lg:col-span-2 flex flex-col gap-10">
            {/* Hero / Intro */}
            <header className="flex flex-col gap-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B2639] leading-tight">
                Scooter Accident Claims
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A scooter weaves easily through tight Tampa traffic, yet it
                offers zero physical protection during a sudden crash. A turning
                car or cracked road seam can throw you onto hard pavement in
                seconds. Fault in these wrecks often extends far beyond the
                careless driver who hit you. Scooter design flaws, rental app
                logs, repair records and street hazards all affect your scooter
                accident injury claim. Carter Injury Law investigates every
                detail to find each responsible party. Our legal team gathers
                strong proof and fights for full payment covering your medical
                care and lost income.
              </p>
              <SectionImage image={scooterAccidentImages.hero} priority />
            </header>

            {/* Section 1: Legal Services for Scooter Accident Victims */}
            <section>
              <SectionHeading>
                Legal Services for Scooter Accident Victims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Scooter injury cases involve complex technical proof and
                multiple corporate insurance companies. To protect important
                evidence and stop insurance companies from shifting blame onto
                you, get an experienced attorney on your side early.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 2: Types of Scooter Accidents We Handle */}
            <section>
              <SectionHeading>
                Types of Scooter Accidents We Handle
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Different scooter designs create unique handling risks and legal
                rules on Tampa streets. We represent riders who suffer injuries
                on personal electric scooters, seated motor scooters, mopeds and
                shared rental devices.
              </p>
              <SubsectionList items={accidentTypesItems} columns={2} />
            </section>

            {/* Section 3: Common Causes of Scooter Accidents */}
            <section>
              <SectionHeading>Common Causes of Scooter Accidents</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Most scooter crashes happen when drivers ignore riders or cities
                and companies neglect basic safety duties. Identifying the exact
                trigger behind your crash establishes a clear legal fault.
              </p>
              <SectionImage image={scooterAccidentImages.hazards} />
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common Injuries in Scooter Accidents */}
            <section>
              <SectionHeading>
                Common Injuries in Scooter Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Scooter riders absorb direct impact from steel bumpers and hard
                asphalt without airbags or seatbelts. These crashes frequently
                cause painful injuries that demand emergency surgery and months
                of physical therapy.
              </p>
              <SubsectionList items={commonInjuriesItems} />
            </section>

            {/* Section 5: What to Do After a Scooter Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After a Scooter Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The steps you take right after a scooter crash protect both your
                health and your legal claim. Acting quickly preserves physical
                proof and digital records before they disappear.
              </p>
              <SubsectionList items={whatToDoItems} />
            </section>

            {/* Section 6: Florida Scooter and Electric Scooter Laws */}
            <section>
              <SectionHeading>
                Florida Scooter and Electric Scooter Laws
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Florida statutes and local Tampa rules define where you can ride
                and which traffic laws apply. Understanding these rules
                clarifies your legal rights after a crash.
              </p>
              <SubsectionList items={scooterLawsItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Liability in Scooter Accident Claims */}
            <section>
              <SectionHeading>
                Liability in Scooter Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Multiple parties may share legal fault when a scooter crash
                causes serious injuries. Our investigation traces every careless
                action across drivers, companies, property owners and public
                agencies.
              </p>
              <SubsectionList items={liabilityItems} />
            </section>

            {/* Section 8: Scooter Rental Company Claims and Rental Agreement Waivers */}
            <section>
              <SectionHeading>
                Scooter Rental Company Claims and Rental Agreement Waivers
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Rental scooter companies use dense mobile app agreements to
                shield themselves from injury lawsuits. Our firm challenges
                unfair waivers and uncovers hidden fleet maintenance records.
              </p>
              <SubsectionList items={rentalWaiversItems} />
            </section>

            {/* Section 9: Defective Scooter and Product Liability Claims */}
            <section>
              <SectionHeading>
                Defective Scooter and Product Liability Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Design errors and cheap parts can turn an electric scooter into
                a dangerous hazard. Product liability law holds makers and
                sellers accountable when faulty hardware causes a crash.
              </p>
              <SubsectionList items={productLiabilityItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Insurance Coverage for Scooter Accidents */}
            <section>
              <SectionHeading>
                Insurance Coverage for Scooter Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Finding insurance coverage after a scooter wreck requires
                careful review of multiple policies. Our attorneys trace every
                policy that applies to your injuries and vehicle type.
              </p>
              <SubsectionList items={insuranceCoverageItems} />
            </section>

            {/* Section 11: Compensation Available After a Scooter Accident */}
            <section>
              <SectionHeading>
                Compensation Available After a Scooter Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A serious scooter crash creates steep hospital bills and
                disrupts your ability to earn a living. Florida personal injury
                law entitles you to demand full payment for both financial and
                personal losses.
              </p>
              <SubsectionList items={compensationItems} />
            </section>

            {/* Section 12: Florida Laws Affecting Scooter Accident Claims */}
            <section>
              <SectionHeading>
                Florida Laws Affecting Scooter Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Strict Florida filing deadlines and fault rules govern how much
                money you can recover after a scooter accident. Missing a
                statutory notice date or deadline can permanently block your
                right to compensation.
              </p>
              <SubsectionList items={floridaLawsItems} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 13: Investigating Scooter Accident Claims */}
            <section>
              <SectionHeading>
                Investigating Scooter Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Insurance companies routinely blame scooter riders to avoid
                paying fair settlements. Carter Injury Law builds solid
                technical and medical proof to counter their defenses.
              </p>
              <SectionImage image={scooterAccidentImages.investigation} />
              <SubsectionList items={investigatingItems} />
            </section>

            {/* Section 14: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Choosing the right legal team directly affects how seriously
                insurance companies treat your injury claim. Carter Injury Law
                combines proven Florida trial credentials with direct, personal
                client service.
              </p>
              <SectionImage image={scooterAccidentImages.whyChoose} />
              <SubsectionList items={whyChooseItems} />
            </section>

            {/* Section 15: Frequently Asked Questions */}
            <section>
              <SectionHeading>Frequently Asked Questions</SectionHeading>
              <SubsectionList items={faqs} />
            </section>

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

            <PracticeAreaInlineCTA />

            {/* Section 17: Get Your Free Case Evaluation */}
            <section className="rounded-xl border-2 border-[#CE2523]/20 bg-[#1B2639]/5 p-6 md:p-8 space-y-4">
              <SectionHeading>Get Your Free Case Evaluation</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The company or driver responsible for your crash should never
                control your financial recovery.{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Contact us
                </Link>{" "}
                to discuss your crash, review your legal options and learn your
                rights.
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
