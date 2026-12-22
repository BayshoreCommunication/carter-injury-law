import React from "react";
import {
  Hospital,
  Stethoscope,
  Sparkles,
  HandMetal,
  Briefcase,
  Brain,
} from "lucide-react";

const damages = [
  {
    icon: Hospital,
    title: "Emergency Department Services and Initial Wound Closure",
    description:
      "Severe dog bites demand immediate emergency room irrigation, debridement, tetanus boosters, antibiotics and surgical wound closure. Your claim seeks full reimbursement for ambulance transport, diagnostic imaging, emergency physician fees and initial prescription medications.",
  },
  {
    icon: Stethoscope,
    title: "Follow-Up Treatment for Infection, Tendon and Nerve Complications",
    description:
      "Animal saliva carries dangerous bacteria that cause deep tissue infections, cellulitis and painful abscesses days after an attack. Surgical specialists frequently perform tendon repairs, nerve decompression and intravenous antibiotic therapy to save damaged limb function.",
  },
  {
    icon: Sparkles,
    title: "Scar Revision, Plastic Surgery and Corrective Procedures",
    description:
      "Facial bites and deep forearm lacerations often leave raised keloids, contour deformities and permanent disfigurement after healing. Plastic surgeons perform laser resurfacing, tissue grafting and staged scar revision procedures to restore natural appearance and mobility.",
  },
  {
    icon: HandMetal,
    title: "Occupational Therapy and Permanent Physical Limitations",
    description:
      "Months of hand therapy and range-of-motion exercises help bite victims regain basic dexterity after severe tendon trauma. When permanent stiffness or nerve numbness remains, compensation accounts for lifelong assistive needs and daily physical limitations.",
  },
  {
    icon: Briefcase,
    title: "Reduced Working Capacity and Long-Term Career Consequences",
    description:
      "Painful hand or leg injuries prevent nurses, mechanics, chefs and office workers from performing essential job tasks. We document missed paychecks, lost bonuses and diminished lifetime earning capacity when permanent impairments restrict your career path.",
  },
  {
    icon: Brain,
    title: "Psychological Treatment and Restrictions on Everyday Activities",
    description:
      "Violent animal attacks frequently trigger post-traumatic stress, nightmares, severe anxiety around dogs and sleep disruption for years. Florida law allows injured victims to recover non-economic damages for mental anguish, physical pain, disfigurement and lost enjoyment.",
  },
];

const CompensationTypesSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            The True Value of Full Compensation, Medical Bills, Treatment Costs
            and Lost Income
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            A fair dog bite settlement covers far more than your initial
            emergency room bill after an animal attack. We evaluate every
            immediate expense, future reconstructive surgery, lost paycheck and
            lasting emotional hardship your injuries cause.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {damages.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-[20px] p-6 sm:p-7 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-5 shrink-0">
                  <IconComp className="w-6 h-6" aria-hidden="true" />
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

export default CompensationTypesSection;
