import React from "react";
import { Car, Users, Building2, Wrench, Landmark } from "lucide-react";

const responsibleParties = [
  {
    icon: Car,
    title: "Rideshare Operators Who Violate Traffic Laws During Passenger Trips",
    description:
      "Drivers who speed, run red lights or drive distracted bear direct personal liability for resulting harm. Their active trip status triggers the commercial insurance coverage that Florida Statutes § 627.748 requires. Your attorney proves driver negligence using traffic citations, witness accounts and electronic speed logs.",
  },
  {
    icon: Users,
    title:
      "Unrelated Motorists Whose Negligence Causes an Uber or Lyft Collision",
    description:
      "Another negligent motorist often causes a crash that injures an Uber or Lyft passenger. In those cases, you can pursue claims against the at-fault driver's insurance company and applicable rideshare coverage. Uninsured or underinsured motorist protection on the rideshare policy also helps cover shortfalls from negligent third parties.",
  },
  {
    icon: Building2,
    title:
      "Transportation Network Companies With Statutory Insurance Obligations",
    description:
      "Uber and Lyft must maintain active commercial policies that cover qualifying crashes under Florida Statutes § 627.748. In rare cases involving negligent platform background checks, direct corporate negligence claims may also apply. Legal counsel establishes corporate liability by proving statutory insurance violations or negligent driver screening.",
  },
  {
    icon: Wrench,
    title: "Fleet and Vehicle Owners Responsible for Unsafe Vehicle Conditions",
    description:
      "Rental fleet partners and vehicle owners must maintain safe tires, brakes and steering components. When mechanical neglect causes a wreck, the vehicle owner shares legal responsibility for your injuries. Maintenance logs and post crash vehicle inspections help establish whether worn parts contributed to the collision.",
  },
  {
    icon: Landmark,
    title: "Municipal Entities Connected to Actionable Roadway Hazards",
    description:
      "Government agencies must maintain safe traffic signals, clear road signage and reasonably safe public streets. Defective traffic signals or hazardous road conditions in Hillsborough County can support claims against public entities. These claims follow strict statutory notice procedures and distinct sovereign immunity damage caps under Florida law.",
  },
];

const LiabilityLawsSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Who Is Legally Responsible for Rideshare Accident Injuries Under
            Florida Law
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Florida Statutes § 768.81 and § 627.748 govern negligence,
            comparative fault and mandatory insurance tiers after a rideshare
            crash. Crash evidence, driver app status and independent contractor
            rules determine which party owes financial compensation for your
            injuries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {responsibleParties.map((item) => {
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

export default LiabilityLawsSection;
