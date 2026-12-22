import React from "react";
import Link from "next/link";
import { Clock, Calendar, Landmark, ShieldCheck, Archive } from "lucide-react";

const StatuteOfLimitationsSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Florida&apos;s Statute of Limitations, Why Timing Is Important in
            Your Case
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Florida statutory deadlines strictly limit how long injured dog bite
            victims have to file civil lawsuits in court. Prompt action
            preserves perishable witness memories and ensures your legal claim
            meets every applicable Pinellas County deadline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-[20px] p-6 sm:p-7 border border-gray-100 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-4 shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-extrabold text-secondary mb-3 leading-snug">
              Filing Deadlines for Statutory Dog Bite Liability Claims
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              Florida Statutes § 95.11 governs filing deadlines for civil injury
              lawsuits across Pinellas County and statewide courts. Statutory
              liability actions under Florida Statutes § 767.04 involve nuanced
              legal questions regarding whether four-year catch-all rules apply.
              Because statutory deadline interpretations require careful legal
              analysis, victims should never assume they have four years to sue.
            </p>
          </div>

          <div className="bg-white rounded-[20px] p-6 sm:p-7 border border-gray-100 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-4 shrink-0">
              <Calendar className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-extrabold text-secondary mb-3 leading-snug">
              Two-Year Limitation Period for Negligence-Based Claims
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              Under Florida Statutes § 95.11, injured victims generally have two
              years to file{" "}
              <Link
                href="/tampa-personal-injury-lawyers-firm"
                className="text-primary font-semibold underline hover:text-secondary"
              >
                negligence-based personal injury lawsuits
              </Link>
              . Claims against negligent grooming shops, landlords or commercial
              property operators strictly follow this two-year statutory filing
              window. Any delay past the applicable courthouse deadline
              permanently bars you from recovering compensation through Florida
              civil courts.
            </p>
          </div>

          <div className="bg-white rounded-[20px] p-6 sm:p-7 border border-gray-100 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-4 shrink-0">
              <Landmark className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-extrabold text-secondary mb-3 leading-snug">
              Additional Filing Considerations When Government Entities Are
              Involved
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              Attacks involving municipal police dogs or county-operated animal
              facilities trigger strict pre-suit notice rules under Florida law.
              Injured claimants must submit formal written notices to the
              appropriate government agency well before filing a civil lawsuit.
              Prompt legal consultation ensures your claim satisfies every
              statutory notice requirement and sovereign immunity procedural
              deadline.
            </p>
          </div>

          <div className="bg-white rounded-[20px] p-6 sm:p-7 border border-gray-100 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-4 shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-extrabold text-secondary mb-3 leading-snug">
              Special Limitation Rules Affecting Injured Minors
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              Young children suffer a high percentage of severe facial and
              upper-body injuries during unexpected neighborhood dog attacks.
              Florida law provides specific tolling provisions for injured
              minors, though certain statutory exceptions still enforce strict
              outer limits. Parents should seek legal guidance early so evidence
              stays fresh while protecting their child&apos;s long-term
              financial rights.
            </p>
          </div>

          <div className="bg-white rounded-[20px] p-6 sm:p-7 border border-gray-100 shadow-sm flex flex-col md:col-span-2">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-4 shrink-0">
              <Archive className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-extrabold text-secondary mb-3 leading-snug">
              Preserving Medical and Animal Investigation Records Before Filing
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              Delayed legal action allows witnesses to forget critical details
              and nearby businesses to erase security camera footage. Early
              investigation lets our team secure Pinellas County Animal Services
              files and medical records well ahead of deadlines. Prompt evidence
              preservation strengthens your negotiating leverage long before the
              statutory filing clock threatens your right to recovery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatuteOfLimitationsSection;
