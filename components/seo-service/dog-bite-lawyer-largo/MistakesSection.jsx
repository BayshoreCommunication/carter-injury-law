import React from "react";
import {
  PackageX,
  Share2,
  Hand,
  ClipboardList,
  MessageCircleOff,
} from "lucide-react";

const mistakes = [
  {
    icon: PackageX,
    title:
      "Discarding the Leash, Collar, or Personal Belongings Damaged During the Attack",
    description:
      "Torn shirts, bloodstained shoes and broken pet gear provide powerful physical proof of how violently an attack developed. Discarded clothing or equipment eliminates tangible evidence that confirms impact angles and the animal's physical force. Store all torn items inside a clean bag immediately and photograph every rip before washing or repairing anything.",
  },
  {
    icon: Share2,
    title: "Posting Inconsistent Accounts of the Incident on Social Media",
    description:
      "Insurance defense teams routinely monitor public social media profiles for photos, comments or check-ins following an injury claim. Casual updates saying you feel fine or joking about the incident undermine medical evidence of severe physical pain. Keep all details about the attack, your recovery and your legal claim completely offline until your case concludes.",
  },
  {
    icon: Hand,
    title:
      "Ignoring Changes in Hand Function or Limb Mobility After Wound Closure",
    description:
      "Dog bites to hands, wrists and ankles frequently damage delicate tendons and peripheral nerves beneath the skin surface. Numbness, weak grip strength or stiff joints signal deeper structural trauma that requires prompt orthopedic specialist care. Missed follow-up appointments create treatment gaps that insurance adjusters use to dispute the severity of your lasting limitations.",
  },
  {
    icon: ClipboardList,
    title:
      "Failing to Track Reduced Working Hours and Employment Restrictions",
    description:
      "Many bite victims return to work early with modified duties, shorter shifts or physical restrictions on lifting tasks. Without pay stubs, employer notes and missed-time logs, proving lost wages and diminished earning capacity becomes far harder. Save every physician work-restriction note and payroll record to document the exact financial toll on your household income.",
  },
  {
    icon: MessageCircleOff,
    title:
      "Making Informal Statements Accepting Responsibility for the Incident",
    description:
      "Polite remarks apologizing to a neighbor or blaming yourself in shock often appear verbatim inside official incident reports. Insurance carriers twist friendly apologies into formal admissions of comparative negligence to slash your final settlement payout. Stick strictly to objective facts when speaking with responders and let your attorney handle all insurance communications.",
  },
];

const MistakesSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Mistakes That Can Weaken Your Largo Dog Bite Claim
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Simple missteps in the days following an animal attack often hand
            insurance defense lawyers ammunition against your claim. Careful
            decisions after a bite preserve critical physical evidence and
            protect the full value of your injury case.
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
