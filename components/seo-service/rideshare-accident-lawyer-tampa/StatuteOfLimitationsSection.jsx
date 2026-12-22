import React from "react";
import Link from "next/link";
import { Clock, Bell, Database, Landmark, ShieldCheck } from "lucide-react";

const rules = [
  {
    icon: Clock,
    title: "Calculating the Two-Year Deadline for Negligence-Based Injury Actions",
    description:
      "Florida Statutes § 95.11(5)(a) generally gives injured victims two years from the crash date to file a negligence lawsuit. Failure to file within this two-year statutory window bars court recovery regardless of injury severity. Early deadline calculation protects your legal leverage when settlement negotiations stall near the statutory cutoff.",
  },
  {
    icon: Bell,
    title: "Insurance Notification Clauses and Contractual Reporting Periods",
    description:
      "Insurance policies impose much shorter deadlines than court statutes of limitations. Most auto and PIP policies require prompt notice within days or weeks of a collision. Under Florida Statutes § 627.736, you must also seek initial medical care within 14 days to unlock PIP benefits.",
  },
  {
    icon: Database,
    title: "Securing Platform Records Before Routine Data Retention Periods Expire",
    description:
      "Rideshare companies and nearby businesses overwrite digital logs and security video on short retention cycles. Prompt legal action lets our attorneys send formal preservation letters before critical proof disappears. Early investigation also captures fresh witness memories before details fade over time.",
  },
  {
    icon: Landmark,
    title: "Government Claim Procedures Following Collisions Involving Public Vehicles",
    description:
      "Collisions involving city buses or county vehicles trigger strict pre-suit notice rules under Florida Statutes § 768.28. You must serve formal written notice on the appropriate government agency before filing a lawsuit. A mandatory statutory investigation period also applies before you can proceed to court against a public entity.",
  },
  {
    icon: ShieldCheck,
    title: "Filing Considerations for Injured Children and Legally Incapacitated Claimants",
    description:
      "Florida law provides specific tolling exceptions when a crash injures a minor child or legally incapacitated person. An attorney can evaluate how statutory exceptions apply to your family's timeline. Even when tolling rules extend deadlines, gathering medical and digital proof immediately remains vital for a strong case.",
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
            Strict legal deadlines govern how long you have to file a{" "}
            <Link
              href="/tampa-personal-injury-lawyers-firm"
              className="text-primary font-semibold underline hover:text-secondary"
            >
              personal injury lawsuit
            </Link>{" "}
            in Florida. Any delay beyond statutory cutoffs permanently
            extinguishes your right to recover compensation in court.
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
