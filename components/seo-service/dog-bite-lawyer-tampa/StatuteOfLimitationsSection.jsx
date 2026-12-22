import React from "react";
import { Calendar, Clock, Baby, Building, Camera } from "lucide-react";

const points = [
  {
    icon: Calendar,
    title: "Four-Year Deadline for Claims Under Florida's Dog Bite Statute",
    description:
      "Claims under Florida Statute 767.04 have historically followed a four-year filing deadline against the dog owner. However, Florida's 2023 tort reform created ongoing legal debate over whether a two-year deadline now applies. Waiting years to act still hurts your case because witnesses move away and memories fade. Prompt legal action protects your claim well within the shortest possible filing deadline.",
  },
  {
    icon: Clock,
    title: "Two-Year Filing Period for Negligence Claims",
    description:
      "General negligence claims in Florida carry a strict two-year statute of limitations under Florida Statute 95.11. Lawsuits against negligent landlords, property managers, or commercial businesses must meet this two-year deadline. Negligence claims against a dog owner, such as overcoming a Bad Dog sign defense, also require two years. Missing the two-year mark can eliminate valuable negligence claims even if four years remain on strict liability. Early attorney review ensures you file every valid claim within the shortest legal deadline.",
  },
  {
    icon: Baby,
    title: "Special Filing Rules for Dog Bite Injuries Involving Minors",
    description:
      "The minority alone does not automatically pause the statute of limitations in Florida. Under Florida Statute 95.051(1)(i), tolling applies only when no competent parent or guardian can sue. Even when tolling applies, claimants must file any lawsuit within seven years of the attack date. When a competent parent can sue, standard two-year or four-year deadlines run from the attack date. Separate claims for a parent's out-of-pocket medical bills also follow standard filing deadlines. Parents should consult an attorney promptly so medical records and witness statements stay intact.",
  },
  {
    icon: Building,
    title: "Government Liability and Additional Notice Requirements",
    description:
      "Claims against a state agency or local animal shelter trigger sovereign immunity under Florida Statute 768.28. Claimants must send formal written notice to the government agency within three years of the attack. Wrongful death claims require written agency notice and court filing within two years. You must also notify the Florida Department of Financial Services unless you sue only a city. Claimants cannot file a lawsuit until the agency denies the claim or six months pass. Sovereign-immunity injury lawsuits carry a separate four-year statute of limitations under Florida Statute 768.28(14).",
  },
  {
    icon: Camera,
    title: "Evidence Preservation Before the Filing Deadline Expires",
    description:
      "Security cameras at Tampa apartments and businesses often erase video footage within a few days. Property owners also repair broken fences and post new warning signs shortly after an attack. Early legal help lets your attorney send preservation letters before critical evidence disappears. Immediate investigation builds maximum settlement leverage long before formal court deadlines arrive.",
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
            Strict legal deadlines control how long you have to file a dog bite
            lawsuit in Florida. Late filings permanently block your right to
            seek financial compensation in court.
          </p>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {points.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white p-6 sm:p-8 rounded-[20px] border border-gray-100 shadow-sm flex flex-col md:flex-row items-start gap-6 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0">
                  <IconComp className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-secondary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatuteOfLimitationsSection;
