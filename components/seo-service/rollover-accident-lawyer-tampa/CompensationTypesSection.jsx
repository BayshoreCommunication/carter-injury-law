import React from "react";
import {
  Hospital,
  Brain,
  Accessibility,
  Activity,
  HeartPulse,
  Briefcase,
  Sparkles,
  Car,
} from "lucide-react";

const damages = [
  {
    icon: Hospital,
    title: "Emergency Trauma Care and Extended Hospitalization Expenses",
    description:
      "Rollover survivors frequently require ambulance transport, trauma surgery, intensive care stays and diagnostic scans. Economic damages reimburse every past and future hospital invoice tied to the collision. We gather itemized billing records so you recover every emergency medical expense.",
  },
  {
    icon: Brain,
    title: "Traumatic Brain Injuries and Long-Term Cognitive Complications",
    description:
      "Violent head impacts against roof rails cause concussions, brain bleeds and lasting memory problems. Financial recovery covers neurological evaluations, cognitive therapy and specialized brain injury rehabilitation. When we value head trauma accurately, we protect you if symptoms disrupt your daily focus and independence.",
  },
  {
    icon: Accessibility,
    title: "Spinal Cord Damage, Vertebral Fractures and Mobility Restrictions",
    description:
      "Roof collapse forces compress the spine and cause herniated discs, broken vertebrae or permanent paralysis. Your claim seeks payment for spinal surgeries, wheelchairs, physical therapy and accessible home modifications. We document every mobility limitation to secure long-term financial support.",
  },
  {
    icon: Activity,
    title: "Crush Injuries, Internal Organ Damage and Multiple Bone Fractures",
    description:
      "Deformed metal traps occupants inside the cabin and causes shattered limbs, organ trauma and deep lacerations. Full compensation pays for orthopedic hardware, reconstructive surgeries and ongoing wound care. These severe physical injuries often require months of painful recovery before you can walk normally again.",
  },
  {
    icon: HeartPulse,
    title: "Permanent Disability and Future Rehabilitation Requirements",
    description:
      "Catastrophic rollover trauma often requires lifelong pain management, occupational therapy and in-home nursing care. Medical specialists project your future healthcare expenses so your settlement lasts for decades. When we calculate future care costs, your family avoids paying crash bills out of pocket later.",
  },
  {
    icon: Briefcase,
    title: "Lost Income, Reduced Earning Capacity and Employment Disruptions",
    description:
      "Extended hospital stays keep injured workers away from their jobs for months or years. Your claim recovers missed paychecks, lost benefits and reduced lifetime earning capacity. Vocational experts help calculate how permanent physical restrictions limit your future career options.",
  },
  {
    icon: Sparkles,
    title: "Pain, Emotional Distress and Permanent Physical Disfigurement",
    description:
      "Severe permanent injuries entitle you to compensation for physical pain, emotional trauma and visible scarring. Non-economic damages recognize how a violent rollover permanently changes your daily enjoyment of life. Florida law allows juries to weigh the personal toll of chronic pain and disfigurement.",
  },
  {
    icon: Car,
    title: "Vehicle Replacement, Repair Costs and Damaged Personal Property",
    description:
      "Rollover collisions usually total the vehicle frame and destroy phones, laptops or work tools inside. Property damage claims recover fair market vehicle replacement value, rental cars and destroyed personal items. We ensure the insurance company values your totaled vehicle accurately rather than using low estimates.",
  },
];

const CompensationTypesSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            The True Value of Full Compensation, Medical Bills, Vehicle Damage
            and Lost Income
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Florida law divides crash compensation into measurable economic
            losses and personal non-economic harms. Under Florida Statutes §
            627.736, Personal Injury Protection covers initial bills if you seek
            care within 14 days. If you seek non-economic damages from an
            at-fault driver, your injuries must meet Florida Statutes § 627.737
            permanency rules.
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
