import React from "react";
import Image from "next/image";
import { FileWarning, Wrench, ShieldAlert, Layers } from "lucide-react";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "rollover-accident-lawyer-tampa";

const risks = [
  {
    icon: FileWarning,
    title: "Single-Vehicle Crash Reports That Create Disputed Liability",
    description:
      "Police officers often list rollovers as single-vehicle crashes without checking for outside triggers like debris or cutoffs. Insurance company adjusters use those incomplete reports to blame you for losing control of your vehicle. If you want to challenge an unfair fault assignment, you need independent witness interviews and physical scene evidence.",
  },
  {
    icon: Wrench,
    title: "Vehicle Damage Patterns That Require Technical Interpretation",
    description:
      "Bent suspension arms, gouged wheel rims and tire scrape marks reveal how a rollover actually started. Without engineering testimony, an insurance company dismisses vital defect clues as ordinary collision damage. Technical experts read those metal stress patterns to prove whether a mechanical failure caused the overturn.",
  },
  {
    icon: ShieldAlert,
    title: "Roof Intrusion and Restraint Failures That Increase Injury Severity",
    description:
      "Weak roof pillars collapse inward during an overturn and crush the cabin space above your head. Defective seatbelts, malfunctioning airbags or broken door latches also fail to hold occupants inside the seat. If we must prove these secondary safety failures, we rely on specialized automotive crashworthiness testing.",
  },
  {
    icon: Layers,
    title: "Multiple Insurance Policies With Different Coverage Responsibilities",
    description:
      "A single rollover often involves personal auto policies, commercial trucking coverage and corporate product liability policies. Each insurance company shifts blame onto the other carriers to delay payments and shrink your settlement. When you coordinate multiple claims, you need a careful legal strategy to access every available dollar of coverage.",
  },
];

const WhyRightLawyerSection = () => {
  const analysisImg = getSeoImage(
    "tampa-rollover-crash-report-evidence-claim-analysis.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Why Tampa Rollover Accident Victims Lose Out on Compensation Without
            Legal Representation After a Serious Crash
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Insurance companies treat rollover claims aggressively because
            catastrophic injuries lead to high financial payouts. Without an
            experienced attorney protecting your rights, critical proof
            disappears and insurance adjusters undervalue your losses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="col-span-12 lg:col-span-5">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-gray-100 aspect-[4/3] lg:aspect-[5/4]">
              <Image
                src={analysisImg.filePath}
                alt={analysisImg.altText}
                title={analysisImg.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 space-y-5">
            {risks.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-[#faf9f6] border border-gray-100 hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-secondary mb-1.5 leading-snug">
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
        </div>
      </div>
    </section>
  );
};

export default WhyRightLawyerSection;
