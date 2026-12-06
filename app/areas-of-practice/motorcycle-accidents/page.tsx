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
  canonicalUrl,
  claimValueItems,
  commonCausesItems,
  commonInjuriesItems,
  compensationItems,
  faqs,
  floridaLawsItems,
  helmetLawsItems,
  insurancePipItems,
  investigationItems,
  legalServicesItems,
  liabilityItems,
  motorcycleAccidentImages,
  motorcycleAccidentsJsonLd,
  pageMetadata,
  whatToDoItems,
  whyChooseItems,
  type SectionItem,
} from "@/components/practice-area/motorcycle-accidents/motorcycleAccidentsData";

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
        url: motorcycleAccidentImages.hero.src,
        width: motorcycleAccidentImages.hero.width,
        height: motorcycleAccidentImages.hero.height,
        alt: motorcycleAccidentImages.hero.alt,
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
  image: (typeof motorcycleAccidentImages)[keyof typeof motorcycleAccidentImages];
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

export default function MotorcycleAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(motorcycleAccidentsJsonLd),
        }}
      />
      <PracticeAreaDetailsHeader title="Motorcycle Accident Claims" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid gap-8 xl:gap-14 grid-cols-1 lg:grid-cols-3">
          <article className="lg:col-span-2 space-y-12">
            {/* Section 1: H1 & Intro */}
            <section>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1B2639] leading-tight mb-5">
                Motorcycle Accident Claims
              </h1>
              <SectionImage image={motorcycleAccidentImages.hero} priority />
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Motorcyclists in Florida face heavy risks every day. When a
                motorcycle accident happens, you need a dedicated lawyer who
                knows these cases. Carter Injury Law steps in when insurance
                carriers minimize your injuries or shift blame. We deal directly
                with adjusters, investigate the crash site and fight for your
                financial recovery. You have direct access to your attorney from
                your first consultation until your case resolves.
              </p>
            </section>

            {/* Section 2: Legal Services for Motorcycle Accident Victims */}
            <section>
              <SectionHeading>
                Legal Services for Motorcycle Accident Victims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Legal representation forces insurance carriers to treat your
                claim seriously. We handle complex legal procedures so you can
                focus on physical recovery.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Section 3: Types of Motorcycle Accidents We Handle */}
            <section>
              <SectionHeading>
                Types of Motorcycle Accidents We Handle
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Different collision types create unique impact angles, bike
                damage patterns and legal disputes. We build our investigation
                around the exact wreck you experienced on Tampa Bay roads.
              </p>
              <SectionImage image={motorcycleAccidentImages.collisionTypes} />
              <SubsectionList items={accidentTypesItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 4: Common Causes of Motorcycle Accidents */}
            <section>
              <SectionHeading>
                Common Causes of Motorcycle Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Most collisions happen because other motorists fail to respect a
                motorcycle&apos;s space. We trace the root cause of your crash
                to hold the negligent party accountable.
              </p>
              <SectionImage image={motorcycleAccidentImages.causes} />
              <SubsectionList items={commonCausesItems} columns={2} />
            </section>

            {/* Section 5: Common Injuries in Motorcycle Accidents */}
            <section>
              <SectionHeading>
                Common Injuries in Motorcycle Accidents
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Riders lack the steel frame of a car to absorb an impact. We
                document your full physical trauma so your settlement reflects
                your actual medical needs.
              </p>
              <SubsectionList items={commonInjuriesItems} columns={2} />
            </section>

            {/* Section 6: What to Do After a Motorcycle Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After a Motorcycle Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The steps you take immediately after a crash directly impact
                your legal claim. Preserve evidence and prioritize your health
                before speaking to any insurance company.
              </p>
              <SubsectionList items={whatToDoItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 7: Florida Motorcycle Insurance and PIP Laws */}
            <section>
              <SectionHeading>
                Florida Motorcycle Insurance and PIP Laws
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                <Link
                  href="/tampa-motorcycle-accidents-lawyer"
                  className="font-semibold text-[#CE2523] underline hover:text-[#1B2639] transition-colors"
                >
                  Florida treats motorcycle insurance differently
                </Link>{" "}
                than standard auto insurance. Knowing these distinctions helps
                us identify where your medical compensation will come from.
              </p>
              <SubsectionList items={insurancePipItems} columns={2} />
            </section>

            {/* Section 8: Florida Helmet Laws and Injury Claims */}
            <section>
              <SectionHeading>
                Florida Helmet Laws and Injury Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Your choice to wear a helmet intersects directly with Florida
                law and claim evaluations. We ensure adjusters do not unfairly
                use your helmet status to deny compensation.
              </p>
              <SubsectionList items={helmetLawsItems} columns={2} />
            </section>

            {/* Section 9: Motorcycle Accident Liability and Insurance Claims */}
            <section>
              <SectionHeading>
                Motorcycle Accident Liability and Insurance Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Insurance companies profit by paying out as little money as
                possible. We actively counter the harmful stereotypes adjusters
                use to devalue motorcycle injury claims.
              </p>
              <SubsectionList items={liabilityItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 10: Compensation Available After a Motorcycle Accident */}
            <section>
              <SectionHeading>
                Compensation Available After a Motorcycle Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A severe crash rapidly drains your finances through medical
                bills and lost work. We calculate your economic and noneconomic
                damages to demand a comprehensive settlement.
              </p>
              <SubsectionList items={compensationItems} columns={2} />
            </section>

            {/* Section 11: Florida Laws That Affect Motorcycle Accident Claims */}
            <section>
              <SectionHeading>
                Florida Laws That Affect Motorcycle Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The legal system requires deep knowledge of specific statutes
                and strict deadlines. We ensure your case complies with Florida
                laws to protect your right to compensation.
              </p>
              <SubsectionList items={floridaLawsItems} columns={2} />
            </section>

            {/* Section 12: How We Investigate Motorcycle Accident Claims */}
            <section>
              <SectionHeading>
                How We Investigate Motorcycle Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Strong evidence forces insurance companies to the negotiating
                table. We gather facts and expert opinions to construct an
                airtight, trial ready case.
              </p>
              <SubsectionList items={investigationItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 13: Factors That Determine Your Motorcycle Accident Claim's Value? */}
            <section>
              <SectionHeading>
                Factors That Determine Your Motorcycle Accident Claim&rsquo;s
                Value?
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Every motorcycle accident claim carries a different financial
                value based on its specific facts. Rather than using generic
                online calculators, we evaluate the variables that determine
                your net recovery.
              </p>
              <SubsectionList items={claimValueItems} />
            </section>

            {/* Section 14: Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                You need a law firm that understands the mechanics and
                prejudices of motorcycle accident claims. We provide aggressive
                legal representation backed by a proven history of results. Past
                results do not guarantee future outcomes because every case is
                unique.
              </p>
              <SectionImage image={motorcycleAccidentImages.whyChoose} />
              <SubsectionList items={whyChooseItems} />
            </section>

            {/* Section 15: Frequently Asked Questions */}
            <section>
              <SectionHeading>Frequently Asked Questions</SectionHeading>
              <SubsectionList items={faqs} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Section 16: Carter Injury Law Tampa Office */}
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

            {/* Section 17: Get Your Free Case Evaluation */}
            <section className="rounded-xl bg-[#1B2639] p-6 md:p-8 text-white shadow-md">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Get Your Free Case Evaluation
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-gray-200 mb-3">
                Fast legal action protects your rights and your physical
                recovery. Our attorneys will review your crash facts and outline
                your best legal options.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-gray-200">
                <Link
                  href="/contact"
                  className="font-bold text-[#F59E0B] underline hover:text-white transition-colors"
                >
                  Reach out to Carter Injury Law
                </Link>{" "}
                for a free, confidential case evaluation.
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
