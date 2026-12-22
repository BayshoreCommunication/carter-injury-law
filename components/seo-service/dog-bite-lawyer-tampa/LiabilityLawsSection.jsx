import React from "react";
import { Scale, Home, MapPin, AlertTriangle, Percent } from "lucide-react";

const liabilityTopics = [
  {
    icon: Scale,
    title: "Dog Owner Liability Under Florida Statutes 767.04 and 767.01",
    description:
      "Florida Statute 767.04 places strict liability on dog owners whenever their dog bites someone. Unlike states with a one-bite rule, Florida holds owners liable even without prior aggression. A family pet with no history of aggression still triggers strict owner liability after a bite. You do not need to prove the owner knew the dog was dangerous to win your claim. For non-bite injuries like knockdowns, Florida Statute 767.01 also holds dog owners strictly liable.",
  },
  {
    icon: Home,
    title: "Liability When an Attack Occurs on Private Property",
    description:
      "Strict liability protects anyone who enters private property lawfully before a dog bites. Invited guests, neighbors, postal workers and repair technicians all qualify as lawful visitors. Implied permission also covers delivery drivers and visitors walking up a front walkway. Dog owners cannot escape liability simply because the bite happened inside their home. Courts evaluate non-owner landlords under premises negligence, requiring actual knowledge, property control and a premises link.",
  },
  {
    icon: MapPin,
    title: "Legal Consequences of a Dog Bite in a Public Place",
    description:
      "Dog owners face full legal liability when their dog bites someone on a public street or park. Public spaces give pedestrians the clear right to walk safely without fear of dog attacks. Owners must keep physical control over their dogs on sidewalks, beaches and public trails. Whether the dog wore a leash or ran loose, the owner must pay for resulting injuries.",
  },
  {
    icon: AlertTriangle,
    title: "Exceptions Involving Warning Signs and Children Under Six",
    description:
      "Florida law gives owners a narrow defense when they post a readable Bad Dog sign on their property. That sign blocks strict liability on the owner's property unless owner negligence caused the attack. A faded sign hidden behind bushes or locked gates fails to meet statutory notice rules. Furthermore, warning signs never protect a dog owner when the bite victim is under age six.",
  },
  {
    icon: Percent,
    title: "Shared Fault and Comparative Negligence in Dog Bite Cases",
    description:
      "Courts reduce your compensation if your own careless actions provoked the dog to bite. Actions like teasing, hitting, or cornering a dog often shift partial fault onto the victim. Under Florida Statute 768.81(6), victims over 50 percent at fault recover zero damages in negligence claims. Insurers may argue this 51 percent bar applies to bite claims, though Statute 767.04 uses proportional reductions.",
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
            Florida statutes set strict rules for legal responsibility after a
            dog attack. Understanding these laws helps protect your right to
            recover full compensation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {liabilityTopics.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className={`bg-white p-6 sm:p-8 rounded-[20px] border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 ${
                  idx === liabilityTopics.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0">
                    <IconComp className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-secondary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LiabilityLawsSection;
