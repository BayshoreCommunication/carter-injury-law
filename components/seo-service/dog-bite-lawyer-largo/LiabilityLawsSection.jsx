import React from "react";
import { Scale, Store, Briefcase, Building2, ShoppingBag } from "lucide-react";

const responsibleParties = [
  {
    icon: Scale,
    title: "Dog Owners' Responsibility Under Florida's Statutory Liability Rules",
    description:
      "Under Florida Statutes § 767.04, dog owners bear strict civil responsibility when their dog bites someone lawfully present. This statute holds owners accountable in public places and on private property even without prior aggressive behavior. However, comparative fault rules or a prominent warning sign can reduce or limit recovery under specific statutory exceptions.",
  },
  {
    icon: Store,
    title: "Grooming and Boarding Businesses With Negligent Animal-Handling Practices",
    description:
      "Pet care facilities owe customers and visitors a legal duty to maintain reasonably safe animal-handling procedures. When a Largo grooming shop or boarding kennel ignores basic safety protocols, injured victims may pursue negligence claims. Broken enclosures, inadequate staff supervision and careless animal mixing establish direct business liability beyond individual owner responsibility.",
  },
  {
    icon: Briefcase,
    title: "Employer Responsibility for Attacks During Assigned Animal-Care Duties",
    description:
      "Companies that employ dog walkers, pet sitters or mobile groomers answer for negligent conduct during work shifts. If an employee loses control of a client's dog while performing assigned duties, vicarious liability often applies. Commercial general liability policies covering pet service businesses frequently provide vital compensation sources for severely injured victims.",
  },
  {
    icon: Building2,
    title: "Landlords With Notice and Authority Over Known Dangerous Animals",
    description:
      "Florida landlords do not automatically face liability merely because a tenant's dog bites someone on rental property. Instead, injured victims must prove that the landlord knew about the dog's dangerous tendencies and held control. When a property owner possesses lease authority to remove a known threat and fails to act, liability follows.",
  },
  {
    icon: ShoppingBag,
    title: "Commercial Property Operators That Permit Animals on Their Premises",
    description:
      "Retail stores and restaurants do not incur automatic blame simply because an animal bite occurs on site. Liability arises when management ignores repeated complaints about an aggressive animal or violates its own pet safety rules. Incident logs and premises policies reveal whether a commercial operator contributed to a preventable customer injury.",
  },
];

const LiabilityLawsSection = () => {
  return (
    <section className="w-full bg-[#faf9f6] py-14 md:py-20 border-t border-gray-100">
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-secondary tracking-tight leading-tight">
            Who Is Legally Responsible for Dog Bite Injuries Under Florida Law
          </h2>
          <div className="w-24 h-[3px] bg-primary mx-auto mt-6 mb-6" />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
            Florida statutes and premises negligence principles determine which
            individuals or businesses owe financial compensation after an
            attack. Our attorneys examine both strict owner accountability and
            third-party carelessness so your claim targets every responsible
            party.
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
