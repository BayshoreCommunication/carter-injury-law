import React from "react";
import {
  Hospital,
  Sparkles,
  Activity,
  HeartPulse,
  Briefcase,
  Brain,
  Pill,
  Smartphone,
} from "lucide-react";

const damages = [
  {
    icon: Hospital,
    title: "Ambulance Transportation and Emergency Department Charges",
    description:
      "Emergency transport and trauma evaluations at facilities like Tampa General Hospital generate immediate, steep hospital bills. We include every ambulance fee, emergency physician charge and diagnostic scan in your claim. Detailed billing records from early emergency care establish a clear medical baseline linking trauma to the collision.",
  },
  {
    icon: Sparkles,
    title: "Facial Trauma, Dental Damage and Reconstructive Treatment",
    description:
      "Airbag deployments and shattered glass frequently cause facial lacerations, broken teeth and orbital fractures. Compensation covers oral surgery, reconstructive procedures and scar revision care. Permanent facial disfigurement also supports significant non-economic damages under Florida's serious-injury threshold.",
  },
  {
    icon: Activity,
    title: "Nerve Damage and Persistent Musculoskeletal Conditions",
    description:
      "High-force collisions often cause herniated spinal discs, pinched nerves and torn shoulder or knee ligaments. Diagnostic MRIs and nerve conduction studies document these long term physical impairments for full valuation. Chronic pain and numbness frequently require long-term orthopedic intervention that early insurance offers ignore.",
  },
  {
    icon: HeartPulse,
    title: "Rehabilitation Expenses and Long-Term Physical Therapy",
    description:
      "Full physical recovery after orthopedic surgery or spinal trauma often requires months of structured therapy. We calculate both current rehabilitation invoices and projected future therapy costs. Future therapy projections protect you from paying unforeseen treatment costs years after your case closes.",
  },
  {
    icon: Briefcase,
    title: "Missed Workdays and Diminished Professional Opportunities",
    description:
      "Serious injuries force many victims to miss paychecks, burn paid leave or lose career advancement opportunities. When permanent limitations restrict your career, we pursue damages for reduced future earning capacity. Vocational and economic assessments help quantify lost promotions, bonuses and retirement contributions over your working life.",
  },
  {
    icon: Brain,
    title: "Psychological Distress and Disruption of Everyday Activities",
    description:
      "Severe crashes frequently trigger post-traumatic stress, driving anxiety, sleep disruption and chronic emotional distress. Florida law allows qualifying victims to seek financial recovery for these non-economic losses. We document how your injuries restrict hobbies, family responsibilities and daily independence.",
  },
  {
    icon: Pill,
    title: "Ongoing Prescription Medication and Specialist Care",
    description:
      "Pain management specialists, neurologists, orthopedic surgeons and daily prescriptions create ongoing personal medical expenses. We track every pharmacy receipt and specialist referral so your settlement covers continuing care. Consistent specialist treatment records also demonstrate the ongoing severity of your condition to skeptical adjusters.",
  },
  {
    icon: Smartphone,
    title: "Personal Belongings Damaged During the Collision",
    description:
      "Crashes routinely destroy smartphones, laptops, eyeglasses and luggage inside a rideshare vehicle. Property damage claims seek reimbursement for replacing damaged personal items. Repair estimates and purchase receipts establish the fair replacement value of every ruined possession.",
  },
];

const CompensationTypesSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            The True Value of Full Compensation, Medical Bills, Lost Income and
            Other Accident-Related Damages
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Florida Statutes § 627.736 and § 627.737 govern medical benefits,
            economic losses and non economic damages after a rideshare crash.
            Your total recovery depends on your medical prognosis, documented
            expenses and available commercial or personal insurance limits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
