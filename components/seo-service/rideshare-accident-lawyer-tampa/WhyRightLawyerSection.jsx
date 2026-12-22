import React from "react";
import Image from "next/image";
import { Smartphone, Layers, Users, Database } from "lucide-react";
import { getSeoImage } from "@/lib/seo-service-images";

const FOLDER = "rideshare-accident-lawyer-tampa";

const risks = [
  {
    icon: Smartphone,
    title: "Disputes Over the Driver's App Activation and Trip Acceptance Status",
    description:
      "Commercial coverage depends entirely on whether the driver logged into the app or accepted a trip. An insurance company frequently disputes exact timestamps to push claims into lower personal coverage tiers. Without independent digital verification, victims struggle to prove the driver held an active commercial status.",
  },
  {
    icon: Layers,
    title:
      "Conflicting Coverage Positions Between Personal and Commercial Insurance Companies",
    description:
      "Personal auto insurance companies routinely deny claims once they learn the driver operated for Uber or Lyft. Meanwhile, commercial carriers often claim the driver lacked an accepted ride, trapping victims between competing policies. These finger pointing delays pressure injured people into accepting inadequate offers just to pay mounting medical bills.",
  },
  {
    icon: Users,
    title: "Passenger Claims Complicated by Multiple Injured Occupants",
    description:
      "A single collision can injure multiple rideshare passengers alongside occupants in other vehicles. Several claimants competing for the same liability policy can quickly exhaust available coverage without legal coordination. Early legal representation protects your proportional share before other claims drain the primary insurance pool.",
  },
  {
    icon: Database,
    title: "Insurance Investigations That Overlook Important Digital Records",
    description:
      "Standard police reports rarely capture app login timestamps, GPS telemetry or electronic dispatch logs. Without formal legal preservation demands, vital digital proof can disappear before your claim moves forward. Adjusters rely on incomplete crash narratives when crucial electronic trip data remains absent from the file.",
  },
];

const WhyRightLawyerSection = () => {
  const evidenceImg = getSeoImage(
    "tampa-rideshare-digital-app-logs-insurance-evidence.webp",
    FOLDER
  );

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Why Tampa Rideshare Accident Victims Lose Out on Compensation
            Without Legal Representation After a Serious Collision
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Insurance adjusters move fast after a rideshare wreck to limit
            corporate payouts and shift blame. Victims who handle claims alone
            often accept low settlements before identifying full policy limits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="col-span-12 lg:col-span-5">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-slate-900 border border-gray-100 aspect-[16/10]">
              <Image
                src={evidenceImg.filePath}
                alt={evidenceImg.altText}
                title={evidenceImg.title}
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
