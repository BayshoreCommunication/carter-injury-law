import React from "react";
import Image from "next/image";
import {
  Award,
  Users,
  DollarSign,
  MessageSquare,
  FileCheck2,
} from "lucide-react";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "rideshare-accident-lawyer-tampa";

const comparisonRows = [
  {
    feature: "Attorney Access",
    carterLaw: "Direct communication with attorney David Carter",
    highVolume: "Case managers handle most client calls",
  },
  {
    feature: "Case Strategy",
    carterLaw: "Trial-ready preparation from day one",
    highVolume: "Quick, discounted settlement volume",
  },
  {
    feature: "Digital Evidence",
    carterLaw: "Immediate preservation of Uber and Lyft app data",
    highVolume: "Reliance on basic police reports alone",
  },
  {
    feature: "Fee Structure",
    carterLaw: "Pure contingency fee representation",
    highVolume: "Contingency fee with added case expenses",
  },
];

const reasons = [
  {
    icon: Award,
    title: "Florida Bar Registration and Verifiable Attorney Qualifications",
    description:
      "David Carter maintains active good standing under Florida Bar Number 120889. You work with a credentialed Florida trial lawyer who brings FSU College of Law honors to your case. Prospective clients can verify his clean disciplinary record and active license directly through the Florida Bar website.",
  },
  {
    icon: Users,
    title: "Representation Across Passenger, Driver and Pedestrian Injury Matters",
    description:
      "We represent injured rideshare passengers, third-party motorists, cyclists and pedestrians after Uber or Lyft collisions. Each claimant role involves distinct insurance rules that our team addresses directly. Whether you rode inside the vehicle or walked nearby, we identify the proper coverage path for your claim.",
  },
  {
    icon: DollarSign,
    title: "No Upfront Attorney Fees for Qualifying Contingency-Based Cases",
    description:
      "Carter Injury Law handles qualifying injury claims on a contingency fee basis. You pay nothing out of pocket and we collect fees only when we recover compensation for you. This arrangement gives every injured Tampa resident access to committed legal representation regardless of financial stress.",
  },
  {
    icon: MessageSquare,
    title: "Accessible Updates About Insurance Decisions and Case Progress",
    description:
      "Clients speak directly with David Carter and receive plain-language updates throughout every phase of their claim. You never have to wonder where your case stands or what comes next. Prompt answers to your phone calls and emails reduce stress while you focus on physical recovery.",
  },
  {
    icon: FileCheck2,
    title: "Individual Case Preparation Based on the Available Evidence",
    description:
      "We design every legal strategy to the specific medical records, digital logs and crash facts in your file. Personalized preparation strengthens our leverage during settlement negotiations and courtroom advocacy. We never treat your serious injury claim like a routine file on a high-volume assembly line.",
  },
];

const WhyChooseUsSection = () => {
  const directImg = getSeoImage(
    "direct-attorney-access-tampa-rideshare-crash-claims.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Why Tampa Residents Choose Our Law Firm After a Rideshare Accident
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Your choice of legal counsel determines how every insurance company
            treats your claim from day one.
          </p>
        </div>

        <div className="mb-14 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
          <table className="min-w-[680px] w-full border-collapse bg-white text-left text-sm md:text-base">
            <caption className="sr-only">
              Comparison of Carter Injury Law and Typical High-Volume Firms
            </caption>
            <thead className="bg-[#1E2538] text-white">
              <tr>
                <th scope="col" className="px-6 py-4 font-bold">
                  Feature
                </th>
                <th scope="col" className="px-6 py-4 font-bold">
                  Carter Injury Law
                </th>
                <th scope="col" className="px-6 py-4 font-bold">
                  Typical High-Volume Firms
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {comparisonRows.map((row, idx) => (
                <tr
                  key={row.feature}
                  className={idx % 2 === 0 ? "bg-white" : "bg-[#faf9f6]"}
                >
                  <th
                    scope="row"
                    className="px-6 py-4 font-bold text-secondary"
                  >
                    {row.feature}
                  </th>
                  <td className="px-6 py-4 text-secondary font-medium">
                    {row.carterLaw}
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">
                    {row.highVolume}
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
