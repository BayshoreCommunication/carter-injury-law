import React from "react";
import { Clock, Calendar, Landmark, ShieldCheck, Archive } from "lucide-react";

const rules = [
  {
    icon: Clock,
    title: "Two-Year Filing Deadline for Negligence-Based Rollover Claims",
    description:
      "Florida Statutes § 95.11(5)(a) gives injured victims two years from the crash date to file negligence lawsuits. This two-year deadline governs claims against careless drivers, commercial truckers and negligent trucking companies. If you file promptly, you protect your right to hold reckless motorists accountable before time runs out.",
  },
  {
    icon: Calendar,
    title:
      "Four-Year Limitation Period for Qualifying Vehicle Product Liability Claims",
    description:
      "Florida Statutes § 95.11(3)(d) provides four years for qualifying injury claims involving defective product design or manufacture. Lawsuits targeting defective tires, unstable SUV designs or faulty seatbelts may fall under this four-year rule. An attorney reviews your crash facts to identify which statutory window governs each defendant.",
  },
  {
    icon: Landmark,
    title: "Additional Notice Requirements for Claims Against Government Entities",
    description:
      "Lawsuits involving Florida Department of Transportation road defects or government vehicles follow strict pre-suit notice rules. You must deliver formal written notice to the proper agency well before filing a court complaint. If you miss those early administrative notice steps, you risk losing an otherwise valid roadway defect claim.",
  },
  {
    icon: ShieldCheck,
    title: "Special Considerations for Rollover Accidents Involving Minors",
    description:
      "Florida law applies specific deadline extensions and court approval rules when a child suffers rollover injuries. Parents and guardians still benefit from starting an investigation immediately while physical evidence remains intact. Early legal guidance protects both the child's medical recovery and their long-term settlement funds.",
  },
  {
    icon: Archive,
    title:
      "Evidence Preservation Before Vehicles and Electronic Records Become Unavailable",
    description:
      "If you wait months to hire a lawyer, you risk losing crushed vehicles, black-box telemetry and witness contact details. Tow yards sell salvage vehicles quickly and businesses erase security footage on routine schedules. If you act fast, our team secures vital physical proof while verifying every filing deadline.",
    wide: true,
  },
];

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
            Florida Statutes § 95.11 enforces strict filing deadlines based on
            the legal theory behind your rollover lawsuit. If you miss the
            proper statutory deadline, you permanently lose your right to pursue
            compensation in court.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rules.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className={`bg-white rounded-[20px] p-6 sm:p-7 border border-gray-100 shadow-sm flex flex-col ${
                  item.wide ? "md:col-span-2" : ""
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-4 shrink-0">
                  <IconComp className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-secondary mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatuteOfLimitationsSection;
