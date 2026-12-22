import React from "react";
import Image from "next/image";
import { MapPin, Layers, DollarSign, Activity } from "lucide-react";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "dog-bite-lawyer-largo";

const reasons = [
  {
    icon: MapPin,
    title: "Convenient Consultations at the Largo Satellite Office",
    description:
      "Injured residents meet directly with our legal team in Largo. Local office appointments save painful travel time while you recover from serious animal bite wounds after an attack.",
  },
  {
    icon: Layers,
    title: "Legal Evaluations That Consider Multiple Sources of Liability",
    description:
      "We look beyond the dog owner to disclose negligent pet sitters, commercial groomers, landlords or property operators. Multiple responsible parties expand available insurance coverage when severe injuries exceed a single homeowner policy limit.",
  },
  {
    icon: DollarSign,
    title: "Fee Arrangements That Avoid Hourly Billing for Eligible Injury Claims",
    description:
      "Carter Injury Law represents eligible personal injury clients under written contingency fee agreements with zero upfront attorney fees. You owe no legal fees unless our team secures a financial recovery on your behalf through settlement or verdict.",
  },
  {
    icon: Activity,
    title: "Claim Assessments That Include Long Term Functional Limitations",
    description:
      "Puncture wounds often leave permanent nerve sensitivity, grip weakness or visible scarring long after initial hospital discharge. We factor lasting physical restrictions and future corrective procedures into your claim valuation before entering settlement discussions.",
  },
];

const comparisonRows = [
  {
    factor: "Attorney Access",
    highVolume: "Case managers handle routine client calls",
    carterLaw: "David Carter oversees your claim directly",
  },
  {
    factor: "Investigation Depth",
    highVolume: "Firms rely solely on basic police notes",
    carterLaw: "We pull Pinellas County Animal Services records",
  },
  {
    factor: "Liability Scope",
    highVolume: "Adjusters pursue only the pet owner",
    carterLaw: "We evaluate businesses, landlords and insurance companies",
  },
  {
    factor: "Trial Readiness",
    highVolume: "Firms push quick, discounted early payouts",
    carterLaw: "We prepare evidence for Pinellas County juries",
  },
];

const WhyChooseUsSection = () => {
  const directImg = getSeoImage(
    "direct-attorney-communication-largo-dog-bite-claims.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Why Largo Residents Choose Our Law Firm After a Dog Attack
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Injured neighbors trust Carter Injury Law because David Carter
            combines personal attorney attention with thorough Pinellas County
            investigation. Our local office access, transparent fee structure
            and trial preparation set our legal representation apart from volume
            firms.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="col-span-12 lg:col-span-7 space-y-5">
            {reasons.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50/80 border border-gray-100 hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0 mt-1">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-secondary mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="col-span-12 lg:col-span-5 relative">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-gray-100 h-[400px] lg:h-[500px]">
              <Image
                src={directImg.filePath}
                alt={directImg.altText}
                title={directImg.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 space-y-6">
          <h3 className="text-xl sm:text-2xl font-extrabold text-secondary text-center">
            Trial Preparation for Disputed Liability and Compensation Issues
          </h3>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="min-w-[680px] w-full border-collapse bg-white text-left text-sm md:text-base">
              <caption className="sr-only">
                Comparison of High-Volume Settlement Firms and Carter Injury Law Representation
              </caption>
              <thead className="bg-[#1E2538] text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Case Factor
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    High-Volume Settlement Firms
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Carter Injury Law Representation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={row.factor}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#faf9f6]"}
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-bold text-secondary"
                    >
                      {row.factor}
                    </th>
                    <td className="px-6 py-4 text-gray-600 font-medium">
                      {row.highVolume}
                    </td>
                    <td className="px-6 py-4 text-secondary font-medium">
                      {row.carterLaw}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
