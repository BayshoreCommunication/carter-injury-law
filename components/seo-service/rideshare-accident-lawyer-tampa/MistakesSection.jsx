import React from "react";
import {
  Receipt,
  Smartphone,
  MessageCircleOff,
  Stethoscope,
  FileWarning,
} from "lucide-react";

const mistakes = [
  {
    icon: Receipt,
    title: "Discarding Passenger Receipts and App-Based Ride Confirmations",
    description:
      "Deleted trip emails or missing in app ride summaries strip away crucial proof of commercial trip status. Save every digital receipt, driver profile screenshot and app notification immediately after the crash. These records lock in the exact time and route details before app updates overwrite your trip history.",
  },
  {
    icon: Smartphone,
    title: "Failing to Identify the Platform Operating the Vehicle",
    description:
      "Many drivers display both Uber and Lyft decals on their windshields at the same time. Prompt verification of the active dispatch platform prevents costly delays when filing insurance claims. If you rode as a passenger, check your phone app immediately to verify the active service provider.",
  },
  {
    icon: MessageCircleOff,
    title:
      "Giving Inconsistent Accounts of the Collision to Different Insurance Companies",
    description:
      "Adjusters record phone interviews and compare every statement against police reports and medical charts. Even minor wording differences can let an insurance company question your credibility or shift fault onto you. Let your attorney handle recorded adjuster communications so your statements remain accurate and consistent.",
  },
  {
    icon: Stethoscope,
    title: "Overlooking Injuries That Develop After the Initial Medical Examination",
    description:
      "Adrenaline often masks concussions, herniated discs and soft tissue trauma right after an impact. Delayed follow up care lets an insurance company argue that an unrelated event caused your symptoms. Prompt diagnostic evaluations connect your physical symptoms directly to the force of the rideshare collision.",
  },
  {
    icon: FileWarning,
    title: "Signing Broad Medical Authorizations Without Reviewing Their Scope",
    description:
      "An insurance company frequently asks victims to sign blanket medical release forms after a crash. Broad authorizations let adjusters dig through decades of unrelated health history to blame pre-existing conditions. Your lawyer reviews every release request to limit disclosure strictly to accident-related medical records.",
  },
];

const MistakesSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Mistakes That Can Weaken Your Tampa Rideshare Accident Claim
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Simple missteps in the days following a crash can give insurance
            adjusters ammunition to reduce your payout. Careful preservation of
            your medical and digital records from day one keeps your claim
            strong.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mistakes.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#faf9f6] rounded-[20px] p-6 sm:p-7 border border-gray-100 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col"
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

export default MistakesSection;
