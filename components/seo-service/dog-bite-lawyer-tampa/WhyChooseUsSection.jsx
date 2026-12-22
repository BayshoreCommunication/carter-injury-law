import React from "react";
import Image from "next/image";
import {
  Award,
  UserCheck,
  DollarSign,
  MessageSquare,
  HeartHandshake,
} from "lucide-react";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "dog-bite-lawyer-tampa";

const reasons = [
  {
    icon: Award,
    title: "Florida Bar Credentials and Personal Injury Legal Experience",
    description:
      "David Carter holds licensed Florida Bar credentials and brings years of personal injury trial experience. He understands how Hillsborough County courts apply Florida Statute 767.04 and local animal control laws. Proven courtroom readiness helps counter aggressive defense strategies from major property insurance companies. You gain an attorney who knows how to prove serious injury and scarring damages.",
  },
  {
    icon: UserCheck,
    title: "Direct Attorney Involvement in Case Evaluation",
    description:
      "An experienced personal injury attorney evaluates your case personally instead of using a call center. You discuss the facts of your dog attack directly with a lawyer who handles injury claims daily. Direct attorney oversight ensures critical liability issues and filing deadlines receive immediate attention. You get clear legal answers tailored to your specific injuries and available insurance coverage.",
  },
  {
    icon: DollarSign,
    title: "Free Consultations and Contingency Fee Representation",
    description:
      "Serious dog attacks create sudden financial stress, so we never charge upfront consultation or retainer fees. Our firm advances investigation costs, medical record fees and expert witness expenses during your case. You pay zero attorney fees unless our legal team secures financial compensation for your injuries. If we win compensation, we deduct advanced case expenses from your settlement or verdict. You owe zero litigation costs if our firm does not recover compensation for your claim.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication About Case Progress and Legal Options",
    description:
      "Our legal team updates you regularly as medical records arrive and settlement negotiations move forward. We return phone calls promptly and explain complex legal terms in plain, everyday language. Whenever an insurance company makes an offer, we explain the net payout and future medical impact. Clear legal advice empowers you to choose between settlement and trial with complete confidence.",
  },
  {
    icon: HeartHandshake,
    title: "Individual Attention to Each Client's Injury-Related Needs",
    description:
      "Every dog attack leaves unique physical scars, financial burdens and emotional trauma behind. We manage our caseload carefully so every client receives personal attention from our legal team. Our attorneys work with your treating doctors to document ongoing therapy and reconstructive surgery needs. We build our legal strategy around your physical recovery goals and long-term financial security.",
  },
];

const comparisonRows = [
  {
    factor: "Attorney Access",
    unrepresented:
      "You handle adjuster calls and legal paperwork alone without an attorney.",
    carterLaw:
      "You speak directly with a licensed Florida Bar personal injury lawyer.",
  },
  {
    factor: "Case Investigation",
    unrepresented:
      "Insurers rely mostly on basic urgent care intake records you submit.",
    carterLaw:
      "Our team gathers animal control files, witness statements, and all policies.",
  },
  {
    factor: "Scarring Valuation",
    unrepresented:
      "Victims settle quickly before surgeons evaluate permanent tissue damage.",
    carterLaw:
      "We account for future plastic surgery, therapy, and emotional distress.",
  },
  {
    factor: "Upfront Fees and Case Costs",
    unrepresented:
      "Unrepresented victims pay out of pocket for records and experts.",
    carterLaw:
      "You pay zero upfront fees, and we deduct expenses only from a recovery.",
  },
];

const WhyChooseUsSection = () => {
  const directImg = getSeoImage(
    "direct-attorney-communication-tampa-dog-bite-claims.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Why Tampa Residents Choose Our Law Firm After a Dog Attack
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Strong legal representation directly shapes how insurance companies
            value your claim and treat your family. Tampa residents choose
            Carter Injury Law for personal guidance and honest communication from
            day one.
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
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-gray-100 h-[420px] lg:h-[520px]">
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

        {/* Comparison Table from Google Doc */}
        <div className="mt-14 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
          <table className="min-w-[680px] w-full border-collapse bg-white text-left text-sm md:text-base">
            <caption className="sr-only">
              Comparison of Unrepresented Claims and Representation From Carter Injury Law
            </caption>
            <thead className="bg-[#1E2538] text-white">
              <tr>
                <th scope="col" className="px-6 py-4 font-bold">
                  Claim Factor
                </th>
                <th scope="col" className="px-6 py-4 font-bold">
                  Unrepresented Claims
                </th>
                <th scope="col" className="px-6 py-4 font-bold">
                  Representation From Carter Injury Law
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
                    {row.unrepresented}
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
    </section>
  );
};

export default WhyChooseUsSection;
