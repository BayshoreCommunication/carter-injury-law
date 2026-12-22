import React from "react";
import {
  Ambulance,
  Syringe,
  Scissors,
  Briefcase,
  Brain,
  Activity,
} from "lucide-react";

const compensationItems = [
  {
    icon: Ambulance,
    title: "Emergency Treatment and Hospital Expenses",
    description:
      "Severe bites often require ambulance transport, emergency room care, surgical stitches and diagnostic imaging. Doctors frequently clean deep wounds and remove damaged tissue to prevent serious infection. Emergency room visits at Tampa hospitals can generate thousands of dollars in hospital and doctor bills. Your injury claim should include all hospital bills, doctor fees and prescription costs from emergency care.",
  },
  {
    icon: Syringe,
    title: "Infection Treatment and Rabies-Related Medical Care",
    description:
      "Animal bites often introduce dangerous bacteria that require intravenous antibiotics and inpatient hospital care. Untreated puncture wounds can cause serious skin or bloodstream infections within days. Victims need rabies shots when officials cannot locate or quarantine the dog, or when symptoms appear. Full damages cover every specialist consultation, lab test and follow-up wound care visit.",
  },
  {
    icon: Scissors,
    title: "Reconstructive Surgery and Permanent Facial Scarring",
    description:
      "Attacks on the face, neck and hands often leave permanent scarring that affects daily confidence. Children and adults often need skin grafts, tissue expansion, or multiple staged plastic surgeries. Doctors also use laser treatments and steroid injections to flatten thick, painful scar tissue. Your claim should cover both current reconstructive surgery and future scar revision treatments.",
  },
  {
    icon: Briefcase,
    title: "Lost Wages and Reduced Future Earning Capacity",
    description:
      "Painful hand or leg injuries often force victims to miss weeks of work during recovery. You can recover lost hourly wages, missed salary, used sick leave and lost self-employment income. Permanent nerve damage in your dominant hand can prevent you from performing skilled trade work. Vocational experts help calculate lost future earning capacity when injuries limit your career options.",
  },
  {
    icon: Brain,
    title: "Physical Pain and Emotional Distress",
    description:
      "Many survivors experience post-traumatic stress, nightmares and severe anxiety around dogs after an attack. Children often develop lasting fears that disrupt sleep, school attendance and outdoor play. Chronic throbbing pain and nerve sensitivity can also disrupt daily life for years. Florida law lets injured victims recover compensation for both physical pain and emotional distress.",
  },
  {
    icon: Activity,
    title: "Future Medical Expenses and Long-Term Rehabilitation",
    description:
      "Deep tissue and nerve damage can require months of physical therapy or future surgeries. Occupational therapists help patients rebuild grip strength, hand coordination and joint movement. Some survivors also need ongoing psychological counseling to overcome severe attack-related trauma. Medical specialists estimate future care costs so your settlement demand covers long-term treatment.",
  },
];

const CompensationTypesSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            The True Value of Full Compensation, Medical Bills, Scarring and
            Lost Income
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            A serious dog bite affects far more than your first trip to the
            emergency room. Full compensation covers medical bills, lost income
            and lasting scars within policy and statutory limits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {compensationItems.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white p-6 sm:p-7 rounded-[20px] border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 text-primary flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-secondary mb-2 leading-snug">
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
