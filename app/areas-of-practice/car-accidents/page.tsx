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
  carAccidentImages,
  carAccidentsJsonLd,
  claimValueFactors,
  commonAccidentTypes,
  commonInjuries,
  faqs,
  floridaLawItems,
  investigationItems,
  legalServicesItems,
  noFaultItems,
  pageMetadata,
  whatToDoSteps,
  whyChooseItems,
  compensationItems,
  type SectionItem,
} from "@/components/practice-area/car-accidents/carAccidentsData";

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
        url: carAccidentImages.hero.src,
        width: carAccidentImages.hero.width,
        height: carAccidentImages.hero.height,
        alt: carAccidentImages.hero.alt,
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
  image: (typeof carAccidentImages)[keyof typeof carAccidentImages];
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

export default function CarAccidentsPage() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(carAccidentsJsonLd) }}
      />
      <PracticeAreaDetailsHeader title="Car Accident Claims" />

      <SectionLayout bg="bg-white" img="">
        <div className="grid gap-8 xl:gap-14 grid-cols-1 lg:grid-cols-3">
          <article className="lg:col-span-2 space-y-12">
            {/* H1 & Intro */}
            <section>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1B2639] leading-tight mb-5">
                Car Accident Claims
              </h1>
              <SectionImage image={carAccidentImages.hero} priority />
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                When another driver&apos;s carelessness leads to a crash, the
                person who gets hurt shouldn&apos;t be left to shoulder the
                financial fallout on their own. Even though it&apos;s a long
                time after the collision, the financial impact from medical
                expenses, lost wages and ongoing care can be a reality. Carter
                Injury Law will defend the rights of car accident victims that
                are injured and in need of compensation for the injury and
                losses they have suffered. When choosing a lawyer, our firm can
                help you understand your rights and options under the Florida
                law and help you to recover damages.
              </p>
            </section>

            {/* Legal Services for Car Accident Victims */}
            <section>
              <SectionHeading>
                Legal Services for Car Accident Victims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The law surrounding car insurance in Florida is so complex that
                it can be an exhausting process to do it on your own. Work with
                a trustworthy lawyer who can help you hold your ground against
                the big insurance firms and who knows how to conduct your claim
                fairly from the outset.
              </p>
              <SubsectionList items={legalServicesItems} />
            </section>

            {/* Common Types of Car Accidents We Handle */}
            <section>
              <SectionHeading>
                Common Types of Car Accidents We Handle
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Every collision presents distinct physical forces and
                evidentiary details. We represent clients across Hillsborough
                County who have suffered harm in all types of traffic events.
              </p>
              <SectionImage image={carAccidentImages.collisionTypes} />
              <SubsectionList items={commonAccidentTypes} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Common Injuries in Car Accidents */}
            <section>
              <SectionHeading>Common Injuries in Car Accidents</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                The force of an impact can cause the human body to be stretched
                beyond its natural limits. Immediate medical attention can help
                to detect internal injuries.
              </p>
              <SubsectionList items={commonInjuries} columns={2} />
            </section>

            {/* What to Do After a Car Accident in Florida */}
            <section>
              <SectionHeading>
                What to Do After a Car Accident in Florida
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                After a car accident occurs, your actions will determine how
                strong your claim is. The most important thing is to take care
                of yourself, then take steps to preserve evidence.
              </p>
              <SubsectionList items={whatToDoSteps} columns={2} />
            </section>

            {/* How Florida's No-Fault Law Works */}
            <section>
              <SectionHeading>
                How Florida&rsquo;s No-Fault Law Works
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                In Florida, all insurance is considered no-fault. This implies
                that there are some regulations which are set that outline how
                medical costs are to be settled. Medical practitioners should be
                well aware of these regulations to ensure they are being paid
                correctly.
              </p>
              <SubsectionList items={noFaultItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Compensation Available After a Car Accident */}
            <section>
              <SectionHeading>
                Compensation Available After a Car Accident
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A personal injury claim aims to recover your actual financial
                losses and compensate you for physical suffering. We evaluate
                every detail of your situation to demand a full settlement.
              </p>
              <SubsectionList items={compensationItems} />
            </section>

            {/* Florida Laws That Affect Car Accident Claim */}
            <section>
              <SectionHeading>
                Florida Laws That Affect Car Accident Claim
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                State statutes set strict deadlines and legal rules for car
                accident lawsuits. A missed statutory deadline or
                misinterpretation of comparative fault rules will ruin your
                chances of receiving compensation.
              </p>
              <SubsectionList items={floridaLawItems} columns={2} />
            </section>

            {/* How We Investigate Car Accident Claims */}
            <section>
              <SectionHeading>
                How We Investigate Car Accident Claims
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                A strong claim relies on clear facts and meticulous legwork. Our
                team handles the investigation from top to bottom so you can
                concentrate on your physical recovery.
              </p>
              <SectionImage image={carAccidentImages.investigation} />
              <SubsectionList items={investigationItems} columns={2} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Factors That Determine Your Car Accident Claim's Value */}
            <section>
              <SectionHeading>
                Factors That Determine Your Car Accident Claim&rsquo;s Value
              </SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Every collision affects an individual differently, meaning
                settlement amounts vary widely. We look closely at your specific
                circumstances to determine what a fair payout should look like.
              </p>
              <SubsectionList items={claimValueFactors} columns={2} />
            </section>

            {/* Why Choose Carter Injury Law */}
            <section>
              <SectionHeading>Why Choose Carter Injury Law</SectionHeading>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Choosing the lawyer makes a big difference in how your injury
                claim is handled. At Carter Injury Law we provide aggressive
                legal representation while giving every client personal
                attention. We believe your case deserves both power and care.
              </p>
              <SectionImage image={carAccidentImages.whyChoose} />
              <SubsectionList items={whyChooseItems} />
            </section>

            {/* Frequently Asked Questions */}
            <section>
              <SectionHeading>Frequently Asked Questions</SectionHeading>
              <SubsectionList items={faqs} />
            </section>

            <PracticeAreaInlineCTA />

            {/* Carter Injury Law Tampa Office */}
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

            {/* Get Your Free Case Evaluation (CTA Card) */}
            <section className="rounded-xl bg-[#1B2639] p-6 md:p-8 text-white shadow-md">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Get Your Free Case Evaluation
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-gray-200">
                Do not let an insurance adjuster determine what your injury
                claim is worth.{" "}
                <Link
                  href="/contact"
                  className="font-bold text-[#F59E0B] underline hover:text-white transition-colors"
                >
                  Call Carter Injury Law
                </Link>{" "}
                to set up a free, private consultation to talk directly with an
                attorney about your options with zero financial obligation.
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
