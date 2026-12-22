import React from "react";
import { Car, Truck, Factory, Wrench, Landmark } from "lucide-react";

const responsibleParties = [
  {
    icon: Car,
    title: "Negligent Drivers Responsible for Dangerous Maneuvers and Collisions",
    description:
      "Reckless motorists who speed, weave through lanes or run red lights force innocent drivers into sudden swerves. Those careless drivers hold direct financial responsibility when their dangerous maneuvers trigger an evasive rollover. Even without physical vehicle contact, a phantom driver's negligence can establish legal liability.",
  },
  {
    icon: Truck,
    title: "Trucking Companies That Permit Unsafe Cargo Loading and Vehicle Conditions",
    description:
      "Commercial carriers must inspect brakes, replace worn tires and balance trailer loads under federal safety rules. Companies that skip routine maintenance or overload freight trailers answer for the resulting highway rollovers. Third-party shipping contractors also share fault when their crews pack cargo unevenly inside a trailer.",
  },
  {
    icon: Factory,
    title: "Vehicle Manufacturers Responsible for Defective Safety Components",
    description:
      "Automakers must design vehicles with stable handling, working electronic stability control and strong roof structures. Under Florida product liability law, manufacturers pay damages when design flaws worsen injuries during a crash. A vehicle should protect its occupants rather than collapse during a foreseeable rollover event.",
  },
  {
    icon: Wrench,
    title: "Tire Manufacturers and Repair Facilities Involved in Dangerous Tire Failures",
    description:
      "Tire companies face strict liability when bonding defects or weak materials cause sudden tread separation. Local auto shops also bear responsibility when mechanics install recalled tires, wrong sizes or loose lug nuts. When experts trace a tire's serial number, they identify the exact factory or service center behind the failure.",
  },
  {
    icon: Landmark,
    title: "Government Agencies and Contractors Responsible for Hazardous Road Conditions",
    description:
      "State and local agencies must maintain safe road shoulders, proper curve banking and clear warning signs. Road construction contractors also owe drivers safe lane transitions without dangerous pavement drop-offs. Claims against government agencies require special statutory notice rules and sovereign immunity analysis.",
  },
];

const LiabilityLawsSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Who Is Legally Responsible for Rollover Accident Injuries Under
            Florida Law
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Florida law holds careless drivers, negligent businesses and product
            makers accountable when their actions cause preventable rollover
            injuries. Under Florida Statutes § 768.81, modified comparative
            negligence bars recovery if you hold more than 50% fault. Evidence
            of each party&apos;s conduct decides fault shares, while Florida
            Statutes § 95.11 sets strict lawsuit deadlines.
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
