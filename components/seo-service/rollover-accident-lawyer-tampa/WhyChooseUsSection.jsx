import React from "react";
import Image from "next/image";
import {
  Award,
  Car,
  DollarSign,
  MessageSquare,
  HeartHandshake,
} from "lucide-react";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "rollover-accident-lawyer-tampa";

const comparisonRows = [
  {
    factor: "Client Communication",
    standardFirms:
      "Case managers handle daily calls while attorneys rarely speak directly with clients.",
    carterLaw:
      "You speak directly with your personal injury attorney throughout every case stage.",
  },
  {
    factor: "Caseload Management",
    standardFirms:
      "High-volume intake models force staff members to rush claim reviews and accept fast payouts.",
    carterLaw:
      "We keep our caseload selective so your rollover file gets deep investigation and custom strategy.",
  },
  {
    factor: "Technical Evidence",
    standardFirms:
      "Basic claim handling relies only on police reports without technical crash experts.",
    carterLaw:
      "We preserve the wrecked vehicle and hire engineers to inspect roof crush, tires and black boxes.",
  },
  {
    factor: "Courtroom Readiness",
    standardFirms:
      "Insurance companies offer low settlements because many firms avoid courtroom trials.",
    carterLaw:
      "We prepare every case for Hillsborough County courtrooms to compel fair settlement offers.",
  },
  {
    factor: "Fee Transparency",
    standardFirms:
      "Surprise administrative charges and upfront retainers add financial pressure during recovery.",
    carterLaw:
      "You pay zero upfront fees and owe attorney fees only when we recover money for you.",
  },
];

const reasons = [
  {
    icon: Award,
    title: "Attorney Credentials Supported by Florida Bar Records",
    description:
      "Public records from The Florida Bar confirm David Carter's active license, clean record and litigation background. You work with verified Florida trial attorneys who uphold strict ethical and professional standards. Our credentials reflect years of dedicated advocacy for injured people across Tampa Bay.",
  },
  {
    icon: Car,
    title: "Personal Injury Experience Across Different Motor Vehicle Claims",
    description:
      "Our attorneys handle complex car, commercial truck, motorcycle and multi-vehicle collisions throughout Hillsborough County. That broad litigation background prepares our team for multi-party disputes and technical defense strategies. We know how corporate defense lawyers try to shift blame after catastrophic crashes.",
  },
  {
    icon: DollarSign,
    title: "Free Consultations Without Upfront Attorney Fees",
    description:
      "We review your rollover accident case for free and work on a contingency fee basis. Our firm advances all investigation, filing and expert witness expenses during your lawsuit. You pay attorney fees only when our team secures financial compensation for you.",
  },
  {
    icon: MessageSquare,
    title: "Direct Communication About Investigation and Settlement Progress",
    description:
      "You receive direct updates from your attorney whenever new evidence, medical records or offers arrive. We return phone calls promptly and explain your legal options in plain, honest language. You always know the exact status of your injury claim.",
  },
  {
    icon: HeartHandshake,
    title: "Individual Attention to Complex Vehicle Injury Cases",
    description:
      "We limit our active caseload so your family receives dedicated time and careful legal preparation. Our team learns how your injuries affect your work, daily routines and long-term plans. Personalized attention helps us present the full human impact of your rollover crash.",
  },
];

const WhyChooseUsSection = () => {
  const directImg = getSeoImage(
    "direct-attorney-consultation-tampa-rollover-claims.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Why Tampa Residents Choose Our Law Firm After a Rollover Accident
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            When you choose the right legal team, you protect both your mental
            peace and your financial recovery. Review how Carter Injury Law
            handles complex rollover cases compared to other firms.
          </p>
        </div>

        <div className="mb-14 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
          <table className="min-w-[680px] w-full border-collapse bg-white text-left text-sm md:text-base">
            <caption className="sr-only">
              Comparison of Standard High-Volume Firms and Carter Injury Law Approach
            </caption>
            <thead className="bg-[#1E2538] text-white">
              <tr>
                <th scope="col" className="px-6 py-4 font-bold">
                  Major Case Factor
                </th>
                <th scope="col" className="px-6 py-4 font-bold">
                  Standard High-Volume Firms
                </th>
                <th scope="col" className="px-6 py-4 font-bold">
                  Carter Injury Law Approach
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
                    {row.standardFirms}
                  </td>
                  <td className="px-6 py-4 text-secondary font-medium">
                    {row.carterLaw}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-gray-100 aspect-square">
              <Image
                src={directImg.filePath}
                alt={directImg.altText}
                title={directImg.title}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
